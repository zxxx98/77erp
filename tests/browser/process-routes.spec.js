import { dismissApprovalNotices } from './production-ui-helpers.js';
import { test, expect, devices } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { createApp } from '../../server/app.js';
import sharp from 'sharp';
import { BinaryBitmap, DecodeHintType, HybridBinarizer, QRCodeReader, RGBLuminanceSource } from '@zxing/library';
import { productionRegistrationUrl } from '../../shared/production-link.js';

const graph = { nodes:[{id:'cut',name:'下料',note:'按图下料',x:24,y:24},{id:'out',name:'检验',note:'',x:244,y:24}],edges:[{from:'cut',to:'out'}] };
async function fixture(page,{worker=false,multi=false,repeated=false}={}) {
  await dismissApprovalNotices(page);
  const {app,db}=createApp(':memory:');const server=app.listen(0,'127.0.0.1');await new Promise(resolve=>server.once('listening',resolve));const base=`http://127.0.0.1:${server.address().port}`;
  const post=async(path,body)=>{const response=await page.request.post(`${base}/api${path}`,{data:{request_id:randomUUID(),schema_version:2,stage_schema_version:1,operation_schema_version:1,...body}});const result=await response.json();expect(response.ok(),JSON.stringify(result)).toBe(true);return result;};
  await post('/auth/setup',{username:'routeadmin',password:'Route-test-123'});await post('/settings/reset',{confirmation:'RESET_BUSINESS_DATA'});
  const route=await post('/process-routes',{name:'凳架路线',note:'测试路线',enabled:1,graph});
  const product=(name,routed=false)=>post('/products',{name,barcode:randomUUID(),category:'生产',unit:'件',cost:1,price:2,threshold:0,production_type:routed?'成品':'原料',default_route_id:routed?route.id:null});
  const raw=await product('钢管'),half=await product('凳架',true),output=multi?await product('凳子',true):half;
  db.prepare('UPDATE products SET stock=1000,inventory_value_cents=100000 WHERE id=?').run(raw.id);
  const bom=(product_id,name,items)=>post('/boms',{name,product_id,base_quantity:1,base_unit:'件',note:'',enabled:1,items});
  const child=await bom(half.id,'凳架配方',[{product_id:raw.id,quantity:2,unit:'件',note:''}]);
  const branches=[];
  if(repeated) for(const name of ['黑芯','白芯']) {
    const branchProduct=await product(name);
    const branch=await bom(branchProduct.id,name+'配方',[{product_id:half.id,quantity:1,unit:'件',note:'',usage_mode:'explode',child_bom_id:child.id}]);
    branches.push({product_id:branchProduct.id,quantity:1,unit:'件',note:'',usage_mode:'explode',child_bom_id:branch.id});
  }
  const root=repeated?await bom(output.id,'双支配方',branches):multi?await bom(output.id,'凳子配方',[{product_id:half.id,quantity:1,unit:'件',note:'',usage_mode:'explode',child_bom_id:child.id}]):child;
  let group=null;
  if(worker){group=await post('/production-groups',{name:'工艺生产组',description:''});const position=await post('/positions',{name:'工序登记员',access_mode:'production_only',permissions:['production_register']});await post('/users',{username:'routeworker',employee_no:'routeworker',password:'Worker-test-123',name:'李四',role:'employee',position_id:position.id,production_group_id:group.id});}
  const plan=await post('/production-orders/prepare',{bom_id:root.id,bom_version:root.version,planned_quantity:10});
  const draft=await post('/production-orders',{bom_id:root.id,bom_version:root.version,planned_quantity:10,structure_token:plan.structure_token,note:'',production_group_id:group?.id});
  const started=await post(`/production-orders/${draft.id}/start`,{version:draft.version}),doc=started.material_documents[0];await post(`/production-material-documents/${doc.id}/confirm`,{version:doc.version});
  const sourceId=db.prepare("SELECT value FROM app_metadata WHERE key='instance_id'").get().value;
  const link=productionRegistrationUrl({origin:base,warehouseId:1,orderId:draft.id,number:draft.number,sourceId});
  const get=async()=> (await page.request.get(`${base}/api/production-orders/${draft.id}`)).json();
  return {base,db,post,route,draft,link,raw,half,output,child,root,get,close:async()=>{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));db.close();}};
}

for (const mode of ['desktop', 'mobile', 'pwa']) test(`${mode} maintains model price tables and selects one for a BOM`, async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN', ...(mode === 'desktop' ? {} : devices['iPhone 13']), serviceWorkers: mode === 'pwa' ? 'allow' : 'block' });
  const page = await context.newPage(), f = await fixture(page), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(`${f.base}/#process-routes`);
    if (mode === 'pwa') await page.evaluate(() => navigator.serviceWorker.ready);
    await page.getByRole('button', { name: '编辑路线', exact: true }).click();
    const tableName = page.getByRole('textbox', { name: '单价表名称（型号）', exact: true });
    const priceTools = page.locator('.process-price-tools');
    await expect(tableName).toHaveValue('');
    await expect(priceTools).toContainText('默认单价表');
    await expect(page.getByRole('button', { name: '删除单价表' })).toHaveCount(0);
    await tableName.fill('A型号');
    await expect(priceTools).toContainText('A型号（默认）');
    await page.getByRole('spinbutton', { name: '下料 计件单价', exact: true }).fill('1');
    await page.getByRole('button', { name: '新增单价表', exact: true }).click();
    await tableName.fill('B型号');
    await expect(page.getByRole('spinbutton', { name: '下料 计件单价', exact: true })).toHaveValue('1');
    await page.getByRole('spinbutton', { name: '下料 计件单价', exact: true }).fill('2.5');
    await page.getByRole('combobox', { name: '下料 工资币种', exact: true }).click();
    await page.getByRole('option', { name: 'USD', exact: true }).click();
    await page.screenshot({ path: test.info().outputPath('model-price-tables.png'), fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: '保存路线', exact: true }).click();
    await expect(page.getByRole('status').filter({ hasText: '工艺路线已保存' })).toBeVisible();
    const savedGraph = JSON.parse(f.db.prepare('SELECT graph FROM process_routes WHERE id=?').get(f.route.id).graph);
    const tableId = savedGraph.price_tables[0].id;
    expect(savedGraph.default_price_table_name).toBe('A型号');
    expect(savedGraph.nodes[0].unit_price).toBe(1);
    expect(savedGraph.price_tables[0].prices.cut).toEqual({ unit_price: 2.5, currency: 'USD' });
    await page.goto(`${f.base}/#bom`);
    await page.locator('.bom-list-item').filter({ hasText: '凳架配方' }).getByRole('button', { name: '编辑', exact: true }).click();
    await page.getByRole('combobox', { name: '单价表', exact: true }).click();
    await expect(page.getByRole('option', { name: 'A型号（默认）', exact: true })).toBeVisible();
    await page.getByRole('option', { name: 'B型号', exact: true }).click();
    await page.screenshot({ path: test.info().outputPath('bom-model-price-table.png'), fullPage: true });
    await page.getByRole('button', { name: '保存BOM', exact: true }).click();
    await expect.poll(() => f.db.prepare('SELECT route_price_table_id FROM boms WHERE id=?').get(f.root.id).route_price_table_id).toBe(tableId);
    await page.reload();
    await page.locator('.bom-list-item').filter({ hasText: '凳架配方' }).getByRole('button', { name: '编辑', exact: true }).click();
    await expect(page.locator('.process-picker .dropdown').filter({ has: page.getByRole('combobox', { name: '单价表', exact: true }) })).toContainText('B型号');
    const bom = f.db.prepare('SELECT version FROM boms WHERE id=?').get(f.root.id);
    const plan = await f.post('/production-orders/prepare', { bom_id: f.root.id, bom_version: bom.version, planned_quantity: 2 });
    const order = await f.post('/production-orders', { bom_id: f.root.id, bom_version: bom.version, planned_quantity: 2, structure_token: plan.structure_token, note: '' });
    expect(order.operation_routes[0].graph.price_table_id).toBe(tableId);
    expect(order.operation_routes[0].graph.nodes[0].unit_price).toBe(2.5);
    expect((await f.get()).operation_routes[0].graph.nodes[0].unit_price).toBeUndefined();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  } finally { await f.close(); await context.close(); }
});

