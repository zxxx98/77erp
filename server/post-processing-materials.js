import { allocate } from './commerce.js';
import { validQuantity } from '../shared/quantity.js';
import { exactAdd, exactCompare, exactMax, exactMultiply, exactQuantity, exactSubtract, quantityFields, validExactQuantity } from '../shared/exact-quantity.js';
import { validateBomQuantity } from '../shared/bom.js';
import { postProcessingLimit, postProcessingMaterialRate } from '../shared/post-processing.js';

const fail = (message, status = 400) => { throw Object.assign(new Error(message), { status }); };
const productError = '请选择当前仓库已启用的后处理材料。';
const configError = '后处理材料不能重复，每次用量须为正数且最多 4 位小数。';
const quantityError = '后处理材料数量超出范围，请拆分生产单。';
const backupError = '备份后处理材料配置、用量或成本无效。';
const identity = ['name', 'barcode', 'specification', 'unit', 'unit_round_up'];
const isId = value => Number.isSafeInteger(value) && value > 0;
const validCost = value => Number.isSafeInteger(value) && value >= 0;

export function stripLegacyPostMaterials(value) {
  const graph = JSON.parse(value);
  if (!Array.isArray(graph?.nodes) || !graph.nodes.some(node => node && Object.hasOwn(node, 'materials'))) return value;
  for (const node of graph.nodes) if (node) delete node.materials;
  return JSON.stringify(graph);
}

function checkedMaterials(value, post, error, allowUnconfigured = false) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 100 || new Set(value.map(row => row?.product_id)).size !== value.length ||
      value.some(row => !isId(row?.product_id) || !(allowUnconfigured && row.quantity === undefined || validQuantity(row.quantity, true)))) fail(error);
  if (!post && value.length) fail(error);
  return value;
}

export function normalizePostMaterials(db, warehouseId, value, post, { allowUnconfigured = false } = {}) {
  const materials = checkedMaterials(value, post, post ? configError : '仅后处理工序可以配置固定材料。', allowUnconfigured);
  return materials.map(({ product_id, quantity }) => {
    const product = db.prepare('SELECT id AS product_id,name,barcode,specification,unit,unit_round_up,active FROM products WHERE id=? AND warehouse_id=?').get(product_id, warehouseId);
    if (!product?.active) fail(productError);
    if (quantity !== undefined && product.unit_round_up && !Number.isInteger(quantity)) fail('后处理材料每次用量须符合整单位规则。');
    const { active, ...metadata } = product;
    return quantity === undefined ? metadata : { ...metadata, quantity };
  });
}

export function planPostMaterials(graph, plannedQuantity, coefficient) {
  const post_processing_planned_runs = postProcessingLimit(plannedQuantity, coefficient, true, graph);
  return { post_processing_planned_runs, post_processing_materials: (graph.nodes[0].materials ?? []).map(material => {
    const planned_quantity = exactMultiply(material.quantity, post_processing_planned_runs);
    if (!validQuantity(planned_quantity, true)) fail(quantityError);
    return { ...material, planned_quantity };
  }) };
}

export function postMaterialPlanByProduct(routes) {
  const totals = new Map();
  for (const route of routes) for (const row of route.post_processing_materials ?? [])
    totals.set(row.product_id, exactAdd(totals.get(row.product_id) ?? 0, row.planned_quantity));
  return totals;
}

export function totalPlannedMaterials(item, postQuantity) {
  const total = exactAdd(item.planned_quantity, postQuantity);
  if (!validExactQuantity(total)) fail(quantityError);
  return { post_processing_planned_quantity: postQuantity, total_planned_quantity: total };
}

