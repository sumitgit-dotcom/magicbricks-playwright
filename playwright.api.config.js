require('dotenv').config();
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/api',
  timeout: 30000,
  expect: { timeout: 10000 },
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'playwright-report/junit.xml' }],
  ],
  use: {
    baseURL: process.env.API_BASE_URL || process.env.BASE_URL || 'https://www.magicbricks.com',
    extraHTTPHeaders: {
      Accept: 'application/json, text/html;q=0.9, */*;q=0.8',
      'User-Agent': 'Mozilla/5.0 (Playwright API tests)',
    },
  },
});