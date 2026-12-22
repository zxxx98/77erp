import { listenForFetch } from './helpers/http-server.js';
import { recordAndCancel } from './helpers/pending-registration.js';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createApp } from '../server/app.js';
import { allocate } from '../server/commerce.js';
import { migrateProcessRoutes } from '../server/process-routes.js';
import { migratePostProcessingTables } from '../server/post-processing-tables.js';
import { productionFinishPreview } from '../shared/production.js';

async function fixture(t, { staged = false } = {}) {
  const { app, db } = createApp(':memory:');
  const server = await listenForFetch(app);
  t.after(async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); db.close(); });
  let cookie;
  const request = async (path, body, options = {}) => {
    const response = await fetch('http://127.0.0.1:' + server.address().port + '/api' + path, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: options.cookie ?? cookie ?? '', 'X-Warehouse-ID': String(options.warehouseId ?? 1) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: response.status, data: await response.json(), cookie: response.headers.get('set-cookie')?.split(';')[0] };
  };
  const ok = result => { assert.ok([200, 201].includes(result.status), JSON.stringify(result.data)); return result.data; };
  const command = (path, body, options) => request(path, { request_id: randomUUID(), schema_version: 2, stage_schema_version: 1, operation_schema_version: 1, ...body }, options);
  const save = (path, body, options) => command(path, body, options).then(ok);
  cookie = (await request('/auth/setup', { username: 'packadmin', password: 'Test-pack-123' })).cookie;
  await save('/settings/reset', { confirmation: 'RESET_BUSINESS_DATA' });
  const product = (name, options = {}) => request('/products', { name, barcode: name, category: '生产', unit: '件', cost: 1, price: 2, threshold: 0, ...options.product }, options).then(ok);
  const parent = await product('FINISHED'), raw = await product('RAW'), label = await product('LABEL', { product: { unit_round_up: 1 } });
  db.prepare('UPDATE products SET stock=1000,inventory_value_cents=100017 WHERE id IN (?,?)').run(raw.id, label.id);
  const makeBom = (name, product, items) => save('/boms', { name, product_id: product.id, base_quantity: 1, base_unit: '件', enabled: 1, note: '', items });
  const rawInput = { product_id: raw.id, quantity: 1, unit: '件', note: '' };
  let bom;
  if (staged) {
    const half = await product('HALF');
    const child = await makeBom('半成品', half, [rawInput]);
    bom = await makeBom('成品', parent, [{ ...rawInput, product_id: half.id, usage_mode: 'explode', child_bom_id: child.id }]);
  } else bom = await makeBom('成品', parent, [rawInput]);
  const route = (materials, extra = {}, options) => command(extra.version ? '/process-routes/' + extra.id : '/process-routes', {
    name: '包装', route_kind: 'post_processing', enabled: 1, note: '', graph: {
      nodes: [{ id: 'pack', name: '包装', x: 24, y: 24, note: '', unit_price: 2, currency: 'CNY', materials }], edges: [],
    }, ...extra,
  }, options);
  const create = async (route, planned_quantity = 110) => {
    const input = { bom_id: bom.id, bom_version: bom.version, planned_quantity, note: '' };
    const plan = await save('/production-orders/prepare', input);
    return save('/production-orders', { ...input, structure_token: plan.structure_token,
      post_processing_operations: route.graph.nodes.map(node => ({ route_id: route.id, route_version: route.version, node_id: node.id, product_coefficient: 20 })) });
  };
  const mutate = (order, endpoint, body) => save('/production-orders/' + order.id + endpoint, { version: order.version, ...body });
  const get = id => request('/production-orders/' + id).then(ok);
  const issue = (doc, items) => save('/production-material-documents/' + doc.id + '/confirm', { version: doc.version, items });
  const complete = (order, quantity, path = '', actual = quantity) => mutate(order, staged ? '/stages/complete' : '/complete', {
    path, completed_quantity: quantity, items: staged ? [{ path: path ? '1.1' : '1', quantity: actual }] : [{ product_id: raw.id, quantity: actual }],
    scraps: [], finish_order: false,
  });
  const reportBody = (order, quantity) => ({ version: order.version, path: '@post:1', operation_node_id: 'pack', quantity, request_id: randomUUID() });
  const report = (order, body, options) => command('/production-orders/' + order.id + '/operations/report', body, options);
  return { db, request, ok, command, save, raw, label, product, route, create, mutate, get, issue, complete, reportBody, report, bom, parent };
}

test('a reusable post-processing table overrides legacy BOM configuration and freezes multiple operations', async t => {
  const f = await fixture(t);
  const route = f.ok(await f.route([{ product_id: f.label.id, quantity: 1 }]));
  assert.equal(route.graph.nodes[0].materials[0].quantity, 1);
  const second = f.ok(await f.route([], { name: '复检' }));
  const binding = (route, product_coefficient) => ({ route_id: route.id, route_version: route.version, node_id: 'pack', product_coefficient });
  const bom = await f.save(`/boms/${f.bom.id}`, { ...f.bom, post_processing_operations: [{ ...binding(route, 1), materials: [{ product_id: f.label.id, quantity: 3 }] }] });
  const operations = [{ ...binding(route, 100), materials: [{ product_id: f.label.id, quantity: 2 }] }, binding(second, 25)];
  const tableInput = { name: '通用包装', enabled: 1, operations };
  const basePath = '/post-processing-tables';
  assert.equal((await f.command(basePath, { ...tableInput, operations: [operations[0], operations[0]] })).status, 400);
  assert.equal((await f.command(basePath, { ...tableInput, operations: [{ ...operations[0], product_coefficient: 0 }] })).status, 400);
  const table = await f.save(basePath, tableInput);
  const tablePath = `${basePath}/${table.id}`;
  assert.equal((await f.command(`/process-routes/${second.id}/delete`, { version: second.version })).status, 409);
  const input = { bom_id: bom.id, bom_version: bom.version, planned_quantity: 250, note: '', supply_choices: [], post_processing_table_id: table.id };
  const plan = await f.save('/production-orders/prepare', input);
  assert.equal(plan.legacy_post_processing, true);
  assert.deepEqual(plan.post_processing_operations, []);
  const preview = () => f.request(`${tablePath}/preview`).then(f.ok);
  const firstPreview = await preview();
  const changed = await f.save(tablePath, { ...tableInput, version: table.version, operations: [operations[0], binding(second, 50)] });
  const createBody = { ...input, structure_token: plan.structure_token, post_processing_table_token: firstPreview.token };
  assert.equal((await f.command('/production-orders', createBody)).status, 409);
  assert.equal((await f.command('/production-orders', { ...createBody, post_processing_table_token: (await preview()).token, post_processing_operations: operations })).status, 400);
  const order = await f.save('/production-orders', { ...createBody, post_processing_table_token: (await preview()).token });
  assert.deepEqual(order.operation_routes.map(row => [row.product_coefficient, row.post_processing_planned_runs]), [[100, 3], [50, 5]]);
  assert.equal(order.items.find(row => row.product_id === f.label.id).post_processing_planned_quantity, 6);
  const plain = await f.save('/production-orders', { ...createBody, post_processing_table_id: null });
  assert.deepEqual(plain.operation_routes, []);
  const backup = f.ok(await f.request('/backup'));
  const disabled = await f.save(`${tablePath}/status`, { version: changed.version, enabled: 0 });
  assert.equal((await f.request(`${tablePath}/preview`)).status, 409);
  assert.deepEqual(f.ok(await f.request(basePath)).tables, []);
  await f.save(`${tablePath}/delete`, { version: disabled.version });
  assert.deepEqual((await f.get(order.id)).operation_routes.map(row => row.product_coefficient), [100, 50]);
  const restore = await f.save('/backup/preview', { backup });
  await f.save('/backup/restore', { backup, ...restore, confirmation: 'RESTORE_BUSINESS_DATA' });
  assert.deepEqual((await preview()).operations.map(row => row.product_coefficient), [100, 50]);
});

