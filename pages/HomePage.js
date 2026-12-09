const { BasePage } = require('./BasePage');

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
}
module.exports = { HomePage };