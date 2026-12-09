const { test } = require('@playwright/test');

test('open home page, print title, close', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  console.log('Page title:', await page.title());
  await page.close();
});