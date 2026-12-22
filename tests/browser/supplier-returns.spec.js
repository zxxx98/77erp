import { test, expect, devices } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { browserPosition } from './position-helpers.js';
import { listenForFetch } from '../helpers/http-server.js';
import { createApp } from '../../server/app.js';

for (const mobile of [false, true]) test.describe(mobile ? 'mobile warehouse' : 'desktop warehouse', () => {
  if (mobile) test.use({ userAgent: devices['iPhone 13'].userAgent, viewport: {width:390,height:844}, isMobile:true, hasTouch:true, serviceWorkers:'allow' });
  test('return selected source lines and receive supplier replacements', async ({ page }) => {
    const { app, db } = createApp(':memory:');
    const server = app.listen(0, '127.0.0.1');
    await new Promise(resolve => server.once('listening', resolve));
    const base = `http://127.0.0.1:${server.address().port}`;
    const post = async (path, data) => {
      const response = await page.request.post(base + '/api' + path, { data });
      expect(response.ok(), await response.text()).toBeTruthy();
      return response.json();
    };
    try {
      await post('/auth/setup', { username: 'storekeeper', password: 'Test-password-123' });
      const product = await post('/products', {name:'铝管',barcode:'RETURN-AL',category:'原料',unit:'根',cost:5,price:6,threshold:1});
      const source = await post('/orders', {type:'in',partner:'测试供应商',order_number:'PO-62',delivery_number:'DN-9',
        items:[{product_id:product.id,price:5,quantity:8}]});
      await post(`/orders/${source.id}/approve`, {version:1,request_id:'approve-source'});
      await page.goto(base + (mobile ? '/#more' : '/#inventory'));
      if (mobile) {
        await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
        await page.reload();
        expect(await page.evaluate(() => !!navigator.serviceWorker.controller)).toBeTruthy();
      }
      await page.getByRole(mobile ? 'button' : 'link', {name:'退换货',exact:true}).click();
      await page.getByRole('button', {name:'新建退换货单'}).click();
      await page.getByRole('button', {name:source.number}).click();
      await expect(page.getByLabel('采购单号', {exact:true})).toHaveValue('PO-62');
      await expect(page.getByLabel('送货单号', {exact:true})).toHaveValue('DN-9');
      await page.getByRole('combobox', {name:'退货／换货'}).click();
      await page.getByRole('option', {name:'换货',exact:true}).click();
      await page.getByLabel('退货日期', {exact:true}).fill('2026-08-24');
      await page.getByLabel('操作原因').fill('来料损伤');
      await page.getByRole('spinbutton', {name:'铝管 退货数量'}).fill('2');
      page.once('dialog', dialog => dialog.accept());
      await page.getByRole('button', {name:'提交审核',exact:true}).click();
      await expect(page.getByText('待审核', {exact:true})).toBeVisible();
      const exchange = db.prepare("SELECT * FROM orders WHERE return_mode='exchange'").get();
      const stock = () => db.prepare('SELECT stock FROM products WHERE id=?').get(product.id).stock;
      expect(stock()).toBe(8);
      await page.getByRole('button', {name:exchange.number}).click();
      page.once('dialog', dialog => dialog.accept());
      await page.getByRole('button', {name:'审核通过',exact:true}).click();
      await expect(page.getByText('待补货', {exact:true})).toBeVisible();
      expect(stock()).toBe(6);
      await page.getByRole('button', {name:exchange.number}).click();
      page.once('dialog', dialog => dialog.accept());
      await page.getByRole('button', {name:'提交补收审核'}).click();
      await expect(page.getByText('补收待审核', {exact:true})).toBeVisible();
      expect(stock()).toBe(6);
      await page.getByRole('button', {name:exchange.number}).click();
      const receipt = db.prepare("SELECT * FROM orders WHERE return_mode='replacement'").get();
      await page.getByRole('button', {name:receipt.number}).click();
      page.once('dialog', dialog => dialog.accept());
      await page.getByRole('button', {name:'审核通过',exact:true}).click();
      await expect(page.getByText('已补收', {exact:true})).toBeVisible();
      expect(stock()).toBe(8);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
    } finally {
      server.closeAllConnections();
      await new Promise(resolve => server.close(resolve));
      db.close();
    }
  });

  test('applicants and correction staff have separate supplier actions', async ({ page, request }) => {
    const { app, db } = createApp(':memory:');
    const server = await listenForFetch(app);
    const base = `http://127.0.0.1:${server.address().port}`;
    const post = async (path, data, client = request) => {
      const response = await client.post(base + '/api' + path, { data: { request_id:randomUUID(), ...data } });
      expect(response.ok(), await response.text()).toBeTruthy();
      return response.json();
    };
    const button = name => page.getByRole('button', { name, exact:true });
    try {
      const password = 'Test-password-123';
      await post('/auth/setup', {username:'owner', password});
      const position = await browserPosition(request, ['supplier_return_submit'], base);
      await post('/users', {position_id:position, username:'applicant', employee_no:'staff', password});
      const product = await post('/products', {name:'钢管',barcode:'RETURN-STEEL',category:'原料',unit:'根',cost:5,price:6,threshold:1});
      const source = await post('/orders', {type:'in',partner:'供应商',items:[{product_id:product.id,price:5,quantity:8}]});
      await post(`/orders/${source.id}/approve`, {version:1});
      await post('/auth/login', {username:'applicant',password}, page.request);
      await page.goto(base + '/#more');
      await page.getByRole(mobile ? 'button' : 'link', {name:'退换货',exact:true}).click();
      await button('新建退换货单').click();
      await button(source.number).click();
      await page.getByRole('combobox', {name:'退货／换货'}).click();
      await page.getByRole('option', {name:'换货',exact:true}).click();
      await page.getByLabel('操作原因').fill('来料损伤');
      await page.getByRole('spinbutton', {name:'钢管 退货数量'}).fill('2');
      page.once('dialog', dialog => dialog.accept());
      await button('提交审核').click();
      await expect(page.getByText('待审核', {exact:true})).toBeVisible();
      const exchange = db.prepare("SELECT id,number FROM orders WHERE return_mode='exchange'").get();
      await button(exchange.number).click();
      await expect(button('撤回申请')).toBeVisible();
      await expect(button('审核通过')).toHaveCount(0);
      await post(`/orders/${exchange.id}/approve`, {version:1});
      await page.reload();
      await button(exchange.number).click();
      await expect(button('提交补收审核')).toBeVisible();
      await expect(button('作废单据')).toHaveCount(0);
      await expect(page.getByLabel('操作原因')).toHaveCount(0);

      const update = await request.put(base + '/api/positions/' + position, {data:{name:'纠正岗',permissions:['corrections'],version:1}});
      expect(update.ok(), await update.text()).toBeTruthy();
      await page.reload();
      await button(exchange.number).click();
      await expect(button('作废单据')).toBeVisible();
      await expect(button('提交补收审核')).toHaveCount(0);
      await button(source.number).click();
      await expect(button('作废单据')).toBeVisible();
      await expect(page.getByRole('combobox', {name:'退货／换货'})).toHaveCount(0);
      await expect(button('提交审核')).toHaveCount(0);
      await page.reload();
      await expect(button(exchange.number)).toBeVisible();
      await expect(button('新建退换货单')).toHaveCount(0);
    } finally {
      server.closeAllConnections();
      await new Promise(resolve => server.close(resolve));
      db.close();
    }
  });
});
