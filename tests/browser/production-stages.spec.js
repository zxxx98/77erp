import { dismissApprovalNotices, productionAction, adjustUsage, submitProductionBatch } from './production-ui-helpers.js';
import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { createApp } from '../../server/app.js';
import { productionRegistrationUrl } from '../../shared/production-link.js';

const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1';

async function fixture(page, worker = false, shared = false, partial = false) {
  await dismissApprovalNotices(page);
  const { app, db } = createApp(':memory:');
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = async (path, data) => {
    const response = await page.request.post(`${base}/api${path}`, { data: { request_id: randomUUID(), schema_version: 2, stage_schema_version: 1, ...data } });
    const body = await response.json(); expect(response.ok(), JSON.stringify(body)).toBe(true); return body;
  };
  await post('/auth/setup', { username: 'stageadmin', password: 'Test-admin-123' });
  await post('/settings/reset', { confirmation: 'RESET_BUSINESS_DATA' });
  const group = worker ? await post('/production-groups', { name: '分层生产组', description: '' }) : null;
  if (worker) {
    const position = await post('/positions', { name: '分层登记岗位', access_mode: 'production_only', permissions: ['production_register'] });
    await post('/users', { username: 'stageworker', employee_no: 'stageworker', password: 'Test-worker-123', role: 'employee', position_id: position.id, production_group_id: group.id });
  }
  const product = name => post('/products', { name, barcode: randomUUID(), category: '生产', unit: '件', cost: 1, price: 2, threshold: 0 });
  const output = await product('分层成品'), half = await product('分层半成品'), raw = await product('分层原料');
  db.prepare('UPDATE products SET stock=100,inventory_value_cents=10000 WHERE id=?').run(raw.id);
  if (partial) db.prepare('UPDATE products SET stock=10,inventory_value_cents=1000 WHERE id=?').run(half.id);
  const bom = (product_id, name, items) => post('/boms', { product_id, name, base_quantity: 1, base_unit: '件', note: '', enabled: 1, items });
  const child = await bom(half.id, '半成品配方', [{ product_id: raw.id, quantity: 3, unit: '件', note: '' }]);
  let parent;
  if (shared) {
    const route = await post('/process-routes', { name: '绞合路线', note: '', enabled: 1, graph: { nodes: [{ id: 'out', name: '绞合', note: '', x: 24, y: 24 }], edges: [] } });
    db.prepare('UPDATE products SET default_route_id=? WHERE id=?').run(route.id, half.id);
    const branches = [];
    for (const name of ['芯线黑色', '芯线白色']) {
      const productRow = await product(name), recipe = await bom(productRow.id, name + '配方', [{ product_id: half.id, quantity: 1, unit: '件', note: '', usage_mode: 'explode', child_bom_id: child.id }]);
      branches.push({ product_id: productRow.id, quantity: 1, unit: '件', note: '', usage_mode: 'explode', child_bom_id: recipe.id });
    }
    parent = await bom(output.id, '黑白芯线配方', branches);
  } else parent = await bom(output.id, '成品配方', [{ product_id: half.id, quantity: 2, unit: '件', note: '', usage_mode: 'explode', child_bom_id: child.id }]);
  const supply_choices = partial ? [{ path: '1', mode: 'partial', stock_quantity: 5 }] : undefined;
  const plan = await post('/production-orders/prepare', { bom_id: parent.id, bom_version: parent.version, planned_quantity: 10, supply_choices });
  const draft = await post('/production-orders', { bom_id: parent.id, bom_version: parent.version, planned_quantity: 10, supply_choices, structure_token: plan.structure_token, note: '', production_group_id: group?.id });
  const started = await post(`/production-orders/${draft.id}/start`, { version: draft.version });
  const doc = started.material_documents[0];
  await post(`/production-material-documents/${doc.id}/confirm`, { version: doc.version });
  if (worker) await post('/auth/login', { username: 'stageworker', password: 'Test-worker-123' });
  const get = async () => (await page.request.get(`${base}/api/production-orders/${draft.id}`)).json();
  return { base, db, post, get, draft, parent, child, output, half, raw, close: async () => {
    server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); db.close();
  } };
}

