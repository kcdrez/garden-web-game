// Usage: node design/ui/mockups/consistency-render.cjs (needs Playwright on NODE_PATH).
// Renders the consistency audit mockups (2026-12-10) next to this file: phone first, then desktop.
const { chromium } = require('playwright');
const path = require('path');
const DIR = __dirname;
const url = (f) => 'file://' + path.join(DIR, f);
(async () => {
  const b = await chromium.launch();
  const shot = async (file, out, w, h, sel) => {
    const page = await b.newPage({ viewport: { width: w, height: h } });
    await page.goto(url(file)); await page.waitForTimeout(800);
    if (sel) await page.locator(sel).screenshot({ path: path.join(DIR, out) });
    else await page.screenshot({ path: path.join(DIR, out), fullPage: true });
    await page.close();
  };
  await shot('consistency-pills.html', 'consistency-pills-phone.png', 390, 844);
  await shot('consistency-pills.html', 'consistency-pills-desktop.png', 1280, 900);
  await shot('consistency-links.html', 'consistency-links-phone.png', 390, 844);
  for (const o of ['a', 'b', 'c']) await shot('consistency-almanac.html', `consistency-almanac-${o}-phone.png`, 1300, 900, `#opt-${o}`);
  await shot('consistency-almanac.html', 'consistency-almanac-board.png', 1300, 900);
  await b.close();
})();
