import { productionFlowProgress, productionFlowView } from '../shared/production-flow.js';
import { registrationIssueState, registrationRequirements, resolveRegistrationStockInputs } from '../shared/production-registration-issues.js';
import { operationInput } from './process-routes.js';
import { productionPostProcessingTable } from './post-processing-tables.js';
import { createOperationAcceptanceService, assertOperationAcceptancePermission, operationAcceptanceNode, saveOperationAcceptance } from './operation-acceptance.js';
import { positionAuthorization } from './positions.js';
import { productionAssignments, isProductionAssignee } from '../shared/production-assignment.js';
import { assertOutputOpen, assertPostProcessingLimits, reopenAfterRootOutputVoid } from './post-processing.js';
import { productionOperationTables, captureProductionRoutes, capturePostProcessingOperations, readProductionRoutes, readPostMaterialUsage, installProductionOperations, recordOperationOutput, voidOperationOutput, assertOperationsFinished, deleteProductionOperations } from './process-routes.js';
import { postMaterialPlanByProduct, sumPostMaterialCosts } from './post-processing-materials.js';
import { requestLanguage } from './i18n.js';
import { productionRegistrationGroup, isGroupProductionWorker, assertProductionReader, assertProductionOrderAccess, productionWorkerProjection } from './production-access.js';
import { rebuildTable } from './table-migration.js';
import { BOM_NODE_COLUMNS, validateSnapshotNodes, validateExpansionScraps, calculateBomNodes } from '../shared/bom-expansion.js';
import { nextDailyDocumentNumber } from './document-numbers.js';
import { getBom, listBoms, calculateBom, withCurrentProductionTypes } from './bom.js';
import { operationRequest, saveOperationRequest } from './operations.js';
import { moveInventory, allocate } from './commerce.js';
import { migrateProductionMaterials, productionMaterialTables, materialDocuments, materialBalances, installProductionMaterials, assertNoPendingMaterials, createFinishMaterialReturn } from './production-materials.js';
import { migrateProductionReceipts, productionReceiptTables, receiptDocuments, receiptQuantities, createProductionReceipt, installProductionReceipts, assertReceiptReversalPermission, voidProductionReceipt } from './production-receipts.js';
import { notifyStockChanges } from './notifications.js';
import { hasPermission } from '../shared/permissions.js';
import { validateScrapRules, validateScrapActuals, scrapExpectedQuantity } from '../shared/scrap.js';
import { validQuantity, validStoredQuantity, materialQuantity } from '../shared/quantity.js';
import { validateBomLossRate, validateBomLossMethod } from '../shared/bom.js';
import { canEditProductionPlan, validateProductionPlan, validateProductionCompletion, productionItemQuantity, productionNetPlannedItems, productionMaterialAnalysis, validProductionDeliveryDate, resolveCustomerPartNumber } from '../shared/production.js';
import { productionBatchSummary } from '../shared/production-batches.js';
import { productionRegistrationUrl } from '../shared/production-link.js';
import { renderProductionPdf } from './production-pdf.js';
import { migrateProductionStages, productionStageTables, saveProductionStages, readProductionStages, populateStageBalances, installProductionStages, assertStagesFinished, deleteProductionStages, deriveProductionStages } from './production-stages.js';
import { exactQuantity, exactAdd, exactSubtract, exactCompare, exactNumber, quantityFields, parseProductionQuantity as parseExactQuantity, validExactQuantity } from '../shared/exact-quantity.js';
import { saveExactQuantity, migrateExactQuantities } from './exact-quantity.js';
import { productionRounding, finalizeProductionQuantities, reopenProductionQuantities } from './production-rounding.js';
import { reviewProductionConsumption } from './production-review.js';

export const productionBatchTables = ['production_batches', 'production_batch_items', 'production_batch_scraps'];
export const productionTables = ['production_quantity_rounding', 'production_orders', 'production_items', 'production_scraps', 'production_bom_nodes', ...productionBatchTables, ...productionMaterialTables, ...productionReceiptTables, ...productionStageTables, ...productionOperationTables];
const fail = (message, status = 400) => { throw Object.assign(new Error(message), { status }); };
const isId = id => Number.isSafeInteger(id) && id > 0;
const pattern = value => `%${value.replace(/[\\%_]/g, c => `\\${c}`)}%`;
const actor = req => req.operationRegistrar?.registered_by_name || req.user.name || req.user.username;
const publicProduct = p => ({ id: p.id, name: p.name, barcode: p.barcode, unit: p.unit, stock: p.stock, stock_fraction: p.stock_fraction, active: p.active });
function snapshot(db, fn) {
  if (db.isTransaction) return fn();
  db.exec('BEGIN');
  try { const result = fn(); db.exec('COMMIT'); return result; }
  catch (error) { if (db.isTransaction) db.exec('ROLLBACK'); throw error; }
}
export function productionWithoutCosts(value) {
  if (Array.isArray(value)) return value.map(productionWithoutCosts);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value)
    .filter(([key]) => ['price_table_id', 'price_table_name'].includes(key) || !/(?:^|_)(?:cost|price)(?:_|$)/.test(key)).map(([key, child]) => [key, productionWithoutCosts(child)]));
  return value;
}

export function nextProductionOrderNumber(db, at = new Date().toISOString()) {
  return nextDailyDocumentNumber(db, 'production_orders', 'SC', at);
}

