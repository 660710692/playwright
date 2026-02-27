import { test, expect } from '@playwright/test';

test('Filter & Cart  ', async ({ page }) => {
  // 1. Login
  await page.goto('https://www.saucedemo.com');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory.html/);
  const products = page.locator('.inventory_item');



  // 2. Add Sauce Labs Backpack ลงตะกร้า — ใช้ filter() ไม่ใช่ first()
  const backpack = products.filter({
    hasText: 'Sauce Labs Backpack',
  });
//+++ assert
  await backpack.getByRole('button', { name: 'Add to cart' }).click();

  // 3. Assert ว่า Cart badge แสดงเลข 1
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');

  // 4. Add Sauce Labs Bike Light ด้วย
  const bikeLight = products.filter({
    hasText: 'Sauce Labs Bike Light',
  });
 //assert รอเพิ่มสำเร้จ
  await bikeLight.getByRole('button', { name: 'Add to cart' }).click();

  // 5. Assert ว่า Cart badge แสดงเลข 2
  await expect(cartBadge).toHaveText('2');

  // 6. กดปุ่ม Remove บน Backpack — Assert ว่า badge กลับเป็น 1
  await backpack.getByRole('button', { name: 'Remove' }).click();
  await expect(cartBadge).toHaveText('1');
});