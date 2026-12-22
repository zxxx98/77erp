import { allocate, moveInventory } from './commerce.js';
import { notifyStockChanges } from './notifications.js';
import { saveExactQuantity } from './exact-quantity.js';
import { stageLedger, allocateStageComponents } from './production-stages.js';
import { stageEventTime } from './production-stage-receipts.js';
import { materialBalances } from './production-materials.js';
import { readPostMaterialUsage } from './process-routes.js';
import { postMaterialPlanByProduct, savePostRunReview } from './post-processing-materials.js';
import { productionRounding } from './production-rounding.js';
import { productionPoolPathMap } from '../shared/production-pools.js';
import { productionStageItems, stageInputCanBeZero } from '../shared/production-stages.js';
import { scrapExpectedQuantity } from '../shared/scrap.js';
import {
  exactQuantity,
  exactAdd,
  exactSubtract,
  exactCompare,
  exactMin,
  exactMultiply,
  exactSum,
  exactNumber,
  quantityFields,
  parseProductionQuantity as parseExactQuantity,
  validExactQuantity,
} from '../shared/exact-quantity.js';

const fail = (message, status = 400) => { throw Object.assign(new Error(message), { status }); };
const isId = value => Number.isSafeInteger(value) && value > 0;

function parseVarianceReason(value) {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== 'string' || value.length > 500) fail('复核差异说明最多 500 字。');
  return value.trim();
}

function adjustProductCostForReceipt(db, productId, costDiff, productName) {
  if (!costDiff) return;
  const product = db.prepare('SELECT stock,stock_fraction,inventory_value_cents FROM products WHERE id=?').get(productId);
  if (!product || (exactCompare(exactQuantity(product, 'stock'), 0) === 0 && product.inventory_value_cents + costDiff !== 0)) {
    fail(`${productName}已全部出库且库存成本已结清，不能再调整已入库批次成本。`, 409);
  }
  moveInventory(db, productId, 0, Math.abs(costDiff), costDiff < 0);
}

function syncBatchScrapExpected(db, order, batchId, scrapInputs) {
  for (const rule of order.scraps) {
    const scrap = db.prepare('SELECT id FROM production_batch_scraps WHERE batch_id=? AND product_id=?').get(batchId, rule.product_id);
    if (!scrap) continue;
    const batch = db.prepare('SELECT completed_quantity,completed_quantity_fraction FROM production_batches WHERE id=?').get(batchId);
    const expected = scrapExpectedQuantity(rule, exactQuantity(batch, 'completed_quantity'), order.base_quantity, scrapInputs, order.quantity_decimals);
    db.prepare('UPDATE production_batch_scraps SET expected_quantity=? WHERE id=?').run(exactNumber(expected), scrap.id);
    saveExactQuantity(db, 'production_batch_scraps', scrap.id, 'expected_quantity', expected);
  }
}

function syncRootBatchFromStage(db, order, stageBatch, components) {
  const rootId = stageBatch.root_batch_id;
  if (!rootId) return;
  const rootBefore = db.prepare('SELECT total_cost_cents FROM production_batches WHERE id=?').get(rootId);
  const costDiff = stageBatch.total_cost_cents - rootBefore.total_cost_cents;
  db.prepare('UPDATE production_batches SET total_cost_cents=? WHERE id=?').run(stageBatch.total_cost_cents, rootId);
  const stageInputs = db.prepare("SELECT product_id,quantity,quantity_fraction,usage_mode,variance_reason FROM production_stage_inputs WHERE batch_id=? AND usage_mode='stock'").all(stageBatch.id);
  for (const item of order.items) {
    const comp = components.get(item.product_id) || { quantity: 0, quantity_fraction: '', cost_cents: 0 };
    const reason = stageInputs.filter(row => row.product_id === item.product_id).map(row => row.variance_reason).filter(Boolean).join('；');
    db.prepare('UPDATE production_batch_items SET actual_quantity=?,cost_cents=?,variance_reason=? WHERE batch_id=? AND product_id=?')
      .run(exactNumber(exactQuantity(comp)), comp.cost_cents, reason, rootId, item.product_id);
    const row = db.prepare('SELECT id FROM production_batch_items WHERE batch_id=? AND product_id=?').get(rootId, item.product_id);
    if (row) saveExactQuantity(db, 'production_batch_items', row.id, 'actual_quantity', exactQuantity(comp));
  }
  syncBatchScrapExpected(db, order, rootId, stageInputs.map(row => ({ product_id: row.product_id, quantity: exactQuantity(row) })));
  const receipt = db.prepare('SELECT id,status,total_cost_cents FROM production_receipts WHERE batch_id=?').get(rootId);
  if (receipt) {
    db.prepare('UPDATE production_receipts SET total_cost_cents=?,updated_at=MAX(updated_at,?) WHERE id=? AND total_cost_cents<>?')
      .run(stageBatch.total_cost_cents, new Date().toISOString(), receipt.id, stageBatch.total_cost_cents);
    db.prepare("UPDATE production_receipt_items SET cost_cents=? WHERE document_id=? AND kind='product'").run(stageBatch.total_cost_cents, receipt.id);
    if (receipt.status === 'confirmed' && costDiff !== 0) adjustProductCostForReceipt(db, order.product_id, costDiff, order.product_name);
  }
}

