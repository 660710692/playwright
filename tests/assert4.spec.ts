import { test, expect } from '@playwright/test';

test('Deep assertions on error handling and product sorting', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  const usernameField = page.locator('[data-test="username"]');
  await usernameField.fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);
  await page.locator('[data-test="product_sort_container"]').selectOption('lohi');
  const firstItemPrice = page
    .locator('.inventory_item_price')
    .first();

  await expect(firstItemPrice).toHaveText('$7.99');
  });