for (const mode of ['desktop', 'mobile']) test(`${mode} progress includes issued and produced semi-finished stock`, async ({ page }) => {
  if (mode === 'mobile') {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(ua => Object.defineProperty(navigator, 'userAgent', { value: ua }), iphone);
  }
  const f = await fixture(page, false, false, true);
  try {
    await page.goto(`${f.base}/#production`);
    await page.getByRole('button', { name: `查看生产单 ${f.draft.number}`, exact: true }).click();
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    const halfStage = page.locator('.production-progress-item').filter({ has: page.getByRole('button', { name: '登记 分层半成品', exact: true }) });
    await expect(halfStage).toContainText('单内可用 5 件');
    await halfStage.getByRole('button', { name: '登记 分层半成品', exact: true }).click();
    await page.getByLabel('本次数量', { exact: true }).fill('3');
    await adjustUsage(page);
    await page.getByRole('button', { name: '按本批产量带出耗料', exact: true }).click();
    await submitProductionBatch(page);
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await expect(halfStage).toContainText('单内可用 8 件');
  } finally { await f.close(); }
});

for (const mode of ['desktop', 'mobile', 'pwa']) test(`${mode} registers child BOM then root without double consumption`, async ({ page, browser }) => {
  test.setTimeout(90000);
  const context = mode === 'pwa' ? await browser.newContext({ locale: 'zh-CN', serviceWorkers: 'allow', viewport: { width: 390, height: 844 }, userAgent: iphone }) : null;
  if (context) page = await context.newPage();
  if (mode !== 'desktop') {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(ua => Object.defineProperty(navigator, 'userAgent', { value: ua }), iphone);
  }
  const f = await fixture(page), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(`${f.base}/#production`);
    if (context) await page.evaluate(() => navigator.serviceWorker.ready);
    await page.getByRole('button', { name: `查看生产单 ${f.draft.number}`, exact: true }).click();
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await expect(page.getByRole('heading', { name: '产品与半成品进度', exact: true })).toBeVisible();
    const halfStage = page.locator('.production-progress-item').filter({ has: page.getByRole('button', { name: '登记 分层半成品', exact: true }) });
    await halfStage.getByText('查看累计投入差异', { exact: true }).click();
    await expect(halfStage.locator('.stage-cumulative-input').getByRole('cell')).toHaveText(['分层原料', '0 件', '0 件', '0 件']);
    await page.getByRole('button', { name: '登记 分层半成品', exact: true }).click();
    await page.getByLabel('本次数量', { exact: true }).fill('12');
    await adjustUsage(page);
    await page.getByRole('button', { name: '按本批产量带出耗料', exact: true }).click();
    await expect(page.getByLabel('分层原料实际耗料', { exact: true })).toHaveValue('36');
    await submitProductionBatch(page);
    await expect(page.getByRole('heading', { name: '生产单详情', exact: true })).toBeVisible();
    let order = await f.get();
    expect(order.completed_quantity || 0).toBe(0);
    expect(order.stages.find(s => s.path === '1').available_quantity).toBe(12);
    expect(order.items[0].available_quantity).toBe(24);
    expect(order.receipt_documents).toHaveLength(0);
    await page.getByRole('tab', { name: '物料', exact: true }).click();
    const ledger = page.getByRole('table', { name: '生产物料台账', exact: true });
    await expect(ledger.locator('[data-field="used_quantity"]')).toContainText('36');
    await expect(ledger.locator('[data-field="available_quantity"]')).toContainText('24');
    await ledger.getByRole('button', { name: '查看详情 分层原料', exact: true }).click();
    await expect(ledger.getByText('计入最终成品的耗料', { exact: true })).toBeVisible();
    await expect(ledger.locator('[data-field="final_product_usage"]')).toContainText('0');
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await page.getByRole('button', { name: '登记 分层成品', exact: true }).click();
    await page.getByLabel('本次数量', { exact: true }).fill('5');
    await adjustUsage(page);
    await page.getByRole('button', { name: '按本批产量带出耗料', exact: true }).click();
    await expect(page.getByLabel('分层半成品实际耗料', { exact: true })).toHaveValue('10');
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: test.info().outputPath('stage-register.png'), fullPage: true });
    await submitProductionBatch(page);
    await expect(page.getByRole('heading', { name: '生产单详情', exact: true })).toBeVisible();
    order = await f.get();
    expect(order.completed_quantity).toBe(5);
    expect(order.stages.find(s => s.path === '1').available_quantity).toBe(2);
    expect(order.items[0].available_quantity).toBe(24);
    expect(order.receipt_documents).toHaveLength(1);
    expect(order.total_cost_cents).toBe(3000);
    expect(f.db.prepare('SELECT stock FROM products WHERE id=?').get(f.half.id).stock).toBe(0);
    expect(f.db.prepare('SELECT stock FROM products WHERE id=?').get(f.raw.id).stock).toBe(40);
    await productionAction(page, '结束生产');
    const finishDialog = page.getByRole('dialog', { name: '完结生产流水线', exact: true });
    await expect(finishDialog).toBeVisible();
    const nextDocuments = finishDialog.getByRole('button', { name: '下一步：单据与在制', exact: true });
    if (await nextDocuments.isVisible()) await nextDocuments.click();
    const nextBalances = finishDialog.getByRole('button', { name: '下一步：处理结余', exact: true });
    if (await nextBalances.isVisible()) await nextBalances.click();
    await expect(finishDialog.getByRole('alert')).toContainText('半成品');
    await expect(finishDialog.getByRole('button', { name: '下一步：完结预览', exact: true })).toBeDisabled();
    await finishDialog.getByRole('button', { name: '取消', exact: true }).click();
    await expect(finishDialog).toHaveCount(0);
    await page.screenshot({ path: test.info().outputPath('stage-progress.png'), fullPage: true });
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await page.getByRole('button', { name: '查看批次 分层半成品', exact: true }).click();
    await page.getByRole('button', { name: '作废第 1 批', exact: true }).click();
    await page.getByLabel('层级批次作废原因', { exact: true }).fill('核对本批登记');
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: '确认作废批次', exact: true }).click();
    await expect(page.getByRole('alert')).toContainText('上层');
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: '返回单据详情', exact: true }).click();
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await page.getByRole('button', { name: '查看批次 分层成品', exact: true }).click();
    await page.getByRole('button', { name: '作废第 1 批', exact: true }).click();
    await page.getByLabel('层级批次作废原因', { exact: true }).fill('先撤销成品登记');
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: '确认作废批次', exact: true }).click();
    await expect(page.getByRole('heading', { name: '生产单详情', exact: true })).toBeVisible();
    order = await f.get();
    expect(order.stages.find(s => s.path === '1').available_quantity).toBe(12);
    expect(order.receipt_documents[0].status).toBe('void');
    expect(errors).toEqual([]);
  } finally { await f.close(); await context?.close(); }
});