test('post-processing tables require their own quantities and reconcile changes to route material bindings', async t => {
  const f = await fixture(t);
  let route = f.ok(await f.route([{ product_id: f.label.id }]));
  assert.equal(Object.hasOwn(route.graph.nodes[0].materials[0], 'quantity'), false);
  const operation = { route_id: route.id, route_version: route.version, node_id: 'pack', product_coefficient: 100 };
  const path = '/post-processing-tables';
  const make = (name, materials) => ({ name, enabled: 1, operations: [{ ...operation, materials }] });
  for (const materials of [undefined, [], [{ product_id: f.raw.id, quantity: 1 }], [{ product_id: f.label.id, quantity: 0.5 }]])
    assert.equal((await f.command(path, make('装箱', materials))).status, 400);
  const narrow = await f.save(path, make('小箱', [{ product_id: f.label.id, quantity: 2 }]));
  const wide = await f.save(path, make('大箱', [{ product_id: f.label.id, quantity: 24 }]));
  const preview = id => f.request(`${path}/${id}/preview`);
  assert.equal(f.ok(await preview(narrow.id)).operations[0].materials[0].quantity, 2);
  assert.equal(f.ok(await preview(wide.id)).operations[0].materials[0].quantity, 24);
  route = f.ok(await f.route([{ product_id: f.label.id }, { product_id: f.raw.id }], { id: route.id, version: route.version }));
  assert.equal((await preview(wide.id)).status, 409);
  const editable = f.ok(await f.request(`${path}/${wide.id}`));
  assert.deepEqual(editable.operations[0].materials.map(row => [row.product_id, row.quantity]), [[f.label.id, 24], [f.raw.id, undefined]]);
  assert.equal(editable.operations[0].route_version, route.version);
  editable.operations[0].materials[1].quantity = 1.25;
  await f.save(`${path}/${wide.id}`, editable);
  assert.deepEqual(f.ok(await preview(wide.id)).operations[0].materials.map(row => row.quantity), [24, 1.25]);
  const backup = f.ok(await f.request('/backup'));
  f.ok(await f.request('/backup/preview', { backup }));
});

test('post-processing table material notes are optional, editable and preserved in backups', async t => {
  const f = await fixture(t);
  const route = f.ok(await f.route([{ product_id: f.label.id }]));
  const material = { product_id: f.label.id, quantity: 2 };
  const input = { name: '装箱', enabled: 1, operations: [{ route_id: route.id, route_version: route.version, node_id: 'pack',
    product_coefficient: 100, materials: [{ ...material, note: '  箱口向上  ' }] }] };
  const path = '/post-processing-tables';
  const table = await f.save(path, input);
  const tablePath = `${path}/${table.id}`;
  const getMaterial = async (suffix = '') => f.ok(await f.request(tablePath + suffix)).operations[0].materials[0];
  assert.equal((await getMaterial()).note, '箱口向上');
  assert.equal((await getMaterial('/preview')).note, undefined);
  for (const note of [null, 123, '字'.repeat(501)]) {
    input.operations[0].materials = [{ ...material, note }];
    const response = await f.command(tablePath, { ...input, version: table.version });
    assert.equal(response.status, 400);
    assert.match(response.data.error, /材料备注/);
  }
  const backup = f.ok(await f.request('/backup'));
  const restore = await f.save('/backup/preview', { backup });
  await f.save('/backup/restore', { backup, ...restore, confirmation: 'RESTORE_BUSINESS_DATA' });
  const restored = f.ok(await f.request(tablePath));
  assert.equal(restored.operations[0].materials[0].note, '箱口向上');
  input.operations[0].route_version = restored.operations[0].route_version;
  input.operations[0].materials = [material];
  const updated = await f.save(tablePath, { ...input, version: restored.version });
  assert.equal((await getMaterial()).note, '箱口向上');
  input.operations[0].materials = [{ ...material, note: '' }];
  await f.save(tablePath, { ...input, version: updated.version });
  assert.equal((await getMaterial()).note, undefined);
});

test('post-processing table notes appear in lists, survive restores and can be cleared', async t => {
  const f = await fixture(t);
  const route = f.ok(await f.route([]));
  const path = '/post-processing-tables';
  const input = { name: '海运包装', enabled: 1, operations: [{ route_id: route.id, route_version: route.version, node_id: 'pack', product_coefficient: 100 }] };
  const note = '海运外箱加固\n托盘贴标签';
  const table = await f.save(path, { ...input, note: `  ${note}  ` });
  const detail = `${path}/${table.id}`;
  const get = () => f.request(detail).then(f.ok);
  assert.equal((await get()).note, note);
  for (const scope of ['', '?scope=manage'])
    assert.equal(f.ok(await f.request(path + scope)).tables[0].note, note);
  const updated = await f.save(detail, { ...input, version: table.version });
  assert.equal(updated.note, note);
  for (const invalid of [null, 123, '字'.repeat(501)])
    assert.equal((await f.command(detail, { ...input, version: updated.version, note: invalid })).status, 400);

  const backup = f.ok(await f.request('/backup'));
  assert.equal(backup.data.post_processing_tables[0].note, note);
  const restore = async backup => {
    const preview = await f.save('/backup/preview', { backup });
    await f.save('/backup/restore', { backup, ...preview, confirmation: 'RESTORE_BUSINESS_DATA' });
  };
  assert.equal((await f.save(detail, { ...input, version: updated.version, note: '  ' })).note, '');
  await restore(backup);
  assert.equal((await get()).note, note);
  delete backup.data.post_processing_tables[0].note;
  await restore(backup);
  assert.equal((await get()).note, '');

  f.db.exec('ALTER TABLE post_processing_tables DROP COLUMN note');
  migratePostProcessingTables(f.db);
  assert.equal((await get()).name, input.name);
  assert.equal((await get()).note, '');
});

test('post-processing templates validate material identity, four decimals and whole units', async t => {
  const f = await fixture(t), raw = { product_id: f.raw.id, quantity: 0.0001 }, label = { product_id: f.label.id, quantity: 1 };
  const other = await f.save('/warehouses', { name: '隔离仓' });
  const foreign = await f.product('FOREIGN', { warehouseId: other.id });
  const inactive = await f.product('INACTIVE');
  f.db.prepare('UPDATE products SET active=0 WHERE id=?').run(inactive.id);
  for (const materials of [null, {}, [null], [raw, raw], [{ ...raw, product_id: String(f.raw.id) }], [{ ...raw, product_id: foreign.id }],
    [{ ...raw, product_id: inactive.id }], [{ ...raw, quantity: 0 }], [{ ...raw, quantity: null }], [{ ...raw, quantity: '1' }], [{ ...raw, quantity: 0.00001 }], [{ ...label, quantity: 0.5 }]]) {
    assert.equal((await f.route(materials)).status, 400, JSON.stringify(materials));
  }
  assert.equal((await f.route([raw], { route_kind: 'production' })).status, 400);
  const route = f.ok(await f.route([{ ...raw, name: 'FORGED', unit: 'FORGED', cost_cents: 123 }, label]));
  assert.deepEqual(route.graph.nodes[0].materials.map(row => [row.product_id, row.name, row.barcode, row.unit, row.unit_round_up, row.quantity, row.cost_cents]), [
    [f.raw.id, 'RAW', 'RAW', '件', 0, 0.0001, undefined], [f.label.id, 'LABEL', 'LABEL', '件', 1, 1, undefined],
  ]);
  const extra = await f.product('TO-REMOVE');
  const saved = f.ok(await f.route([{ product_id: extra.id, quantity: 1 }], { id: route.id, version: route.version }));
  const blocked = await f.command('/products/batch/delete/preview', { ids: [extra.id] });
  assert.equal(f.ok(blocked).blocked.length, 1);
  await f.route([], { id: saved.id, version: saved.version }).then(f.ok);
  assert.equal(f.ok(await f.command('/products/batch/delete/preview', { ids: [extra.id] })).deletable.length, 1);
});

