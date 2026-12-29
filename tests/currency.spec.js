import { test, expect } from '@playwright/test';

test('RU locale shows ruble prices in tariffs', async ({ page }) => {
  const baseURL = process.env.STAGE_BASE_URL?.replace(/\/+$/, '');
  test.skip(!baseURL, 'Set STAGE_BASE_URL for an authorized staging environment.');

  await page.goto(`${baseURL}/ru`, { waitUntil: 'domcontentloaded' });

  const tariffsBlock = page.locator('.tariffsSection__tariffs');
  await expect(tariffsBlock).toBeVisible();

  const rublePrices = page.locator('.tariffBanner__priceCurrent:has-text("₽")');
  expect(await rublePrices.count()).toBeGreaterThan(0);
});