function applyQuantityDelta({ rows, targetQty, canReduceRow, canZeroOutBatch, onDelta, label }) {
  const currentTotal = exactSum(rows, 'qty');
  const diff = exactSubtract(targetQty, currentTotal);
  if (exactCompare(diff, 0) === 0) return false;
  if (exactCompare(diff, 0) > 0) {
    const receiver = rows.find(row => row.preferReceive) || rows.at(-1);
    onDelta(receiver, diff);
    return true;
  }
  let need = exactSubtract(0, diff);
  const ordered = [
    ...rows.filter(row => row.preferReduce).reverse(),
    ...rows.filter(row => !row.preferReduce).reverse(),
  ];
  for (const pass of [1, 2]) {
    for (const row of ordered) {
      if (exactCompare(need, 0) === 0) break;
      const available = row.qty;
      if (exactCompare(available, 0) <= 0) continue;
      if (pass === 1 && !canReduceRow(row)) continue;
      if (row.mustStayPositive || !canZeroOutBatch(row)) {
        const minLeave = exactCompare(available, 0.0001) <= 0 ? available : 0.0001;
        const maxTake = exactSubtract(available, minLeave);
        if (exactCompare(maxTake, 0) <= 0) continue;
        const take = exactMin(need, maxTake);
        onDelta(row, exactSubtract(0, take));
        need = exactSubtract(need, take);
      } else {
        const take = exactMin(need, available);
        onDelta(row, exactSubtract(0, take));
        need = exactSubtract(need, take);
      }
    }
  }
  if (exactCompare(need, 0) > 0) fail(`${label}复核数量过低，需保证每个有效批次至少保留必耗或大于 0 的耗料。`);
  return true;
}

