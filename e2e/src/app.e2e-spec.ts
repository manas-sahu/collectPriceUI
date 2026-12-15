import { test, expect } from '@playwright/test';

test('the application renders without browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await expect(page.locator('app-root')).toBeVisible();
  await expect(page.locator('app-root')).not.toBeEmpty();
  expect(errors).toEqual([]);
});
