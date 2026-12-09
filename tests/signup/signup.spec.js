const { test, expect } = require('@playwright/test');
const { SignupPage } = require('../../pages/SignupPage');

test.describe.configure({ retries: 0 });
test.setTimeout(180000);

test('sign up as buyer with mobile number', async ({ page }) => {
  const signup = new SignupPage(page);

  await signup.open();
  await signup.fillSignupForm({
    name: process.env.TEST_NAME || 'Test Buyer',
    email: process.env.TEST_EMAIL,
    password: process.env.TEST_PASSWORD,
    mobile: process.env.TEST_MOBILE || '8871220199',
  });

  // Manual: solve the captcha, click Sign Up, then Resume
  await page.pause();

  await expect(signup.otpHeading).toBeVisible({ timeout: 30000 });
  await page.pause(); // Manual: enter the OTP, then Resume
  await expect(signup.successMessage).toBeVisible({ timeout: 30000 });
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});