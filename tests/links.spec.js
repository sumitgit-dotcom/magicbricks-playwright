const { test, expect } = require('@playwright/test');

test('print all links on home page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const links = await page.locator('a[href]').evaluateAll((anchors) =>
    anchors.map((a) => ({
      text: a.innerText.trim().replace(/\s+/g, ' '),
      href: a.href,
    }))
  );

  console.log(`Total links found: ${links.length}`);
  links.forEach((l, i) => console.log(`${i + 1}. ${l.text || '(no text)'} -> ${l.href}`));

  expect(links.length).toBeGreaterThan(0);
});