test('BOM calculation can skip stale legacy processing or include the selected table without counting post-processing toward scrap', async t => {
  const f = await fixture(t);
  const waste = await f.product('WASTE');
  const route = f.ok(await f.route([{ product_id: f.raw.id, quantity: 2 }, { product_id: f.label.id, quantity: 1 }]));
  const binding = { route_id: route.id, route_version: route.version, node_id: 'pack' };
  const bom = await f.save(`/boms/${f.bom.id}`, { ...f.bom,
    post_processing_operations: [{ ...binding, product_coefficient: 1, materials: route.graph.nodes[0].materials }],
    scraps: [{ product_id: waste.id, method: 'input_ratio', source_product_id: f.raw.id, quantity: 10, unit: '件', note: '' }] });
  const tableInput = { name: '通用包装', enabled: 1, operations: [{ ...binding, product_coefficient: 20, materials: route.graph.nodes[0].materials }] };
  const table = await f.save('/post-processing-tables', tableInput);
  const tablePath = `/post-processing-tables/${table.id}`;
  f.db.prepare('UPDATE products SET unit_round_up=1,stock=110 WHERE id=?').run(f.raw.id);
  const inputs = { production_quantity: 110, version: bom.version, schema_version: 2 };
  const calculate = body => f.request(`/boms/${bom.id}/calculate`, { ...inputs, ...body });
  assert.equal((await calculate({})).status, 409);
  const skipped = f.ok(await calculate({ post_processing_table_id: null }));
  assert.deepEqual(skipped.post_processing_operations, []);
  assert.deepEqual(skipped.rows.map(row => [row.product_id, row.required, row.shortage]), [[f.raw.id, 110, 0]]);

  const preview = f.ok(await f.request(`${tablePath}/preview`));
  const choice = { post_processing_table_id: table.id, post_processing_table_token: preview.token };
  const selected = f.ok(await calculate(choice));
  assert.deepEqual(selected.post_processing_table, { id: table.id, name: table.name });
  assert.deepEqual(selected.rows.map(row => [row.product_id, row.required, row.post_processing_required, row.shortage]), [
    [f.raw.id, 122, 12, 12], [f.label.id, 6, 6, 0],
  ]);
  assert.equal(selected.scraps[0].planned_quantity, 11);
  assert.notEqual(selected.structure_token, skipped.structure_token);
  await f.save(tablePath, { ...tableInput, version: table.version, operations: [{ ...binding, product_coefficient: 25 }] });
  assert.equal((await calculate(choice)).status, 409);
  assert.equal(f.db.prepare('SELECT version FROM boms WHERE id=?').get(bom.id).version, bom.version);
});

test('planned post-processing demands merge with BOM rows and recalculate from the saved snapshot', async t => {
  const f = await fixture(t), route = f.ok(await f.route([{ product_id: f.raw.id, quantity: 0.3333 }, { product_id: f.label.id, quantity: 2 }]));
  let order = await f.create(route);
  assert.equal(order.operation_routes[0].post_processing_planned_runs, 6);
  assert.deepEqual(order.operation_routes[0].post_processing_materials.map(row => [row.quantity, row.planned_quantity]), [[0.3333, 1.9998], [2, 12]]);
  assert.deepEqual(order.items.map(row => [row.planned_quantity, row.post_processing_planned_quantity, row.total_planned_quantity]), [[110, 1.9998, 111.9998], [0, 12, 12]]);
  assert.deepEqual(order.items.map(row => row.net_planned_quantity), [111.9998, 12]);
  assert.equal(order.material_documents.length, 0);
  f.ok(await f.route([{ product_id: f.raw.id, quantity: 8 }], { id: route.id, version: route.version }));
  order = await f.mutate(order, '/sync-operation-prices', {});
  assert.deepEqual(order.operation_routes[0].graph.nodes[0].materials.map(row => row.quantity), [0.3333, 2]);
  order = await f.mutate(order, '', { planned_quantity: 100, note: '' });
  assert.equal(order.operation_routes[0].post_processing_planned_runs, 5);
  assert.deepEqual(order.items.map(row => row.total_planned_quantity), [101.6665, 10]);
  const started = await f.mutate(order, '/start', {});
  assert.deepEqual(started.material_documents[0].items.map(row => row.quantity), [101.6665, 10]);
  assert.deepEqual([f.raw.id, f.label.id].map(id => f.db.prepare('SELECT stock FROM products WHERE id=?').get(id).stock), [1000, 1000]);
});

