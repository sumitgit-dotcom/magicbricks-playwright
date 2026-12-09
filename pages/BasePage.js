class BasePage {
  constructor(page) { this.page = page; }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async dismissPopups() {
    const closers = [
      this.page.getByRole('button', { name: /close|not now|skip|later/i }),
      this.page.locator('[class*="close"], [aria-label="Close"]'),
    ];
    for (const c of closers) {
      const el = c.first();
      if (await el.isVisible().catch(() => false)) {
        await el.click({ timeout: 2000 }).catch(() => {});
      }
    }
  }
}
module.exports = { BasePage };