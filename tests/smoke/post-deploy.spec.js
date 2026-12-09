const { test, expect } = require('../../fixtures/baseFixture');

const CRITICAL_PAGES = [
  { name: 'Home', path: '/' },
  // Add more critical URLs, e.g. { name: 'Rent', path: '/property-for-rent/...' }
];

test.describe('Post-deployment smoke @smoke', () => {
  for (const p of CRITICAL_PAGES) {
    test(`${p.name} page is up`, async ({ page }) => {
      const res = await page.goto(p.path, { waitUntil: 'domcontentloaded' });
      expect(res.status(), `${p.path} status`).toBeLessThan(400);
      await expect(page).toHaveTitle(/magicbricks/i);
    });
  }

  test('search bar is usable', async ({ homePage }) => {
    await expect(homePage.searchInput).toBeVisible();
    await homePage.searchInput.fill('Whitefield');
    await expect(homePage.searchInput).toHaveValue(/whitefield/i);
  });

  test('property listings render', async ({ homePage }) => {
    await expect(homePage.propertyCards.first()).toBeVisible();
  });

  test('no failed first-party requests on load', async ({ page }) => {
    const failed = [];
    page.on('response', (r) => {
      if (r.status() >= 500 && r.url().includes('magicbricks.com')) {
        failed.push(`${r.status()} ${r.url()}`);
      }
    });
    await page.goto('/', { waitUntil: 'networkidle' }).catch(() => {});
    expect(failed, failed.join('\n')).toHaveLength(0);
  });

  test('key internal links are not broken', async ({ page, request }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const hrefs = await page.locator('a[href]').evaluateAll((as) =>
      [...new Set(as.map((a) => a.href))]
        .filter((h) => h.startsWith('https://www.magicbricks.com'))
        .slice(0, 15)
    );
    for (const url of hrefs) {
      const res = await request.get(url, { failOnStatusCode: false });
      expect.soft(res.status(), url).toBeLessThan(500);
    }
  });
});