for (const mode of ['desktop', 'mobile', 'pwa']) test(`${mode} zooms and pans the process canvas and moves nodes at the current scale`, async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN', ...(mode === 'desktop' ? {} : devices['iPhone 13']), serviceWorkers: mode === 'pwa' ? 'allow' : 'block' });
  const page = await context.newPage(), f = await fixture(page), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(`${f.base}/#process-routes`);
    if (mode === 'pwa') await page.evaluate(() => navigator.serviceWorker.ready);
    await page.getByRole('button', { name: '编辑路线', exact: true }).click();
    if (mode !== 'desktop') await page.getByRole('button', { name: '流程图', exact: true }).click();
    const canvas = page.locator('.process-canvas-scroll'), tools = page.getByRole('group', { name: '画布缩放', exact: true });
    const node = canvas.locator('.process-node').filter({ hasText: '下料' });
    await canvas.scrollIntoViewIfNeeded();
    const before = await node.boundingBox(), center = { x: before.x + before.width / 2, y: before.y + before.height / 2 };
    await page.mouse.move(center.x, center.y);
    const scroll = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, -180);
    await expect.poll(() => tools.getByRole('status', { name: '缩放比例' }).textContent()).not.toBe('100%');
    const enlarged = await node.boundingBox(), scale = enlarged.width / before.width;
    expect(scale).toBeGreaterThan(1);
    expect(Math.abs(enlarged.x + enlarged.width / 2 - center.x)).toBeLessThan(2);
    expect(Math.abs(enlarged.y + enlarged.height / 2 - center.y)).toBeLessThan(2);
    expect(await page.evaluate(() => scrollY)).toBe(scroll);
    const box = await canvas.boundingBox(), start = { x: box.x + 80, y: box.y + box.height - 30 }, end = { x: start.x + 40, y: start.y - 35 };
    if (mode === 'desktop') {
      await page.mouse.move(start.x, start.y); await page.mouse.down();
      await page.mouse.move(end.x, end.y, { steps: 8 }); await page.mouse.up();
    } else {
      const session = await context.newCDPSession(page);
      await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [start] });
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [end] });
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await session.detach();
    }
    const panned = await node.boundingBox();
    expect(panned.x - enlarged.x).toBeCloseTo(40, 0);
    expect(panned.y - enlarged.y).toBeCloseTo(-35, 0);
    // Panning never edits the route, and moving a node divides by the zoom.
    expect(await node.evaluate(element => element.style.left)).toBe('24px');
    await page.mouse.move(panned.x + panned.width / 2, panned.y + panned.height / 2); await page.mouse.down();
    await page.mouse.move(panned.x + panned.width / 2 + 30 * scale, panned.y + panned.height / 2 + 20 * scale, { steps: 8 }); await page.mouse.up();
    await expect.poll(() => node.evaluate(element => element.style.left)).toBe('54px');
    await expect.poll(() => node.evaluate(element => element.style.top)).toBe('44px');
    // Moving the pointer after release must not keep dragging the node.
    await page.mouse.move(panned.x + panned.width / 2 + 80, panned.y + panned.height / 2 + 80);
    expect(await node.evaluate(element => element.style.left)).toBe('54px');
    await tools.getByRole('button', { name: '重置视图', exact: true }).click();
    await expect(tools.getByRole('status', { name: '缩放比例' })).toHaveText('100%');
    await page.getByRole('button', { name: '保存路线', exact: true }).click();
    await expect(page.getByText('工艺路线已保存', { exact: true })).toBeVisible();
    const saved = JSON.parse(f.db.prepare('SELECT graph FROM process_routes WHERE id=?').get(f.route.id).graph);
    expect(saved.nodes[0]).toMatchObject({ x: 54, y: 44 });
    expect(saved.nodes[1]).toMatchObject({ x: 244, y: 24 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  } finally { await f.close(); await context.close(); }
});