for (const staged of [false, true]) test('post reports share the issued pool, restore exact cost on void and round-trip backup (' + (staged ? 'staged' : 'ordinary') + ')', async t => {
  const f = await fixture(t, { staged }), route = f.ok(await f.route([{ product_id: f.raw.id, quantity: 2 }, { product_id: f.label.id, quantity: 1 }]));
  let order = await f.mutate(await f.create(route), '/start', {});
  let doc = order.material_documents[0];
  await f.issue(doc, [{ product_id: f.raw.id, quantity: 122 }, { product_id: f.label.id, quantity: 4 }]);
  order = await f.get(order.id);
  if (staged) order = await f.complete(order, 110, '1');
  order = await f.complete(order, 100);
  assert.equal(order.operation_routes.at(-1).post_processing_limit, 5);
  const rejected = await f.report(order, f.reportBody(order, 5));
  const pendingReview = productionFinishPreview(f.ok(rejected)).review_post_processing_operations;
  assert.deepEqual(pendingReview[0].items.map(row => [row.planned_quantity, row.actual_quantity]), [[12, 0], [6, 0]]);
  order = await recordAndCancel(f, rejected);
  assert.deepEqual((await f.get(order.id)).items.map(row => row.available_quantity), staged ? [12, 4] : [22, 4]);
  assert.equal((await f.get(order.id)).operation_routes.at(-1).report_count, 0);
  order = await f.complete(order, 10);
  assert.equal(order.operation_routes.at(-1).post_processing_limit, 6);
  doc = order.material_documents[0];
  await f.issue(doc, [{ product_id: f.label.id, quantity: 2 }]);
  const receipt = order.receipt_documents.at(-1);
  await f.save('/production-receipts/' + receipt.id + '/confirm', { version: receipt.version });
  order = await f.get(order.id);
  const postedCost = order.receipt_documents.at(-1).total_cost_cents;
  f.db.prepare('UPDATE products SET active=0 WHERE id=?').run(f.label.id);
  assert.equal((await f.report(order, f.reportBody(order, 6))).status, 409);
  f.db.prepare("UPDATE products SET active=1,unit='盒' WHERE id=?").run(f.label.id);
  assert.equal((await f.report(order, f.reportBody(order, 6))).status, 409);
  f.db.prepare("UPDATE products SET unit='件' WHERE id=?").run(f.label.id);
  const initialCosts = order.items.map(row => row.available_cost_cents);
  const stock = () => [f.raw.id, f.label.id].map(id => f.db.prepare('SELECT stock,inventory_value_cents FROM products WHERE id=?').get(id));
  const warehouse = stock();
  const payload = f.reportBody(order, 5);
  order = f.ok(await f.report(order, payload));
  const first = order.operation_routes.at(-1).reports[0];
  const review = productionFinishPreview(order);
  assert.deepEqual(review.review_post_processing_operations[0].items.map(row => [row.product_id, row.planned_quantity, row.actual_quantity]),
    [[f.raw.id, 12, 10], [f.label.id, 6, 5]]);
  const inputs = staged ? review.review_stages.flatMap(stage => stage.items) : review.review_materials;
  assert.equal(inputs.some(row => row.product_id === f.label.id), false);
  assert.equal(inputs.find(row => row.product_id === f.raw.id).recorded_quantity, 110);
  assert.deepEqual(first.post_processing_materials.map(row => [row.product_id, row.quantity, row.cost_cents]), [
    [f.raw.id, 10, allocate(initialCosts[0], 10, 12)], [f.label.id, 5, allocate(initialCosts[1], 5, 6)],
  ]);
  assert.deepEqual(f.ok(await f.report(order, payload)), order);
  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  assert.deepEqual(order.items.map(row => row.available_quantity), [0, 0]);
  assert.equal(order.post_processing_material_cost_cents, initialCosts[0] + initialCosts[1]);
  assert.equal(order.total_consumed_cost_cents, order.total_cost_cents + order.post_processing_material_cost_cents);
  assert.equal(order.receipt_documents.at(-1).total_cost_cents, postedCost);
  assert.deepEqual(stock(), warehouse);
  order = await f.mutate(order, '/finish', {});
  const backup = f.ok(await f.request('/backup'));
  assert.equal(backup.version, 61);
  const tampered = structuredClone(backup);
  const row = tampered.data.production_operation_reports.find(row => row.id === first.id);
  const materials = JSON.parse(row.post_materials);
  materials[0].quantity += 1;
  row.post_materials = JSON.stringify(materials);
  assert.equal((await f.request('/backup/preview', { backup: tampered })).status, 400);
  const preview = f.ok(await f.request('/backup/preview', { backup }));
  await f.save('/backup/restore', { backup, ...preview, confirmation: 'RESTORE_BUSINESS_DATA' });
  order = await f.get(order.id);
  const final = order.operation_routes.at(-1).reports[0];
  order = await f.mutate(order, '/operations/' + final.id + '/void', { reason: '纠正登记' });
  assert.equal(order.operation_routes.at(-1).operations[0].available_quantity, 1);
  assert.equal(order.operation_routes.at(-1).reports[0].status, 'void');
  assert.deepEqual(order.items.map(row => row.available_quantity), [2, 1]);
  assert.deepEqual(order.items.map(row => row.available_cost_cents), final.post_processing_materials.map(row => row.cost_cents));
  assert.deepEqual(stock(), warehouse);
  const position = await f.save('/positions', { name: '生产无财务', permissions: ['production'] });
  await f.save('/users', { username: 'operator', employee_no: 'operator', password: 'Test-oper-123', role: 'employee', position_id: position.id });
  const login = await f.request('/auth/login', { username: 'operator', password: 'Test-oper-123' }, { cookie: '' });
  const noCosts = f.ok(await f.request('/production-orders/' + order.id, undefined, login));
  assert.equal(Object.hasOwn(noCosts, 'post_processing_material_cost_cents'), false);
  assert.equal(Object.hasOwn(noCosts.items[0], 'post_processing_consumed_cost_cents'), false);
  const reports = f.ok(await f.request('/production-orders/' + order.id + '/operations/reports?snapshot_id=' + order.operation_routes.at(-1).id, undefined, login));
  assert.deepEqual(reports.reports[0].post_processing_materials.map(row => row.quantity), [2, 1]);
  assert.equal(Object.hasOwn(reports.reports[0], 'post_materials'), false);
  assert.equal(Object.hasOwn(reports.reports[0].post_processing_materials[0], 'cost_cents'), false);
  await f.save('/settings/reset', { confirmation: 'RESET_BUSINESS_DATA' });
  assert.equal(f.db.prepare('SELECT COUNT(*) n FROM production_operation_reports').get().n, 0);
  assert.deepEqual(f.db.prepare('PRAGMA foreign_key_check').all(), []);
});

test('separate post operations consume the same exact pool and void reopens finish rounding', async t => {
  const f = await fixture(t), material = { product_id: f.raw.id, quantity: 0.3333 };
  const operation = id => ({ id, name: id, x: 24, y: 24, note: '', materials: [material] });
  const route = f.ok(await f.route(undefined, { graph: { nodes: [operation('pack'), operation('label')], edges: [{ from: 'pack', to: 'label' }] } }));
  f.db.prepare('UPDATE products SET stock=21, inventory_value_cents=21000000 WHERE id=?').run(f.raw.id);
  let order = await f.mutate(await f.create(route, 20), '/start', {});
  assert.equal(order.material_documents[0].items[0].quantity, 20.6666);
  await f.issue(order.material_documents[0], [{ product_id: f.raw.id, quantity: 21 }]);
  order = await f.complete(await f.get(order.id), 20, '', '1/3');
  const receipt = order.receipt_documents[0];
  await f.save('/production-receipts/' + receipt.id + '/confirm', { version: receipt.version });
  order = await f.get(order.id);
  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  const first = order.items[0];
  order = f.ok(await f.report(order, { ...f.reportBody(order, 1), path: '@post:2', operation_node_id: 'label' }));
  const second = order.operation_routes[1].reports[0];
  assert.equal(order.items[0].post_processing_consumed_quantity, 0.6666);
  assert.equal(second.post_processing_material_cost_cents, allocate(first.available_cost_cents, 0.3333, first.available_quantity_fraction));
  assert.equal(order.receipt_documents[0].total_cost_cents, receipt.total_cost_cents);
  order = await f.mutate(order, '/finish', {});
  const rounding = order.quantity_rounding.find(row => row.kind === 'material');
  assert.equal(rounding.quantity_fraction, '1/15000');
  assert.ok(rounding.cost_cents > 0);
  const backup = f.ok(await f.request('/backup'));
  f.ok(await f.request('/backup/preview', { backup }));
  order = await f.mutate(order, '/operations/' + second.id + '/void', { reason: '撤销第二道后处理' });
  assert.deepEqual(order.quantity_rounding, []);
  assert.equal(order.items[0].available_quantity_fraction, first.available_quantity_fraction);
  assert.equal(order.items[0].available_cost_cents, first.available_cost_cents);
  assert.equal(order.receipt_documents[0].total_cost_cents, receipt.total_cost_cents);
  assert.deepEqual(order.operation_routes.map(row => row.operations[0].available_quantity), [0, 1]);
  assert.deepEqual(productionFinishPreview(order).review_post_processing_operations.map(op =>
    [op.name, op.items[0].planned_quantity, op.items[0].actual_quantity]),
    [['pack', 0.3333, 0.3333], ['label', 0.3333, 0]]);
});