test('scan chooses a production layer and preserves edits on rejected navigation', async ({ page }) => {
  const f = await fixture(page);
  try {
    const sourceId = f.db.prepare("SELECT value FROM app_metadata WHERE key='instance_id'").get().value;
    const link = productionRegistrationUrl({ origin: f.base, warehouseId: 1, orderId: f.draft.id, number: f.draft.number, sourceId });
    await page.goto(link);
    await expect(page.getByRole('heading', { name: '生产登记', exact: true })).toBeVisible();
    await page.getByRole('radio', { name: /分层半成品/ }).check();
    await page.getByLabel('本次数量', { exact: true }).fill('7');
    await adjustUsage(page);
    page.once('dialog', dialog => dialog.dismiss());
    await page.evaluate(link => { history.replaceState(null, '', link); window.dispatchEvent(new HashChangeEvent('hashchange')); }, link);
    await expect(page.getByLabel('本次数量', { exact: true })).toHaveValue('7');
    await expect.poll(() => new URL(page.url()).hash).toBe('#production');
    expect(f.db.prepare('SELECT COUNT(*) n FROM production_stage_batches').get().n).toBe(0);
  } finally { await f.close(); }
});

test('scan to another stage order resets the form and rechecks edits made during lookup', async ({ page }) => {
  test.setTimeout(45000);
  const f = await fixture(page);
  let releaseLookup;
  try {
    const plan = await f.post('/production-orders/prepare', { bom_id: f.draft.bom_id, bom_version: f.draft.bom_version, planned_quantity: 1 });
    const other = await f.post('/production-orders', { bom_id: f.draft.bom_id, bom_version: f.draft.bom_version, planned_quantity: 1, structure_token: plan.structure_token, note: '' });
    const started = await f.post(`/production-orders/${other.id}/start`, { version: other.version });
    await f.post(`/production-material-documents/${started.material_documents[0].id}/confirm`, { version: started.material_documents[0].version });
    const sourceId = f.db.prepare("SELECT value FROM app_metadata WHERE key='instance_id'").get().value;
    const link = id => productionRegistrationUrl({ origin: f.base, warehouseId: 1, orderId: id, number: id === other.id ? other.number : f.draft.number, sourceId });
    const scan = target => page.evaluate(target => { history.replaceState(null, '', target); window.dispatchEvent(new HashChangeEvent('hashchange')); }, target);
    await page.goto(link(f.draft.id));
    await page.getByRole('radio', { name: /分层半成品/ }).check();
    await page.getByLabel('本次数量', { exact: true }).fill('7');
    await adjustUsage(page);
    page.once('dialog', dialog => dialog.accept());
    await scan(link(other.id));
    await expect(page.getByRole('heading', { name: '生产登记', exact: true })).toBeVisible();
    await page.getByRole('radio', { name: /分层半成品/ }).check();
    await expect(page.getByLabel('本次数量', { exact: true })).toHaveValue('');
    let lookupStarted;
    const startedPromise = new Promise(resolve => { lookupStarted = resolve; });
    const lookupGate = new Promise(resolve => { releaseLookup = resolve; });
    await page.route(`**/api/production-orders/${f.draft.id}`, async route => { lookupStarted(); await lookupGate; await route.continue(); });
    await scan(link(f.draft.id));
    await startedPromise;
    await page.getByLabel('本次数量', { exact: true }).fill('1');
    await adjustUsage(page);
    page.once('dialog', dialog => dialog.dismiss());
    releaseLookup();
    await expect.poll(() => new URL(page.url()).hash).toBe('#production');
    await expect(page.getByLabel('本次数量', { exact: true })).toHaveValue('1');
    await expect(page.getByRole('heading', { name: '生产登记', exact: true })).toBeVisible();
    expect(f.db.prepare('SELECT COUNT(*) n FROM production_stage_batches').get().n).toBe(0);
  } finally { releaseLookup?.(); await f.close(); }
});

