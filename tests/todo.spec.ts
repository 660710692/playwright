import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');

    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    await input.fill('Meet');
    await input.press('Enter');

    await input.fill('Eat');
    await input.press('Enter');

    await input.fill('Walk');
    await input.press('Enter');


    await page.locator('.todo-list li').filter({ hasText: 'Eat' }).getByLabel('Toggle Todo').check();


    await page.getByRole('button', { name: 'Delete' }).click();
    const todoItems = page.locator('.todo-list li');

    await expect(page.locator('.todo-list li', { hasText: 'Eat' })).toHaveCount(0);
});