for(const device of ['desktop','iPhone 13']) test(`${device} creates and edits a connected route using graph or predecessor list`,async({browser})=>{
  const context=await browser.newContext({locale:'zh-CN',...(device==='desktop'?{}:devices[device]),serviceWorkers:'block'});const page=await context.newPage(),f=await fixture(page),errors=[];page.on('pageerror',error=>errors.push(error.message));
  try{
    await page.goto(`${f.base}/#process-routes`);await expect(page.getByRole('heading',{name:'工艺路线',exact:true})).toBeVisible();
    await page.getByRole('button',{name:'新建路线',exact:true}).click();await page.getByLabel('路线名称',{exact:true}).fill('新凳架工艺');
    await page.getByLabel('工序名称',{exact:true}).fill('切割');
    await page.getByRole('button',{name:'添加工序',exact:true}).click();await page.getByLabel('工序名称',{exact:true}).fill('焊接');
    await page.getByRole('checkbox',{name:'切割',exact:true}).check();await page.getByRole('button',{name:'自动排列',exact:true}).click();
    if(device==='desktop'){
      const box=await page.locator('.process-node').filter({hasText:'焊接'}).boundingBox();await page.mouse.move(box.x+30,box.y+25);await page.mouse.down();await page.mouse.move(box.x+50,box.y+65,{steps:5});await page.mouse.up();
    }
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.screenshot({path:test.info().outputPath('route-editor.png'),fullPage:true});
    await page.getByRole('button',{name:'保存路线',exact:true}).click();await expect(page.getByText('工艺路线已保存',{exact:true})).toBeVisible();
    const route=f.db.prepare("SELECT * FROM process_routes WHERE name='新凳架工艺'").get(),saved=JSON.parse(route.graph);expect(saved.nodes.map(n=>n.name)).toEqual(['切割','焊接']);expect(saved.edges).toHaveLength(1);if(device==='desktop')expect(saved.nodes[1].y).toBeGreaterThan(24);
    expect(errors).toEqual([]);
  }finally{await f.close();await context.close();}
});

for (const mode of ['desktop', 'iPhone 13', 'Pixel 7', 'pwa']) test(`${mode} edits route with handles and canvas or edge menus`, async ({ browser }) => {
  const touch = mode !== 'desktop';
  const context = await browser.newContext({ locale: 'zh-CN', ...(touch ? devices[mode === 'pwa' ? 'iPhone 13' : mode] : { viewport: { width: 1440, height: 1000 } }), serviceWorkers: mode === 'pwa' ? 'allow' : 'block' });
  const page = await context.newPage(), f = await fixture(page), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const gesture = async (start, end, hold = false) => {
    if (touch) {
      const session = await context.newCDPSession(page);
      await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: start.x, y: start.y }] });
      if (hold) await page.waitForTimeout(650);
      else for (let i = 1; i <= 6; i++) await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: start.x + (end.x - start.x) * i / 6, y: start.y + (end.y - start.y) * i / 6 }] });
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await session.detach();
    } else if (hold) await page.mouse.click(start.x, start.y, { button: 'right' });
    else { await page.mouse.move(start.x, start.y); await page.mouse.down(); await page.mouse.move(end.x, end.y, { steps: 6 }); await page.mouse.up(); }
  };
  const canvasPoint = async (x, y) => {
    const region = page.getByRole('region', { name: '流程图', exact: true });
    await region.evaluate(el => { el.scrollLeft = 0; el.scrollTop = 0; el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -200); });
    const box = await region.boundingBox();
    return { x: box.x + Math.min(x, box.width - 30), y: box.y + y };
  };
  const handleDrag = async (label, x, y) => {
    const end = await canvasPoint(x, y), handle = page.getByRole('button', { name: label, exact: true });
    await expect(handle).toBeVisible();
    const box = await handle.boundingBox();
    await gesture({ x: box.x + box.width / 2, y: box.y + box.height / 2 }, end);
  };
  try {
    await page.goto(`${f.base}/#process-routes`);
    if (mode === 'pwa') await page.evaluate(() => navigator.serviceWorker.ready);
    await page.getByRole('button', { name: '新建路线', exact: true }).click();
    await page.getByLabel('路线名称', { exact: true }).fill('手势路线');
    await page.getByLabel('工序名称', { exact: true }).fill('A');
    await page.getByRole('button', { name: '流程图', exact: true }).click();
    await handleDrag('从 A 拖出后续工序', 300, 180);
    await expect(page.locator('.process-node')).toHaveCount(2);
    await page.getByLabel('工序名称', { exact: true }).fill('B');
    await handleDrag('从 A 拖出前置工序', 45, 280);
    await expect(page.locator('.process-node')).toHaveCount(3);
    await page.getByLabel('工序名称', { exact: true }).fill('P');
    await canvasPoint(40, 40);
    const edgePoint = await page.locator('.process-edge-hit').first().evaluate(el => { const p = el.getPointAtLength(el.getTotalLength() / 2), r = el.ownerSVGElement.getBoundingClientRect(); return { x: r.x + p.x, y: r.y + p.y }; });
    await gesture(edgePoint, edgePoint, true);
    await expect(page.getByRole('menuitem', { name: '插入工序', exact: true })).toBeVisible();
    await page.getByRole('menuitem', { name: '插入工序', exact: true }).click();
    await expect(page.locator('.process-node')).toHaveCount(4);
    await page.getByLabel('工序名称', { exact: true }).fill('C');
    await canvasPoint(110, 180);
    const blank = await page.locator('.process-canvas').evaluate(el => {
      const r = el.getBoundingClientRect(), viewport = el.parentElement.getBoundingClientRect();
      for (let y = Math.max(r.top + 130, 210); y < Math.min(viewport.bottom - 20, innerHeight - 100); y += 35) {
        for (let x = Math.max(r.left + 40, viewport.left + 25); x < viewport.right - 25; x += 35) {
          if (document.elementFromPoint(x, y) === el) return { x, y };
        }
      }
      throw new Error('No visible empty canvas point');
    });
    await gesture(blank, blank, true);
    await expect(page.getByRole('menuitem', { name: '新建工序', exact: true })).toBeVisible();
    await page.getByRole('menuitem', { name: '新建工序', exact: true }).click();
    await expect(page.locator('.process-node')).toHaveCount(5);
    await page.getByLabel('工序名称', { exact: true }).fill('D');
    await page.locator('.process-node').filter({ has: page.getByText('B', { exact: true }) }).click();
    await page.getByRole('checkbox', { name: 'D', exact: true }).check();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: test.info().outputPath('graph-gestures.png'), fullPage: true });
    await page.getByRole('button', { name: '保存路线', exact: true }).click();
    await expect(page.getByText('工艺路线已保存', { exact: true })).toBeVisible();
    const saved = JSON.parse(f.db.prepare("SELECT graph FROM process_routes WHERE name='手势路线'").get().graph);
    const names = new Map(saved.nodes.map(n => [n.id, n.name]));
    expect(saved.edges.map(e => `${names.get(e.from)}>${names.get(e.to)}`).sort()).toEqual(['A>C', 'C>B', 'D>B', 'P>A']);
    expect(saved.nodes.find(n => n.name === 'A')).toMatchObject({ x: 24, y: 24 });
    expect(errors).toEqual([]);
  } finally { await f.close(); await context.close(); }
});