for (const staged of [false, true]) test(`material run review keeps original post reports, pay and progress (${staged ? 'staged' : 'ordinary'})`, async t => {
  const f = await fixture(t, { staged });
  const route = f.ok(await f.route([{ product_id: f.raw.id, quantity: 2 }, { product_id: f.label.id, quantity: 1 }]));
  let order = await f.mutate(await f.create(route, 100), '/start', {});
  await f.issue(order.material_documents[0], [{ product_id: f.raw.id, quantity: 110 }, { product_id: f.label.id, quantity: 5 }]);
  order = await f.get(order.id);
  if (staged) order = await f.complete(order, 100, '1');
  order = await f.complete(order, 100);
  order = f.ok(await f.report(order, f.reportBody(order, 4)));
  const path = '@post:1';
  const review = (runs, extra = {}) => f.command(`/production-orders/${order.id}/consumption-review`, {
    version: order.version, post_processing_runs: [{ path, runs }], ...extra,
  });
  const payroll = async () => f.ok(await f.request(`/payroll/production-order?production_id=${order.id}`)).currencies;
  const operation = () => productionFinishPreview(order).review_post_processing_operations[0];
  const original = order.operation_routes[0].reports[0];
  const batchCost = order.total_cost_cents;
  assert.deepEqual(await payroll(), [{ currency: 'CNY', amount_cents: 800 }]);
  for (const invalid of [-1, '1/0', 0.12345, null]) assert.equal((await review(invalid)).status, 400);
  assert.equal((await review(5, { post_processing_runs: [{ path, runs: 1 }, { path, runs: 5 }] })).status, 400);
  assert.equal((await review(6)).status, 400);
  const priorVersion = order.version;
  order = f.ok(await review('10/3'));
  assert.equal((await review(4, { version: priorVersion })).status, 409);
  assert.equal(operation().runs, '10/3');
  assert.equal(operation().settled_runs, 4);
  assert.equal(order.items[0].post_processing_consumed_quantity_fraction, '20/3');
  assert.equal(order.items[1].available_quantity_fraction, '5/3');
  assert.deepEqual(order.operation_routes[0].reports[0], original);
  assert.deepEqual(await payroll(), [{ currency: 'CNY', amount_cents: 800 }]);
  assert.equal(order.total_cost_cents, batchCost);
  assert.equal(productionFinishPreview(order).post_processing_gaps[0].remaining, 1);
  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  assert.equal(operation().runs, '13/3');
  assert.equal(operation().settled_runs, 5);
  order = f.ok(await review(4.5));
  assert.equal(order.items[1].available_quantity, 0.5);
  assert.deepEqual(await payroll(), [{ currency: 'CNY', amount_cents: 1000 }]);
  order = await f.mutate(order, '/finish', {});
  assert.equal(order.items[1].available_quantity, 0);
  assert.equal(order.items[1].available_cost_cents, 0);
  const backup = f.ok(await f.request('/backup'));
  const forged = structuredClone(backup);
  const row = forged.data.production_routes.find(row => row.path === path);
  const data = JSON.parse(row.material_review);
  data.materials[0].cost_cents++;
  row.material_review = JSON.stringify(data);
  assert.equal((await f.request('/backup/preview', { backup: forged })).status, 400);
  await f.save('/backup/restore', { backup, ...f.ok(await f.request('/backup/preview', { backup })), confirmation: 'RESTORE_BUSINESS_DATA' });
  order = await f.get(order.id);
  assert.equal(operation().runs, 4.5);
  order = await f.mutate(order, `/operations/${original.id}/void`, { quantity: 2, reason: '部分作废' });
  assert.equal(operation().runs, 2.5);
  assert.equal(operation().settled_runs, 3);
  assert.equal(order.items[1].available_quantity, 2.5);
  f.ok(await f.request('/backup/preview', { backup: f.ok(await f.request('/backup')) }));
});

for (const staged of [false, true]) test(`post review edits individual materials without changing reports or pay (${staged ? 'staged' : 'ordinary'})`, async t => {
  const f = await fixture(t, { staged });
  const raw = quantity => ({ product_id: f.raw.id, quantity });
  const label = quantity => ({ product_id: f.label.id, quantity });
  const route = f.ok(await f.route([raw(2), label(1)]));
  let order = await f.mutate(await f.create(route, 100), '/start', {});
  await f.issue(order.material_documents[0], [raw(110), label(5)]);
  order = await f.get(order.id);
  if (staged) order = await f.complete(order, 100, '1');
  order = await f.complete(order, 100);
  const review = (materials, extra = {}) => f.command(`/production-orders/${order.id}/consumption-review`, {
    version: order.version, post_processing_runs: [{ path: '@post:1', materials, ...extra }],
  });
  assert.equal((await review([raw(1)])).status, 400);
  order = f.ok(await f.report(order, f.reportBody(order, 4)));
  const report = order.operation_routes[0].reports[0];
  const before = order.items;
  const batchCost = order.total_cost_cents;
  const operation = () => productionFinishPreview(order).review_post_processing_operations[0];
  const actual = () => operation().items.map(row => row.actual_quantity_fraction || row.actual_quantity);
  for (const invalid of [undefined, [], [null], [raw(1), raw(2)], [raw(-1)], [label('1/0')], [label(0.00001)],
    [raw(0), label(6)], [{ product_id: f.parent.id, quantity: 1 }]]) {
    assert.equal((await review(invalid)).status, 400, JSON.stringify(invalid));
  }
  const unchanged = await f.get(order.id);
  assert.equal(unchanged.version, order.version);
  assert.deepEqual(unchanged.items, before);
  order = f.ok(await review([label('7/3'), raw(9.5)]));
  assert.deepEqual(actual(), [9.5, '7/3']);
  assert.deepEqual(order.items.map(row => row.available_quantity_fraction || row.available_quantity), [0.5, '8/3']);
  assert.equal(order.items[0].post_processing_consumed_cost_cents,
    before[0].post_processing_consumed_cost_cents + allocate(before[0].available_cost_cents, 1.5, 2));
  assert.equal(order.items[1].post_processing_consumed_cost_cents, allocate(before[1].post_processing_consumed_cost_cents, '7/3', 4));
  assert.equal(operation().runs, 4);
  order = f.ok(await review([raw(0)]));
  assert.deepEqual(actual(), [0, '7/3']);
  assert.equal(order.items[0].post_processing_consumed_cost_cents, 0);
  order = f.ok(await review([label('7/3')], { runs: '7/2' }));
  assert.deepEqual(actual(), [7, '7/3']);
  assert.deepEqual(order.operation_routes[0].reports[0], report);
  assert.equal(order.total_cost_cents, batchCost);
  assert.equal(order.completed_quantity, 100);
  assert.deepEqual(f.ok(await f.request(`/payroll/production-order?production_id=${order.id}`)).currencies,
    [{ currency: 'CNY', amount_cents: 800 }]);

  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  assert.deepEqual(actual(), [9, '10/3']);
  assert.equal(operation().settled_runs, 5);
  const backup = f.ok(await f.request('/backup'));
  const forged = structuredClone(backup);
  const snapshot = forged.data.production_routes.find(row => row.path === '@post:1');
  const data = JSON.parse(snapshot.material_review);
  delete data.materials[1].adjustment;
  snapshot.material_review = JSON.stringify(data);
  assert.equal((await f.request('/backup/preview', { backup: forged })).status, 400);
  await f.save('/backup/restore', { backup, ...f.ok(await f.request('/backup/preview', { backup })), confirmation: 'RESTORE_BUSINESS_DATA' });
  order = await f.get(order.id);
  assert.deepEqual(actual(), [9, '10/3']);
  order = await f.mutate(order, `/operations/${report.id}/void`, { quantity: 2, reason: '部分作废' });
  assert.deepEqual(actual(), [5, '4/3']);
  order = await f.mutate(order, `/operations/${report.id}/void`, { reason: '撤销剩余次数' });
  assert.deepEqual(actual(), [2, 1]);
  f.ok(await f.request('/backup/preview', { backup: f.ok(await f.request('/backup')) }));
});

