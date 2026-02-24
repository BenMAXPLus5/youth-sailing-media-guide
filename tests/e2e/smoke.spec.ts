import { test, expect } from '@playwright/test';

test.describe('Smoke tests', () => {
  test('home page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Youth Sailing');
  });

  test('guide page loads', async ({ page }) => {
    await page.goto('/guide');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('scenarios page loads', async ({ page }) => {
    await page.goto('/scenarios');
    await expect(page.locator('h1')).toContainText('Scenarios');
  });

  test('practice page loads', async ({ page }) => {
    await page.goto('/practice');
    await expect(page.locator('h1')).toContainText('Practice');
  });

  test('resources page loads', async ({ page }) => {
    await page.goto('/resources');
    await expect(page.locator('h1')).toContainText('Resources');
  });
});
