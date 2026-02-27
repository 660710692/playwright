import { test, expect } from '@playwright/test';

test('Deep assertions on error handling and product sorting', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // 1. Login ด้วย password ผิด — Assert ว่า Error message toBeVisible()

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('wrong_password');
  await page.getByRole('button', { name: 'Login' }).click();

  // 2. Assert ว่า Error message toContainText('do not match')
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('do not match');

  // 3. Assert ว่า Username field มี CSS class error (ตรวจว่ากรอบแดงขึ้น)
  const usernameField = page.locator('[data-test="username"]');
  await expect(usernameField).toHaveClass(/error/);

  // 4. กดปุ่ม X ปิด error — Assert ว่า Error message not.toBeVisible()
  await page.locator('.error-button').click();
  await expect(errorMessage).not.toBeVisible();

  
  // ===============================
  // ✅ Login ถูกต้อง
  // ===============================
  await usernameField.fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);

  // ===============================
  // 🔽 Sort ราคา Low → High
  // ===============================
  await page.locator('[data-test="product_sort_container"]').selectOption('lohi');

  // 7. Assert สินค้าแรกมีราคา $7.99
  const firstItemPrice = page
    .locator('.inventory_item_price')
    .first();

  await expect(firstItemPrice).toHaveText('$7.99');
});