test('mixed row increases and decreases exchange fully issued materials across operations atomically', async t => {
  const f = await fixture(t);
  const rows = (a, b) => [{ product_id:f.raw.id, quantity:a }, { product_id:f.label.id, quantity:b }];
  const operation = id => ({ id, name:id, x:24, y:24, note:'', materials:rows(1, 1) });
  const route = f.ok(await f.route(undefined, { graph: { nodes: [operation('pack'), operation('label')], edges: [{ from:'pack', to:'label' }] } }));
  let order = await f.mutate(await f.create(route, 20), '/start', {});
  await f.issue(order.material_documents[0]);
  order = await f.complete(await f.get(order.id), 20);
  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  order = f.ok(await f.report(order, { ...f.reportBody(order, 1), path:'@post:2', operation_node_id:'label' }));
  const review = amount => f.command(`/production-orders/${order.id}/consumption-review`, {
    version:order.version, post_processing_runs:[
      { path:'@post:1', materials:rows(0, 2) }, { path:'@post:2', materials:rows(amount, 0) },
    ],
  });
  assert.equal((await review(2.01)).status, 400);
  assert.deepEqual((await f.get(order.id)).operation_routes, order.operation_routes);
  const cost = order.post_processing_material_cost_cents;
  order = f.ok(await review(2));
  assert.deepEqual(order.operation_routes.map(route => route.post_processing_materials.map(row => row.actual_quantity)), [[0, 2], [2, 0]]);
  assert.equal(order.post_processing_material_cost_cents, cost);
  assert.ok(order.items.every(row => row.available_quantity === 0 && row.available_cost_cents === 0));
  f.ok(await f.request('/backup/preview', { backup: f.ok(await f.request('/backup')) }));
});

test('shared material reviews apply releases before increases and roll back the whole review on shortage', async t => {
  const f = await fixture(t);
  const operation = id => ({ id, name: id, x: 24, y: 24, note: '', materials: [{ product_id: f.raw.id, quantity: 1 }] });
  const route = f.ok(await f.route(undefined, { graph: { nodes: [operation('pack'), operation('label')], edges: [{ from: 'pack', to: 'label' }] } }));
  let order = await f.mutate(await f.create(route, 20), '/start', {});
  await f.issue(order.material_documents[0], [{ product_id: f.raw.id, quantity: 22 }]);
  order = await f.complete(await f.get(order.id), 20);
  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  order = f.ok(await f.report(order, { ...f.reportBody(order, 1), path: '@post:2', operation_node_id: 'label' }));
  const review = runs => f.command(`/production-orders/${order.id}/consumption-review`, {
    version: order.version, items: [{ product_id: f.raw.id, quantity: 19 }],
    post_processing_runs: [{ path: '@post:1', runs }, { path: '@post:2', runs: 0 }],
  });
  assert.equal((await review(3.0001)).status, 400);
  const unchanged = await f.get(order.id);
  assert.equal(unchanged.version, order.version);
  assert.equal(unchanged.items[0].actual_quantity, 20);
  assert.equal(unchanged.operation_routes[1].material_runs, undefined);
  order = f.ok(await review(3));
  assert.deepEqual(order.operation_routes.map(r => r.material_runs), [3, 0]);
  assert.equal(order.items[0].post_processing_consumed_quantity, 3);
  assert.equal(order.items[0].available_quantity, 0);
  assert.equal(order.items[0].available_cost_cents, 0);
  f.ok(await f.request('/backup/preview', { backup: f.ok(await f.request('/backup')) }));
});

test('partially voiding post-processing restores proportional materials and preserves costs in backup', async t => {
  const f = await fixture(t), route = f.ok(await f.route([{ product_id: f.raw.id, quantity: 0.3333 }]));
  let order = await f.mutate(await f.create(route, 100), '/start', {});
  await f.issue(order.material_documents[0], [{ product_id: f.raw.id, quantity: 102 }]);
  order = await f.complete(await f.get(order.id), 100);
  order = f.ok(await f.report(order, f.reportBody(order, 5)));
  const report = order.operation_routes[0].reports[0], before = order.items[0];
  order = await f.mutate(order, `/operations/${report.id}/void`, { quantity: 2, reason: '纠正' });
  const rows = order.operation_routes[0].reports;
  const active = rows.find(row => row.status === 'active'), removed = rows.find(row => row.status === 'void');
  assert.equal(active.quantity, 3); assert.equal(removed.quantity, 2);
  assert.equal(active.post_processing_materials[0].quantity, 0.9999);
  assert.equal(productionFinishPreview(order).review_post_processing_operations[0].items[0].actual_quantity, 0.9999);
  assert.equal(removed.post_processing_materials[0].quantity, 0.6666);
  assert.equal(active.post_processing_material_cost_cents + removed.post_processing_material_cost_cents, report.post_processing_material_cost_cents);
  assert.equal(order.items[0].available_cost_cents, before.available_cost_cents + removed.post_processing_material_cost_cents);
  const backup = f.ok(await f.request('/backup')), preview = f.ok(await f.request('/backup/preview', { backup }));
  await f.save('/backup/restore', { backup, ...preview, confirmation: 'RESTORE_BUSINESS_DATA' });
  order = await f.get(order.id);
  assert.equal(order.operation_routes[0].operations[0].completed_quantity, 3);
  order = await f.mutate(order, `/operations/${report.id}/void`, { quantity: 1, reason: '再次纠正' });
  assert.equal(order.operation_routes[0].operations[0].completed_quantity, 2);
  f.ok(await f.request('/backup/preview', { backup: f.ok(await f.request('/backup')) }));
});

test('v52 backups and on-disk orders keep old post reports material-free', async t => {
  const f = await fixture(t), route = f.ok(await f.route(undefined));
  let order = await f.mutate(await f.create(route, 20), '/start', {});
  await f.issue(order.material_documents[0]);
  order = await f.complete(await f.get(order.id), 20);
  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  const backup = f.ok(await f.request('/backup'));
  backup.version = 52;
  for (const report of backup.data.production_operation_reports) delete report.post_materials;
  // Before v53, arbitrary node properties were accepted without semantics.
  for (const row of [...backup.data.process_routes, ...backup.data.production_routes]) {
    const graph = JSON.parse(row.graph);
    graph.nodes[0].materials = [{ product_id: f.raw.id, quantity: 3 }];
    row.graph = JSON.stringify(graph);
  }
  const preview = f.ok(await f.request('/backup/preview', { backup }));
  await f.save('/backup/restore', { backup, ...preview, confirmation: 'RESTORE_BUSINESS_DATA' });
  order = await f.get(order.id);
  assert.equal(order.operation_routes[0].operations[0].completed_quantity, 1);
  assert.deepEqual(order.operation_routes[0].reports[0].post_processing_materials, []);
  assert.deepEqual(order.items.map(row => row.total_planned_quantity), [20]);
  assert.equal(order.post_processing_material_cost_cents, 0);
  f.db.exec('DROP TRIGGER data_revision_production_operation_reports_UPDATE; ALTER TABLE production_operation_reports DROP COLUMN post_materials');
  f.db.prepare('UPDATE process_routes SET graph=? WHERE id=?').run(backup.data.process_routes[0].graph, route.id);
  f.db.prepare('UPDATE production_routes SET graph=? WHERE production_id=?').run(backup.data.production_routes[0].graph, order.id);
  migrateProcessRoutes(f.db);
  order = await f.get(order.id);
  assert.deepEqual(order.operation_routes[0].reports[0].post_processing_materials, []);
  assert.deepEqual(order.items.map(row => row.total_planned_quantity), [20]);
});