test('production-only mobile worker registers stages without costs or management actions', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(ua => Object.defineProperty(navigator, 'userAgent', { value: ua }), iphone);
  const f = await fixture(page, true);
  try {
    await page.goto(`${f.base}/#production`);
    await expect(page.getByText('77 ERP · 仅生产作业', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: `查看生产单 ${f.draft.number}`, exact: true }).click();
    await expect(page.getByRole('heading', { name: '分层材料成本', exact: true })).toHaveCount(0);
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await page.getByRole('button', { name: '登记 分层半成品', exact: true }).click();
    await page.getByLabel('本次数量', { exact: true }).fill('2');
    await adjustUsage(page);
    await page.getByRole('button', { name: '按本批产量带出耗料', exact: true }).click();
    await submitProductionBatch(page);
    await expect(page.getByRole('heading', { name: '生产单详情', exact: true })).toBeVisible();
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await page.getByRole('button', { name: '登记 分层成品', exact: true }).click();
    await page.getByLabel('本次数量', { exact: true }).fill('1');
    await adjustUsage(page);
    await page.getByRole('button', { name: '按本批产量带出耗料', exact: true }).click();
    await expect(page.getByRole('button', { name: '本批登记并结束生产', exact: true })).toHaveCount(0);
    await submitProductionBatch(page);
    await expect(page.getByRole('heading', { name: '生产单详情', exact: true })).toBeVisible();
    const order = await f.get();
    expect(order.completed_quantity).toBe(1);
    expect(JSON.stringify(order)).not.toMatch(/"(?:[^"\s]*cost_cents|stock)"\s*:/);
    await page.getByRole('tab', { name: '物料', exact: true }).click();
    const ledger = page.getByRole('table', { name: '生产物料台账', exact: true });
    await ledger.getByRole('button', { name: '查看详情 分层原料', exact: true }).focus();
    await ledger.getByRole('button', { name: '查看详情 分层原料', exact: true }).press('Enter');
    await expect(ledger.getByRole('button', { name: '收起详情 分层原料', exact: true })).toHaveAttribute('aria-expanded', 'true');
    await expect(ledger.getByText('材料成本', { exact: true })).toHaveCount(0);
    await expect(ledger.getByText('余料成本', { exact: true })).toHaveCount(0);
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await page.getByRole('button', { name: '查看批次 分层成品', exact: true }).click();
    await expect(page.getByRole('button', { name: '作废第 1 批', exact: true })).toHaveCount(0);
  } finally { await f.close(); }
});