export function migrateProduction(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS production_orders (
    id INTEGER PRIMARY KEY, number TEXT NOT NULL UNIQUE, warehouse_id INTEGER NOT NULL REFERENCES warehouses(id),
    bom_id INTEGER NOT NULL REFERENCES boms(id), bom_version INTEGER NOT NULL, bom_name TEXT NOT NULL,
    product_id INTEGER NOT NULL REFERENCES products(id), product_name TEXT NOT NULL, barcode TEXT NOT NULL,
    specification TEXT NOT NULL, unit TEXT NOT NULL, base_quantity REAL NOT NULL, planned_quantity REAL NOT NULL,
    completed_quantity REAL, status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','completed','void')),
    note TEXT NOT NULL DEFAULT '', total_cost_cents INTEGER, version INTEGER NOT NULL DEFAULT 1,
    created_by_name TEXT NOT NULL, updated_by_name TEXT NOT NULL, completed_by_name TEXT NOT NULL DEFAULT '',
    voided_by_name TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
    completed_at TEXT, voided_at TEXT, void_reason TEXT NOT NULL DEFAULT '');
    CREATE TABLE IF NOT EXISTS production_items (
    id INTEGER PRIMARY KEY, production_id INTEGER NOT NULL REFERENCES production_orders(id),
    product_id INTEGER NOT NULL REFERENCES products(id), name TEXT NOT NULL, barcode TEXT NOT NULL,
    specification TEXT NOT NULL, unit TEXT NOT NULL, base_quantity REAL NOT NULL, planned_quantity REAL NOT NULL,
    actual_quantity REAL, cost_cents INTEGER, note TEXT NOT NULL, position INTEGER NOT NULL,
    UNIQUE(production_id,product_id));
    CREATE TABLE IF NOT EXISTS production_scraps (
    id INTEGER PRIMARY KEY, production_id INTEGER NOT NULL REFERENCES production_orders(id),
    product_id INTEGER NOT NULL REFERENCES products(id), name TEXT NOT NULL, barcode TEXT NOT NULL,
    specification TEXT NOT NULL, unit TEXT NOT NULL, method TEXT NOT NULL,
    source_product_id INTEGER REFERENCES products(id), quantity REAL NOT NULL, quantity_fraction TEXT NOT NULL DEFAULT '',
    planned_quantity REAL NOT NULL, expected_quantity REAL, actual_quantity REAL, disposition TEXT,
    note TEXT NOT NULL DEFAULT '', position INTEGER NOT NULL, UNIQUE(production_id,product_id));
    CREATE INDEX IF NOT EXISTS production_scraps_product ON production_scraps(product_id);
    CREATE INDEX IF NOT EXISTS production_warehouse ON production_orders(warehouse_id,created_at DESC,id DESC);
    CREATE INDEX IF NOT EXISTS production_product ON production_orders(product_id);
    CREATE INDEX IF NOT EXISTS production_item_product ON production_items(product_id);
    INSERT OR IGNORE INTO app_metadata(key,value) VALUES ('production_version','0');
    UPDATE app_metadata SET value=MAX(CAST(value AS INTEGER),(SELECT COALESCE(MAX(version),0) FROM production_orders)) WHERE key='production_version';`);
  for (const column of ['assigned_groups', 'assigned_users'])
    if (!db.prepare('PRAGMA table_info(production_orders)').all().some(field => field.name === column))
      db.exec(`ALTER TABLE production_orders ADD COLUMN ${column} TEXT NOT NULL DEFAULT '[]'`);
  if (!db.prepare('PRAGMA table_info(production_items)').all().some(column => column.name === 'base_quantity_fraction'))
    db.exec("ALTER TABLE production_items ADD COLUMN base_quantity_fraction TEXT NOT NULL DEFAULT ''");
  if (!db.prepare('PRAGMA table_info(production_items)').all().some(column => column.name === 'variance_reason'))
    db.exec("ALTER TABLE production_items ADD COLUMN variance_reason TEXT NOT NULL DEFAULT ''");
  if (!db.prepare('PRAGMA table_info(production_items)').all().some(column => column.name === 'loss_rate'))
    db.exec('ALTER TABLE production_items ADD COLUMN loss_rate REAL NOT NULL DEFAULT 0 CHECK(loss_rate>=0 AND loss_rate<100)');
  if (!db.prepare('PRAGMA table_info(production_orders)').all().some(column => column.name === 'loss_method'))
    db.exec("ALTER TABLE production_orders ADD COLUMN loss_method TEXT NOT NULL DEFAULT 'internal' CHECK(loss_method IN ('internal','external'))");
  db.exec(`CREATE TABLE IF NOT EXISTS production_batches (
    id INTEGER PRIMARY KEY, production_id INTEGER NOT NULL REFERENCES production_orders(id), batch_number INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','void')), completed_quantity REAL NOT NULL,
    total_cost_cents INTEGER NOT NULL, note TEXT NOT NULL DEFAULT '', created_by_name TEXT NOT NULL, created_at TEXT NOT NULL,
    voided_by_name TEXT NOT NULL DEFAULT '', voided_at TEXT, void_reason TEXT NOT NULL DEFAULT '',
    voided_with_order INTEGER NOT NULL DEFAULT 0 CHECK(voided_with_order IN (0,1)), UNIQUE(production_id,batch_number));
    CREATE TABLE IF NOT EXISTS production_batch_items (
    id INTEGER PRIMARY KEY, batch_id INTEGER NOT NULL REFERENCES production_batches(id), product_id INTEGER NOT NULL REFERENCES products(id),
    actual_quantity REAL NOT NULL, cost_cents INTEGER NOT NULL, variance_reason TEXT NOT NULL DEFAULT '', UNIQUE(batch_id,product_id));
    CREATE TABLE IF NOT EXISTS production_batch_scraps (
    id INTEGER PRIMARY KEY, batch_id INTEGER NOT NULL REFERENCES production_batches(id), product_id INTEGER NOT NULL REFERENCES products(id),
    expected_quantity REAL NOT NULL, actual_quantity REAL NOT NULL, disposition TEXT NOT NULL CHECK(disposition IN ('stock','discard')),
    UNIQUE(batch_id,product_id));
    CREATE INDEX IF NOT EXISTS production_batch_order ON production_batches(production_id,id);
    CREATE INDEX IF NOT EXISTS production_batch_item_product ON production_batch_items(product_id);
    CREATE INDEX IF NOT EXISTS production_batch_scrap_product ON production_batch_scraps(product_id);`);
  if (!db.prepare('PRAGMA table_info(production_orders)').all().some(column => column.name === 'batch_tracking')) {
    db.exec('ALTER TABLE production_orders ADD COLUMN batch_tracking INTEGER NOT NULL DEFAULT 0 CHECK(batch_tracking IN (0,1))');
    db.exec('UPDATE production_orders SET batch_tracking=1 WHERE EXISTS (SELECT 1 FROM production_batches b WHERE b.production_id=production_orders.id)');
  }
  if (!db.prepare('PRAGMA table_info(production_orders)').all().some(column => column.name === 'snapshot_format'))
    db.exec('ALTER TABLE production_orders ADD COLUMN snapshot_format INTEGER NOT NULL DEFAULT 1 CHECK(snapshot_format IN (1,2))');
  if (db.prepare('PRAGMA table_info(production_items)').all().find(column => column.name === 'base_quantity').notnull)
    rebuildTable(db, 'production_items', sql => sql.replace(/\b(base_quantity|base_quantity_fraction|loss_rate) (REAL|TEXT) NOT NULL/g, '$1 $2'));
  const numeric = new Set(['bom_id','bom_version','bom_product_id','bom_base_quantity','product_id','quantity','loss_rate','child_bom_id','position','unit_round_up']);
  const columns = BOM_NODE_COLUMNS.map(key => `${key} ${numeric.has(key) ? (['quantity','loss_rate','bom_base_quantity'].includes(key) ? 'REAL' : 'INTEGER') : 'TEXT'}${key === 'child_bom_id' ? '' : ' NOT NULL'}${['bom_id','child_bom_id'].includes(key) ? ' REFERENCES boms(id)' : ['product_id','bom_product_id'].includes(key) ? ' REFERENCES products(id)' : ''}`);
  db.exec(`CREATE TABLE IF NOT EXISTS production_bom_nodes (id INTEGER PRIMARY KEY, production_id INTEGER NOT NULL REFERENCES production_orders(id), ${columns.join(',')}, UNIQUE(production_id,path));
    CREATE INDEX IF NOT EXISTS production_bom_node_product ON production_bom_nodes(product_id);
    CREATE INDEX IF NOT EXISTS production_bom_node_parent_product ON production_bom_nodes(bom_product_id);`);
  if (!db.prepare('PRAGMA table_info(production_bom_nodes)').all().some(c => c.name === 'supply_fraction'))
    db.exec("ALTER TABLE production_bom_nodes ADD COLUMN supply_fraction TEXT NOT NULL DEFAULT ''");
  if (!db.prepare('PRAGMA table_info(production_bom_nodes)').all().some(c => c.name === 'customer_part_number'))
    db.exec("ALTER TABLE production_bom_nodes ADD COLUMN customer_part_number TEXT NOT NULL DEFAULT ''");
  if (!db.prepare('PRAGMA table_info(production_bom_nodes)').all().some(c => c.name === 'unit_round_up'))
    db.exec('ALTER TABLE production_bom_nodes ADD COLUMN unit_round_up INTEGER NOT NULL DEFAULT 0 CHECK(unit_round_up IN (0,1))');
  for (const table of ['production_items', 'production_orders', 'production_scraps'])
    if (!db.prepare(`PRAGMA table_info(${table})`).all().some(c => c.name === 'unit_round_up'))
      db.exec(`ALTER TABLE ${table} ADD COLUMN unit_round_up INTEGER NOT NULL DEFAULT 0 CHECK(unit_round_up IN (0,1))`);
  if (!db.prepare('PRAGMA table_info(production_orders)').all().some(c => c.name === 'quantity_decimals'))
    db.exec('ALTER TABLE production_orders ADD COLUMN quantity_decimals INTEGER NOT NULL DEFAULT 6 CHECK(quantity_decimals IN (4,6))');
  if (!db.prepare('PRAGMA table_info(production_orders)').all().some(c => c.name === 'output_completion_confirmed'))
    db.exec('ALTER TABLE production_orders ADD COLUMN output_completion_confirmed INTEGER NOT NULL DEFAULT 0 CHECK(output_completion_confirmed IN (0,1))');
  for (const [column, definition] of [
    ['order_number', "TEXT NOT NULL DEFAULT ''"],
    ['customer_id', 'INTEGER REFERENCES contacts(id)'],
    ['customer_name', "TEXT NOT NULL DEFAULT ''"],
    ['delivery_date', "TEXT NOT NULL DEFAULT ''"],
    ['customer_part_number', "TEXT NOT NULL DEFAULT ''"],
  ]) {
    if (!db.prepare('PRAGMA table_info(production_orders)').all().some(c => c.name === column))
      db.exec(`ALTER TABLE production_orders ADD COLUMN ${column} ${definition}`);
  }
  const advance = `UPDATE app_metadata SET value=CAST(value AS INTEGER)+1 WHERE key='production_version';
    UPDATE production_orders SET version=(SELECT CAST(value AS INTEGER) FROM app_metadata WHERE key='production_version') WHERE id=NEW.id;`;
  if (!db.prepare("SELECT sql FROM sqlite_master WHERE type='trigger' AND name='production_version_update'").get()?.sql.includes('order_number'))
    db.exec('DROP TRIGGER IF EXISTS production_version_update');
  db.exec(`CREATE TRIGGER IF NOT EXISTS production_version_insert AFTER INSERT ON production_orders BEGIN ${advance} END;
    CREATE TRIGGER IF NOT EXISTS production_version_update AFTER UPDATE OF planned_quantity,note,order_number,customer_id,customer_name,delivery_date,customer_part_number,status,updated_at ON production_orders BEGIN ${advance} END;`);
  migrateProductionMaterials(db);
  migrateProductionReceipts(db);
  migrateProductionStages(db);
  migrateExactQuantities(db);
}

export function clearProduction(db) { db.exec('DELETE FROM production_quantity_rounding'); deleteProductionOperations(db); deleteProductionStages(db); db.exec('DELETE FROM production_receipt_items; DELETE FROM production_receipts; DELETE FROM production_material_issue_items; DELETE FROM production_material_issues; DELETE FROM production_material_document_items; DELETE FROM production_material_documents; DELETE FROM production_batch_scraps; DELETE FROM production_batch_items; DELETE FROM production_batches; DELETE FROM production_bom_nodes; DELETE FROM production_scraps; DELETE FROM production_items; DELETE FROM production_orders;'); }

// Preserve the legacy SQLite status constraint. A posted, open order is exposed
// as in_progress; draft without any currently posted output remains draft.
const publicStatus = order => order.status === 'draft' ? order.material_workflow ? order.material_phase : order.completed_at ? 'in_progress' : 'draft' : order.status;
const summaryBatches = order => order.batches.filter(batch => batch.status === 'active' || order.status === 'void' && batch.voided_with_order === 1);

function readBatches(db, productionId) {
  return db.prepare('SELECT * FROM production_batches WHERE production_id=? ORDER BY batch_number').all(productionId).map(batch => ({ ...batch,
    items: db.prepare('SELECT * FROM production_batch_items WHERE batch_id=? ORDER BY id').all(batch.id),
    scraps: db.prepare('SELECT * FROM production_batch_scraps WHERE batch_id=? ORDER BY id').all(batch.id),
  }));
}

function updateBatchTotals(db, order, status, owner, at) {
  const batches = readBatches(db, order.id).filter(batch => batch.status === 'active');
  const totals = productionBatchSummary(order.items, order.scraps, batches), latest = batches.at(-1);
  for (const item of totals.items) db.prepare('UPDATE production_items SET actual_quantity=?,cost_cents=?,variance_reason=? WHERE production_id=? AND product_id=?')
    .run(latest ? item.actual_quantity : null, latest ? item.cost_cents : null, item.variance_reason, order.id, item.product_id);
  for (const row of totals.scraps) db.prepare('UPDATE production_scraps SET expected_quantity=?,actual_quantity=?,disposition=? WHERE production_id=? AND product_id=?')
    .run(latest ? row.expected_quantity : null, latest ? row.actual_quantity : null, row.disposition, order.id, row.product_id);
  db.prepare('UPDATE production_orders SET batch_tracking=1,status=?,completed_quantity=?,total_cost_cents=?,completed_by_name=?,completed_at=?,updated_by_name=?,updated_at=? WHERE id=?')
    .run(status, latest ? totals.completed_quantity : null, latest ? totals.total_cost_cents : null, latest?.created_by_name ?? '', latest?.created_at ?? null, owner, at, order.id);
  if (latest) {
    saveExactQuantity(db, 'production_orders', order.id, 'completed_quantity', exactQuantity(totals, 'completed_quantity'));
    for (const item of totals.items) {
      const row = db.prepare('SELECT id FROM production_items WHERE production_id=? AND product_id=?').get(order.id, item.product_id);
      saveExactQuantity(db, 'production_items', row.id, 'actual_quantity', exactQuantity(item, 'actual_quantity'));
    }
    for (const item of totals.scraps) {
      const row = db.prepare('SELECT id FROM production_scraps WHERE production_id=? AND product_id=?').get(order.id, item.product_id);
      for (const key of ['actual_quantity', 'expected_quantity']) saveExactQuantity(db, 'production_scraps', row.id, key, exactQuantity(item, key));
    }
  } else {
    db.prepare("UPDATE production_orders SET completed_quantity_fraction='' WHERE id=?").run(order.id);
    db.prepare("UPDATE production_items SET actual_quantity_fraction='' WHERE production_id=?").run(order.id);
    db.prepare("UPDATE production_scraps SET actual_quantity_fraction='',expected_quantity_fraction='' WHERE production_id=?").run(order.id);
  }
}

export function listProductionOrders(db, warehouseId, query = {}, costs = false, user) {
  assertProductionReader(user);
  const { q = '', status = 'all', offset = '0', limit = '30' } = query;
  if (typeof q !== 'string' || q.length > 100 || !['all', 'draft', 'awaiting_materials', 'in_progress', 'pending_receipt', 'completed', 'void'].includes(status) ||
      typeof offset !== 'string' || !/^\d+$/.test(offset) || !Number.isSafeInteger(Number(offset)) ||
      typeof limit !== 'string' || !/^\d+$/.test(limit) || Number(limit) < 1 || Number(limit) > 100)
    fail('生产单筛选或分页参数无效。');
  return snapshot(db, () => {
    const clauses = ['warehouse_id=?'], params = [warehouseId];
    if (isGroupProductionWorker(user)) {
      clauses.push(`(production_group_id=? OR EXISTS (SELECT 1 FROM json_each(assigned_groups) WHERE json_extract(value,'$.id')=?) OR EXISTS (SELECT 1 FROM json_each(assigned_users) WHERE json_extract(value,'$.id')=?))`);
      params.push(user.production_group_id ?? null, user.production_group_id ?? null, user.id ?? null);
    }
    if (status === 'in_progress') clauses.push("status='draft' AND ((material_workflow=1 AND material_phase='in_progress') OR (material_workflow=0 AND completed_at IS NOT NULL))");
    else if (status === 'draft') clauses.push("status='draft' AND ((material_workflow=1 AND material_phase='draft') OR (material_workflow=0 AND completed_at IS NULL))");
    else if (status === 'awaiting_materials') clauses.push("status='draft' AND material_workflow=1 AND material_phase='awaiting_materials'");
    else if (status === 'pending_receipt') clauses.push("(status!='void' AND EXISTS (SELECT 1 FROM production_batches b JOIN production_receipts r ON r.batch_id=b.id WHERE b.production_id=production_orders.id AND b.status='active' AND r.status='pending') OR status!='void' AND EXISTS (SELECT 1 FROM production_stage_receipts r WHERE r.production_id=production_orders.id AND r.status='pending'))");
    else if (status !== 'all') { clauses.push('status=?'); params.push(status); }
    if (q.trim()) {
      clauses.push("(number LIKE ? ESCAPE '\\' OR product_name LIKE ? ESCAPE '\\' OR barcode LIKE ? ESCAPE '\\' OR bom_name LIKE ? ESCAPE '\\' OR order_number LIKE ? ESCAPE '\\' OR customer_name LIKE ? ESCAPE '\\' OR customer_part_number LIKE ? ESCAPE '\\' OR EXISTS (SELECT 1 FROM production_stages s WHERE s.production_id=production_orders.id AND s.customer_part_number LIKE ? ESCAPE '\\'))");
      params.push(...Array(8).fill(pattern(q.trim())));
    }
    const where = clauses.join(' AND '), total = db.prepare(`SELECT COUNT(*) AS n FROM production_orders WHERE ${where}`).get(...params).n;
    const orders = db.prepare(`SELECT * FROM production_orders WHERE ${where} ORDER BY created_at DESC,id DESC LIMIT ? OFFSET ?`).all(...params, Number(limit), Number(offset));
    const result = { orders: orders.map(order => ({ ...order, ...productionAssignments(order), ...receiptQuantities(db, order), status: publicStatus(order) })), total, has_more: Number(offset) + orders.length < total, next_offset: Number(offset) + orders.length };
    return isGroupProductionWorker(user) ? productionWorkerProjection(result) : costs ? result : productionWithoutCosts(result);
  });
}

function editableRegistrationRuns(order, row) {
  return order.status === 'in_progress' && row.status === 'pending' && row.acceptance_id == null &&
    row.endpoint === 'operations/report' && order.operation_routes.some(route => route.path === row.path && route.product_coefficient != null);
}

function editableRegistrationInputs(order, row, input, orderItems, readStockProduct) {
  if (row.kind !== 'settlement' || row.endpoint === 'operations/report') return [];
  const staged = row.endpoint === 'stages/complete';
  const parts = staged && input.auto_overflow ? input.allocations : [input];
  return parts.flatMap((part, partIndex) => {
    const stage = staged ? order.stages?.find(stage => stage.path === part.path) : undefined;
    const producedInputs = new Map(stage?.items.filter(item => item.usage_mode === 'explode').map(item => [item.product_id, item]));
    return (part.items || []).map((item, itemIndex) => {
      const source = staged ? stage?.items.find(entry => entry.path === item.path) : orderItems.get(item.product_id);
      const entry = { part_index: partIndex, item_index: itemIndex, name: source?.name || '', unit: source?.unit || '',
        path: item.path || '', quantity: item.quantity, variance_reason: item.variance_reason || '' };
      if (!source || row.status !== 'pending') return entry;
      const { product_id, barcode, unit } = source;
      const product = readStockProduct(product_id);
      const produced = producedInputs.get(product_id);
      return { ...entry, product_id, barcode, stage_path: stage?.path, source: source.usage_mode === 'explode' ? 'production' : 'stock',
        stock: product?.unit === unit ? exactQuantity(product, 'stock') : null,
        self_produced_available: produced ? exactQuantity(produced, 'available_quantity') : null,
        issued_available: order.material_workflow ? exactQuantity(orderItems.get(product_id), 'available_quantity') : null };
    });
  });
}

export function getProductionOrder(db, warehouseId, id, costs = false, user) {
  assertProductionReader(user);
  if (!isId(id)) fail('生产单编号无效。');
  return snapshot(db, () => {
    const order = db.prepare('SELECT * FROM production_orders WHERE id=? AND warehouse_id=?').get(id, warehouseId);
    if (!order) fail('生产单不存在或不属于当前仓库。', 404);
    Object.assign(order, productionAssignments(order));
    assertProductionOrderAccess(user, order);
    const rootProduct = db.prepare('SELECT * FROM products WHERE id=?').get(order.product_id);
    order.product = publicProduct(rootProduct);
    order.product_customer_part_numbers = JSON.parse(rootProduct.customer_part_numbers || '[]');
    order.items = db.prepare('SELECT * FROM production_items WHERE production_id=? ORDER BY position,id').all(id).map(item => ({
      ...item, is_supplemental: item.base_quantity === 0, product: publicProduct(db.prepare('SELECT * FROM products WHERE id=?').get(item.product_id)),
    }));
    order.scraps = db.prepare('SELECT * FROM production_scraps WHERE production_id=? ORDER BY position,id').all(id).map(row => ({
      ...row, product: publicProduct(db.prepare('SELECT * FROM products WHERE id=?').get(row.product_id)),
    }));
    order.nodes = withCurrentProductionTypes(db, warehouseId, db.prepare('SELECT * FROM production_bom_nodes WHERE production_id=? ORDER BY position').all(id));
    order.batches = readBatches(db, id);
    order.receipt_documents = receiptDocuments(db, id, warehouseId);
    Object.assign(order, receiptQuantities(db, order));
    order.batches = order.batches.map(batch => {
      const doc = order.receipt_documents.find(doc => doc.batch_id === batch.id);
      return {...batch, receipt_status: doc?.status ?? (batch.status === 'void' ? 'void' : 'confirmed'), ...(doc ? {receipt_id: doc.id} : {})};
    });
    order.material_documents = materialDocuments(db, id, warehouseId);
    readProductionStages(db, order);
    readProductionRoutes(db, order);
    const registrations = db.prepare("SELECT * FROM production_operation_registrations WHERE production_id=? ORDER BY (status='pending') DESC,id DESC LIMIT 100").all(order.id);
    order.quantity_rounding = productionRounding(db, order.id);
    if (order.material_workflow) order.items = materialBalances(order, readPostMaterialUsage(db, order.id), postMaterialPlanByProduct(order.operation_routes));
    order.items = productionNetPlannedItems(order);
    order.post_processing_material_cost_cents = sumPostMaterialCosts(order.items.map(item => ({ cost_cents: item.post_processing_consumed_cost_cents ?? 0 })));
    Object.assign(order, quantityFields(exactAdd(exactQuantity(order, 'completed_quantity'), order.quantity_rounding.filter(row => row.kind === 'product').reduce((sum, row) => exactAdd(sum, exactQuantity(row)), 0)), 'settled_completed_quantity'));
    order.settled_total_cost_cents = (order.total_cost_cents || 0) + order.quantity_rounding.filter(row => row.kind === 'material').reduce((sum, row) => sum + row.cost_cents, 0);
    order.total_consumed_cost_cents = order.items.reduce((sum, item) => sum + (item.consumed_cost_cents || 0), 0);
    if (!Number.isSafeInteger(order.total_consumed_cost_cents)) fail('生产材料成本超出范围。');
    delete order.stage_direct_batches;
    const counted = summaryBatches(order);
    if (order.batches.length) {
      const totals = productionBatchSummary(order.items, order.scraps, counted);
      order.scraps = order.scraps.map(row => ({ ...row, ...quantityFields(exactQuantity(totals.scraps.find(item => item.product_id === row.product_id), 'stock_quantity'), 'stock_quantity'),
        ...quantityFields(exactQuantity(totals.scraps.find(item => item.product_id === row.product_id), 'discard_quantity'), 'discard_quantity') }));
      order.items = order.items.map(item => ({ ...item, variance_reasons: counted.map(batch => ({ batch_number: batch.batch_number,
        reason: batch.items.find(row => row.product_id === item.product_id).variance_reason })).filter(row => row.reason) }));
    }
    order.batches = order.batches.map(batch => ({ ...batch,
      items: batch.items.map(row => { const item = order.items.find(item => item.product_id === row.product_id); return { ...item, ...row,
        ...productionMaterialAnalysis(item, exactQuantity(batch,'completed_quantity'), order.base_quantity, exactQuantity(row,'actual_quantity'), order.loss_method, order.snapshot_format === 2 ? order.nodes : undefined, order.quantity_decimals), variance_reasons: undefined }; }),
      scraps: batch.scraps.map(row => ({ ...order.scraps.find(item => item.product_id === row.product_id), ...row, stock_quantity: undefined, discard_quantity: undefined })),
    }));
    order.status = publicStatus(order);
    order.batch_count = order.batches.filter(batch => batch.status === 'active').length;
    order.items = order.items.map(item => ({ ...item, ...(order.completed_at
      ? productionMaterialAnalysis(item, exactQuantity(order,'completed_quantity'), order.base_quantity, exactQuantity(item,'actual_quantity'), order.loss_method, order.snapshot_format === 2 ? order.nodes : undefined, order.quantity_decimals)
      : { standard_quantity: null, variance_quantity: null, variance_rate: null, analysis_error: '' }) }));
    populateStageBalances(order);
    const registrationState = registrationIssueState(order, registrations);
    order.registration_issues = registrationState.issues;
    order.pending_registration_count = registrations.filter(row => row.status === 'pending').length;
    order.registration_counts = db.prepare(`SELECT path, COUNT(*) AS total, SUM(status='pending') AS pending
      FROM production_operation_registrations WHERE production_id=? GROUP BY path`).all(order.id);
    const orderItems = new Map(order.items.map(item => [item.product_id, item]));
    const stockProducts = new Map(order.items.map(item => [item.product_id, item.product]));
    const readStockProduct = productId => {
      if (!stockProducts.has(productId)) stockProducts.set(productId,
        db.prepare('SELECT unit, stock, stock_fraction FROM products WHERE warehouse_id=? AND id=?').get(warehouseId, productId));
      return stockProducts.get(productId);
    };
    order.operation_registrations = registrationState.rows.sort((a,b)=>Number(b.status==='pending')-Number(a.status==='pending')||b.id-a.id).map(({body,...row}) => {
      const input = JSON.parse(body);
      const actual_inputs=registrationRequirements(order,input,row.endpoint).filter(item=>['material','semi'].includes(item.kind)).map(({key,kind,name,unit,path,quantity})=>({key,kind,name,unit,path,...quantityFields(quantity)}));
      const editable_inputs = editableRegistrationInputs(order, row, input, orderItems, readStockProduct);
      return {...row, actual_inputs, editable_inputs, editable_runs: editableRegistrationRuns(order, row),
        run_adjustments: input.run_adjustments || [], input_adjustments:input.input_adjustments||[], initial_issues:JSON.parse(row.initial_issues), quantity:input.quantity??input.completed_quantity, note:input.note||''};
    });
    order.flow_progress = productionFlowProgress(order, registrations);
    order.captured_at = new Date().toISOString();
    return isGroupProductionWorker(user) ? productionWorkerProjection(order) : costs ? order : productionWithoutCosts(order);
  });
}

function productCustomerPartsById(db, warehouseId, productIds) {
  const ids = [...new Set(productIds.filter(isId))];
  if (!ids.length) return new Map();
  return new Map(db.prepare(`SELECT id,customer_part_numbers FROM products WHERE warehouse_id=? AND id IN (${ids.map(() => '?').join(',')})`)
    .all(warehouseId, ...ids).map(row => [row.id, JSON.parse(row.customer_part_numbers || '[]')]));
}

function prepareProduction(db, req) {
  if (!isId(req.body.bom_id) || !isId(req.body.bom_version)) fail('请选择BOM并核对版本。');
  const product = db.prepare('SELECT p.unit_round_up FROM boms b JOIN products p ON p.id=b.product_id WHERE b.id=? AND b.warehouse_id=?').get(req.body.bom_id, req.warehouse.id);
  if (validQuantity(req.body.planned_quantity, true)) req.body.planned_quantity = materialQuantity(req.body.planned_quantity, product);
  return snapshot(db, () => {
    const plan = calculateBom(db, req.warehouse, req.body.bom_id, req.body.planned_quantity, req.body.bom_version, req.body.schema_version, req.body.supply_choices,
      { inheritPostProcessing: req.body.post_processing_table_id === undefined });
    const partsById = productCustomerPartsById(db, req.warehouse.id, [
      plan.product.id,
      ...(plan.supplies || []).map(row => row.product_id),
      ...(plan.nodes || []).map(node => node.product_id),
    ]);
    return {
      ...plan,
      product: { ...plan.product, customer_part_numbers: partsById.get(plan.product.id) || [] },
      ...(plan.supplies ? { supplies: plan.supplies.map(row => ({ ...row, customer_part_numbers: partsById.get(row.product_id) || [] })) } : {}),
      nodes: (plan.nodes || []).map(node => ({ ...node, customer_part_numbers: partsById.get(node.product_id) || [] })),
    };
  });
}

export function installProduction(app, db, options = {}) {
  const acceptances=createOperationAcceptanceService(db,options);
  const registrationHandlers=new Map();
  const route = (fn, write = false, authorize, registrationType) => {
    if(registrationType) registrationHandlers.set(registrationType,fn);
    return async (req, res) => {
      let prepared=null;
      try {
        // Every production operation rechecks current access before idempotent replay.
        const path = req.path.toLowerCase().replace(/\/+$/, '');
        const operationPrices = /^\/api\/production-orders\/\d+\/operation-prices$/.test(path) && ['GET','HEAD'].includes(req.method);
        const syncPrices = /^\/api\/production-orders\/\d+\/sync-operation-prices$/.test(path) && req.method === 'POST';
        if ((operationPrices || syncPrices) && !hasPermission(req.user, 'bom')) fail('需要工艺路线权限。', 403);
        if (path.startsWith('/api/production-orders')) {
          const read = ['GET','HEAD'].includes(req.method) && /^\/api\/production-orders(?:\/\d+(?:\/stages\/batches|\/operation-workers|\/operations\/(?:reports|acceptance-template|acceptances\/\d+))?)?$/.test(path);
          const operationReport = req.method === 'POST' && /^\/api\/production-orders\/\d+\/operations\/report$/.test(path);
          const registrationAction = req.method === 'POST' && /^\/api\/production-orders\/\d+\/operations\/registrations\/\d+\/(?:approve|cancel|inputs|runs)$/.test(path);
          const register = operationReport || req.method === 'POST' && /^\/api\/production-orders\/\d+\/(?:stages\/)?complete$/.test(path);
          if (!hasPermission(req.user, 'production')) {
            if (!isGroupProductionWorker(req.user) || (!read && !register && !registrationAction && !operationPrices && !syncPrices)) fail('需要生产管理权限。', 403);
            if (req.params.id) {
              const order = db.prepare('SELECT * FROM production_orders WHERE id=? AND warehouse_id=?').get(Number(req.params.id), req.warehouse.id);
              if (!order) fail('生产单不存在或不属于当前仓库。', 404);
              assertProductionOrderAccess(req.user, order);
            }
            if (register && !operationReport && req.body.finish_order !== false) fail('生产登记必须保留生产单，不能结束生产。', 403);
          }
        }
        if (write && req.params.id && path.startsWith('/api/production-orders/')) {
          const stored = db.prepare('SELECT stage_workflow,warehouse_id FROM production_orders WHERE id=?').get(Number(req.params.id));
          if (stored?.warehouse_id === req.warehouse.id && stored.stage_workflow && req.body.stage_schema_version !== 1) fail('此生产单使用分层生产，请刷新页面后操作。', 409);
        }
        if (authorize) authorize(req);
        const registration = write && /\/(?:operations\/report|(?:stages\/)?complete)$/.test(path);
        const supplied = value => value !== undefined && (!Array.isArray(value) || value.length !== 0);
        if (write && path.startsWith('/api/production-orders') && supplied(req.body.additional_operations)) fail('附加工序功能已移除。');
        if (registration && supplied(req.body.material_items)) fail('工序报工不支持独立材料耗用。');
        const deferred = registration && operationAcceptanceNode(db,req)?.acceptance_template_id && req.body.operation_acceptance === undefined;
        if(registration) {
          if(!deferred) assertOperationAcceptancePermission(db,req);
          const previous=operationRequest(db,req);
          if(!previous.previous) {
            const order=db.prepare('SELECT * FROM production_orders WHERE id=? AND warehouse_id=?').get(Number(req.params.id),req.warehouse.id);
            if(!order) fail('生产单不存在或不属于当前仓库。',404);
            assertProductionOrderAccess(req.user,order);
            if(order.version!==req.body.version) fail('生产单已变化，请刷新后核对。',409);
            prepared=deferred ? null : await acceptances.prepare(req);
            req.operationAcceptance=prepared;
            // Storage I/O must happen outside the SQLite transaction. Recheck the
            // session and assignment after it, before the normal transaction checks.
            if(options.sessionUser) {
              const fresh=options.sessionUser(req);
              if(!fresh) fail('登录已失效，请重新登录。',401);
              req.user=fresh;
            }
            assertProductionOrderAccess(req.user,db.prepare('SELECT * FROM production_orders WHERE id=? AND warehouse_id=?').get(Number(req.params.id),req.warehouse.id)||{});
            if(!deferred) assertOperationAcceptancePermission(db,req);
            if(!hasPermission(req.user,'production') && !path.endsWith('/operations/report') && req.body.finish_order!==false) fail('生产登记必须保留生产单，不能结束生产。',403);
            if(!hasPermission(req.user,'production') && req.body.worker_id != null && req.body.worker_id!==req.user.id) fail('仅可登记本人作业。',403);
          }
        }
        if (/\/operations\/registrations\/\d+\/approve$/.test(path)) {
          const approving=registrationRow(req);
          const previous=operationRequest(db,req).previous;
          const permission=approving.kind==='settlement'||approving.acceptance_id!==null?'production':'operation_accept';
          const canReplayInspection=previous&&approving.kind==='acceptance'&&hasPermission(req.user,'operation_accept');
          if(!hasPermission(req.user,permission)&&!canReplayInspection) fail(permission==='production'?'需要生产管理权限。':'需要工序验收权限。',403);
          if(!previous) {
            const order=current(req); version(req,order);
            const row=registrationRow(req);
            if(row.status!=='pending') fail('此登记已经处理，请刷新后核对。',409);
            const inspection={...req,body:{...JSON.parse(row.body),operation_acceptance:req.body.operation_acceptance}};
            prepared=row.kind==='settlement'||row.acceptance_id!==null?null:await acceptances.prepare(inspection);
            req.operationAcceptance=prepared;
            if(options.sessionUser) {const fresh=options.sessionUser(req);if(!fresh) fail('登录已失效，请重新登录。',401);req.user=fresh;}
            assertProductionOrderAccess(req.user,db.prepare('SELECT * FROM production_orders WHERE id=? AND warehouse_id=?').get(Number(req.params.id),req.warehouse.id)||{});
            if(!hasPermission(req.user,permission)) fail(permission==='production'?'需要生产管理权限。':'需要工序验收权限。',403);
            if(!hasPermission(req.user,'production')&&row.endpoint!=='operations/report'&&JSON.parse(row.body).finish_order!==false) fail('生产登记必须保留生产单，不能结束生产。',403);
          }
        }
        if (write) db.exec('BEGIN IMMEDIATE');
        const request = write ? operationRequest(db, req) : null;
        const result = request?.previous || (registration ? register(req,fn,path,deferred) : write ? fn(req) : await fn(req));
        if (write) { if (!request.previous) saveOperationRequest(db, request, result); db.exec('COMMIT'); }
        // This endpoint returns only the authorized operation price list, never inventory costs.
        res.json(operationPrices ? result : isGroupProductionWorker(req.user) ? productionWorkerProjection(result) : hasPermission(req.user, 'finance') ? result : productionWithoutCosts(result));
      } catch (error) {
        if (write && db.isTransaction) db.exec('ROLLBACK');
        res.status(error.status || 400).json({ error: error.message });
      } finally {
        if(prepared && (!prepared.id || !db.prepare('SELECT 1 FROM quality_acceptances WHERE id=? AND file_id IN (SELECT id FROM quality_template_files WHERE object_key=?)').get(prepared.id,prepared.key))) await prepared.cleanup();
      }
    };
  };
  const productionGroup = id => {
    if (id === undefined || id === null) return null;
    if (!isId(id)) fail('请选择有效生产组。');
    const group = db.prepare('SELECT id,name FROM production_groups WHERE id=?').get(id);
    if (!group) fail('生产组不存在。', 404);
    return group;
  };
  const assignmentTargets = (body, previous = {}) => {
    const ids = (value, label) => {
      if (!Array.isArray(value) || value.length > 200 || value.some(id => !isId(id)) || new Set(value).size !== value.length)
        fail(label);
      return value;
    };
    const groups = ids(body.production_group_ids === undefined ? (body.production_group_id == null ? [] : [body.production_group_id]) : body.production_group_ids, '请选择有效且不重复的生产组。').map(productionGroup);
    const people = ids(body.user_ids === undefined ? [] : body.user_ids, '请选择有效且不重复的生产人员。');
    const eligible = new Map((people.length ? assignmentUsers() : []).map(user => [user.id, user]));
    const users = people.map(id => {
      const user = eligible.get(id);
      if (!user) {
        const existing = previous.assigned_users?.find(user => user.id === id);
        if (existing) return existing;
        fail('生产人员不存在、已停用或没有生产权限。');
      }
      return { id: user.id, name: user.name || user.username };
    });
    return { assigned_groups: groups, assigned_users: users };
  };
  const assignmentUsers = () => db.prepare('SELECT id,name,username,role FROM users WHERE active=1 ORDER BY id').all()
    .filter(user => { const value = { ...user, ...positionAuthorization(db,user) }; return hasPermission(value, 'production') || hasPermission(value, 'production_register'); });
  const saveAssignments = (id, targets) => {
    const group = targets.assigned_groups[0];
    db.prepare('UPDATE production_orders SET production_group_id=?,production_group_name=?,assigned_groups=?,assigned_users=? WHERE id=?')
      .run(group?.id ?? null, group?.name ?? '', JSON.stringify(targets.assigned_groups), JSON.stringify(targets.assigned_users), id);
  };
  const current = req => getProductionOrder(db, req.warehouse.id, Number(req.params.id), true);
  const version = (req, order) => {
    if (order.stage_workflow && req.body.stage_schema_version !== 1) fail('此生产单使用分层生产，请刷新页面后操作。', 409);
    if (order.snapshot_format === 2 && req.body.schema_version !== 2) fail('此生产单使用多层配方，请刷新页面后操作。', 409);
    if (!isId(req.body.version) || req.body.version !== order.version) fail('生产单已变化，请重新读取后核对。当前填写内容已保留。', 409);
  };
  const stockBefore = order => [order.product_id, ...order.items.map(item => item.product_id), ...order.scraps.map(row => row.product_id)]
    .map(id => db.prepare('SELECT * FROM products WHERE id=?').get(id));
  const units = (order, active = true) => {
    for (const row of [{ ...order, name: order.product_name }, ...order.items, ...order.scraps]) {
      if (row.unit !== row.product.unit) fail(active
        ? `${row.name}单位已变化，请作废此草稿并按核对后的BOM重新建单。`
        : `${row.name}单位已变化，无法按原单位作废。请先核对物料单位和后续业务。`, 409);
      if (active && !row.product.active) fail(`${row.name}已停用，请先核对物料。`);
    }
  };
  const registrationRow=req=>{
    current(req);
    const row=db.prepare('SELECT * FROM production_operation_registrations WHERE id=? AND production_id=?').get(Number(req.params.registrationId),Number(req.params.id));
    if(!row) fail('登记记录不存在。',404);
    return row;
  };
  const pendingRows = order => db.prepare("SELECT * FROM production_operation_registrations WHERE production_id=? AND status='pending' ORDER BY id").all(order.id);
  const validateRegistration = (req, fn) => fn({...req, body:structuredClone(req.body), registrationValidation:true});
  const register = (req, fn, path, acceptancePending) => {
    validateRegistration({...req,validatingRegistration:!!acceptancePending},fn);
    if(req.body.finish_order===true && pendingRows(current(req)).length) {
      reconcileRegistrations(req);
      req.body.version=current(req).version;
    }
    const order=current(req);
    const candidate={id:1,status:'pending',body:JSON.stringify(req.body),endpoint:path.split('/').slice(4).join('/')};
    const issues=registrationIssueState(order,[candidate]).rows[0].issues;
    if (acceptancePending) return queueRegistration(req,fn,path);
    if (issues.length) {
      if (req.body.finish_order !== false && candidate.endpoint !== 'operations/report') fail('登记存在待处理问题，请先选择继续生产，结清后再结束生产单。');
      return queueRegistration(req,fn,path,operationAcceptanceNode(db,req)?.acceptance_template_id?'acceptance':'settlement');
    }
    return fn(req);
  };
  const queueRegistration=(req,fn,path,kind='acceptance')=>{
    if(db.prepare("SELECT COUNT(*) n FROM production_operation_registrations WHERE production_id=? AND status='pending'").get(Number(req.params.id)).n>=100) fail('每张生产单最多保留 100 条待处理登记，请先结算、验收或取消。');
    fn({...req,body:structuredClone(req.body),validatingRegistration:true,registrationValidation:true});
    const worker=db.prepare('SELECT id,name,username FROM users WHERE id=?').get(req.body.worker_id??req.user.id);
    if (!worker) fail('请选择有效作业员工。');
    const body={...req.body,worker_id:worker.id};
    delete body.operation_acceptance;
    delete body.run_adjustments;
    const order=current(req),existing=pendingRows(order);
    const initialIssues=registrationIssueState(order,[...existing,{id:(existing.at(-1)?.id??0)+1,status:'pending',body:JSON.stringify(body),endpoint:path.split('/').slice(4).join('/')}]).rows.at(-1).issues;
    const group=productionRegistrationGroup(req.user,order);
    let acceptanceId=null;
    if(kind==='acceptance' && req.operationAcceptance) {
      const input=operationInput(db,{...req,registrationValidation:true},order,body.path??'',body.quantity??body.completed_quantity,body.completed_quantity!==undefined);
      acceptanceId=saveOperationAcceptance(db,req,order,input);
    }
    const registrationId=Number(db.prepare(`INSERT INTO production_operation_registrations(production_id,path,node_id,endpoint,body,registered_by,registered_by_name,worker_id,worker_name,created_at,production_group_id,production_group_name,kind,initial_issues)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(Number(req.params.id),body.path??'',body.operation_node_id??'',path.split('/').slice(4).join('/'),JSON.stringify(body),req.user.id,actor(req),worker.id,worker.name||worker.username,new Date().toISOString(),group.id,group.name,kind,JSON.stringify(initialIssues)).lastInsertRowid);
    if(acceptanceId!==null) db.prepare('UPDATE production_operation_registrations SET acceptance_id=? WHERE id=?').run(acceptanceId,registrationId);
    db.prepare('UPDATE production_orders SET updated_at=?,updated_by_name=? WHERE id=?').run(new Date().toISOString(),actor(req),Number(req.params.id));
    return {...current(req),registration_status:kind==='settlement'||acceptanceId!==null?'unsettled':'pending'};
  };
  const settleRegistration = (req, row) => {
    const order=current(req);
    if(row.status!=='pending'||row.kind==='acceptance'&&row.acceptance_id===null&&!req.operationAcceptance) fail('此登记已经处理或尚未验收，请刷新后核对。',409);
    const fn=registrationHandlers.get(row.endpoint);
    if(!fn) fail('登记类型无效。');
    const originalBody=JSON.parse(row.body);
    const resolvedBody=resolveRegistrationStockInputs(order,originalBody,row.endpoint);
    const replay={...req,settledAcceptanceId:row.acceptance_id,operationRegistrar:row,body:{...resolvedBody,version:order.version}};
    validateRegistration(replay,fn);
    const issues=registrationIssueState(order,[row]).rows[0].issues;
    if(issues.length) fail(`登记仍有待处理问题：${issues.map(i=>`${i.name}缺少 ${i.missing_quantity_fraction||i.missing_quantity} ${i.unit}`).join('、')}。`,409);
    // Mark resolved before replay so completion checks cannot count this row twice.
    db.prepare("UPDATE production_operation_registrations SET status='approved',resolved_by_name=?,resolved_at=? WHERE id=?").run(actor(req),new Date().toISOString(),row.id);
    fn(replay);
    if (JSON.stringify(originalBody)!==JSON.stringify(resolvedBody)) {
      resolvedBody.stock_resolution={original_allocations:originalBody.auto_overflow?originalBody.allocations:originalBody.items, at:new Date().toISOString(), by:actor(req)};
      db.prepare('UPDATE production_operation_registrations SET body=? WHERE id=?').run(JSON.stringify(resolvedBody),row.id);
    }
    if (row.kind==='acceptance' && req.operationAcceptance) db.prepare('UPDATE production_operation_registrations SET acceptance_id=? WHERE id=?').run(req.operationAcceptance.id,row.id);
  };
  app.post('/api/production-orders/:id/operations/registrations/:registrationId/approve',route(req=>{
    const order=current(req);version(req,order);
    let row=registrationRow(req);
    if(row.kind==='acceptance' && row.acceptance_id===null) {
      const replay={...req,body:{...JSON.parse(row.body),version:order.version},registrationValidation:true};
      const fn=registrationHandlers.get(row.endpoint);
      validateRegistration({...replay,validatingRegistration:true},fn);
      const input=operationInput(db,replay,order,row.path,replay.body.quantity??replay.body.completed_quantity,row.endpoint!=='operations/report');
      const acceptanceId=saveOperationAcceptance(db,replay,order,input);
      db.prepare('UPDATE production_operation_registrations SET acceptance_id=? WHERE id=?').run(acceptanceId,row.id);
      db.prepare('UPDATE production_orders SET updated_at=?,updated_by_name=? WHERE id=?').run(new Date().toISOString(),actor(req),order.id);
      row=registrationRow(req);
      // Inspection confirms physical work even while the material ledger waits.
      if(registrationIssueState(current(req),[row]).rows[0].issues.length) return current(req);
    }
    settleRegistration(req,row);
    return current(req);
  },true));
  const reconcileRegistrations=req=>{
    let progress=true;
    const errors=new Map();
    while(progress) {
      progress=false;
      for(const row of pendingRows(current(req)).filter(r=>r.kind==='settlement'||r.acceptance_id!==null)) {
        db.exec('SAVEPOINT settle_registration');
        try {
          settleRegistration(req,row);
          db.exec('RELEASE settle_registration');
          errors.delete(row.id);progress=true;
        } catch(error) {
          db.exec('ROLLBACK TO settle_registration; RELEASE settle_registration');
          errors.set(row.id,error.message);
        }
      }
    }
    return [...errors].map(([id,error])=>({id,error}));
  };
  app.post('/api/production-orders/:id/operations/registrations/reconcile',route(req=>{
    const order=current(req);version(req,order);
    const settlement_errors=reconcileRegistrations(req);
    return {...current(req),settlement_errors};
  },true));
  const requireRegistrationEditor = req => {
    if (!hasPermission(req.user, 'production_registration_edit')) fail('需要编辑员工登记信息权限。', 403);
  };
  const saveRegistrationBody = (req, row, body) => {
    db.prepare('UPDATE production_operation_registrations SET body=? WHERE id=?').run(JSON.stringify(body), row.id);
    db.prepare('UPDATE production_orders SET updated_at=?,updated_by_name=? WHERE id=?').run(new Date().toISOString(), actor(req), row.production_id);
    return current(req);
  };
  app.post('/api/production-orders/:id/operations/registrations/:registrationId/runs', route(req => {
    const order = current(req);
    version(req, order);
    const row = registrationRow(req);
    if (!editableRegistrationRuns(order, row)) fail('只能调整尚未验收或结算的后处理登记次数。', 409);
    const body = JSON.parse(row.body);
    const previous = body.quantity;
    body.quantity = req.body.quantity;
    validateRegistration({ ...req, operationRegistrar: row, validatingRegistration: true, body: { ...body, version: order.version } },
      registrationHandlers.get(row.endpoint));
    if (body.quantity === previous) return order;
    body.run_adjustments = [...(body.run_adjustments || []), {
      at: new Date().toISOString(), by: actor(req), previous, quantity: body.quantity,
    }];
    return saveRegistrationBody(req, row, body);
  }, true, requireRegistrationEditor));
  app.post('/api/production-orders/:id/operations/registrations/:registrationId/inputs',route(req=>{
    const order=current(req); version(req,order); const row=registrationRow(req);
    if(order.status==='void'||row.status!=='pending'||row.kind!=='settlement'||row.endpoint==='operations/report') fail('只能调整待结算产出登记的用料。',409);
    const body=JSON.parse(row.body);
    const parts=body.auto_overflow&&row.endpoint==='stages/complete'?body.allocations:[body];
    const entries=parts.flatMap(part=>part.items||[]);
    if(!Array.isArray(req.body.items)||req.body.items.length!==entries.length||!entries.length) fail('请核对全部登记用料。');
    const previous=entries.map(item=>({quantity:item.quantity,variance_reason:item.variance_reason||''}));
    for(const [index,item] of entries.entries()) {
      const update=req.body.items[index];
      if(!update||typeof update.variance_reason!=='string'||update.variance_reason.length>500) fail('用料差异说明最多 500 字。');
      const quantity=parseExactQuantity(update.quantity);
      if(!validExactQuantity(quantity)) fail('用料数量无效。');
      if(exactCompare(quantity,parseExactQuantity(item.quantity))!==0&&!update.variance_reason.trim()) fail('调整用料时请填写差异原因。');
      item.quantity=update.quantity; item.variance_reason=update.variance_reason.trim();
    }
    const replay={...req,operationRegistrar:row,body:{...body,version:order.version}};
    validateRegistration(replay,registrationHandlers.get(row.endpoint));
    body.input_adjustments=[...(body.input_adjustments||[]),{at:new Date().toISOString(),by:actor(req),previous,items:entries.map(item=>({quantity:item.quantity,variance_reason:item.variance_reason||''}))}];
    return saveRegistrationBody(req, row, body);
  },true,requireRegistrationEditor));
  app.post('/api/production-orders/:id/operations/registrations/:registrationId/cancel',route(req=>{
    const order=current(req);version(req,order);const row=registrationRow(req);
    if(row.registered_by!==req.user.id&&!hasPermission(req.user,'production')&&!hasPermission(req.user,'operation_accept')) fail('仅登记人或有权限的人员可以取消登记。',403);
    if(row.status!=='pending') fail('仅验收中的登记可以取消。',409);
    db.prepare("UPDATE production_operation_registrations SET status='void',resolved_by_name=?,resolved_at=? WHERE id=?").run(actor(req),new Date().toISOString(),row.id);
    db.prepare('UPDATE production_orders SET updated_at=?,updated_by_name=? WHERE id=?').run(new Date().toISOString(),actor(req),order.id);
    return current(req);
  },true,req=>{const row=registrationRow(req);if(row.registered_by!==req.user.id&&!hasPermission(req.user,'production')&&!hasPermission(req.user,'operation_accept')) fail('无权取消此登记。',403);}));
  app.get('/api/production-orders/:id/operations/acceptances/:acceptanceId', route(req=>{current(req);return acceptances.detail(req);}));
  app.get('/api/production-orders/:id/operations/acceptance-template', route(req => { current(req); return acceptances.template(req); }));
  installProductionOperations(app, db, { route, current, version });
  installProductionMaterials(app, db, { route, current, version, units });
  installProductionReceipts(app, db, {route});
  const orderHeader = (body, previous = null) => {
    const order_number = (body.order_number ?? previous?.order_number ?? '').trim();
    const delivery_date = (body.delivery_date ?? previous?.delivery_date ?? '').trim();
    const customer_id = body.customer_id === undefined ? (previous?.customer_id ?? null) : body.customer_id;
    if (customer_id === null) return { order_number, delivery_date, customer_id: null, customer_name: '' };
    const contact = db.prepare("SELECT id,name,role,active FROM contacts WHERE id=?").get(customer_id);
    if (!contact || contact.role !== 'customer') fail('请选择有效客户。');
    if (!contact.active && contact.id !== previous?.customer_id) fail('所选客户已停用，请选择已启用的客户。');
    return { order_number, delivery_date, customer_id: contact.id, customer_name: contact.name };
  };
  app.get('/api/production-orders/assignment-options', route(() => ({
    users: assignmentUsers().map(user => ({ id: user.id, name: user.name || user.username })),
    customers: db.prepare("SELECT id,name,person,phone,active FROM contacts WHERE role='customer' ORDER BY active DESC,name,id").all(),
  })));
  app.get('/api/production-orders', route(req => listProductionOrders(db, req.warehouse.id, req.query, true, req.user)));
  app.get('/api/production-orders/boms', route(req => listBoms(db, req.warehouse.id, { ...req.query, status: 'enabled' })));
  app.post('/api/production-orders/prepare', route(req => prepareProduction(db, req)));
  app.get('/api/production-orders/:id', route(req => getProductionOrder(db, req.warehouse.id, Number(req.params.id), true, req.user)));
  app.get('/api/production-orders/:id/pdf', async (req, res) => {
    try {
      const order = getProductionOrder(db, req.warehouse.id, Number(req.params.id), false, req.user);
      const origin = req.query.origin;
      const sourceId = db.prepare("SELECT value FROM app_metadata WHERE key='instance_id'").get().value;
      const registrationUrl = productionRegistrationUrl({ origin, warehouseId: req.warehouse.id, orderId: order.id, number: order.number, sourceId });
      const allowedOrigins = new Set([`${req.protocol}://${req.get('host')}`]);
      for (const header of [req.get('Origin'), req.get('Referer')]) {
        if (header) { try { allowedOrigins.add(new URL(header).origin); } catch { /* Invalid request metadata cannot authorize another origin. */ } }
      }
      if (!allowedOrigins.has(new URL(registrationUrl).origin)) fail('生产登记地址与当前访问地址不一致。');
      const bytes = await renderProductionPdf({ order, warehouseName: req.warehouse.name, registrationUrl, language: requestLanguage(req) });
      res.set({ 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="production-${order.id}.pdf"`, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' }).send(bytes);
    } catch (error) { res.status(error.status || 400).json({ error: error.message }); }
  });
  app.post('/api/production-orders', route(req => {
    validateProductionPlan(req.body);
    const header = orderHeader(req.body);
    const targets = assignmentTargets(req.body);
    const plan = prepareProduction(db, req), bom = getBom(db, req.warehouse.id, plan.bom_id);
    if ((plan.multi_level || plan.post_processing_operations.length || req.body.supply_choices !== undefined) && req.body.structure_token !== plan.structure_token) fail('下级配方已变化或尚未预览，请重新测算后保存。当前填写内容已保留。', 409);
    const legacyPostProcessing = req.body.post_processing_table_id === undefined;
    const postOperations = legacyPostProcessing
      ? (plan.post_processing_operations.length ? plan.post_processing_operations : req.body.post_processing_operations)
      : productionPostProcessingTable(db, req.warehouse.id, req.body, bom.product_id);
    const partsById = header.customer_id ? productCustomerPartsById(db, req.warehouse.id, [bom.product_id, ...plan.nodes.map(node => node.product_id)]) : new Map();
    const rootCustomerPart = resolveCustomerPartNumber(partsById.get(bom.product_id), header.customer_id);
    const nodes = plan.nodes.map(node => ({ ...node, customer_part_number: resolveCustomerPartNumber(partsById.get(node.product_id), header.customer_id) }));
    const at = new Date().toISOString(), owner = actor(req), number = nextProductionOrderNumber(db, at);
    const id = Number(db.prepare(`INSERT INTO production_orders(number,warehouse_id,bom_id,bom_version,bom_name,
      product_id,product_name,barcode,specification,unit,base_quantity,planned_quantity,loss_method,note,
      order_number,customer_id,customer_name,delivery_date,customer_part_number,
      created_by_name,updated_by_name,created_at,updated_at,batch_tracking) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1)`)
      .run(number, req.warehouse.id, bom.id, bom.version, bom.name, bom.product_id, bom.product.name, bom.product.barcode,
        bom.product.specification, bom.base_unit, bom.base_quantity, req.body.planned_quantity, bom.loss_method, req.body.note.trim(),
        header.order_number, header.customer_id, header.customer_name, header.delivery_date, rootCustomerPart,
        owner, owner, at, at).lastInsertRowid);
    saveAssignments(id, targets);
    db.prepare('UPDATE production_orders SET material_workflow=1,quantity_decimals=4,snapshot_format=?,unit_round_up=? WHERE id=?').run(plan.multi_level ? 2 : 1, bom.product.unit_round_up, id);
    if (plan.multi_level) {
      const insertNode = db.prepare(`INSERT INTO production_bom_nodes(production_id,${BOM_NODE_COLUMNS.join(',')}) VALUES (${Array(BOM_NODE_COLUMNS.length + 1).fill('?').join(',')})`);
      for (const node of nodes) insertNode.run(id, ...BOM_NODE_COLUMNS.map(key => node[key]));
    }
    const insert = db.prepare(`INSERT INTO production_items(production_id,product_id,name,barcode,specification,unit,base_quantity,base_quantity_fraction,loss_rate,planned_quantity,note,position) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`);
    plan.rows.forEach((row, index) => insert.run(id, row.product_id, row.name, row.barcode, row.specification, row.unit, row.quantity, row.quantity_fraction, row.loss_rate, row.required, row.note, index));
    for (const row of plan.rows) db.prepare('UPDATE production_items SET unit_round_up=? WHERE production_id=? AND product_id=?').run(row.unit_round_up, id, row.product_id);
    const insertScrap = db.prepare(`INSERT INTO production_scraps(production_id,product_id,name,barcode,specification,unit,method,source_product_id,quantity,quantity_fraction,planned_quantity,note,position) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`);
    plan.scraps.forEach((row, index) => insertScrap.run(id, row.product_id, row.name, row.barcode, row.specification, row.unit, row.method, row.source_product_id, row.quantity, row.quantity_fraction, row.planned_quantity, row.note, index));
    for (const row of plan.scraps) db.prepare('UPDATE production_scraps SET unit_round_up=? WHERE production_id=? AND product_id=?').run(row.product.unit_round_up, id, row.product_id);
    if (plan.multi_level) {
      if (req.body.stage_schema_version !== 1) fail('新多层生产单使用分层生产，请刷新页面后建单。', 409);
      saveProductionStages(db, { ...db.prepare('SELECT * FROM production_orders WHERE id=?').get(id), nodes });
    }
    const order = db.prepare('SELECT * FROM production_orders WHERE id=?').get(id);
    captureProductionRoutes(db, order);
    capturePostProcessingOperations(db, order, postOperations, { bomMaterials: legacyPostProcessing && plan.post_processing_operations.length > 0, tableMaterials: !legacyPostProcessing });
    return getProductionOrder(db, req.warehouse.id, id, true);
  }, true));
  app.post('/api/production-orders/:id/assign', route(req => {
    const order = current(req); version(req, order);
    if (req.body.schema_version !== 2) fail('请刷新页面后派工。', 409);
    if (req.body.production_group_id === undefined && req.body.production_group_ids === undefined && req.body.user_ids === undefined)
      fail('请选择生产组或生产人员，或明确取消派工。');
    if (!['draft', 'awaiting_materials', 'in_progress'].includes(order.status)) fail('仅未结束的生产单可以派工。', 409);
    const before = productionAssignments(order), targets = assignmentTargets(req.body, before);
    const started = order.status !== 'draft' || order.completed_at || order.batches.length || order.material_documents.length || order.receipt_documents.length || order.operation_routes.some(route => route.report_count);
    if (started && ['assigned_groups', 'assigned_users'].some(key => before[key].some(entry => !targets[key].some(target => target.id === entry.id))))
      fail('已开始的生产单仅支持追加指派，不能移除原有生产组或人员。', 409);
    saveAssignments(order.id, targets);
    db.prepare('UPDATE production_orders SET updated_by_name=?,updated_at=? WHERE id=?').run(actor(req), new Date().toISOString(), order.id);
    const affected = Object.fromEntries(Object.keys(before).map(key => [key, [...before[key], ...targets[key]]]));
    for (const user of db.prepare('SELECT id,production_group_id FROM users').all())
      if (isProductionAssignee(user, affected)) db.prepare('UPDATE users SET permissions_version=permissions_version+1 WHERE id=?').run(user.id);
    return current(req);
  }, true));
  app.post('/api/production-orders/:id', route(req => {
    const order = current(req); version(req, order);
    if (!canEditProductionPlan(order)) fail('仅未开工、未领料的待生产单可以编辑。', 409);
    const unchanged = req.body.planned_quantity === order.planned_quantity;
    validateProductionPlan(req.body, unchanged);
    const header = orderHeader(req.body, order);
    const plannedQuantity = unchanged ? order.planned_quantity : materialQuantity(req.body.planned_quantity, order);
    if (plannedQuantity !== order.planned_quantity) {
      const standards = order.snapshot_format === 2 ? new Map(calculateBomNodes(order.nodes, plannedQuantity, order.quantity_decimals).rows.map(row => [row.product_id, row.required])) : null;
      const plannedMaterials = order.items.map(item => {
        const quantity = productionItemQuantity(item, plannedQuantity, order, standards);
        db.prepare('UPDATE production_items SET planned_quantity=? WHERE id=?').run(quantity, item.id);
        return { product_id: item.product_id, quantity };
      });
      for (const row of order.scraps) db.prepare('UPDATE production_scraps SET planned_quantity=? WHERE id=?')
        .run(scrapExpectedQuantity(row, plannedQuantity, order.base_quantity, plannedMaterials, order.quantity_decimals), row.id);
      if (order.stage_workflow) for (const stage of deriveProductionStages({ ...order, planned_quantity: plannedQuantity }))
        db.prepare('UPDATE production_stages SET planned_quantity=? WHERE production_id=? AND path=?').run(stage.planned_quantity, order.id, stage.path);
    }
    let rootCustomerPart = order.customer_part_number ?? '';
    if (req.body.customer_id !== undefined && header.customer_id !== order.customer_id) {
      const partsById = header.customer_id ? productCustomerPartsById(db, req.warehouse.id, [order.product_id, ...order.nodes.map(node => node.product_id)]) : new Map();
      rootCustomerPart = resolveCustomerPartNumber(partsById.get(order.product_id), header.customer_id);
      for (const node of order.nodes) {
        db.prepare('UPDATE production_bom_nodes SET customer_part_number=? WHERE id=?')
          .run(resolveCustomerPartNumber(partsById.get(node.product_id), header.customer_id), node.id);
      }
      if (order.stage_workflow) {
        const updatedNodes = order.nodes.map(node => ({ ...node, customer_part_number: resolveCustomerPartNumber(partsById.get(node.product_id), header.customer_id) }));
        for (const stage of deriveProductionStages({ ...order, customer_part_number: rootCustomerPart, nodes: updatedNodes }))
          db.prepare('UPDATE production_stages SET customer_part_number=? WHERE production_id=? AND path=?').run(stage.customer_part_number, order.id, stage.path);
      }
    }
    db.prepare('UPDATE production_orders SET planned_quantity=?,note=?,order_number=?,customer_id=?,customer_name=?,delivery_date=?,customer_part_number=?,updated_by_name=?,updated_at=? WHERE id=?')
      .run(plannedQuantity, req.body.note.trim(), header.order_number, header.customer_id, header.customer_name, header.delivery_date, rootCustomerPart, actor(req), new Date().toISOString(), order.id);
    return current(req);
  }, true));
  const checkOpen = (req, order) => {
    version(req, order);
    if (order.material_workflow && order.status !== 'in_progress') fail('请先开始生产并由仓库批准领料后登记。', 409);
    if (!['draft', 'in_progress'].includes(order.status)) fail('仅待生产或生产中的单据可以登记完工。', 409);
  };
  const reason = req => {
    if (typeof req.body.reason !== 'string' || !req.body.reason.trim() || req.body.reason.length > 500) fail('请填写作废原因（最多 500 字）。');
    return req.body.reason.trim();
  };
  const reverseBatch = (req, order, batch) => {
    const posted = assertReceiptReversalPermission(db, req, batch);
    try {
      for (const row of batch.scraps) if (posted && row.actual_quantity && row.disposition === 'stock') {
        const product = db.prepare('SELECT stock,stock_fraction FROM products WHERE id=?').get(row.product_id);
        const material = order.scraps.find(item => item.product_id === row.product_id);
        if (exactCompare(exactQuantity(row, 'actual_quantity'), exactQuantity(product, 'stock')) > 0) fail(`废料 ${material.name}库存不足（当前 ${product.stock} ${material.unit}，需扣回 ${row.actual_quantity} ${material.unit}）。`);
        moveInventory(db, row.product_id, exactSubtract(0, exactQuantity(row, 'actual_quantity')), 0);
      }
      if (posted) moveInventory(db, order.product_id, exactSubtract(0, exactQuantity(batch, 'completed_quantity')), batch.total_cost_cents);
      if (!order.material_workflow) for (const item of batch.items) if (item.actual_quantity) moveInventory(db, item.product_id, exactQuantity(item, 'actual_quantity'), item.cost_cents);
    } catch (error) { fail(`无法回退库存和原成本：${error.message} 请先核对后续业务。`); }
  };
  app.post('/api/production-orders/:id/complete', route(req => {
    const order = current(req); checkOpen(req, order); units(order);
    if (order.stage_workflow) fail('分层生产请按指定层登记，不能通过旧登记入口完成。',409);
    if(!req.operationRegistrar) assertOutputOpen(order);
    if (req.body.finish_order !== false) assertNoPendingMaterials(db, order);
    if (Array.isArray(req.body.items)) {
      const supplied = new Set(req.body.items.map(item => item?.product_id));
      req.body.items = [...req.body.items, ...order.items.filter(item => (item.is_post_processing_only || req.operationRegistrar && item.base_quantity===0) && !supplied.has(item.product_id))
        .map(item => ({ product_id: item.product_id, quantity: 0 }))];
    }
    validateProductionCompletion(req.body, order.items);
    req.body.completed_quantity = parseExactQuantity(req.body.completed_quantity, true);
    for (const item of req.body.items) item.quantity = parseExactQuantity(item.quantity);
    validateScrapActuals(req.body.scraps ?? [], order.scraps);
    for (const row of req.body.scraps ?? []) row.quantity = parseExactQuantity(row.quantity);
    if ((order.batches.at(-1)?.batch_number ?? 0) >= 1000) fail('每张生产单最多登记 1000 个批次，请拆分生产单。');
    operationInput(db, req, order, '', req.body.completed_quantity, true);
    if (req.registrationValidation) return;
    const before = stockBefore(order), at = new Date().toISOString(), owner = actor(req);
    const batchNumber = (order.batches.at(-1)?.batch_number ?? 0) + 1;
    const batchId = Number(db.prepare(`INSERT INTO production_batches(production_id,batch_number,completed_quantity,total_cost_cents,note,created_by_name,created_at,receipt_required)
      VALUES (?,?,?,0,?,?,?,1)`).run(order.id, batchNumber, exactNumber(req.body.completed_quantity), (req.body.note ?? '').trim(), owner, at).lastInsertRowid);
    saveExactQuantity(db, 'production_batches', batchId, 'completed_quantity', req.body.completed_quantity);
    const registrationGroup = req.operationRegistrar ? {id:req.operationRegistrar.production_group_id,name:req.operationRegistrar.production_group_name} : productionRegistrationGroup(req.user, order);
    db.prepare('UPDATE production_batches SET created_by=?,production_group_id=?,production_group_name=? WHERE id=?').run(req.operationRegistrar ? req.operationRegistrar.registered_by : req.user.id, registrationGroup.id, registrationGroup.name, batchId);
    const actuals = new Map(req.body.items.map(item => [item.product_id, item]));
    let total = 0;
    for (const item of order.items) {
      const actual = actuals.get(item.product_id), quantity = actual.quantity;
      const available = order.material_workflow ? exactQuantity(item, 'available_quantity') : exactQuantity(item.product, 'stock');
      if (exactCompare(quantity, available) > 0) {
        if (!order.material_workflow && isGroupProductionWorker(req.user)) fail(`${item.name}库存不足，请联系仓库核对实际耗料。`);
        fail(`${item.name}${order.material_workflow ? '已领未耗余额' : '库存'}不足（当前 ${available} ${item.unit}）。请补料或核对实际耗料。`);
      }
      const cost = exactCompare(quantity, 0) > 0 ? order.material_workflow ? allocate(item.available_cost_cents, quantity, available) : moveInventory(db, item.product_id, exactSubtract(0, quantity)) : 0;
      total += cost;
      if (!Number.isSafeInteger(total)) fail('本次材料成本超出范围，请拆分生产单。');
      db.prepare('INSERT INTO production_batch_items(batch_id,product_id,actual_quantity,cost_cents,variance_reason) VALUES (?,?,?,?,?)')
        .run(batchId, item.product_id, exactNumber(quantity), cost, (actual.variance_reason ?? '').trim());
      saveExactQuantity(db, 'production_batch_items', db.prepare('SELECT id FROM production_batch_items WHERE batch_id=? AND product_id=?').get(batchId, item.product_id).id, 'actual_quantity', quantity);
    }
    const actualScraps = new Map((req.body.scraps || []).map(row => [row.product_id, row]));
    for (const row of order.scraps) {
      const actual = actualScraps.get(row.product_id);
      const expected = scrapExpectedQuantity(row, req.body.completed_quantity, order.base_quantity, req.body.items, order.quantity_decimals);
      db.prepare('INSERT INTO production_batch_scraps(batch_id,product_id,expected_quantity,actual_quantity,disposition) VALUES (?,?,?,?,?)')
        .run(batchId, row.product_id, exactNumber(expected), exactNumber(actual.quantity), actual.disposition);
      const scrapId = db.prepare('SELECT id FROM production_batch_scraps WHERE batch_id=? AND product_id=?').get(batchId, row.product_id).id;
      saveExactQuantity(db, 'production_batch_scraps', scrapId, 'actual_quantity', actual.quantity);
      saveExactQuantity(db, 'production_batch_scraps', scrapId, 'expected_quantity', expected);
    }
    db.prepare('UPDATE production_batches SET total_cost_cents=? WHERE id=?').run(total, batchId);
    recordOperationOutput(db, req, order, '', req.body.completed_quantity, 'batch', batchId);
    createProductionReceipt(db, req, order, batchId);
    updateBatchTotals(db, order, req.body.finish_order === false ? 'draft' : 'completed', owner, at);
    if (req.body.finish_order !== false) {
      assertOperationsFinished(db, order.id);
      finalizeProductionQuantities(db, req, current(req));
    }
    notifyStockChanges(db, req, before, { production_id: order.id, number: order.number, batch_id: batchId });
    return current(req);
  }, true, undefined, 'complete'));
  app.post('/api/production-orders/:id/output-completion', route(req => {
    const order = current(req); checkOpen(req, order);
    if (typeof req.body.completed !== 'boolean') fail('请选择确认或撤销成品生产完成。');
    if (!order.operation_routes.some(route => route.product_coefficient != null)) fail('此生产单未绑定后处理工序。', 409);
    if (req.body.completed === order.output_completion_confirmed) return order;
    if (req.body.completed && pendingRows(order).some(row=>row.endpoint!=='operations/report'&&row.path===''&&row.kind==='acceptance'&&row.acceptance_id===null)) fail('仍有成品登记尚未验收，请先验收后再确认成品生产完成。',409);
    const flow=productionFlowView(order);
    const quantity = exactQuantity(flow, 'completed_quantity');
    if (req.body.completed && (exactCompare(quantity, 0) <= 0 || flow.output_completed))
      fail('仅已登记有效产出但未达到计划的生产单可以确认成品生产完成。', 409);
    assertPostProcessingLimits(flow, quantity, req.body.completed);
    db.prepare('UPDATE production_orders SET output_completion_confirmed=?,updated_by_name=?,updated_at=? WHERE id=?')
      .run(Number(req.body.completed), actor(req), new Date().toISOString(), order.id);
    return current(req);
  }, true));
  app.post('/api/production-orders/:id/consumption-review', route(req => reviewProductionConsumption(
    db,
    req,
    current(req),
    { checkOpen, units, stockBefore, actor, updateBatchTotals, current },
  ), true));
  app.post('/api/production-orders/:id/finish', route(req => {
    const initial=current(req);checkOpen(req,initial);
    reconcileRegistrations(req);
    const order=current(req);
    assertNoPendingMaterials(db, order);
    assertOperationsFinished(db, order.id);
    if (order.stage_workflow) assertStagesFinished(order);
    if (!order.batch_count) fail('请先登记至少一个有效完工批次。');
    finalizeProductionQuantities(db, req, order);
    db.prepare("UPDATE production_orders SET status='completed',updated_by_name=?,updated_at=? WHERE id=?")
      .run(actor(req), new Date().toISOString(), order.id);
    createFinishMaterialReturn(db, req, current(req), {
      items: req.body.return_items,
      note: req.body.return_note,
      confirm: req.body.confirm_return,
    });
    return current(req);
  }, true));
  app.post('/api/production-orders/:id/batches/:batchId/void', route(req => {
    const order = current(req); version(req, order);
    if (order.stage_workflow) fail('分层生产请从层级批次入口作废。',409);
    if (order.status === 'void') fail('生产单已经作废。', 409);
    const batchId = Number(req.params.batchId);
    const batch = order.batches.find(batch => batch.id === batchId);
    if (!isId(batchId) || !batch) fail('完工批次不存在或不属于此生产单。', 404);
    if (batch.status !== 'active') fail('此完工批次已经作废。', 409);
    const why = reason(req); units(order, false);
    reopenAfterRootOutputVoid(db, order, batch);
    reopenProductionQuantities(db, req, order);
    const before = stockBefore(order), at = new Date().toISOString(), owner = actor(req);
    reverseBatch(req, order, batch);
    voidProductionReceipt(db, batch.id, owner, at, why);
    db.prepare("UPDATE production_batches SET status='void',voided_by_name=?,voided_at=?,void_reason=? WHERE id=?").run(owner, at, why, batch.id);
    voidOperationOutput(db, 'batch', batch.id, owner, at, why);
    // Any correction reopens the order so a replacement batch can be recorded.
    updateBatchTotals(db, order, 'draft', owner, at);
    notifyStockChanges(db, req, before, { production_id: order.id, number: order.number, batch_id: batch.id });
    return current(req);
  }, true, req => {
    const order = current(req), batch = order.batches.find(batch => batch.id === Number(req.params.batchId));
    if (batch) assertReceiptReversalPermission(db, req, batch);
  }));
  app.post('/api/production-orders/:id/void', route(req => {
    const order = current(req); version(req, order);
    if (order.status === 'void') fail('生产单已经作废。', 409);
    if (order.material_workflow) {
      assertNoPendingMaterials(db, order);
      if (order.stage_workflow && order.stages.some(s=>s.completed_quantity!==0)) fail('请先自上而下作废所有有效层级批次。',409);
      if (order.batch_count || order.items.some(item => item.available_quantity !== 0)) fail('请先作废所有有效批次，并通过仓库退回全部剩余材料，再作废生产单。', 409);
    }
    if (db.prepare("SELECT 1 FROM production_operation_registrations WHERE production_id=? AND status='pending' LIMIT 1").get(order.id)) fail('请先完成验收或取消验收中的登记。',409);
    if (db.prepare("SELECT 1 FROM production_operation_reports WHERE production_id=? AND status='active' LIMIT 1").get(order.id)) fail('请先作废全部有效工序记录和产出批次。', 409);
    const why = reason(req), before = order.completed_at ? stockBefore(order) : [];
    const at = new Date().toISOString(), owner = actor(req);
    if (order.completed_at && !order.material_workflow) {
      units(order, false);
      if (order.batches.length) {
        for (const batch of [...order.batches].reverse().filter(batch => batch.status === 'active')) {
          reverseBatch(req, order, batch);
          voidProductionReceipt(db, batch.id, owner, at, why);
          db.prepare("UPDATE production_batches SET status='void',voided_by_name=?,voided_at=?,void_reason=?,voided_with_order=1 WHERE id=?")
            .run(owner, at, why, batch.id);
        }
      } else reverseBatch(req, order, order); // Historical one-shot orders retain their original ledger.
    }
    db.prepare("UPDATE production_orders SET status='void',output_completion_confirmed=0,void_reason=?,voided_by_name=?,voided_at=?,updated_by_name=?,updated_at=? WHERE id=?")
      .run(why, owner, at, owner, at, order.id);
    notifyStockChanges(db, req, before, { production_id: order.id, number: order.number });
    return current(req);
  }, true, req => {
    const order = current(req);
    if (!order.material_workflow && order.completed_at) {
      if (!order.batches.length) assertReceiptReversalPermission(db, req, order);
      else for (const batch of order.batches.filter(batch => batch.status === 'active' || batch.voided_with_order)) assertReceiptReversalPermission(db, req, batch);
    }
  }));
  app.post('/api/production-orders/:id/delete', route(req => {
    const order = current(req); version(req, order);
    if (order.status !== 'void') fail('仅已作废的生产单可以删除，请先作废。', 409);
    if(db.prepare('SELECT 1 FROM production_operation_registrations WHERE production_id=? LIMIT 1').get(order.id)) fail('此生产单已有关联验收登记，不能删除，请保留记录。',409);
    if(db.prepare('SELECT 1 FROM production_operation_reports WHERE production_id=? AND acceptance_id IS NOT NULL LIMIT 1').get(order.id)) fail('此生产单已关联工序验收单，不能删除，请保留作废记录。',409);
    deleteProductionOperations(db, order.id);
    deleteProductionStages(db, order.id);
    db.prepare('DELETE FROM production_quantity_rounding WHERE production_id=?').run(order.id);
    db.prepare('DELETE FROM production_receipt_items WHERE document_id IN (SELECT id FROM production_receipts WHERE production_id=?)').run(order.id);
    db.prepare('DELETE FROM production_receipts WHERE production_id=?').run(order.id);
    db.prepare('DELETE FROM production_material_issue_items WHERE issue_id IN (SELECT i.id FROM production_material_issues i JOIN production_material_documents d ON d.id=i.document_id WHERE d.production_id=?)').run(order.id);
    db.prepare('DELETE FROM production_material_issues WHERE document_id IN (SELECT id FROM production_material_documents WHERE production_id=?)').run(order.id);
    db.prepare('DELETE FROM production_material_document_items WHERE document_id IN (SELECT id FROM production_material_documents WHERE production_id=?)').run(order.id);
    db.prepare('DELETE FROM production_material_documents WHERE production_id=?').run(order.id);
    for (const table of ['production_batch_scraps', 'production_batch_items'])
      db.prepare(`DELETE FROM ${table} WHERE batch_id IN (SELECT id FROM production_batches WHERE production_id=?)`).run(order.id);
    for (const table of ['production_quantity_rounding', 'production_batches', 'production_bom_nodes', 'production_scraps', 'production_items'])
      db.prepare(`DELETE FROM ${table} WHERE production_id=?`).run(order.id);
    db.prepare('DELETE FROM production_orders WHERE id=?').run(order.id);
    return { ok: true };
  }, true));
  installProductionStages(app,db,{route,current,version,units,updateBatchTotals,reverseBatch,stockBefore,notifyStockChanges});
}

export function validateProductionBackup(data, postPlans = new Map()) {
  const validQuantity = validExactQuantity;
  const products = new Map(data.products.map(p => [p.id, p])), boms = new Map(data.boms.map(b => [b.id, b]));
  const contacts = new Map((data.contacts || []).map(c => [c.id, c]));
  const orders = new Map(data.production_orders.map(o => [o.id, o])), grouped = new Map(), numbers = new Set();
  const text = (v, max, required = false) => typeof v === 'string' && v.length <= max && (!required || !!v.trim());
  const date = v => text(v, 100, true) && Number.isFinite(Date.parse(v));
  const money = v => Number.isSafeInteger(v) && v >= 0;
  for (const item of data.production_items) {
    if (!orders.has(item.production_id)) fail('备份生产材料关联无效。');
    const rows = grouped.get(item.production_id) || []; rows.push(item); grouped.set(item.production_id, rows);
  }
  const scrapGroups = new Map();
  for (const row of data.production_scraps) {
    if (!orders.has(row.production_id)) fail('备份生产废料关联无效。');
    const group = scrapGroups.get(row.production_id) || []; group.push(row); scrapGroups.set(row.production_id, group);
  }
  const nodeGroups = new Map();
  for (const node of data.production_bom_nodes) {
    if (!orders.has(node.production_id)) fail('备份生产配方节点关联无效。');
    const order = orders.get(node.production_id);
    if (boms.get(node.bom_id)?.warehouse_id !== order.warehouse_id ||
        (node.child_bom_id !== null && boms.get(node.child_bom_id)?.warehouse_id !== order.warehouse_id) ||
        products.get(node.product_id)?.warehouse_id !== order.warehouse_id || products.get(node.bom_product_id)?.warehouse_id !== order.warehouse_id)
      fail('备份生产配方节点跨仓库或关联无效。');
    const rows = nodeGroups.get(node.production_id) || []; rows.push(node); nodeGroups.set(node.production_id, rows);
  }
  const batchGroups = validateBatchBackup(data, orders, grouped, scrapGroups);
  for (const order of orders.values()) {
    const rows = grouped.get(order.id) || [], completed = order.completed_at !== null, batches = batchGroups.get(order.id) || [];
    const nodes = (nodeGroups.get(order.id) || []).sort((a,b) => a.position-b.position);
    if (![1, 2].includes(order.snapshot_format) || (order.snapshot_format === 1 && nodes.length)) fail('备份生产配方快照格式无效。');
    const expanded = order.snapshot_format === 2 ? validateSnapshotNodes(order, nodes) : null;
    const recipeRows = rows.filter(row => row.base_quantity !== 0);
    if (expanded && (!expanded.multi_level || expanded.rows.length !== recipeRows.length)) fail('备份多层生产材料汇总无效。');
    for (const key of ['assigned_groups', 'assigned_users']) {
      let entries;
      try { entries = JSON.parse(order[key]); } catch { fail('备份生产指派无效。'); }
      if (!Array.isArray(entries) || entries.length > 200 || new Set(entries.map(entry => entry?.id)).size !== entries.length ||
          entries.some(entry => !entry || Object.keys(entry).length !== 2 || !isId(entry.id) || !text(entry.name, 60, true))) fail('备份生产指派无效。');
    }
    validateProductionPlan(order, true);
    if (!text(order.order_number, 100) || !(order.delivery_date === '' || validProductionDeliveryDate(order.delivery_date)) ||
        (order.customer_id === null
          ? order.customer_name !== '' || order.customer_part_number !== '' || nodes.some(node => node.customer_part_number !== '')
          : contacts.get(order.customer_id)?.role !== 'customer' || !text(order.customer_name, 100, true) || !text(order.customer_part_number, 500)))
      fail('备份生产单字段、状态或关联无效。');
    validateBomLossMethod(order.loss_method);
    if (![0, 1].includes(order.batch_tracking) || (batches.length && order.batch_tracking !== 1) || (order.batch_tracking === 1 && completed && !batches.length) ||
        !['draft', 'completed', 'void'].includes(order.status) || !isId(order.version) || !isId(order.bom_version) ||
        !text(order.number, 100, true) || !/^(?:SC\d{8}-[a-f0-9]{12}|SC\d{8}\d{6,}|\d{8}\d{3,})$/.test(order.number) || numbers.has(order.number) || !text(order.bom_name, 100, true) ||
        boms.get(order.bom_id)?.warehouse_id !== order.warehouse_id || products.get(order.product_id)?.warehouse_id !== order.warehouse_id ||
        !text(order.product_name, 100, true) || !text(order.barcode, 100, true) || !text(order.specification, 500) || !text(order.unit, 100, true) ||
        ![4,6].includes(order.quantity_decimals) || ![0,1].includes(order.unit_round_up) || !validQuantity(order.base_quantity, true) || !rows.length || recipeRows.length > (expanded ? 500 : 100) ||
        new Set(rows.map(row => row.product_id)).size !== rows.length || new Set(rows.map(row => row.position)).size !== rows.length ||
        !text(order.created_by_name, 60, true) || !text(order.updated_by_name, 60, true) || !date(order.created_at) || !date(order.updated_at) ||
        !text(order.completed_by_name, 60) || !text(order.voided_by_name, 60) || !text(order.void_reason, 500) ||
        (order.status === 'void' ? !date(order.voided_at) || !order.void_reason.trim() || !order.voided_by_name.trim() : order.voided_at !== null || order.void_reason !== '' || order.voided_by_name !== '') ||
        (order.status === 'draft' && completed && !batches.length) || (order.status === 'completed' && !completed) ||
        (completed ? !date(order.completed_at) || !order.completed_by_name.trim() || !validQuantity(order.completed_quantity, true) || !money(order.total_cost_cents)
          : order.completed_quantity !== null || order.total_cost_cents !== null || order.completed_by_name !== ''))
      fail('备份生产单字段、状态或关联无效。');
    numbers.add(order.number);
    const scraps = scrapGroups.get(order.id) || [];
    validateScrapRules(scraps, order.product_id, recipeRows, true);
    if (expanded) validateExpansionScraps(scraps, nodes);
    if (new Set(scraps.map(row => row.position)).size !== scraps.length) fail('备份生产废料排序重复。');
    for (const row of scraps) {
      if (![0,1].includes(row.unit_round_up) || products.get(row.product_id)?.warehouse_id !== order.warehouse_id || typeof row.quantity_fraction !== 'string' ||
          !text(row.name, 100, true) || !text(row.barcode, 100, true) || !text(row.specification, 500) ||
          !Number.isSafeInteger(row.position) || row.position < 0 || row.position >= 100 ||
          row.planned_quantity !== scrapExpectedQuantity(row, order.planned_quantity, order.base_quantity, rows.map(item => ({ product_id: item.product_id, quantity: item.planned_quantity })), order.quantity_decimals) ||
          (completed ? !validQuantity(row.actual_quantity) || !(batches.length ? ['stock', 'discard', 'mixed'] : ['stock', 'discard']).includes(row.disposition) ||
            (!batches.length && row.expected_quantity !== scrapExpectedQuantity(row, order.completed_quantity, order.base_quantity, rows.map(item => ({ product_id: item.product_id, quantity: item.actual_quantity })), order.quantity_decimals))
            : row.actual_quantity !== null || row.expected_quantity !== null || row.disposition !== null))
        fail('备份生产废料数量、处理方式或快照无效。');
    }
    for (const row of rows) {
      const supplemental = row.base_quantity === 0;
      if (supplemental && (!order.material_workflow || row.base_quantity_fraction !== '' || row.loss_rate !== 0 || row.planned_quantity !== 0 ||
          !postPlans.get(order.id)?.has(row.product_id) &&
          !data.production_material_documents.some(doc => doc.production_id === order.id && doc.kind === 'supplement' && data.production_material_document_items.some(item=>item.document_id===doc.id && item.product_id===row.product_id)))) fail('备份补料材料来源无效。');
      if (![0,1].includes(row.unit_round_up)) fail('备份材料取整属性无效。');
      if (!expanded || supplemental) validateBomLossRate(row.loss_rate);
      else {
        if (row.base_quantity !== null || row.base_quantity_fraction !== null || row.loss_rate !== null) fail('多层生产材料不能伪造单层基准用量。');
        const expected = expanded.rows[row.position];
        if (!expected || ['product_id','name','barcode','specification','unit','note','unit_round_up'].some(key => row[key] !== expected[key])) fail('备份生产材料与节点来源快照不一致。');
      }
      if (products.get(row.product_id)?.warehouse_id !== order.warehouse_id || !supplemental && row.product_id === order.product_id ||
          !text(row.name, 100, true) || !text(row.barcode, 100, true) || !text(row.specification, 500) || !text(row.unit, 100, true) || !text(row.note, 200) || !text(row.variance_reason, 500) || (!completed && row.variance_reason !== '') ||
          !Number.isSafeInteger(row.position) || row.position < 0 || row.position >= rows.length || (!expanded && !supplemental && !validQuantity(row.base_quantity, true)) ||
          row.planned_quantity !== (supplemental ? 0 : expanded ? expanded.rows.find(item => item.product_id === row.product_id)?.required : productionItemQuantity(row, order.planned_quantity, order)) ||
          (completed ? !validQuantity(row.actual_quantity) || !money(row.cost_cents) || !order.stage_workflow && row.actual_quantity === 0 && row.cost_cents !== 0 : row.actual_quantity !== null || row.cost_cents !== null))
        fail('备份生产材料数量、成本或快照无效。');
    }
    if (completed && (!order.stage_workflow && !rows.some(row => row.actual_quantity > 0) || rows.reduce((sum, row) => sum + row.cost_cents, 0) !== order.total_cost_cents))
      fail('备份生产材料与成品成本不一致。');
    if (batches.length) {
      const counted = summaryBatches({ ...order, batches }), latest = counted.at(-1);
      const totals = productionBatchSummary(rows, scraps, counted);
      if ((order.status === 'void' && batches.some(batch => batch.status === 'active')) ||
          (latest ? exactCompare(exactQuantity(order,'completed_quantity'), exactQuantity(totals,'completed_quantity')) !== 0 : order.completed_quantity !== null) || order.total_cost_cents !== (latest ? totals.total_cost_cents : null) ||
          order.completed_at !== (latest?.created_at ?? null) || order.completed_by_name !== (latest?.created_by_name ?? '') ||
          totals.items.some(item => { const row = rows.find(row => row.product_id === item.product_id); return (latest ? exactCompare(exactQuantity(row,'actual_quantity'), exactQuantity(item,'actual_quantity')) !== 0 : row.actual_quantity !== null) || row.cost_cents !== (latest ? item.cost_cents : null) || row.variance_reason !== item.variance_reason; }) ||
          totals.scraps.some(item => { const row = scraps.find(row => row.product_id === item.product_id); return (latest ? exactCompare(exactQuantity(row,'actual_quantity'), exactQuantity(item,'actual_quantity')) !== 0 : row.actual_quantity !== null) || (latest ? exactCompare(exactQuantity(row,'expected_quantity'), exactQuantity(item,'expected_quantity')) !== 0 : row.expected_quantity !== null) || row.disposition !== item.disposition; }))
        fail('备份生产单累计记录与有效批次不一致。');
    }
  }
}

function validateBatchBackup(data, orders, itemGroups, scrapGroups) {
  const validQuantity = validExactQuantity, validStoredQuantity = validExactQuantity;
  const batches = new Map(data.production_batches.map(batch => [batch.id, batch])), grouped = new Map();
  const children = table => {
    const groups = new Map();
    for (const row of data[table]) {
      if (!batches.has(row.batch_id)) fail('备份完工批次明细关联无效。');
      const rows = groups.get(row.batch_id) || []; rows.push(row); groups.set(row.batch_id, rows);
    }
    return groups;
  };
  const items = children('production_batch_items'), scraps = children('production_batch_scraps');
  const text = (value, max, required = false) => typeof value === 'string' && value.length <= max && (!required || !!value.trim());
  const date = value => text(value, 100, true) && Number.isFinite(Date.parse(value));
  const money = value => Number.isSafeInteger(value) && value >= 0;
  for (const batch of batches.values()) {
    const order = orders.get(batch.production_id), materials = itemGroups.get(batch.production_id) || [], rules = scrapGroups.get(batch.production_id) || [];
    const rows = items.get(batch.id) || [], outputs = scraps.get(batch.id) || [];
    if (!order || !isId(batch.batch_number) || batch.batch_number > 1000 || !['active', 'void'].includes(batch.status) ||
        !validQuantity(batch.completed_quantity, true) || !money(batch.total_cost_cents) || !text(batch.note, 500) || !text(batch.created_by_name, 60, true) || !date(batch.created_at) ||
        !text(batch.voided_by_name, 60) || !text(batch.void_reason, 500) || ![0, 1].includes(batch.voided_with_order) ||
        (batch.status === 'void' ? !date(batch.voided_at) || !batch.void_reason.trim() || !batch.voided_by_name.trim() : batch.voided_at !== null || batch.void_reason !== '' || batch.voided_by_name !== '' || batch.voided_with_order !== 0) ||
        (batch.voided_with_order === 1 && (order.status !== 'void' || batch.voided_at !== order.voided_at || batch.void_reason !== order.void_reason || batch.voided_by_name !== order.voided_by_name)))
      fail('备份完工批次字段或状态无效。');
    if(order.stage_workflow) {
      if(rows.length!==materials.length||new Set(rows.map(r=>r.product_id)).size!==rows.length||rows.some(r=>!materials.some(m=>m.product_id===r.product_id)||!validStoredQuantity(r.actual_quantity)))fail('备份分层根批次原料投影无效。');
    } else validateProductionCompletion({ ...batch, items: rows.map(row => ({ ...row, ...quantityFields(exactQuantity(row,'actual_quantity')) })) }, materials, true);
    if (rows.some(row => !money(row.cost_cents) || !order.stage_workflow && row.actual_quantity === 0 && row.cost_cents !== 0 || !text(row.variance_reason, 500)) ||
        rows.reduce((sum, row) => sum + row.cost_cents, 0) !== batch.total_cost_cents)
      fail('备份完工批次材料成本或差异原因无效。');
    validateScrapActuals(outputs.map(row => ({ ...row, ...quantityFields(exactQuantity(row,'actual_quantity')) })), rules, true);
    for (const row of outputs) {
      const rule = rules.find(rule => rule.product_id === row.product_id);
      const stageBatch = order.stage_workflow && (data.production_stage_batches || []).find(b=>b.root_batch_id===batch.id);
      const scrapInputs = stageBatch ? (data.production_stage_inputs || []).filter(i=>i.batch_id===stageBatch.id&&i.usage_mode==='stock').map(i=>({product_id:i.product_id,quantity:i.quantity})) : rows.map(item => ({ product_id: item.product_id, quantity: item.actual_quantity }));
      if (row.expected_quantity !== scrapExpectedQuantity(rule, batch.completed_quantity, order.base_quantity, scrapInputs, order.quantity_decimals))
        fail('备份完工批次预计废料与规则不一致。');
    }
    const list = grouped.get(order.id) || [];
    if (list.some(row => row.batch_number === batch.batch_number)) fail('备份完工批次序号重复。');
    list.push({ ...batch, items: rows, scraps: outputs }); grouped.set(order.id, list);
  }
  for (const list of grouped.values()) list.sort((a, b) => a.batch_number - b.batch_number);
  return grouped;
}