test('merged planned quantities enforce the cap without saving an oversized draft', async t => {
  const f = await fixture(t), route = f.ok(await f.route([{ product_id: f.raw.id, quantity: 90000000 }]));
  const created = await f.create(route, 20);
  await assert.rejects(() => f.create(route), /后处理材料数量超出范围/);
  await assert.rejects(() => f.mutate(created, '', { planned_quantity: 21, note: '' }), /后处理材料数量超出范围/);
  assert.equal((await f.get(created.id)).planned_quantity, 20);
  assert.equal(f.db.prepare('SELECT COUNT(*) n FROM production_orders').get().n, 1);
});

for (const labelCost of [Number.MAX_SAFE_INTEGER, Math.floor(Number.MAX_SAFE_INTEGER / 2)])
  test('post reports roll back on unsafe ' + (labelCost === Number.MAX_SAFE_INTEGER ? 'report' : 'order') + ' cost totals', async t => {
    const f = await fixture(t), route = f.ok(await f.route([{ product_id: f.raw.id, quantity: 2 }, { product_id: f.label.id, quantity: 1 }]));
    f.db.prepare('UPDATE products SET stock=?, inventory_value_cents=? WHERE id=?').run(122, Number.MAX_SAFE_INTEGER, f.raw.id);
    f.db.prepare('UPDATE products SET stock=?, inventory_value_cents=? WHERE id=?').run(6, labelCost, f.label.id);
    let order = await f.mutate(await f.create(route), '/start', { items: [{ product_id: f.raw.id, quantity: 122 }] });
    await f.issue(order.material_documents[0]);
    order = await f.complete(await f.get(order.id), 110);
    order = await f.mutate(order, '/material-requests', { type: 'out', items: [{ product_id: f.label.id, quantity: 6 }], note: '' });
    await f.issue(order.material_documents.at(-1));
    order = await f.get(order.id);
    const request = f.reportBody(order, 6);
    const result = await f.report(order, request);
    assert.equal(result.status, 400);
    assert.match(result.data.error, /生产材料成本超出范围/);
    const after = await f.get(order.id);
    assert.equal(after.version, order.version);
    assert.equal(after.operation_routes[0].report_count, 0);
    assert.deepEqual(after.items.map(row => row.available_cost_cents), order.items.map(row => row.available_cost_cents));
  });


for (const staged of [false, true]) test('BOM inherits per-finished-unit post materials without consuming them on output (' + (staged ? 'staged' : 'ordinary') + ')', async t => {
  const f = await fixture(t, { staged });
  const route = f.ok(await f.route([{ product_id: f.raw.id, quantity: 9 }, { product_id: f.label.id, quantity: 1 }]));
  const materials = [{ product_id: f.raw.id, quantity: 0.25 }, { product_id: f.label.id, quantity: 2 }];
  const binding = { route_id: route.id, route_version: route.version, node_id: 'pack', product_coefficient: 1, materials };
  let bom = await f.save('/boms/' + f.bom.id, { ...f.bom, post_processing_operations: [binding] });
  assert.deepEqual(bom.post_processing_operations[0].materials.map(row => row.quantity), [0.25, 2]);
  assert.equal((await f.command('/process-routes/' + route.id + '/delete', { version: route.version })).status, 409);
  // Older clients preserve the new BOM field.
  const old = { ...bom, note: 'legacy edit' }; delete old.post_processing_operations;
  bom = await f.save('/boms/' + bom.id, old);
  const prepare = () => f.save('/production-orders/prepare', { bom_id: bom.id, bom_version: bom.version, planned_quantity: 4 });
  const plan = await prepare();
  assert.deepEqual(plan.post_processing_operations[0].materials.map(row => row.quantity), [0.25, 2]);
  let order = await f.save('/production-orders', { bom_id: bom.id, bom_version: bom.version, planned_quantity: 4, note: '', structure_token: plan.structure_token,
    // An older caller cannot replace the configured BOM quantities.
    post_processing_operations: [{ ...binding, product_coefficient: 20, materials: [{ product_id: f.raw.id, quantity: 99 }] }] });
  assert.equal(order.operation_routes[0].product_coefficient, 1);
  assert.deepEqual(order.items.map(row => row.total_planned_quantity), [5, 8]);
  const backup = f.ok(await f.request('/backup'));
  assert.equal(backup.version, 61);
  const tampered = structuredClone(backup);
  const config = JSON.parse(tampered.data.boms.find(row => row.id === bom.id).post_processing_operations);
  config[0].materials[0].quantity = 0;
  tampered.data.boms.find(row => row.id === bom.id).post_processing_operations = JSON.stringify(config);
  assert.equal((await f.request('/backup/preview', { backup: tampered })).status, 400);
  const preview = f.ok(await f.request('/backup/preview', { backup }));
  await f.save('/backup/restore', { backup, ...preview, confirmation: 'RESTORE_BUSINESS_DATA' });
  bom = f.ok(await f.request('/boms/' + bom.id));
  assert.deepEqual(bom.post_processing_operations[0].materials.map(row => row.quantity), [0.25, 2]);
  await f.save('/boms/' + bom.id, { ...bom, post_processing_operations: [] });
  order = await f.mutate(await f.get(order.id), '/start', {});
  await f.issue(order.material_documents[0]);
  order = await f.get(order.id);
  if (staged) order = await f.complete(order, 4, '1');
  order = await f.complete(order, 4);
  assert.deepEqual(order.items.map(row => row.available_quantity), [1, 8]);
  assert.deepEqual(order.items.map(row => row.post_processing_consumed_quantity), [0, 0]);
  order = f.ok(await f.report(order, f.reportBody(order, 4)));
  assert.deepEqual(order.items.map(row => row.available_quantity), [0, 0]);
  assert.deepEqual(order.items.map(row => row.post_processing_consumed_quantity), [1, 8]);
  assert.equal(order.completed_quantity, 4);
});