for (const mode of ['desktop', 'mobile', 'pwa']) test(`${mode} chooses partial stock supply while creating an order`, async ({ page, browser }) => {
  test.setTimeout(90000);
  const context = mode === 'pwa' ? await browser.newContext({ locale:'zh-CN', serviceWorkers:'allow', viewport:{width:390,height:844}, userAgent:iphone }) : null;
  if (context) page = await context.newPage();
  if (mode !== 'desktop') {
    await page.setViewportSize({width:390,height:844});
    await page.addInitScript(ua => Object.defineProperty(navigator,'userAgent',{value:ua}),iphone);
  }
  const f = await fixture(page), errors = [];
  page.on('pageerror',error => errors.push(error.message));
  try {
    f.db.prepare('UPDATE products SET stock=8,inventory_value_cents=800 WHERE id=?').run(f.half.id);
    await page.goto(`${f.base}/#production`);
    if (context) await page.evaluate(() => navigator.serviceWorker.ready);
    await page.getByRole('button',{name:'新建生产单',exact:true}).click();
    await page.getByRole('button',{name:/^选择配方 分层成品 · 成品配方 #/}).click();
    await page.getByLabel('计划产量',{exact:true}).fill('10');
    const { chooseOption } = await import('./dropdown-helpers.js');
    const source = page.getByRole('combobox',{name:'分层半成品［1］用料来源',exact:true});
    await chooseOption(source,'stock');
    await expect(page.getByRole('combobox',{name:'分层半成品［1］本次生产配方',exact:true})).toHaveCount(0);
    await chooseOption(source,'produce');
    await chooseOption(source,'partial');
    await page.getByLabel('分层半成品［1］库存领用数量',{exact:true}).fill('5');
    await page.getByRole('button',{name:'重新测算用料',exact:true}).click();
    await expect(page.locator('.production-supply')).toContainText('本层需求 20 件 · 当前库存 8 件');
    await expect(page.locator('.production-supply')).toContainText('库存领用 5 件 · 本单生产 15 件');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path:test.info().outputPath('production-supply.png'), fullPage:true });
    await expect(page.locator('.production-material').filter({has:page.getByText('分层半成品',{exact:true})})).toContainText('5 件');
    await page.getByRole('button',{name:'保存生产草稿',exact:true}).click();
    await expect(page.getByRole('heading',{name:'生产单详情',exact:true})).toBeVisible();
    const order = f.db.prepare('SELECT * FROM production_orders ORDER BY id DESC LIMIT 1').get();
    const items = f.db.prepare('SELECT product_id,planned_quantity FROM production_items WHERE production_id=? ORDER BY position').all(order.id);
    expect(items.map(row=>[row.product_id,row.planned_quantity])).toEqual([[f.half.id,5],[f.raw.id,45]]);
    expect(f.db.prepare('SELECT stock FROM products WHERE id=?').get(f.half.id).stock).toBe(8);
    expect(f.db.prepare('SELECT usage_mode FROM bom_items WHERE bom_id=?').get(f.parent.id).usage_mode).toBe('explode');
    expect(errors).toEqual([]);
  } finally { await f.close(); await context?.close(); }
});