for (const touch of [false, true]) test(`${touch ? 'touch' : 'desktop'} compact legacy route keeps both handles and edge reachable`, async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN', ...(touch ? devices['Pixel 7'] : {}) });
  const page = await context.newPage(), f = await fixture(page);
  try {
    const compact = { ...graph, nodes: graph.nodes.map((n, i) => ({ ...n, x: 24 + i * 200 })) };
    f.db.prepare('UPDATE process_routes SET graph=? WHERE id=?').run(JSON.stringify(compact), f.route.id);
    await page.goto(`${f.base}/#process-routes`);
    await page.getByRole('button', { name: '编辑路线', exact: true }).click();
    await page.getByRole('button', { name: '流程图', exact: true }).click();
    await page.locator('.process-canvas-scroll').evaluate(el => { el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -200); });
    const hit = await page.locator('.process-edge-hit').evaluate(el => { const p = el.getPointAtLength(el.getTotalLength() / 2), r = el.ownerSVGElement.getBoundingClientRect(); return document.elementFromPoint(r.x + p.x, r.y + p.y)?.classList.contains('process-edge-hit'); });
    expect(hit).toBe(true);
    const handle = page.getByRole('button', { name: '从 下料 拖出后续工序', exact: true });
    expect(await handle.evaluate(el => { const r = el.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === el; })).toBe(true);
  } finally { await f.close(); await context.close(); }
});

test('long operation labels do not overlap newly created nodes', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN' }), page = await context.newPage(), f = await fixture(page);
  try {
    await page.goto(`${f.base}/#process-routes`);
    await page.getByRole('button', { name: '新建路线', exact: true }).click();
    await page.getByLabel('工序名称', { exact: true }).fill('很长的工序名称'.repeat(10));
    await page.getByLabel('作业说明', { exact: true }).fill('作业说明'.repeat(50));
    await page.locator('.process-node-handle').first().press('Enter');
    const bounds = await page.locator('.process-node').evaluateAll(nodes => nodes.map(n => { const r = n.getBoundingClientRect(); return { top: r.top, bottom: r.bottom }; }));
    expect(bounds[1].top).toBeGreaterThanOrEqual(bounds[0].bottom);
  } finally { await f.close(); await context.close(); }
});