export function savePostMaterialItems(db, order, materials) {
  if (!materials.length) return;
  const items = new Map(db.prepare('SELECT product_id,unit,unit_round_up FROM production_items WHERE production_id=? ORDER BY position').all(order.id).map(row => [row.product_id, row]));
  let position = items.size;
  const insert = db.prepare(`INSERT INTO production_items(production_id,product_id,name,barcode,specification,unit,unit_round_up,base_quantity,base_quantity_fraction,loss_rate,planned_quantity,note,position)
    VALUES (?,?,?,?,?,?,?,0,'',0,0,'',?)`);
  for (const material of materials) {
    const existing = items.get(material.product_id);
    if (existing) {
      if (material.unit !== existing.unit || material.unit_round_up !== existing.unit_round_up)
        fail('生产物料已停用、单位或取整规则已变化，请先核对。', 409);
      continue;
    }
    if (position >= 500) fail('生产单材料最多 500 种，请拆分生产单。');
    insert.run(order.id, material.product_id, ...identity.map(key => material[key]), position++);
    items.set(material.product_id, material);
  }
}

export function consumePostMaterials(db, order, node, runs, validateOnly = false) {
  return (node.materials ?? []).map(material => {
    const { product_id } = material;
    const product = db.prepare('SELECT active,unit,unit_round_up FROM products WHERE id=? AND warehouse_id=?').get(product_id, order.warehouse_id);
    if (!product?.active || product.unit !== material.unit || product.unit_round_up !== material.unit_round_up)
      fail('生产物料已停用、单位或取整规则已变化，请先核对。', 409);
    const quantity = exactMultiply(material.quantity, runs);
    if (!validQuantity(quantity, true)) fail(quantityError);
    const item = order.items.find(row => row.product_id === product_id);
    const available = exactQuantity(item, 'available_quantity');
    if (validateOnly) return { product_id, quantity };
    if (exactCompare(quantity, available) > 0) fail(`${material.name}已领未耗余额不足（当前 ${available} ${material.unit}）。请补料或核对实际耗料。`, 409);
    const basis_cost_cents = item.available_cost_cents;
    return { product_id, quantity, ...quantityFields(available, 'basis_quantity'), basis_cost_cents,
      cost_cents: allocate(basis_cost_cents, quantity, available) };
  });
}

function parseReportMaterials(raw) {
  let rows;
  try { if (typeof raw === 'string') rows = JSON.parse(raw); }
  catch { fail(backupError); }
  if (!Array.isArray(rows)) fail(backupError);
  return rows;
}

export function readPostMaterialReport(report, graph, post) {
  const { post_materials, ...row } = report;
  if (!post) return row;
  const materials = graph.nodes[0].materials ?? [];
  const post_processing_materials = parseReportMaterials(post_materials).map((entry, index) => ({
    ...materials[index], quantity: entry.quantity, cost_cents: entry.cost_cents,
  }));
  return { ...row, post_processing_materials, post_processing_material_cost_cents: sumPostMaterialCosts(post_processing_materials) };
}

export function sumPostMaterialCosts(rows) {
  const total = rows.reduce((sum, row) => sum + row.cost_cents, 0);
  if (!validCost(total)) fail('生产材料成本超出范围。');
  return total;
}

// A review replaces material usage through the last reviewed report, never its payroll or progress.
// Reports settled later are additive, even when their registration date predates the review.
export function postMaterialUsage(reports, routes = []) {
  const totals = new Map();
  const through = new Map();
  const add = row => {
    const current = totals.get(row.product_id) ?? { quantity: 0, cost_cents: 0 };
    const quantity = exactAdd(current.quantity, row.quantity);
    const cost_cents = sumPostMaterialCosts([current, row]);
    totals.set(row.product_id, { quantity, cost_cents });
  };
  for (const route of routes) if (route.material_review) {
    const review = JSON.parse(route.material_review);
    through.set(route.id, review.through_id);
    review.materials.forEach(add);
  }
  for (const report of reports) {
    if (report.status !== 'active' || report.id <= through.get(report.route_snapshot_id)) continue;
    parseReportMaterials(report.post_materials).forEach(add);
  }
  return totals;
}

