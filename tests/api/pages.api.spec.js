const { test, expect } = require('@playwright/test');
const { pages } = require('../../test-data/apiEndpoints.json');

test.describe('Public pages API @api', () => {
  for (const p of pages) {
    test(`GET ${p.name} (${p.path})`, async ({ request }) => {
      const res = await request.get(p.path, { failOnStatusCode: false });
      expect(res.status()).toBe(p.status);
      expect(res.headers()['content-type'] || '').toContain(p.contentType);
      expect(res.headers()['content-type'] || '').not.toBe('');
    });
  }

  test('home responds within 5s', async ({ request }) => {
    const start = Date.now();
    const res = await request.get('/');
    expect(res.ok()).toBeTruthy();
    expect(Date.now() - start).toBeLessThan(5000);
  });

  test('unknown path does not return 5xx', async ({ request }) => {
    const res = await request.get('/this-page-should-not-exist-12345', { failOnStatusCode: false });
    expect(res.status()).toBeLessThan(500);
  });
});