function reviewNonStageOrder(db, req, order, { stockBefore, actor, updateBatchTotals }) {
  const entries = req.body.items;
  if (!Array.isArray(entries) || entries.length > order.items.length || new Set(entries.map(row => row?.product_id)).size !== entries.length) {
    fail('请核对复核材料明细，材料不能重复或超出本生产单范围。');
  }
  const activeBatches = order.batches.filter(batch => batch.status === 'active');
  if (!activeBatches.length) fail('请先登记至少一个有效完工批次后再复核。', 409);

  const byProduct = new Map(order.items.map(item => [item.product_id, item]));
  const parsed = entries.map(row => {
    const item = isId(row?.product_id) && byProduct.get(row.product_id);
    if (!item) fail('材料需属于本生产单。');
    const quantity = parseExactQuantity(row.quantity, false);
    if (!validExactQuantity(quantity, false)) fail('复核耗料需为非负数且最多 4 位小数。');
    const variance_reason = parseVarianceReason(row.variance_reason);
    const recorded = exactSum(
      activeBatches.map(batch => batch.items.find(entry => entry.product_id === item.product_id)).filter(Boolean),
      'actual_quantity',
    );
    if (item.is_post_processing_only && exactCompare(quantity, recorded) !== 0) {
      fail(`${item.name}为后处理材料，请在复核单的「后处理工序用料」中调整。`);
    }
    return { item, quantity, recorded, variance_reason };
  });

  const plannedTargets = new Map(order.items.map(item => [
    item.product_id,
    parsed.find(entry => entry.item.product_id === item.product_id)?.quantity
      ?? exactSum(activeBatches.map(batch => batch.items.find(entry => entry.product_id === item.product_id)).filter(Boolean), 'actual_quantity'),
  ]));
  if (![...plannedTargets.values()].some(quantity => exactCompare(quantity, 0) > 0)) {
    fail('至少一种材料的实际耗料需大于零。');
  }

  const before = stockBefore(order);
  const workingBatches = activeBatches.map(batch => ({
    ...batch,
    items: batch.items.map(row => ({
      ...row,
      qty: exactQuantity(row, 'actual_quantity'),
      cost_cents: row.cost_cents,
      touched: false,
    })),
    touched: false,
  }));

  for (const entry of parsed) {
    const { item, quantity, recorded, variance_reason } = entry;
    const diff = exactSubtract(quantity, recorded);
    if (exactCompare(diff, 0) > 0) {
      const available = order.material_workflow ? exactQuantity(item, 'available_quantity') : exactQuantity(item.product, 'stock');
      if (exactCompare(diff, available) > 0) {
        fail(`${item.name}${order.material_workflow ? '已领未耗余额' : '库存'}不足（当前 ${available} ${item.unit}）。请先补料或核对复核耗料。`);
      }
    }

    const rowRefs = workingBatches.map(batch => {
      const row = batch.items.find(itemRow => itemRow.product_id === item.product_id);
      return {
        batch,
        row,
        get qty() { return row.qty; },
        preferReceive: batch.receipt_status === 'pending',
        preferReduce: batch.receipt_status === 'pending',
        mustStayPositive: false,
      };
    });

    if (exactCompare(diff, 0) === 0) {
      if (variance_reason !== undefined && variance_reason !== '') {
        const target = rowRefs.at(-1);
        target.row.variance_reason = variance_reason;
        target.row.touched = true;
        target.batch.touched = true;
      }
      continue;
    }

    let poolAvailable = order.material_workflow ? exactQuantity(item, 'available_quantity') : 0;
    let poolCost = order.material_workflow ? item.available_cost_cents : 0;

    applyQuantityDelta({
      rows: rowRefs,
      targetQty: quantity,
      canReduceRow: ref => ref.batch.items.some(other => other.product_id !== item.product_id && exactCompare(other.qty, 0) > 0),
      canZeroOutBatch: ref => ref.batch.items.some(other => other.product_id !== item.product_id && exactCompare(other.qty, 0) > 0),
      label: item.name,
      onDelta: (ref, delta) => {
        if (exactCompare(delta, 0) > 0) {
          const addedCost = order.material_workflow
            ? allocate(poolCost, delta, poolAvailable)
            : moveInventory(db, item.product_id, exactSubtract(0, delta));
          if (order.material_workflow) {
            poolAvailable = exactSubtract(poolAvailable, delta);
            poolCost -= addedCost;
          }
          ref.row.qty = exactAdd(ref.row.qty, delta);
          ref.row.cost_cents += addedCost;
        } else {
          const take = exactSubtract(0, delta);
          const refundCost = exactCompare(take, ref.row.qty) === 0
            ? ref.row.cost_cents
            : allocate(ref.row.cost_cents, take, ref.row.qty);
          if (!order.material_workflow) {
            moveInventory(db, item.product_id, take, refundCost);
          } else {
            poolAvailable = exactAdd(poolAvailable, take);
            poolCost += refundCost;
          }
          ref.row.qty = exactSubtract(ref.row.qty, take);
          ref.row.cost_cents -= refundCost;
        }
        if (variance_reason !== undefined) ref.row.variance_reason = variance_reason;
        ref.row.touched = true;
        ref.batch.touched = true;
      },
    });
  }

  const at = new Date().toISOString();
  const owner = actor(req);
  let inventoryTouched = !order.material_workflow;
  for (const batch of workingBatches) {
    if (!batch.items.some(row => exactCompare(row.qty, 0) > 0)) {
      fail(`第 ${batch.batch_number} 批需保留至少一种大于零的材料耗料。`);
    }
    if (!batch.touched) continue;
    for (const row of batch.items) {
      if (!row.touched) continue;
      if (!Number.isSafeInteger(row.cost_cents) || row.cost_cents < 0) fail('材料成本超出范围。');
      db.prepare('UPDATE production_batch_items SET actual_quantity=?,cost_cents=?,variance_reason=? WHERE id=?')
        .run(exactNumber(row.qty), row.cost_cents, row.variance_reason, row.id);
      saveExactQuantity(db, 'production_batch_items', row.id, 'actual_quantity', row.qty);
    }
    const newTotalCost = batch.items.reduce((sum, row) => sum + row.cost_cents, 0);
    if (!Number.isSafeInteger(newTotalCost)) fail('本次材料成本超出范围，请拆分生产单。');
    const costDiff = newTotalCost - batch.total_cost_cents;
    db.prepare('UPDATE production_batches SET total_cost_cents=? WHERE id=?').run(newTotalCost, batch.id);
    syncBatchScrapExpected(db, order, batch.id, batch.items.map(row => ({ product_id: row.product_id, quantity: row.qty })));
    const receipt = db.prepare('SELECT id,status,total_cost_cents FROM production_receipts WHERE batch_id=?').get(batch.id);
    if (receipt) {
      db.prepare('UPDATE production_receipts SET total_cost_cents=?,updated_at=? WHERE id=?').run(newTotalCost, at, receipt.id);
      db.prepare("UPDATE production_receipt_items SET cost_cents=? WHERE document_id=? AND kind='product'").run(newTotalCost, receipt.id);
    }
    const posted = !batch.receipt_required || receipt?.status === 'confirmed';
    if (posted && costDiff !== 0) {
      adjustProductCostForReceipt(db, order.product_id, costDiff, order.product_name);
      inventoryTouched = true;
    }
  }
  updateBatchTotals(db, order, 'draft', owner, at);
  if (inventoryTouched) notifyStockChanges(db, req, before, { production_id: order.id, number: order.number });
}

