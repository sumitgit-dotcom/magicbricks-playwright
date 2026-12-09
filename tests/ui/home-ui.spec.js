const { test, expect } = require('../../fixtures/baseFixture');

test.describe('Home page UI suite @ui', () => {
  test('page loads with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/magicbricks/i);
  });

  test('search box is visible and accepts input', async ({ homePage }) => {
    await expect(homePage.searchInput).toBeVisible();
    await homePage.searchInput.fill('Whitefield');
    await expect(homePage.searchInput).toHaveValue('Whitefield');
  });

  test('Buy and Rent tabs are visible', async ({ homePage }) => {
    await expect(homePage.buyLink).toBeVisible();
    await expect(homePage.rentLink).toBeVisible();
  });

  test('property cards render', async ({ homePage }) => {
    await expect(homePage.propertyCards.first()).toBeVisible();
  });

  test('page has links', async ({ page }) => {
    expect(await page.locator('a[href]').count()).toBeGreaterThan(0);
  });
});