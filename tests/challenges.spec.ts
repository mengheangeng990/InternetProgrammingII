import { test, expect } from '@playwright/test';

test('locked out user cannot log in', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();

  await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out.');
});

test('sort products by price low to high', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.getByRole('combobox')).toBeVisible();

  await page.getByRole('combobox').selectOption('lohi');

  const prices = await page.locator('.inventory_item_price').allTextContents();
  const numericPrices = prices.map((price) => Number(price.replace('$', '')));

  await expect(numericPrices.length).toBeGreaterThan(1);
  await expect(numericPrices[0]).toBe(Math.min(...numericPrices));
});

test('user can log out successfully', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();

  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();

  await expect(page.getByRole('button', { name: /login/i })).toBeVisible();
  await expect(page).toHaveURL('/');
});