function reviewedMaterial(product_id, quantity, prior, pool) {
  const delta = exactSubtract(quantity, prior.quantity);
  const increasing = exactCompare(delta, 0) > 0;
  const basis = increasing ? pool : prior;
  const cost_cents = increasing
    ? sumPostMaterialCosts([prior, { cost_cents: allocate(pool.cost_cents, delta, pool.quantity) }])
    : exactCompare(quantity, 0) === 0 ? 0 : allocate(prior.cost_cents, quantity, prior.quantity);
  return { product_id, quantity, cost_cents, basis_quantity: basis.quantity, basis_cost_cents: basis.cost_cents,
    prior_quantity: prior.quantity, prior_cost_cents: prior.cost_cents };
}

// A missing adjustment keeps pre-existing run-only reviews valid.
function reviewRow(material, runs, quantity, prior, pool) {
  const row = reviewedMaterial(material.product_id, quantity, prior, pool);
  const adjustment = exactSubtract(quantity, exactMultiply(material.quantity, runs));
  if (adjustment !== 0) row.adjustment = adjustment;
  return row;
}

export function savePostRunReview(db, { route, runs, quantities }, pools, by, at) {
  const snapshot = db.prepare('SELECT id,material_review FROM production_routes WHERE id=?').get(route.id);
  const reports = db.prepare("SELECT id,route_snapshot_id,status,post_materials FROM production_operation_reports WHERE route_snapshot_id=? AND status='active' ORDER BY id").all(route.id);
  const usage = postMaterialUsage(reports, [snapshot]);
  const materials = route.post_processing_materials.map((material, index) => {
    const prior = usage.get(material.product_id);
    const quantity = quantities[index];
    if (!validExactQuantity(quantity)) fail(quantityError);
    const pool = pools.get(material.product_id);
    const delta = exactSubtract(quantity, prior.quantity);
    if (exactCompare(delta, pool.quantity) > 0)
      fail(`${material.name}已领未耗余额不足（当前 ${pool.quantity} ${material.unit}）。请先补料或核对复核耗料。`);
    const row = reviewRow(material, runs, quantity, prior, pool);
    pool.quantity = exactSubtract(pool.quantity, delta);
    pool.cost_cents += prior.cost_cents - row.cost_cents;
    return row;
  });
  const review = { runs, reported_runs: route.operations[0].completed_quantity, through_id: reports.at(-1).id, by, at, materials };
  db.prepare('UPDATE production_routes SET material_review=? WHERE id=?').run(JSON.stringify(review), route.id);
}

export function voidReviewedPostRuns(db, route, report, quantity) {
  const raw = db.prepare('SELECT material_review FROM production_routes WHERE id=?').get(route.id).material_review;
  if (!raw) return;
  const review = JSON.parse(raw);
  if (report.id > review.through_id) return;
  review.reported_runs -= quantity;
  review.runs = exactMax(0, exactSubtract(review.runs, quantity));
  if (review.reported_runs) {
    review.materials = route.post_processing_materials.map((material, index) => {
      const prior = review.materials[index];
      const remaining = exactMax(0, exactSubtract(prior.quantity, exactMultiply(material.quantity, quantity)));
      return reviewRow(material, review.runs, remaining, prior);
    });
  }
  db.prepare('UPDATE production_routes SET material_review=? WHERE id=?').run(review.reported_runs ? JSON.stringify(review) : null, route.id);
}

export function validatePostRunReview(route) {
  if (route.material_review === null) return;
  let review;
  try { review = JSON.parse(route.material_review); } catch { fail(backupError); }
  const config = route.graph.nodes[0].materials;
  const validAmount = value => (typeof value === 'number' || typeof value === 'string' && /^\d+(?:\.\d+)?\/\d+$/.test(value)) && validExactQuantity(value);
  if (route.product_coefficient == null || !config?.length || !review || !isId(review.through_id) ||
      !isId(review.reported_runs) || !validAmount(review.runs) || !Array.isArray(review.materials) || review.materials.length !== config.length ||
      typeof review.by !== 'string' || !review.by.trim() || !Number.isFinite(Date.parse(review.at))) fail(backupError);
  const covered = route.reports.filter(r => r.id <= review.through_id);
  if (!covered.some(r => r.id === review.through_id) ||
      covered.reduce((sum, r) => sum + (r.status === 'active' ? r.quantity : 0), 0) !== review.reported_runs) fail(backupError);
  review.materials.forEach((row, index) => {
    const material = config[index];
    if (!row || row.product_id !== material.product_id ||
        ![row.quantity, row.basis_quantity, row.prior_quantity].every(validAmount) ||
        exactSubtract(row.quantity, exactMultiply(material.quantity, review.runs)) !== (row.adjustment ?? 0) ||
        ![row.cost_cents, row.prior_cost_cents, row.basis_cost_cents].every(validCost) ||
        exactCompare(exactSubtract(row.quantity, row.prior_quantity), row.basis_quantity) > 0) fail(backupError);
    const expected = reviewedMaterial(row.product_id, row.quantity,
      { quantity: row.prior_quantity, cost_cents: row.prior_cost_cents },
      { quantity: row.basis_quantity, cost_cents: row.basis_cost_cents });
    if (row.cost_cents !== expected.cost_cents || row.basis_quantity !== expected.basis_quantity ||
        row.basis_cost_cents !== expected.basis_cost_cents) fail(backupError);
  });
}

