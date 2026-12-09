const { BasePage } = require('./BasePage');

class SignupPage extends BasePage {
  constructor(page) {
    super(page);
    this.buyerOption = page.getByText('Buyer/Owner/Tenant', { exact: true });
    this.nameInput = page.getByRole('textbox', { name: 'Name' });
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.mobileInput = page.getByRole('textbox', { name: 'Mobile Number' });
    this.termsCheckbox = page.getByRole('checkbox', { name: /I agree to Magicbricks/i });
    this.signUpButton = page.getByRole('button', { name: 'Sign Up' });
    this.otpHeading = page.locator('#otpHeader');
    this.successMessage = page.getByText(/registered successfully/i);
  }

  async open() {
    await this.goto('https://accounts.magicbricks.com/userauth/login');
    await this.mobileInput.waitFor({ state: 'visible' });
  }

  async fillSignupForm({ name, email, password, mobile }) {
    await this.buyerOption.click();
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.mobileInput.fill(mobile);
    await this.termsCheckbox.check();
  }
}
module.exports = { SignupPage };