test('graph gestures cancel cleanly and use scrolled canvas coordinates', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN' }), page = await context.newPage(), f = await fixture(page);
  try {
    await page.goto(`${f.base}/#process-routes`);
    await page.getByRole('button', { name: '新建路线', exact: true }).click();
    await page.getByLabel('工序名称', { exact: true }).fill('A');
    const handle = page.getByRole('button', { name: '从 A 拖出后续工序', exact: true });
    await handle.click();
    await expect(page.locator('.process-node')).toHaveCount(1);
    for (const cancel of ['Escape', 'pointercancel', 'outside', 'node']) {
      await handle.scrollIntoViewIfNeeded();
      const box = await handle.boundingBox(), end = { x: box.x + 100, y: box.y + 100 };
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down(); await page.mouse.move(end.x, end.y, { steps: 3 });
      await expect(page.locator('.process-edge-preview')).toBeVisible();
      if (cancel === 'Escape') await page.keyboard.press('Escape');
      if (cancel === 'pointercancel') await handle.dispatchEvent('pointercancel', { pointerId: 1 });
      if (cancel === 'outside') await page.mouse.move(5, 5);
      if (cancel === 'node') await page.mouse.move(box.x - 80, box.y);
      await page.mouse.up();
      await expect(page.locator('.process-edge-preview')).toHaveCount(0);
      await expect(page.locator('.process-node')).toHaveCount(1);
    }
    for (let i = 0; i < 4; i++) await page.locator('.process-node-handle').last().press('Enter');
    await expect(page.locator('.process-node')).toHaveCount(5);
    const region = page.locator('.process-canvas-scroll');
    await region.evaluate(el => { el.scrollIntoView({ block: 'start' }); window.scrollBy(0, -200); el.scrollLeft = 200; });
    const box = await region.boundingBox(), point = { x: box.x + 120, y: box.y + 260 };
    const expected = await page.locator('.process-canvas').evaluate((el, p) => { const r = el.getBoundingClientRect(); return { x: Math.round(p.x - r.x - 92), y: Math.round(p.y - r.y - 41) }; }, point);
    await page.mouse.click(point.x, point.y, { button: 'right' });
    await expect(page.getByRole('menuitem', { name: '新建工序', exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toHaveCount(0);
    await page.mouse.click(point.x, point.y, { button: 'right' });
    await page.getByRole('menuitem', { name: '新建工序', exact: true }).press('Enter');
    await expect(page.locator('.process-node')).toHaveCount(6);
    expect(await page.locator('.process-node').last().evaluate(el => ({ x: parseFloat(el.style.left), y: parseFloat(el.style.top) }))).toEqual(expected);
    await page.getByRole('button', { name: '重置视图', exact: true }).click();
    await page.getByRole('button', { name: '缩小', exact: true }).click();
    await region.scrollIntoViewIfNeeded();
    const scaledFrame = await region.boundingBox();
    const end = { x: scaledFrame.x + scaledFrame.width - 40, y: scaledFrame.y + 330 };
    const scaledExpected = await page.locator('.process-canvas').evaluate((el, p) => {
      const bounds = el.getBoundingClientRect(), scale = bounds.width / el.offsetWidth;
      return { x: Math.round((p.x - bounds.x) / scale), y: Math.round((p.y - bounds.y) / scale - 41) };
    }, end);
    const scaledHandle = await handle.boundingBox();
    await page.mouse.move(scaledHandle.x + scaledHandle.width / 2, scaledHandle.y + scaledHandle.height / 2); await page.mouse.down();
    await page.mouse.move(end.x, end.y, { steps: 6 }); await page.mouse.up();
    await expect(page.locator('.process-node')).toHaveCount(7);
    expect(await page.locator('.process-node').last().evaluate(el => ({ x: parseFloat(el.style.left), y: parseFloat(el.style.top) }))).toEqual(scaledExpected);
  } finally { await f.close(); await context.close(); }
});

for (const mode of ['desktop', 'iPhone 13', 'Pixel 7', 'pwa']) test(`${mode} confirms route deletion, rejects references and stale versions, and returns from an empty last page`, async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN', ...(mode === 'desktop' ? {} : devices[mode === 'pwa' ? 'iPhone 13' : mode]), serviceWorkers: mode === 'pwa' ? 'allow' : 'block' });
  const page = await context.newPage(), f = await fixture(page), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    const unused = await f.post('/process-routes', { name: '待删除路线', note: '', enabled: 1, graph });
    f.db.prepare("UPDATE products SET production_type='半成品', default_route_id=? WHERE id=?").run(unused.id, f.raw.id);
    await page.goto(`${f.base}/#process-routes`);
    if (mode === 'pwa') await page.evaluate(() => navigator.serviceWorker.ready);
    const card = name => page.locator('.process-route-card').filter({ has: page.getByRole('heading', { name, exact: true }) });
    const halfProduct = f.db.prepare('SELECT * FROM products WHERE id=?').get(f.half.id);
    const typeFilter = page.getByRole('combobox', { name: '生产类型', exact: true });
    const searchInput = page.getByPlaceholder('搜索工艺路线、产物名称或编号', { exact: true });
    await expect(card(f.route.name)).toBeVisible();
    await expect(card(f.route.name)).toContainText(`关联产物：#${halfProduct.id} ${halfProduct.name}`);
    await expect(card(unused.name)).toHaveCount(0);
    await searchInput.fill(halfProduct.barcode);
    await expect(card(f.route.name)).toBeVisible();
    await searchInput.fill('钢管');
    await expect(card(f.route.name)).toHaveCount(0);
    await searchInput.fill('');
    await typeFilter.click();
    await page.getByRole('option', { name: '半成品', exact: true }).click();
    await expect(card(unused.name)).toBeVisible();
    await expect(card(f.route.name)).toHaveCount(0);
    await searchInput.fill('钢管');
    await expect(card(unused.name)).toBeVisible();
    await searchInput.fill('');
    f.db.prepare('UPDATE products SET default_route_id=NULL WHERE id=?').run(f.raw.id);
    const showAllTypes = async () => {
      await typeFilter.click();
      await page.getByRole('option', { name: '全部生产类型', exact: true }).click();
    };
    await showAllTypes();
    await expect(card(unused.name)).toBeVisible();
    page.once('dialog', async dialog => { expect(dialog.message()).toContain(`「${unused.name}」(#${unused.id})`); await dialog.dismiss(); });
    await card(unused.name).getByRole('button', { name: '删除路线', exact: true }).click();
    expect(f.db.prepare('SELECT id FROM process_routes WHERE id=?').get(unused.id)).toBeTruthy();
    page.once('dialog', dialog => dialog.accept());
    await card(f.route.name).getByRole('button', { name: '删除路线', exact: true }).click();
    await expect(page.getByRole('alert')).toContainText('已被物料引用');
    // Change the version after the list loads, without refreshing the browser.
    f.db.prepare("UPDATE process_routes SET note='其他用户修改' WHERE id=?").run(unused.id);
    page.once('dialog', dialog => dialog.accept());
    await card(unused.name).getByRole('button', { name: '删除路线', exact: true }).click();
    await expect(page.getByRole('alert')).toContainText('工艺路线已变化');
    await page.reload();
    await showAllTypes();
    page.once('dialog', dialog => dialog.accept());
    await card(unused.name).getByRole('button', { name: '删除路线', exact: true }).click();
    await expect(page.getByRole('status').filter({ hasText: '工艺路线已删除' })).toBeVisible();
    await expect(card(unused.name)).toHaveCount(0);
    expect(f.db.prepare('SELECT id FROM process_routes WHERE id=?').get(unused.id)).toBeUndefined();
    // Leave exactly one item on the second page, then delete it.
    for (let index = 0; index < 30; index++) await f.post('/process-routes', { name: `分页路线 ${index}`, note: '', enabled: 1, graph });
    const finalRoute = f.db.prepare("SELECT * FROM process_routes WHERE name='分页路线 0'").get();
    // The list defaults to custom order, so put this unreferenced row last explicitly.
    f.db.prepare('UPDATE process_routes SET sort_order=(SELECT MAX(sort_order)+1 FROM process_routes) WHERE id=?').run(finalRoute.id);
    await page.reload();
    await showAllTypes();
    await page.getByRole('button', { name: '下一页', exact: true }).click();
    await expect(page.locator('.process-route-card')).toHaveCount(1);
    await expect(card(finalRoute.name)).toBeVisible();
    page.once('dialog', dialog => dialog.accept());
    await card(finalRoute.name).getByRole('button', { name: '删除路线', exact: true }).click();
    await expect(page.locator('.process-route-card')).toHaveCount(30);
    await expect(page.getByRole('button', { name: '上一页', exact: true })).toBeDisabled();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  } finally { await f.close(); await context.close(); }
});

