// Usage: node design/ui/mockups/bee-path-render.cjs <out dir>. Renders bee-path.html (spec: ../2026-12-10-bee-path.md).
const { chromium } = require('playwright');
const path = require('path');
const FILE = 'file://' + path.join(__dirname, 'bee-path.html');
const OUT = process.argv[2] || __dirname;
// [file, query, width, height, fullPage]
const SHOTS = [
  ['bee-path-phone', 'vp=phone&t=3.4&toast&y=150', 390, 844],
  ['bee-path-phone-route', 'vp=phone&t=3.4&route', 390, 844, true],
  ['bee-path-phone-offscreen', 'vp=phone&t=4.8&y=150&cap=Moss is two rows down, off-screen: the bee simply flies out of view and comes back', 390, 844],
  ['bee-path-phone-seed', 'vp=phone&t=8&y=150&cap=Stop 3: the bee hovers over the seed and leaves its pollen', 390, 844],
  ['bee-path-phone-reduced', 'vp=phone&scene=reduced&y=150&cap=Reduced motion: no flight; the bee rests on the seed, the chips say who', 390, 844],
  ['bee-path-phone-hatched', 'vp=phone&scene=hatched&y=150&cap=The nursery: the seedling in its opened shell, no parent faces', 390, 844],
  ['bee-path-desktop', 'vp=desk&t=3.2&route', 1440, 900],
];
(async () => {
  const browser = await chromium.launch();
  for (const [name, qs, w, h, full] of SHOTS) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await page.goto(`${FILE}?${qs}`);
    await page.waitForFunction(() => window.mockReady);
    await page.screenshot({ path: path.join(OUT, name + '.png'), fullPage: !!full });
    await page.close();
  }
  await browser.close();
})();
