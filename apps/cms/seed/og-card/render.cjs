// Renders card.html to og-card.png (1200×630), the SEO link-preview image. Run: node seed/og-card/render.cjs
const { chromium } = require('@playwright/test');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto('file://' + __dirname + '/card.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  await p.screenshot({ path: __dirname + '/og-card.png' });
  await b.close();
})();