function recalculateStageLedger(db, req, order) {
  const initialPools = materialBalances(
    { ...order, quantity_rounding: [], stage_direct_batches: [] },
    readPostMaterialUsage(db, order.id),
    postMaterialPlanByProduct(order.operation_routes),
  );
  const rawPool = new Map(initialPools.map(item => [
    item.product_id,
    {
      name: item.name,
      unit: item.unit,
      quantity: exactQuantity(item, 'available_quantity'),
      cost_cents: item.available_cost_cents,
    },
  ]));
  const ledger = stageLedger(db, order.id);
  const poolMap = productionPoolPathMap(order);
  const byBatchId = new Map(ledger.batches.map(batch => [batch.id, batch]));
  const allReceipts = db.prepare('SELECT * FROM production_stage_receipts WHERE production_id=? ORDER BY id').all(order.id);
  const stageProductByPath = new Map(order.stages.map(stage => [stage.path, stage]));

  // Cost raw inputs first, then each semi-finished pool from the leaves up.
  // Identical pooled recipes have the same height even on different branches.
  // Within each pool, reservations, draws and reversals still follow event time.
  const heights = new Map();
  function height(path) {
    if (!heights.has(path)) {
      const children = stageProductByPath.get(path).items.filter(item => item.usage_mode === 'explode');
      heights.set(path, 1 + Math.max(-1, ...children.map(item => height(item.path))));
    }
    return heights.get(path);
  }
  const events = [];
  for (const batch of ledger.batches) {
    const level = height(batch.path);
    batch.components = new Map();
    batch.total_cost_cents = 0;
    events.push({ level, time: batch.created_at, kind: 'create_batch', order: 1, id: batch.id, batch });
    if (batch.status === 'void') events.push({ level, time: batch.voided_at, kind: 'void_batch', order: 3, id: batch.id, batch });
  }
  for (const input of ledger.inputs) {
    const batch = byBatchId.get(input.batch_id);
    const level = input.usage_mode === 'stock' ? -1 : height(input.path);
    events.push({ level, time: input.reviewed_at ?? batch.created_at, kind: 'draw', order: 1, id: batch.id, batch, input });
    if (batch.status === 'void' && input.usage_mode === 'explode') {
      events.push({ level, time: batch.voided_at, kind: 'undo_draw', order: 3, id: batch.id, batch, input });
    }
  }
  for (const receipt of allReceipts) {
    const level = height(byBatchId.get(receipt.source_batch_id).path);
    events.push({ level, time: receipt.created_at, kind: 'create_receipt', order: 2, id: receipt.id, receipt });
    if (receipt.status === 'void') events.push({ level, time: receipt.voided_at, kind: 'void_receipt', order: 4, id: receipt.id, receipt });
  }
  for (const event of events) event.time = Date.parse(event.time);
  events.sort((a, b) => a.level - b.level || a.time - b.time || a.order - b.order || a.id - b.id);

  const priorInputs = 'SELECT i.id FROM production_stage_inputs i JOIN production_stage_batches b ON b.id=i.batch_id WHERE b.production_id=?';
  db.prepare(`DELETE FROM production_stage_allocation_components WHERE allocation_id IN (SELECT id FROM production_stage_allocations WHERE input_id IN (${priorInputs}))`).run(order.id);
  db.prepare(`DELETE FROM production_stage_allocations WHERE input_id IN (${priorInputs})`).run(order.id);

  const liveBatches = new Map();
  const liveReceiptReservations = new Map();
  const changedProducts = new Set();

  const applyAllocation = (sourceId, qty, cost, parts, undo = false) => {
    const left = liveBatches.get(sourceId);
    const adjust = undo ? exactAdd : exactSubtract;
    left.quantity = adjust(left.quantity, qty);
    left.cost_cents += undo ? cost : -cost;
    for (const part of parts) {
      const comp = left.components.get(part.product_id);
      Object.assign(comp, quantityFields(adjust(exactQuantity(comp), exactQuantity(part))));
      comp.cost_cents += undo ? part.cost_cents : -part.cost_cents;
    }
  };

  for (const ev of events) {
    if (ev.kind === 'draw') {
      const { batch, input } = ev;
      const components = batch.components;
      const merge = c => {
        const prev = components.get(c.product_id) || { product_id: c.product_id, quantity: 0, cost_cents: 0 };
        prev.quantity = exactAdd(prev.quantity, exactQuantity(c));
        prev.cost_cents += c.cost_cents;
        if (!validExactQuantity(prev.quantity) || !Number.isSafeInteger(prev.cost_cents)) fail('原料组成累计超出范围。');
        components.set(c.product_id, prev);
      };

      const inputQty = exactQuantity(input);
      const node = stageProductByPath.get(batch.path).items.find(entry => entry.path === input.path);
      let cost = 0;
      if (input.usage_mode === 'stock') {
        if (batch.status === 'active') {
          const p = rawPool.get(input.product_id);
          if (!p || exactCompare(inputQty, p.quantity) > 0) {
            fail(`${node?.name || p?.name || '原材料'}已领未耗余额不足（当前 ${p?.quantity ?? 0} ${p?.unit || ''}）。请先补料或核对复核耗料。`);
          }
          cost = exactCompare(inputQty, 0) > 0 ? allocate(p.cost_cents, inputQty, p.quantity) : 0;
          p.quantity = exactSubtract(p.quantity, inputQty);
          p.cost_cents -= cost;
          db.prepare('UPDATE production_stage_inputs SET cost_cents=? WHERE id=?').run(cost, input.id);
        } else {
          cost = input.cost_cents;
        }
        merge({ product_id: input.product_id, quantity: inputQty, cost_cents: cost });
      } else {
        input.allocations = [];
        const sourcePaths = poolMap.get(input.path) || [input.path];
        let need = inputQty;
        // stageLedger returns batches in FIFO order. Only reviewed inputs can
        // draw from output registered after the consuming batch.
        for (const source of ledger.batches) {
          if (exactCompare(need, 0) === 0) break;
          if (!input.reviewed_at && source.id >= batch.id) break;
          if (!sourcePaths.includes(source.path) || !liveBatches.has(source.id)) continue;
          const left = liveBatches.get(source.id);
          if (exactCompare(left.quantity, 0) <= 0) continue;
          const used = exactMin(need, left.quantity);
          const allocCost = allocate(left.cost_cents, used, left.quantity);
          const parts = allocateStageComponents([...left.components.values()], used, left.quantity, allocCost);
          applyAllocation(source.id, used, allocCost, parts);
          input.allocations.push({ source_id: source.id, qty: used, cost: allocCost, parts });
          const allocId = Number(db.prepare('INSERT INTO production_stage_allocations(input_id,source_batch_id,quantity,cost_cents) VALUES (?,?,?,?)')
            .run(input.id, source.id, exactNumber(used), allocCost).lastInsertRowid);
          saveExactQuantity(db, 'production_stage_allocations', allocId, 'quantity', used);
          for (const part of parts) {
            const partId = Number(db.prepare('INSERT INTO production_stage_allocation_components(allocation_id,product_id,quantity,cost_cents) VALUES (?,?,?,?)')
              .run(allocId, part.product_id, exactNumber(exactQuantity(part)), part.cost_cents).lastInsertRowid);
            saveExactQuantity(db, 'production_stage_allocation_components', partId, 'quantity', exactQuantity(part));
            merge(part);
          }
          cost += allocCost;
          need = exactSubtract(need, used);
        }
        if (exactCompare(need, 0) > 0) {
          if (allReceipts.some(r => liveReceiptReservations.has(r.id) && sourcePaths.includes(byBatchId.get(r.source_batch_id).path))) {
            fail('调整后半成品可用余额不足以覆盖已提交的半成品入库单，请先取消或作废半成品入库单后再复核。', 409);
          }
          fail(`${node?.name || '半成品'}来源层［${input.path}］半成品余额不足（还缺 ${need} ${node?.unit || ''}），请核对复核耗料或先取消待入库半成品单。`);
        }
        db.prepare('UPDATE production_stage_inputs SET cost_cents=? WHERE id=?').run(cost, input.id);
      }
      batch.total_cost_cents += cost;
      if (!Number.isSafeInteger(batch.total_cost_cents)) fail('本批成本超出范围。');
    } else if (ev.kind === 'create_batch') {
      const batch = ev.batch;
      const { components, total_cost_cents: total } = batch;
      db.prepare('DELETE FROM production_stage_components WHERE batch_id=?').run(batch.id);
      for (const comp of components.values()) {
        const compId = Number(db.prepare('INSERT INTO production_stage_components(batch_id,product_id,quantity,cost_cents) VALUES (?,?,?,?)')
          .run(batch.id, comp.product_id, exactNumber(comp.quantity), comp.cost_cents).lastInsertRowid);
        saveExactQuantity(db, 'production_stage_components', compId, 'quantity', comp.quantity);
      }
      db.prepare('UPDATE production_stage_batches SET total_cost_cents=? WHERE id=?').run(total, batch.id);

      liveBatches.set(batch.id, {
        quantity: exactQuantity(batch, 'completed_quantity'),
        cost_cents: total,
        components: new Map([...components.entries()].map(([pid, c]) => [pid, { product_id: pid, ...quantityFields(c.quantity), cost_cents: c.cost_cents }])),
      });
      if (batch.path === '' && batch.root_batch_id) {
        const oldRoot = db.prepare('SELECT total_cost_cents FROM production_batches WHERE id=?').get(batch.root_batch_id);
        const receipt = db.prepare('SELECT status FROM production_receipts WHERE batch_id=?').get(batch.root_batch_id);
        syncRootBatchFromStage(db, order, batch, components);
        if (receipt?.status === 'confirmed' && total !== oldRoot.total_cost_cents) changedProducts.add(order.product_id);
      }
    } else if (ev.kind === 'create_receipt') {
      const r = ev.receipt;
      const left = liveBatches.get(r.source_batch_id);
      const rQty = exactQuantity(r);
      if (!left || exactCompare(rQty, left.quantity) > 0) {
        fail('调整后半成品可用余额不足以覆盖已提交的半成品入库单，请先取消或作废半成品入库单后再复核。', 409);
      }
      const newCost = allocate(left.cost_cents, rQty, left.quantity);
      const parts = allocateStageComponents([...left.components.values()], rQty, left.quantity, newCost)
        .map(c => ({ product_id: c.product_id, ...quantityFields(exactQuantity(c)), cost_cents: c.cost_cents }));
      applyAllocation(r.source_batch_id, rQty, newCost, parts);
      liveReceiptReservations.set(r.id, { source_batch_id: r.source_batch_id, qty: rQty, cost: newCost, parts });
      const costDiff = newCost - r.total_cost_cents;
      if (costDiff !== 0 || JSON.stringify(parts) !== r.components) {
        db.prepare('UPDATE production_stage_receipts SET total_cost_cents=?,components=?,updated_at=MAX(updated_at,?) WHERE id=?')
          .run(newCost, JSON.stringify(parts), new Date().toISOString(), r.id);
        if (r.status === 'confirmed' && costDiff !== 0) {
          const stage = stageProductByPath.get(byBatchId.get(r.source_batch_id).path);
          adjustProductCostForReceipt(db, stage.product_id, costDiff, stage.name);
          changedProducts.add(stage.product_id);
        }
      }
    } else if (ev.kind === 'undo_draw') {
      for (const alloc of ev.input.allocations) {
        applyAllocation(alloc.source_id, alloc.qty, alloc.cost, alloc.parts, true);
      }
    } else if (ev.kind === 'void_batch') {
      const left = liveBatches.get(ev.batch.id);
      if (exactCompare(left.quantity, exactQuantity(ev.batch, 'completed_quantity')) !== 0) {
        fail('复核后的耗用与已作废的半成品批次冲突，请核对来源批次。', 409);
      }
      liveBatches.delete(ev.batch.id);
    } else if (ev.kind === 'void_receipt') {
      const r = ev.receipt;
      const resv = liveReceiptReservations.get(r.id);
      applyAllocation(resv.source_batch_id, resv.qty, resv.cost, resv.parts, true);
      liveReceiptReservations.delete(r.id);
    }
  }
  return changedProducts;
}

