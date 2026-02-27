import { test, expect } from '@playwright/test';

test('Locators & Login ', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  //3. Assert ว่า URL เปลี่ยนไปที่ /inventory.html
  await expect(page).toHaveURL(/.*inventory.html/);
  //4. Assert ว่าหน้ามี heading ที่มีข้อความ "Products"
await expect(page.getByText('Products')).toBeVisible();

//5. Assert ว่ามีสินค้าแสดงอยู่ 6 รายการ
  const items = page.locator('.inventory_item');
  await expect(items).toHaveCount(6);
});