for (const mode of ['desktop', 'mobile', 'pwa']) test(`${mode} supplements produce-only semi without a plan cap and returns unused stock`, async ({ page, browser }) => {
  test.setTimeout(90000);
  const context=mode==='pwa'?await browser.newContext({locale:'zh-CN',serviceWorkers:'allow',viewport:{width:390,height:844},userAgent:iphone}):null;
  if(context)page=await context.newPage();
  if(mode!=='desktop') {await page.setViewportSize({width:390,height:844});await page.addInitScript(ua=>Object.defineProperty(navigator,'userAgent',{value:ua}),iphone);}
  const f=await fixture(page),errors=[];page.on('pageerror',e=>errors.push(e.message));
  try {
    f.db.prepare('UPDATE products SET stock=30,inventory_value_cents=9000 WHERE id=?').run(f.half.id);
    const extraName = '配方外原料';
    const extra = await f.post('/products', { name: extraName, barcode: randomUUID(), category: '生产', unit: '件', cost: 1, price: 2, threshold: 0 });
    f.db.prepare('UPDATE products SET stock=2,inventory_value_cents=200 WHERE id=?').run(extra.id);
    await page.goto(`${f.base}/#production`);if(context)await page.evaluate(()=>navigator.serviceWorker.ready);
    await page.getByRole('button',{name:`查看生产单 ${f.draft.number}`,exact:true}).click();
    await page.getByRole('tab',{name:'物料',exact:true}).click();
    await page.getByRole('button',{name:'申请补料',exact:true}).click();
    await page.getByRole('searchbox',{name:'搜索材料',exact:true}).fill('分层半成品');
    await page.getByRole('button',{name:'添加材料 分层半成品',exact:true}).click();
    await page.getByLabel('分层半成品补料数量',{exact:true}).fill('25');
    await page.getByRole('searchbox',{name:'搜索材料',exact:true}).fill(extraName);
    await page.getByRole('button',{name:`添加材料 ${extraName}`,exact:true}).click();
    await page.getByLabel(`${extraName}补料数量`,{exact:true}).fill('2');
    await page.getByRole('button',{name:'提交补料申请',exact:true}).click();
    await expect(page.getByRole('heading',{name:'生产单详情',exact:true})).toBeVisible();
    let o=await f.get(),doc=o.material_documents.at(-1);
    expect(doc.items.find(item => item.product_id === f.half.id).quantity).toBe(25);
    await f.post(`/production-material-documents/${doc.id}/confirm`,{version:doc.version});
    await page.reload();
    await page.getByRole('button',{name:`查看生产单 ${f.draft.number}`,exact:true}).click();
    await page.getByRole('tab',{name:'生产进度',exact:true}).click();
    const progress = name => page.locator('.production-progress-item').filter({ has: page.getByRole('button', { name: `查看批次 ${name}`, exact: true }) });
    const root = progress('分层成品'), half = progress('分层半成品');
    const varianceToggle = stage => stage.getByRole('button', { name: '查看累计投入差异', exact: true });
    await varianceToggle(root).click();
    await varianceToggle(half).click();
    await expect(root.locator('.stage-cumulative-input').getByRole('cell')).toHaveText(['分层半成品', '0 件', '0 件', '0 件']);
    await expect(half.locator('.stage-cumulative-input').getByRole('cell')).toHaveText(['分层原料', '0 件', '0 件', '0 件']);
    await varianceToggle(root).click();
    await varianceToggle(half).click();
    await page.getByRole('button',{name:'登记 分层成品',exact:true}).click();
    await page.getByLabel('本次数量',{exact:true}).fill('10');
    await adjustUsage(page);
    await expect(page.getByLabel('分层半成品实际耗料',{exact:true})).toHaveValue('0');
    await expect(page.getByLabel('分层半成品（补料投入）实际耗料',{exact:true})).toHaveValue('20');
    await page.getByLabel(`${extraName}（补料投入）实际耗料`,{exact:true}).fill('2');
    await submitProductionBatch(page);
    await expect(page.getByRole('heading',{name:'生产单详情',exact:true})).toBeVisible();
    o=await f.get();expect(o.items.find(i=>i.product_id===f.half.id).available_quantity).toBe(5);
    expect(o.items.find(i=>i.product_id===f.raw.id).available_quantity).toBe(60);
    await page.getByRole('tab',{name:'生产进度',exact:true}).click();
    await varianceToggle(root).click();
    await varianceToggle(half).click();
    await expect(root.locator('.stage-cumulative-input').filter({ hasText: extraName }).getByRole('cell')).toHaveText([extraName, '2 件', '0 件', '2 件']);
    await expect(half.locator('.stage-cumulative-input').getByRole('cell')).toHaveText(['分层原料', '0 件', '0 件', '0 件']);
    await page.getByRole('tab',{name:'物料',exact:true}).click();
    await page.getByRole('button',{name:'申请退料',exact:true}).click();
    await page.getByLabel('分层半成品退料数量',{exact:true}).fill('5');
    await page.getByLabel('分层原料退料数量',{exact:true}).fill('0');
    await page.getByRole('button',{name:'提交退料申请',exact:true}).click();
    await expect(page.getByRole('heading',{name:'生产单详情',exact:true})).toBeVisible();
    o=await f.get();doc=o.material_documents.at(-1);await f.post(`/production-material-documents/${doc.id}/confirm`,{version:doc.version});
    expect(f.db.prepare('SELECT stock FROM products WHERE id=?').get(f.half.id).stock).toBe(10);
    expect(errors).toEqual([]);
  } finally {await f.close();if(context)await context.close();}
});

