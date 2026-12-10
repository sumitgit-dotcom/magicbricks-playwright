const { test, expect } = require('../../fixtures/baseFixture');

test.describe('Home page regression @regression', () => {
  test('title and search box', async ({ homePage, page }) => {
    await expect(page).toHaveTitle(/magicbricks/i);
    await expect(homePage.searchInput).toBeVisible();
  });

  test('property cards render', async ({ homePage }) => {
    await expect(homePage.propertyCards.first()).toBeVisible();
  });

  test('home page has links', async ({ page }) => {
    expect(await page.locator('a[href]').count()).toBeGreaterThan(0);
  });

  test('no 5xx first-party responses', async ({ page }) => {
    const failed = [];
    page.on('response', (r) => {
      if (r.status() >= 500 && r.url().includes('magicbricks.com')) failed.push(`${r.status()} ${r.url()}`);
    });
    await page.goto('/', { waitUntil: 'networkidle' }).catch(() => {});
    expect(failed, failed.join('\n')).toHaveLength(0);
  });
});