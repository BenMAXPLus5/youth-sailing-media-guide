import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('bottom nav navigates between pages', async ({ page }) => {
    await page.goto('/');
    await page.click('a[href="/guide"]');
    await expect(page).toHaveURL('/guide');
    await page.click('a[href="/practice"]');
    await expect(page).toHaveURL('/practice');
  });

  test('deep link to guide section works', async ({ page }) => {
    await page.goto('/guide#core-principles');
    await expect(page.locator('#core-principles')).toBeVisible();
  });
});