for (const mode of ['desktop', 'mobile', 'pwa']) test(`${mode} registers one shared semi-finished task and consumes it for black and white cores`, async ({ page, browser }) => {
  test.setTimeout(90000);
  const context = mode === 'pwa' ? await browser.newContext({ locale: 'zh-CN', serviceWorkers: 'allow', viewport: { width: 390, height: 844 }, userAgent: iphone }) : null;
  if (context) page = await context.newPage();
  if (mode !== 'desktop') {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(ua => Object.defineProperty(navigator, 'userAgent', { value: ua }), iphone);
  }
  const f = await fixture(page, true, true), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(`${f.base}/#production`);
    if (context) await page.evaluate(() => navigator.serviceWorker.ready);
    await page.getByRole('button', { name: `查看生产单 ${f.draft.number}`, exact: true }).click();
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    const shared = page.locator('.production-progress-item').filter({ hasText: '共用半成品' });
    await expect(shared).toHaveCount(1);
    await expect(shared).toContainText('芯线黑色、芯线白色');
    await expect(shared).toContainText('/ 20 件');
    await page.getByRole('button', { name: '登记 绞合', exact: true }).click();
    await expect(page.getByRole('radio', { name: /绞合/ })).toHaveCount(1);
    await page.getByLabel('本次数量', { exact: true }).fill('16');
    await page.getByLabel('线盘号／批次备注', { exact: true }).fill('R001');
    await adjustUsage(page);
    await expect(page.getByLabel('分层原料实际耗料', { exact: true })).toHaveValue('48');
    await submitProductionBatch(page);
    let order = await f.get();
    expect(order.stage_pools[0].completed_quantity).toBe(16);
    expect(order.stage_pools[0].available_quantity).toBe(16);
    expect(order.receipt_documents).toHaveLength(0);
    for (const [name, quantity] of [['芯线黑色', '5'], ['芯线白色', '8']]) {
      await page.getByRole('tab', { name: '生产进度', exact: true }).click();
      await page.getByRole('button', { name: `登记 ${name}`, exact: true }).click();
      await page.getByLabel('本次数量', { exact: true }).fill(quantity);
      await adjustUsage(page);
      await expect(page.getByLabel('分层半成品实际耗料', { exact: true })).toHaveValue(quantity);
      await submitProductionBatch(page);
    }
    order = await f.get();
    expect(order.stage_pools[0].available_quantity).toBe(3);
    expect(order.stage_pools[0].consumed_quantity).toBe(13);
    expect(order.stage_pools[0].pool_usages.map(row => [row.name, row.quantity])).toEqual([['芯线黑色', 5], ['芯线白色', 8]]);
    expect(order.items[0].available_quantity).toBe(12);
    expect(JSON.stringify(order)).not.toMatch(/cost_cents/);
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await shared.getByText('查看实际领用去向', { exact: true }).click();
    await expect(shared.getByRole('row').filter({ hasText: '芯线黑色' }).getByRole('cell').last()).toHaveText('5 件');
    await expect(shared.getByRole('row').filter({ hasText: '芯线白色' }).getByRole('cell').last()).toHaveText('8 件');
    await shared.getByRole('button', { name: '查看批次 分层半成品', exact: true }).click();
    await expect(page.getByText('R001', { exact: true })).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  } finally { await f.close(); await context?.close(); }
});