for (const mode of ['desktop', 'mobile', 'pwa']) test(`${mode} quick QR registration reports work and output with a scannable detail QR`, async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN', ...(mode === 'desktop' ? {} : devices['iPhone 13']), serviceWorkers: mode === 'pwa' ? 'allow' : 'block' });
  const page = await context.newPage(), f = await fixture(page), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(f.link);
    if (mode === 'pwa') await page.evaluate(() => navigator.serviceWorker.ready);
    await expect(page.getByRole('heading', { name: '生产登记', exact: true })).toBeVisible();
    // Operations can be selected before capacity is available; submission checks the quantity.
    await expect(page.getByRole('radio', { name: /检验/ })).toBeEnabled();
    const quantity = page.getByLabel('本次数量', { exact: true });
    await expect(quantity).toBeDisabled();
    await page.getByRole('radio', { name: /下料/ }).check();
    await quantity.fill('6');
    await page.getByRole('button', { name: '提交登记', exact: true }).dblclick();
    await expect(page.getByRole('status').filter({ hasText: '已登记 下料：6 件' })).toBeVisible();
    await expect(quantity).toHaveValue('');
    await expect(page.getByRole('radio', { name: /下料/ })).toBeChecked();
    let order = await f.get();
    expect(order.completed_quantity).toBeNull(); expect(order.receipt_documents).toHaveLength(0);
    expect(order.items[0].available_quantity).toBe(20); expect(order.operation_routes[0].reports).toHaveLength(1);
    await page.getByRole('radio', { name: /检验/ }).check();
    await quantity.fill('0');
    await page.getByRole('button', { name: '提交登记', exact: true }).click();
    await expect(page.getByRole('alert')).toContainText('数量需为正数');
    expect((await f.get()).operation_routes[0].reports).toHaveLength(1);
    await quantity.fill('4');
    await expect(page.getByRole('button', { name: '更多信息 / 调整用料', exact: true })).toHaveAttribute('aria-expanded', 'true');
    await page.getByRole('button', { name: '提交登记', exact: true }).click();
    await expect(page.getByRole('status').filter({ hasText: '已登记 检验：4 件' })).toBeVisible();
    order = await f.get();
    expect(order.completed_quantity).toBe(4); expect(order.items[0].available_quantity).toBe(12);
    expect(order.receipt_documents).toHaveLength(1); expect(order.operation_routes[0].reports).toHaveLength(2);
    expect(order.status).toBe('in_progress');
    await expect(quantity).toHaveValue('');
    await page.screenshot({ path: test.info().outputPath('quick-registration.png'), fullPage: true });
    await page.getByRole('button', { name: '返回单据详情', exact: true }).click();
    await page.getByRole('button', { name: '更多操作', exact: true }).click();
    const qr = page.getByRole('img', { name: '生产登记二维码', exact: true });
    await expect(qr).toBeVisible();
    await expect(page.getByRole('link', { name: '打开登记', exact: true })).toHaveAttribute('href', f.link);
    const symbol = await qr.evaluate(el => ({ svg: new XMLSerializer().serializeToString(el), size: el.viewBox.baseVal.width }));
    const width = symbol.size * 4;
    const pixels = await sharp(Buffer.from(symbol.svg)).resize(width, width).greyscale().removeAlpha().raw().toBuffer();
    const decoded = new QRCodeReader().decode(new BinaryBitmap(new HybridBinarizer(new RGBLuminanceSource(new Uint8ClampedArray(pixels), width, width))), new Map([[DecodeHintType.PURE_BARCODE, true]])).getText();
    expect(decoded).toBe(f.link);
    await page.screenshot({ path: test.info().outputPath('detail-registration-qr.png'), fullPage: true });
    await page.getByRole('button', { name: '刷新单据与库存', exact: true }).click();
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await page.getByRole('button', { name: '查看工序记录', exact: true }).click();
    await expect(page.getByText('工序登记记录', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: '作废工序记录', exact: true }).click();
    await expect(page.getByLabel('作废数量', { exact: true })).toHaveValue('6');
    await page.getByLabel('作废数量', { exact: true }).fill('1');
    await page.getByLabel('作废原因', { exact: true }).fill('纠正部分数量');
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: '确认作废工序记录', exact: true }).click();
    await expect.poll(async () => (await f.get()).operation_routes[0].operations.find(row => row.id === 'cut').completed_quantity).toBe(5);
    await page.getByRole('button', { name: '查看工序记录', exact: true }).click();
    await expect(page.locator('.process-history-void-reason')).toContainText('纠正部分数量');
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  } finally { await f.close(); await context.close(); }
});

test('mobile worker selects duplicate operation names across BOM layers and registers semi-finished output', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN', ...devices['iPhone 13'], serviceWorkers: 'block' });
  const page = await context.newPage(), f = await fixture(page, { worker: true, multi: true }), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await f.post('/auth/login', { username: 'routeworker', password: 'Worker-test-123' });
    await page.goto(f.link);
    await expect(page.getByRole('heading', { name: '生产登记', exact: true })).toBeVisible();
    const half = name => page.locator('.registration-option-row').filter({ hasText: '凳架配方' }).filter({ hasText: name }).getByRole('radio');
    await half('下料').check();
    const quantity = page.getByLabel('本次数量', { exact: true });
    await quantity.fill('3');
    await page.getByRole('button', { name: '提交登记', exact: true }).click();
    await expect(page.getByRole('status').filter({ hasText: '已登记 下料：3 件' })).toBeVisible();
    await half('检验').check(); await quantity.fill('3');
    await page.getByRole('button', { name: '提交登记', exact: true }).click();
    await expect(page.getByRole('status').filter({ hasText: '已登记 检验：3 件' })).toBeVisible();
    await expect(page.getByRole('combobox', { name: '作业员工', exact: true })).toHaveCount(0);
    const order = await f.get();
    expect(order.completed_quantity).toBeNull(); expect(order.stages.find(s => s.path === '1').available_quantity).toBe(3);
    expect(order.receipt_documents).toHaveLength(0); expect(order.operation_routes.find(r => r.path === '1').reports[0].worker_name).toBe('李四');
    expect(JSON.stringify(order)).not.toMatch(/"(?:[^"\s]*cost_cents|stock)"\s*:/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); expect(errors).toEqual([]);
  } finally { await f.close(); await context.close(); }
});

for(const device of ['desktop','iPhone 13']) test(`${device} binds a material default and selects a BOM override`,async({browser})=>{
  const context=await browser.newContext({locale:'zh-CN',...(device==='desktop'?{}:devices[device]),serviceWorkers:'block'});const page=await context.newPage(),f=await fixture(page),errors=[];page.on('pageerror',error=>errors.push(error.message));
  try{
    const special=await f.post('/process-routes',{name:'特殊检验路线',note:'',enabled:1,graph:{nodes:[{id:'special',name:'特殊检验',note:'',x:24,y:24}],edges:[]}});
    await page.goto(`${f.base}/#products`);
    const row=page.locator(device==='desktop'?'.product-table tbody tr':'.mw-product-list .mw-product-row').filter({hasText:'凳架'});
    if(device==='desktop')await row.getByRole('button',{name:'编辑',exact:true}).click();else{await row.getByRole('button',{name:'凳架，库存 0 件',exact:true}).click();await page.getByRole('button',{name:'编辑物料',exact:true}).click();}
    await page.getByRole('combobox',{name:'默认工艺路线',exact:true}).click();await page.getByText('特殊检验路线',{exact:true}).filter({visible:true}).last().click();await page.getByRole('button',{name:'保存物料',exact:true}).click();
    await expect.poll(()=>f.db.prepare('SELECT default_route_id FROM products WHERE id=?').get(f.half.id).default_route_id).toBe(special.id);
    await page.goto(`${f.base}/#bom`);const bom=page.locator('.bom-list-item').filter({hasText:'凳架配方'});
    await bom.getByRole('button',{name:'编辑',exact:true}).click();
    await page.getByRole('combobox',{name:'工艺路线选择',exact:true}).click();await page.getByText('凳架路线',{exact:true}).filter({visible:true}).last().click();await page.getByRole('button',{name:'保存BOM',exact:true}).click();
    await expect.poll(()=>f.db.prepare('SELECT route_override_id FROM boms WHERE id=?').get(f.root.id).route_override_id).toBe(f.route.id);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
  }finally{await f.close();await context.close();}
});

