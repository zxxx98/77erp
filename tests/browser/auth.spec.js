import { test, expect } from "@playwright/test";

test("reconnecting after an account switch closes the previous desktop workspace", async ({ page }) => {
  const data = { username: "admin", password: "Test-admin-123" };
  expect([201, 409]).toContain((await page.request.post("/api/auth/setup", { data })).status());
  expect((await page.request.post("/api/auth/login", { data })).ok()).toBe(true);
  const username = `other-desktop-${Date.now()}`;
  const second = { username, password: "Other-test-123" };
  expect((await page.request.post("/api/users", { data: { ...second, employee_no: username, role: "admin" } })).ok()).toBe(true);
  await page.goto("/#inventory");
  await expect(page.getByRole("heading", { name: "库存管理", exact: true })).toBeVisible();
  await page.route("**/api/todo-notifications", route => route.abort());
  expect((await page.request.post("/api/auth/login", { data: second })).ok()).toBe(true);
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await expect(page.getByRole("heading", { name: "账号登录" })).toBeVisible();
  await expect(page.getByRole("alert")).toContainText("登录已失效");
  await expect(page.getByRole("navigation")).toHaveCount(0);
});

test("first-run setup, password confirmation, logout, login and session expiry", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const base = "http://127.0.0.1:3200";
  await page.goto(base + "/#inventory");
  await expect(page.getByRole("heading", { name: "设置管理员" })).toBeVisible();
  await expect(page.getByRole("navigation")).toHaveCount(0);
  expect((await page.request.get(base + "/api/data")).status()).toBe(401);
  await page.getByLabel("管理员账号", { exact: true }).fill("owner");
  await page.getByLabel("设置密码", { exact: true }).fill("Strong-password-123");
  await page.getByLabel("确认密码", { exact: true }).fill("Different-password-123");
  await page.getByRole("button", { name: "创建管理员并进入" }).click();
  await expect(page.getByText("两次输入的密码不一致。", { exact: true })).toBeVisible();
  await page.getByLabel("确认密码", { exact: true }).fill("Strong-password-123");
  await page.getByRole("button", { name: "创建管理员并进入" }).click();
  await expect(page.getByRole("heading", { name: "库存管理", exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "库存管理", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "退出登录" }).click();
  await expect(page.getByRole("heading", { name: "账号登录" })).toBeVisible();
  await expect(page.getByLabel("确认密码", { exact: true })).toHaveCount(0);
  expect((await page.request.get(base + "/api/data")).status()).toBe(401);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByLabel("账号", { exact: true }).fill("owner");
  await page.getByLabel("密码", { exact: true }).fill("wrong-password");
  await page.getByRole("button", { name: "登录", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("账号或密码错误");
  await page.getByLabel("密码", { exact: true }).fill("Strong-password-123");
  await page.getByRole("button", { name: "显示", exact: true }).click();
  await expect(page.getByLabel("密码", { exact: true })).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "登录", exact: true }).click();
  await expect(page.getByRole("heading", { name: "库存管理", exact: true })).toBeVisible();
  // Revoke the session outside the UI; the next business call must clear the workspace.
  expect((await page.request.post(base + "/api/auth/logout", { data: {} })).ok()).toBe(true);
  await page.getByRole("button", { name: "系统设置", exact: true }).click();
  // Opening settings refreshes metadata without relying on hidden panels to detect expiry.
  await expect(page.getByRole("heading", { name: "账号登录" })).toBeVisible();
  await expect(page.getByRole("alert")).toContainText("登录已失效");
  await expect(page.getByRole("navigation")).toHaveCount(0);
  expect(errors).toEqual([]);
});
