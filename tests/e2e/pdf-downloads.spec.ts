import { test, expect } from '@playwright/test';

test.describe('Print pages', () => {
  test('checklist print page loads', async ({ page }) => {
    await page.goto('/print/checklist');
    await expect(page.locator('h1')).toContainText('Youth Sailing Media Guide');
  });

  test('certificate print page loads', async ({ page }) => {
    await page.goto('/print/certificate');
    await expect(page.locator('h1')).toContainText('Certificate');
  });

  test('full guide print page loads', async ({ page }) => {
    await page.goto('/print/guide');
    await page.waitForTimeout(2000);
    await expect(page.locator('.prose')).toBeVisible();
  });
});
