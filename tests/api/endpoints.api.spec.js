const { test, expect } = require('@playwright/test');
const { apis } = require('../../test-data/apiEndpoints.json');

test.describe('Endpoint contract checks @api', () => {
  test.skip(apis.length === 0, 'No endpoints configured in test-data/apiEndpoints.json');

  for (const a of apis) {
    test(`${a.method || 'GET'} ${a.name}`, async ({ request }) => {
      const res = await request.fetch(a.path, {
        method: a.method || 'GET',
        data: a.body,
        failOnStatusCode: false,
      });
      expect(res.status()).toBe(a.status);
      expect(res.headers()['content-type'] || '').toContain(a.contentType || 'json');

      if (a.jsonKeys?.length) {
        const body = await res.json();
        for (const k of a.jsonKeys) expect(body, `missing key ${k}`).toHaveProperty(k);
      }
    });
  }
});