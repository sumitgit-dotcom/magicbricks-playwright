const { test, expect } = require('../../fixtures/baseFixture');

test('rent search in Indore, Nipania, budget 15000 @ui', async ({ homePage, page }) => {
  await homePage.selectCity('Indore');
  await homePage.chooseTab('Rent');
  await homePage.addLocality('Nipania');
  await homePage.selectBudget(15000);
  await homePage.clickSearch();

  await expect(page).toHaveURL(/rent|indore/i, { timeout: 30000 });
  await expect(page).toHaveURL(/nipania/i);
});