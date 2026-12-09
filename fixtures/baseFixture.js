const base = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

exports.test = base.test.extend({
  homePage: async ({ page }, use) => {
    const home = new HomePage(page);
    await home.open();
    await use(home);
  },
});
exports.expect = base.expect;