for (const mode of ['desktop', 'iPhone 13', 'Pixel 7', 'pwa']) test(`${mode} combined overview connects BOM layers and returns from production operations`, async ({ browser }) => {
  test.setTimeout(90000);
  const context = await browser.newContext({ locale: 'zh-CN', ...(mode === 'desktop' ? {} : devices[mode === 'pwa' ? 'iPhone 13' : mode]), serviceWorkers: mode === 'pwa' ? 'allow' : 'block' });
  const page = await context.newPage(), f = await fixture(page, { multi: true }), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(`${f.base}/#bom`);
    if (mode === 'pwa') await page.evaluate(() => navigator.serviceWorker.ready);
    const bom = page.locator('.bom-list-item').filter({ hasText: '凳子配方' });
    await expect(bom.getByRole('button', { name: '更多操作', exact: true })).toBeVisible();
    await bom.getByRole('button', { name: '更多操作', exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: '工艺流程图', exact: true }).click();
    await expect(page.getByRole('heading', { name: '工艺流程图', exact: true })).toBeVisible();
    const overview = page.getByTestId('process-overview');
    await expect(overview).toBeVisible();
    await overview.getByRole('button', { name: '流程图', exact: true }).click();
    await expect(overview.getByTestId('overview-canvas')).toBeVisible();
    await expect(overview.locator('[data-layer-path=""]')).toContainText('凳子');
    await expect(overview.locator('[data-layer-path="1"]')).toContainText('凳架');
    await expect(overview.locator('path[data-supply-from="1"][data-supply-to=""]')).toHaveCount(1);
    await expect(overview.locator('path[data-supply-from="1"][data-supply-to=""]')).toHaveAttribute('stroke-dasharray', /.+/);
    const rootLayer = overview.locator('[data-layer-path=""]');
    await rootLayer.getByRole('button', { name: '凳子 · 下料', exact: true }).click();
    await expect(overview.getByRole('complementary', { name: '工序详情', exact: true })).toContainText('按图下料');
    await overview.getByRole('button', { name: '关闭', exact: true }).click();
    const beforeZoom = await overview.locator('.overview-scale').textContent();
    const canvas = overview.getByTestId('overview-canvas');
    await canvas.hover();
    const scroll = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, -180);
    await expect(overview.locator('.overview-scale')).not.toHaveText(beforeZoom);
    expect(await page.evaluate(() => scrollY)).toBe(scroll);
    await canvas.scrollIntoViewIfNeeded();
    const frame = await canvas.boundingBox(), left = await canvas.evaluate(element => element.scrollLeft);
    const maxLeft = await canvas.evaluate(element => element.scrollWidth - element.clientWidth);
    await page.mouse.move(frame.x + 120, frame.y + 8); await page.mouse.down();
    await page.mouse.move(frame.x + 60, frame.y + 8, { steps: 8 }); await page.mouse.up();
    expect(await canvas.evaluate(element => element.scrollLeft)).toBeCloseTo(Math.min(maxLeft, left + 60), 0);
    await expect(overview.getByRole('complementary', { name: '工序详情', exact: true })).toHaveCount(0);
    await overview.getByRole('button', { name: '放大流程图', exact: true }).click();
    await expect(overview.locator('.overview-scale')).not.toHaveText(beforeZoom);
    await overview.getByRole('button', { name: '适应画布', exact: true }).click();
    await rootLayer.getByRole('button', { name: '收起工序', exact: true }).click();
    await expect(rootLayer.getByRole('button', { name: '凳子 · 下料', exact: true })).toHaveCount(0);
    await rootLayer.getByRole('button', { name: '展开工序', exact: true }).click();
    await expect(rootLayer.getByRole('button', { name: '凳子 · 下料', exact: true })).toBeVisible();
    await page.screenshot({ path: test.info().outputPath('bom-combined-graph.png'), fullPage: true });
    await overview.getByRole('button', { name: '分层列表', exact: true }).click();
    await expect(overview.locator('[data-layer-path="1"]')).toContainText('凳架路线');
    await overview.getByRole('textbox', { name: '搜索物料、BOM 或路径', exact: true }).fill('凳架');
    await expect(overview.locator('[data-layer-path="1"]')).toBeVisible();
    await overview.getByRole('textbox', { name: '搜索物料、BOM 或路径', exact: true }).fill('');
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: test.info().outputPath('bom-combined-overview.png'), fullPage: true });
    await page.getByRole('button', { name: '返回BOM', exact: true }).click();
    await bom.getByRole('button', { name: '编辑', exact: true }).click();
    await expect(page.getByRole('button', { name: '保存BOM', exact: true })).toBeVisible();
    await page.getByRole('button', { name: '工艺流程图', exact: true }).click();
    await expect(overview).toBeVisible();
    await page.getByRole('button', { name: '返回BOM', exact: true }).click();
    await expect(page.getByRole('button', { name: '保存BOM', exact: true })).toBeVisible();
    await page.getByLabel('BOM 名称', { exact: true }).fill('凳子配方已修改');
    await expect(page.getByRole('button', { name: '工艺流程图', exact: true })).toBeDisabled();
    await expect(page.getByText('请先保存 BOM，再查看已保存的工艺流程。', { exact: true })).toBeVisible();
    page.once('dialog', dialog => dialog.accept());
    await page.goto(`${f.base}/#production`);
    await f.post(`/process-routes/${f.route.id}`, { ...f.route, name: '凳架新路线', graph });
    await f.post(`/production-orders/${f.draft.id}/operations/report`, { version: (await f.get()).version, path: '1', operation_node_id: 'cut', quantity: 4, note: '' });
    await page.getByRole('button', { name: `查看生产单 ${f.draft.number}`, exact: true }).click();
    await page.getByRole('tab', { name: '生产进度', exact: true }).click();
    await page.getByText('查看工艺关系图', { exact: true }).click();
    await expect(page.getByRole('heading', { name: '工艺总览', exact: true })).toBeVisible();
    await expect(overview).toBeVisible();
    await overview.getByRole('button', { name: '分层列表', exact: true }).click();
    const childLayer = overview.locator('[data-layer-path="1"]');
    await expect(childLayer).toContainText('凳架路线');
    await expect(overview).not.toContainText('凳架新路线');
    await expect(childLayer.getByRole('button', { name: '凳架 · 下料', exact: true })).toContainText('4 件');
    await expect(childLayer.getByRole('button', { name: '凳架 · 检验', exact: true })).toContainText('0 件');
    await expect(childLayer.locator('.overview-layer-quantity')).toContainText('0 / 10 件');
    await childLayer.getByRole('button', { name: '查看工序进度', exact: true }).click();
    await expect(page.getByRole('heading', { name: '工序进度与登记', exact: true })).toBeVisible();
    await expect(page.getByText(`${f.draft.number} · 凳架 · 凳架路线`, { exact: true })).toBeVisible();
    await page.getByRole('button', { name: '返回生产单', exact: true }).click();
    await expect(page.getByRole('heading', { name: '生产单详情', exact: true })).toBeVisible();
    await expect(overview).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: test.info().outputPath('production-combined-overview.png'), fullPage: true });
    expect(errors).toEqual([]);
  } finally { await f.close(); await context.close(); }
});

