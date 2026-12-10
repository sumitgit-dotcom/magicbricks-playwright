const { test, expect } = require('../../fixtures/baseFixture');
const data = require('../../test-data/rentSearch.json');

test.describe('Rent search regression @regression', () => {
  for (const d of data.rent) {
    test(`rent in ${d.city} / ${d.locality} / ₹${d.budget}`, async ({ homePage, page }) => {
      await homePage.selectCity(d.city);
      await homePage.chooseTab('Rent');
      await homePage.addLocality(d.locality);
      await homePage.selectBudget(d.budget);
      await homePage.clickSearch();

      await expect(page).toHaveURL(/rent/i, { timeout: 30000 });
      await expect(page).toHaveURL(new RegExp(d.locality, 'i'));
    });
  }
});