test('BOM validates bound materials, per-unit quantities and stale post-processing plans atomically', async t => {
  const f = await fixture(t);
  const route = f.ok(await f.route([{ product_id: f.raw.id, quantity: 1 }, { product_id: f.label.id, quantity: 1 }]));
  const binding = { route_id: route.id, route_version: route.version, node_id: 'pack', product_coefficient: 1, materials: [{ product_id: f.raw.id, quantity: 0.25 }, { product_id: f.label.id, quantity: 1 }] };
  for (const row of [null, { ...binding, product_coefficient: 20 }, { ...binding, materials: [] },
    { ...binding, materials: [{ product_id: f.label.id, quantity: 1 }] },
    { ...binding, materials: [{ product_id: f.raw.id, quantity: 0.00001 }] }]) {
    assert.equal((await f.command('/boms/' + f.bom.id, { ...f.bom, post_processing_operations: [row] })).status >= 400, true);
    assert.equal(f.ok(await f.request('/boms/' + f.bom.id)).version, f.bom.version);
  }
  let bom = await f.save('/boms/' + f.bom.id, { ...f.bom, post_processing_operations: [binding] });
  const plan = await f.save('/production-orders/prepare', { bom_id: bom.id, bom_version: bom.version, planned_quantity: 4 });
  const updated = f.ok(await f.route([{ product_id: f.raw.id, quantity: 8 }, { product_id: f.label.id, quantity: 1 }], { id: route.id, version: route.version }));
  const input = { bom_id: bom.id, bom_version: bom.version, planned_quantity: 4, note: '', structure_token: plan.structure_token };
  assert.equal((await f.command('/production-orders', input)).status, 409);
  assert.equal(f.db.prepare('SELECT COUNT(*) n FROM production_orders').get().n, 0);
  const refreshed = await f.save('/production-orders/prepare', input);
  assert.equal(refreshed.post_processing_operations[0].materials[0].quantity, 0.25);
  assert.equal(refreshed.post_processing_operations[0].route_version, updated.version);
  const changed = f.ok(await f.route([{ product_id: f.raw.id, quantity: 1 }], { id: route.id, version: updated.version }));
  assert.equal((await f.command('/production-orders/prepare', input)).status, 409);
  // A removed template material remains protected by the saved BOM reference.
  assert.equal(f.ok(await f.command('/products/batch/delete/preview', { ids: [f.label.id] })).blocked.length, 1);
  assert.equal(changed.graph.nodes[0].materials[0].product_id, f.raw.id);
});


for (const staged of [false, true]) test('fractional carton use plans whole boxes and caps reports by output and issued boxes (' + (staged ? 'staged' : 'ordinary') + ')', async t => {
  const f = await fixture(t, { staged });
  const route = f.ok(await f.route([{ product_id: f.label.id, quantity: 1 }]));
  const binding = { route_id: route.id, route_version: route.version, node_id: 'pack', product_coefficient: 1,
    usage_basis: 'material', materials: [{ product_id: f.label.id, quantity: 0.01, quantity_fraction: '1/100' }] };
  const bom = await f.save('/boms/' + f.bom.id, { ...f.bom, post_processing_operations: [binding] });
  assert.equal(bom.post_processing_operations[0].materials[0].quantity_fraction, '1/100');
  const input = { bom_id: bom.id, bom_version: bom.version, planned_quantity: 110, note: '' };
  const plan = await f.save('/production-orders/prepare', input);
  let order = await f.save('/production-orders', { ...input, structure_token: plan.structure_token });
  assert.equal(order.operation_routes[0].post_processing_planned_runs, 2);
  assert.equal(order.operation_routes[0].post_processing_materials[0].quantity, 1);
  assert.deepEqual(order.items.map(row => row.total_planned_quantity), [110, 2]);
  order = await f.mutate(order, '/start', {});
  await f.issue(order.material_documents[0], [{ product_id: f.raw.id, quantity: 110 }, { product_id: f.label.id, quantity: 1 }]);
  order = await f.get(order.id);
  if (staged) order = await f.complete(order, 110, '1');
  order = await f.complete(order, 100);
  assert.equal(order.operation_routes[0].post_processing_limit, 1);
  assert.equal(order.items.find(row => row.product_id === f.label.id).available_quantity, 1);
  const reject = async count => {
    assert.equal((await f.report(order, f.reportBody(order, count))).status, 409);
    const refreshed = await f.get(order.id);
    assert.equal(refreshed.pending_registration_count, 0);
    assert.equal(refreshed.version, order.version);
  };
  await reject(2);
  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  order = await f.complete(order, 10);
  assert.equal(order.operation_routes[0].post_processing_limit, 2);
  assert.equal(order.items.find(row => row.product_id === f.label.id).post_processing_consumed_quantity, 1);
  await reject(1); // A finished product exists, but its second carton has not been issued.
  const doc = order.material_documents[0];
  await f.issue(doc, [{ product_id: f.label.id, quantity: 1 }]);
  order = await f.get(order.id);
  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  await reject(1);
  assert.equal(order.items.find(row => row.product_id === f.label.id).post_processing_consumed_quantity, 2);
  assert.equal(order.completed_quantity, 110);
  f.ok(await f.route([{ product_id: f.label.id, quantity: 2 }], { id: route.id, version: route.version }));
  order = await f.mutate(order, '/sync-operation-prices', {});
  assert.equal(order.operation_routes[0].post_processing_planned_runs, 2);
  assert.equal(order.operation_routes[0].graph.post_processing_materials_per_unit[0].quantity_fraction, '1/100');
  const backup = f.ok(await f.request('/backup'));
  const forged = structuredClone(backup);
  const snapshot = forged.data.production_routes.find(row => row.production_id === order.id);
  const graph = JSON.parse(snapshot.graph);
  graph.post_processing_materials_per_unit[0].quantity_fraction = '1/10';
  snapshot.graph = JSON.stringify(graph);
  assert.equal((await f.request('/backup/preview', { backup: forged })).status, 400);
  const preview = f.ok(await f.request('/backup/preview', { backup }));
  await f.save('/backup/restore', { backup, ...preview, confirmation: 'RESTORE_BUSINESS_DATA' });
  order = await f.get(order.id);
  assert.equal(order.operation_routes[0].post_processing_limit, 2);
  const report = order.operation_routes[0].reports[0];
  order = await f.mutate(order, '/operations/' + report.id + '/void', { reason: '装箱纠正' });
  assert.equal(order.items.find(row => row.product_id === f.label.id).available_quantity, 1);
  order = f.ok(await f.report(order, f.reportBody(order, 1)));
  assert.equal(order.items.find(row => row.product_id === f.label.id).available_quantity, 0);
});

test('BOM carton fractions preserve exact demand and validate material ratios', async t => {
  const f = await fixture(t);
  const route = f.ok(await f.route([{ product_id: f.label.id, quantity: 1 }]));
  const binding = { route_id: route.id, route_version: route.version, node_id: 'pack', product_coefficient: 1,
    usage_basis: 'material', materials: [{ product_id: f.label.id, quantity: 0.0034, quantity_fraction: '1/300' }] };
  const bom = await f.save('/boms/' + f.bom.id, { ...f.bom, post_processing_operations: [binding] });
  const input = { bom_id: bom.id, bom_version: bom.version, planned_quantity: 900, note: '' };
  const plan = await f.save('/production-orders/prepare', input);
  const order = await f.save('/production-orders', { ...input, structure_token: plan.structure_token });
  assert.equal(order.operation_routes[0].post_processing_planned_runs, 3);
  assert.equal(order.items.find(row => row.product_id === f.label.id).total_planned_quantity, 3);
  const invalid = await f.command('/boms/' + bom.id, { ...bom, post_processing_operations: [{ ...binding,
    materials: [{ product_id: f.label.id, quantity: 0.1, quantity_fraction: '1/300' }] }] });
  assert.equal(invalid.status, 400);
  const dual = f.ok(await f.route([{ product_id: f.label.id, quantity: 1 }, { product_id: f.raw.id, quantity: 2 }], { name: '双材料装箱' }));
  const invalidRatio = await f.command('/boms/' + bom.id, { ...bom, post_processing_operations: [{ ...binding, route_id: dual.id, route_version: dual.version,
    materials: [{ product_id: f.label.id, quantity: 0.01, quantity_fraction: '1/100' }, { product_id: f.raw.id, quantity: 0.01, quantity_fraction: '1/100' }] }] });
  assert.equal(invalidRatio.status, 400);
  assert.match(invalidRatio.data.error, /相同比例/);
});