for (const mode of ['desktop', 'iPhone 13']) test(`${mode} nested overview expands levels and navigates a branch without configured route`, async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN', ...(mode === 'desktop' ? {} : devices[mode]), serviceWorkers: 'block' });
  const page = await context.newPage(), f = await fixture(page, { multi: true });
  try {
    const source = await f.post('/products', { name: '原钢料', barcode: randomUUID(), category: '生产', unit: '件', cost: 1, price: 2, threshold: 0 });
    const leaf = await f.post('/boms', { name: '钢管配方', product_id: f.raw.id, base_quantity: 1, base_unit: '件', enabled: 1, note: '', items: [{ product_id: source.id, quantity: 1, unit: '件', note: '' }] });
    await f.post(`/boms/${f.child.id}`, { name: f.child.name, version: f.child.version, product_id: f.half.id, base_quantity: 1, base_unit: '件', enabled: 1, note: '', items: [{ product_id: f.raw.id, quantity: 2, unit: '件', note: '', usage_mode: 'explode', child_bom_id: leaf.id }] });
    await page.goto(`${f.base}/#bom`);
    await page.locator('.bom-list-item').filter({ hasText: '凳子配方' }).getByRole('button', { name: '更多操作', exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: '工艺流程图', exact: true }).click();
    const overview = page.getByTestId('process-overview');
    await expect(overview).toBeVisible();
    await overview.getByRole('button', { name: '流程图', exact: true }).click();
    await expect(overview.locator('[data-layer-path=""]')).toBeVisible();
    await expect(overview.locator('[data-layer-path="1"]')).toBeVisible();
    await expect(overview.locator('[data-layer-path="1.1"]')).toHaveCount(0);
    await overview.getByRole('button', { name: '展开下一级', exact: true }).click();
    await expect(overview.locator('[data-layer-path="1.1"]')).toContainText('未配置工艺路线');
    await expect(overview.locator('path[data-supply-from="1.1"][data-supply-to="1"]')).toHaveCount(1);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: test.info().outputPath('nested-combined-graph.png'), fullPage: true });
    await overview.getByRole('button', { name: '收起深层分支', exact: true }).click();
    await expect(overview.locator('[data-layer-path="1.1"]')).toHaveCount(0);
    await overview.locator('[data-layer-path="1"]').getByRole('button', { name: '进入分支（1 层）', exact: true }).click();
    await expect(overview.locator('[data-layer-path=""]')).toHaveCount(0);
    await expect(overview.locator('[data-layer-path="1"]')).toBeVisible();
    await expect(overview.locator('[data-layer-path="1.1"]')).toBeVisible();
    await overview.getByRole('button', { name: '返回上层', exact: true }).click();
    await expect(overview.locator('[data-layer-path=""]')).toBeVisible();
    await overview.getByRole('textbox', { name: '搜索物料、BOM 或路径', exact: true }).fill('钢管');
    await expect(overview.locator('[data-layer-path="1.1"]')).toBeVisible();
    await expect(overview.locator('[data-layer-path="1"]')).toBeVisible();
    await expect(overview.locator('[data-layer-path=""]')).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally { await f.close(); await context.close(); }
});


for (const mode of ['desktop', 'mobile', 'pwa']) test(`${mode} registers shared operation output without choosing a destination`, async ({ browser }) => {
  const context=await browser.newContext({locale:'zh-CN',...(mode==='desktop'?{}:devices['iPhone 13']),serviceWorkers:mode==='pwa'?'allow':'block'});
  const page=await context.newPage(),f=await fixture(page,{multi:true,repeated:true}),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  try {
    let order=await f.get();
    const paths=order.stages.filter(s=>s.product_id===f.half.id).map(s=>s.path);
    order=await f.post(`/production-orders/${order.id}/operations/report`,{version:order.version,path:paths[0],operation_node_id:'cut',quantity:16,note:'',auto_overflow:true});
    await page.goto(f.link);
    await expect(page.getByRole('heading',{name:'生产登记',exact:true})).toBeVisible();
    await page.locator('.registration-operation').filter({hasText:'检验'}).filter({hasText:'共用半成品'}).click();
    await page.getByLabel('本次数量',{exact:true}).fill('16');
    await expect(page.locator('.registration-allocation')).toHaveCount(0);
    await expect(page.getByLabel('线盘号／批次备注',{exact:true})).toBeVisible();
    await page.getByRole('button',{name:'提交登记',exact:true}).click();
    await expect(page.getByRole('status').filter({hasText:'已登记'})).toBeVisible();
    order=await f.get();
    expect(paths.map(path=>order.stages.find(s=>s.path===path).completed_quantity)).toEqual([16,0]);
    expect(paths.map(path=>order.stages.find(s=>s.path===path).items[0].actual_quantity)).toEqual([32,0]);
    expect(errors).toEqual([]);
  } finally {await f.close();await context.close();}
});