for (const mode of ['desktop','mobile','pwa']) test(`${mode} requests remaining semi-finished stock and warehouse approves`,async({page,browser})=>{
  test.setTimeout(90000);
  const context=mode==='pwa'?await browser.newContext({locale:'zh-CN',serviceWorkers:'allow',viewport:{width:390,height:844},userAgent:iphone}):null;
  if(context)page=await context.newPage();
  if(mode==='mobile'){await page.setViewportSize({width:390,height:844});await page.addInitScript(ua=>Object.defineProperty(navigator,'userAgent',{value:ua}),iphone);}
  const f=await fixture(page);
  try {
    let o=await f.get();
    o=await f.post(`/production-orders/${o.id}/stages/complete`,{version:o.version,path:'1',completed_quantity:12,items:[{path:'1.1',quantity:36}],finish_order:false});
    o=await f.post(`/production-orders/${o.id}/stages/complete`,{version:o.version,path:'',completed_quantity:5,items:[{path:'1',quantity:10}],scraps:[],finish_order:false});
    page.on('dialog',dialog=>dialog.accept());
    await page.goto(`${f.base}/#production`);
    if(context)await page.evaluate(()=>navigator.serviceWorker.ready);
    await page.getByRole('button',{name:`查看生产单 ${o.number}`,exact:true}).click();
    await page.getByRole('tab',{name:'生产进度',exact:true}).click();
    const panel=page.getByRole('region',{name:'剩余半成品入库',exact:true});
    await panel.getByRole('combobox',{name:'入库半成品',exact:true}).click();
    await page.getByRole('option',{name:/分层半成品 · 1 · 2 件/}).click();
    await panel.getByRole('button',{name:'填入全部余额',exact:true}).click();
    await expect(panel.getByLabel('半成品入库数量',{exact:true})).toHaveValue('2');
    await panel.getByRole('button',{name:'申请半成品入库',exact:true}).click();
    await expect(panel.getByRole('button',{name:'取消半成品入库申请',exact:true})).toBeVisible();
    o=await f.get();const doc=o.receipt_documents.find(d=>d.kind==='stage');
    expect(o.stages.find(s=>s.path==='1').available_quantity).toBe(0);
    expect(f.db.prepare('SELECT stock FROM products WHERE id=?').get(f.half.id).stock).toBe(0);
    await page.goto(`${f.base}/#purchases?approval=receipts`);
    await page.getByRole('button',{name:`查看并审批 ${doc.number}`,exact:true}).click();
    await page.getByRole('button',{name:'批准并确认入库',exact:true}).click();
    await expect.poll(()=>f.db.prepare('SELECT stock FROM products WHERE id=?').get(f.half.id).stock).toBe(2);
    o=await f.get();expect(o.stages.find(s=>s.path==='1').received_quantity).toBe(2);
    expect((await f.post(`/production-orders/${o.id}/finish`,{version:o.version})).status).toBe('completed');
  } finally {await f.close();await context?.close();}
});
