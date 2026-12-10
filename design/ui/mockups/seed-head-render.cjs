// Usage: node design/ui/mockups/seed-head-render.cjs <out dir>. Renders seed-head.html (spec: ../2026-12-10-seed-head.md).
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + path.join(__dirname, 'seed-head.html');
const OUT = process.argv[2] || __dirname;
const SHOTS = [
  ['seed-head-a-phone', 'opt=a&view=bed', 390, 520],
  ['seed-head-b-phone', 'opt=b&view=bed', 390, 460],
  ['seed-head-button-phone', 'opt=a&view=pop', 390, 600],
  ['seed-head-frames', 'view=frames', 600, 440],
  ['seed-head-a-desktop', 'opt=a&view=bed&vp=desk', 900, 460],
];
(async () => {
  const browser = await chromium.launch();
  for (const [name, qs, w, h] of SHOTS) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await page.goto(`${FILE}?${qs}`);
    await page.waitForFunction(() => window.mockReady);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(OUT, name + '.png') });
    await page.close();
  }
  await browser.close();
})();