function reviewStageOrder(db, req, order, { actor, stockBefore, updateBatchTotals }) {
  const entries = req.body.stage_inputs;
  const key = (stagePath, inputPath) => `${stagePath}::${inputPath}`;
  if (!Array.isArray(entries) || new Set(entries.map(row => key(row?.stage_path, row?.input_path))).size !== entries.length) {
    fail('请核对各层复核耗料明细，不能重复提交相同投入项。');
  }

  const stageByPath = new Map(order.stages.map(stage => [stage.path, stage]));
  const ledger = stageLedger(db, order.id);
  const activeBatchesByStage = new Map();
  for (const batch of ledger.batches.filter(b => b.status === 'active')) {
    const list = activeBatchesByStage.get(batch.path) || [];
    list.push(batch);
    activeBatchesByStage.set(batch.path, list);
  }
  const activeBatchIds = new Set(ledger.batches.filter(b => b.status === 'active').map(b => b.id));
  const inputsByBatch = new Map();
  for (const input of ledger.inputs) {
    if (!activeBatchIds.has(input.batch_id)) continue;
    const list = inputsByBatch.get(input.batch_id) || [];
    list.push({ ...input, qty: exactQuantity(input), touched: false });
    inputsByBatch.set(input.batch_id, list);
  }

  const parsed = entries.map(row => {
    if (typeof row?.stage_path !== 'string' || typeof row?.input_path !== 'string') fail('请核对复核层路径。');
    const stage = stageByPath.get(row.stage_path);
    if (!stage) fail('生产层不存在。', 404);
    const choices = productionStageItems(order, stage.path);
    const node = choices.find(entry => entry.path === row.input_path);
    if (!node) fail('投入物料或半成品不属于该生产层。');
    const batches = activeBatchesByStage.get(stage.path) || [];
    if (!batches.length) fail(`生产层［${stage.name}］暂无有效产出批次，不能调整复核数量。`, 409);
    const quantity = parseExactQuantity(row.quantity, false);
    if (!validExactQuantity(quantity, false)) fail('复核耗料需为非负数且最多 4 位小数。');
    const cannotBeZero = !stageInputCanBeZero(node, choices);
    if (cannotBeZero && exactCompare(quantity, 0) <= 0) {
      fail(`${node.name}为本层必耗半成品，不能复核为 0。`);
    }
    const variance_reason = parseVarianceReason(row.variance_reason);
    return { stage, node, batches, quantity, cannotBeZero, variance_reason };
  });

  if (!parsed.length) return;
  const at = stageEventTime(db, order.id);

  for (const entry of parsed) {
    const { stage, node, batches, quantity, cannotBeZero, variance_reason } = entry;
    // Keep the correction on the latest active batch without redating its output.
    const receiver = node.usage_mode === 'explode' ? batches.at(-1) : batches[0];
    const rowRefs = batches.map(batch => {
      const list = inputsByBatch.get(batch.id);
      let row = list.find(item => item.path === node.path);
      if (!row && node.is_supplemental_input) {
        const inputId = Number(db.prepare('INSERT INTO production_stage_inputs(batch_id,path,product_id,usage_mode,quantity,cost_cents,variance_reason) VALUES (?,?,?,?,0,0,?)')
          .run(batch.id, node.path, node.product_id, node.usage_mode, '').lastInsertRowid);
        row = { id: inputId, batch_id: batch.id, path: node.path, product_id: node.product_id, usage_mode: node.usage_mode, cost_cents: 0, variance_reason: '', qty: 0, touched: false };
        list.push(row);
      }
      return {
        batch,
        row,
        get qty() { return row.qty; },
        preferReceive: batch === receiver,
        preferReduce: false,
        mustStayPositive: cannotBeZero,
      };
    });
    const recorded = exactSum(rowRefs, 'qty');
    if (exactCompare(quantity, recorded) === 0) {
      if (variance_reason !== undefined && variance_reason !== '') {
        const target = rowRefs.at(-1);
        target.row.variance_reason = variance_reason;
        target.row.touched = true;
      }
      continue;
    }
    applyQuantityDelta({
      rows: rowRefs,
      targetQty: quantity,
      canReduceRow: ref => inputsByBatch.get(ref.batch.id).some(other => other.path !== node.path && exactCompare(other.qty, 0) > 0),
      canZeroOutBatch: ref => inputsByBatch.get(ref.batch.id).some(other => other.path !== node.path && exactCompare(other.qty, 0) > 0),
      label: `${stage.name} · ${node.name}`,
      onDelta: (ref, delta) => {
        ref.row.qty = exactAdd(ref.row.qty, delta);
        if (node.usage_mode === 'explode' && exactCompare(delta, 0) > 0) ref.row.reviewed_at = at;
        if (variance_reason !== undefined) ref.row.variance_reason = variance_reason;
        ref.row.touched = true;
      },
    });
  }

  for (const batch of ledger.batches.filter(b => b.status === 'active')) {
    const list = inputsByBatch.get(batch.id) || [];
    if (!list.some(row => exactCompare(row.qty, 0) > 0)) {
      fail(`［${batch.path || '成品层'}］第 ${batch.batch_number} 批需保留至少一项大于零的直属投入。`);
    }
    for (const row of list) {
      if (!row.touched) continue;
      db.prepare('UPDATE production_stage_inputs SET quantity=?,variance_reason=?,reviewed_at=? WHERE id=?')
        .run(exactNumber(row.qty), row.variance_reason, row.reviewed_at ?? null, row.id);
      saveExactQuantity(db, 'production_stage_inputs', row.id, 'quantity', row.qty);
    }
  }

  const beforeIds = [...new Set([order.product_id, ...order.stages.map(stage => stage.product_id)])];
  const beforeById = new Map(beforeIds.map(id => [id, db.prepare('SELECT * FROM products WHERE id=?').get(id)]));
  const changedProducts = recalculateStageLedger(db, req, order);
  const owner = actor(req);
  updateBatchTotals(db, order, 'draft', owner, at);
  if (changedProducts.size) {
    const before = [...changedProducts].map(id => beforeById.get(id)).filter(Boolean);
    notifyStockChanges(db, req, before, { production_id: order.id, number: order.number });
  }
}

