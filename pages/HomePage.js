const { BasePage } = require('./BasePage');
const { expect } = require('@playwright/test');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.getByPlaceholder(/area|locality|project|builder|city/i).first();
    this.logo = page.locator('a[href="/"], a[href*="magicbricks.com"]').first();
    this.buyLink = page.getByText(/^Buy$/).first();
    this.rentLink = page.getByText(/^Rent$/).first();
    this.homeLoanSection = page.getByText(/Home Loan/i).first();
    this.propertyCards = page.getByText(/View Details/i);
  }

  async open() {
    await this.goto('/');
    await this.dismissPopups();
  }

  async search(term) {
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

  // header city selector (shows current city, e.g. "Bangalore")
  get citySelector() {
    return this.page.locator('header, .mb-header, #header')
      .getByText(/bangalore|bengaluru/i).first();
  }

  async selectCity(city) {
    await this.citySelector.click();
    const option = this.page.getByText(new RegExp(`^${city}$`, 'i')).first();
    await option.waitFor({ state: 'visible' });
    await option.click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.dismissPopups();
  }

    async chooseTab(name) {
    const tabs = this.page.getByText(new RegExp(`^${name}$`));
    const input = this.page.getByPlaceholder(/area|locality|project|builder|city/i).first();
    await input.waitFor({ state: 'visible' });
    const inputBox = await input.boundingBox();

    let best = null;
    let bestGap = Infinity;
    const count = await tabs.count();

    for (let i = 0; i < count; i++) {
      const el = tabs.nth(i);
      if (!(await el.isVisible())) continue;

      const inHeader = await el.evaluate((n) => !!n.closest('header, nav, [class*="header" i]'));
      if (inHeader) continue;

      const box = await el.boundingBox();
      if (!box) continue;

      const gap = inputBox.y - box.y;
      if (gap > 0 && gap < bestGap) {
        bestGap = gap;
        best = el;
      }
    }

    if (!best) throw new Error(`"${name}" tab above the search box not found`);
    await best.click();
  }

   async addLocality(text) {
    const box = this.page.getByPlaceholder(/add more|area|locality/i).first();
    await box.click();
    await box.pressSequentially(text, { delay: 120 });

    const option = this.page
      .locator('[role="option"], li, .suggestion, [class*="suggest" i] *')
      .filter({ hasText: new RegExp(text, 'i') })
      .filter({ visible: true })
      .first();

    await option.waitFor({ state: 'visible', timeout: 15000 });
    console.log('Locality option:', (await option.innerText()).replace(/\s+/g, ' '));
    await option.click();

    await expect(this.page.getByText(new RegExp(text, 'i')).first()).toBeVisible();
  }

  async selectBudget(amount) {
    const label = amount.toLocaleString('en-IN');   // "15,000"

    await this.page.getByText(/^(budget|max budget)$/i).filter({ visible: true }).first().click();

    const option = this.page
      .locator('[role="option"], li, [class*="budget" i] *')
      .filter({ hasText: new RegExp(`^\\s*(₹\\s*)?${label}\\s*$`) })
      .filter({ visible: true })
      .first();

    await option.waitFor({ state: 'visible', timeout: 10000 });
    console.log('Budget option:', (await option.innerText()).trim());
    await option.click();
  }

  async clickSearch() {
    await this.page.getByRole('button', { name: /^search$/i })
      .or(this.page.getByText(/^Search$/)).first().click();
  }
}

module.exports = { HomePage };