export function validatePostMaterialGraph(graph, post, products, warehouseId, items, { allowUnconfigured = false } = {}) {
  validatePostMaterialBasis(graph, post, products, warehouseId);
  for (const node of graph.nodes) for (const row of checkedMaterials(node.materials, post, backupError, allowUnconfigured)) {
    if (Object.keys(row).length !== (row.quantity === undefined ? 6 : 7) || products.get(row.product_id)?.warehouse_id !== warehouseId ||
        ![0,1].includes(row.unit_round_up) || row.quantity !== undefined && row.unit_round_up && !Number.isInteger(row.quantity) ||
        ['name', 'barcode', 'specification', 'unit'].some(key => typeof row[key] !== 'string' ||
          row[key].length > (key === 'specification' ? 500 : 100) || key !== 'specification' && !row[key].trim()))
      fail(backupError);
    if (items) {
      const item = items.get(row.product_id);
      if (!item || item.unit !== row.unit || item.unit_round_up !== row.unit_round_up ||
          item.base_quantity === 0 && identity.some(key => item[key] !== row[key])) fail(backupError);
    }
  }
}

export function validatePostMaterialBasis(graph, post, products, warehouseId) {
  const basis = graph.post_processing_materials_per_unit;
  if (basis === undefined) return;
  const fixed = graph.nodes[0].materials ?? [];
  if (!post || !Array.isArray(basis) || !basis.length || basis.length !== fixed.length ||
      new Set(basis.map(row => row?.product_id)).size !== basis.length) fail(backupError);
  for (const row of basis) {
    const material = fixed.find(material => material.product_id === row?.product_id);
    if (!material || Object.keys(row).length !== 8 || typeof row.quantity_fraction !== 'string' ||
        identity.some(key => row[key] !== material[key]) || products.get(row.product_id)?.warehouse_id !== warehouseId) fail(backupError);
    validateBomQuantity(row.quantity, row.quantity_fraction);
  }
  postProcessingMaterialRate(basis, fixed);
}

export function validatePostMaterialReport(report, node, post) {
  const rows = parseReportMaterials(report.post_materials);
  const config = post ? node.materials ?? [] : [];
  if (rows.length !== config.length) fail(backupError);
  rows.forEach((row, index) => {
    const material = config[index];
    if (!row || Object.keys(row).length !== 6 || row.product_id !== material.product_id ||
        !validQuantity(row.quantity, true) || row.quantity !== exactMultiply(report.quantity, material.quantity) ||
        !validCost(row.cost_cents) || !validCost(row.basis_cost_cents) || typeof row.basis_quantity_fraction !== 'string' ||
        typeof row.basis_quantity !== 'number') fail(backupError);
    const basis = exactQuantity(row, 'basis_quantity');
    if (!validExactQuantity(basis, true) || quantityFields(basis).quantity !== row.basis_quantity ||
        exactCompare(row.quantity, basis) > 0 || allocate(row.basis_cost_cents, row.quantity, basis) !== row.cost_cents)
      fail(backupError);
  });
  sumPostMaterialCosts(rows);
}