function postRunChanges(order, entries) {
  if (entries === undefined) return [];
  if (!order.material_workflow || !Array.isArray(entries) || !entries.length || entries.length > 50 ||
      new Set(entries.map(row => row?.path)).size !== entries.length) fail('请核对后处理用料复核明细，每道工序只能提交一次。');
  const changes = [];
  for (const entry of entries) {
    const route = order.operation_routes.find(row => row.path === entry?.path);
    if (route?.product_coefficient == null || !route.post_processing_materials?.length || !route.operations[0].completed_quantity)
      fail('仅可调整已有结算记录且配置了固定材料的后处理工序。');
    const previous = route.material_runs == null ? route.operations[0].completed_quantity : exactQuantity(route, 'material_runs');
    const recalculate = entry.runs !== undefined;
    const runs = recalculate ? parseExactQuantity(entry.runs) : previous;
    const overrides = new Map();
    if (entry.materials !== undefined || !recalculate) {
      const ids = new Set(route.post_processing_materials.map(item => item.product_id));
      if (!Array.isArray(entry.materials) || !entry.materials.length || entry.materials.length > ids.size)
        fail('请核对后处理工序的材料，每种材料只能提交一次。');
      for (const item of entry.materials) {
        if (!ids.delete(item?.product_id)) fail('请核对后处理工序的材料，每种材料只能提交一次。');
        overrides.set(item.product_id, parseExactQuantity(item.quantity));
      }
    }

    // An explicit run count resets every row. A materials-only edit preserves the other reviewed totals.
    const current = route.post_processing_materials.map(item => exactQuantity(item, 'actual_quantity'));
    const quantities = route.post_processing_materials.map((item, index) =>
      overrides.get(item.product_id) ?? (recalculate ? exactMultiply(item.quantity, runs) : current[index]));
    const directions = quantities.map((value, index) => exactCompare(value, current[index]));
    const decrease = directions.includes(-1), increase = directions.includes(1);
    // A single operation can release one material and draw another from a shared pool.
    if (decrease) changes.push({ route, runs, release: true,
      quantities: increase ? quantities.map((value, i) => exactMin(value, current[i])) : quantities });
    if (increase || (!decrease && exactCompare(runs, previous) !== 0))
      changes.push({ route, runs, release: false, quantities });
  }
  return changes.sort((a, b) => a.route.id - b.route.id);
}

export function reviewProductionConsumption(db, req, order, helpers) {
  helpers.checkOpen(req, order);
  helpers.units(order);
  if (productionRounding(db, order.id).length) {
    fail('生产单已完结取整，请先回退后再复核耗料。', 409);
  }
  const changes = postRunChanges(order, req.body.post_processing_runs);
  const reviewBatches = req.body.post_processing_runs === undefined ||
    (order.stage_workflow ? req.body.stage_inputs : req.body.items) !== undefined;
  const applyChanges = rows => {
    const pools = new Map(order.items.map(item => [item.product_id, {
      quantity: exactQuantity(item, 'available_quantity'), cost_cents: item.available_cost_cents,
    }]));
    const at = new Date().toISOString(), by = helpers.actor(req);
    for (const change of rows) savePostRunReview(db, change, pools, by, at);
  };
  // Release shared materials before charging any increases in the same transaction.
  const reductions = changes.filter(change => change.release);
  const increases = changes.filter(change => !change.release);
  if (reductions.length) {
    applyChanges(reductions);
    if (reviewBatches || increases.length) order = helpers.current(req);
  }
  if (reviewBatches) {
    if (order.stage_workflow) reviewStageOrder(db, req, order, helpers);
    else reviewNonStageOrder(db, req, order, helpers);
    if (increases.length) order = helpers.current(req);
  }
  if (increases.length) applyChanges(increases);
  if (changes.length) db.prepare('UPDATE production_orders SET updated_at=?,updated_by_name=? WHERE id=?')
    .run(new Date().toISOString(), helpers.actor(req), order.id);
  return helpers.current(req);
}
