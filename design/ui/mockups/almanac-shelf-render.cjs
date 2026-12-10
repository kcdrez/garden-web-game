// Usage: NODE_PATH=<dir with playwright> node design/ui/mockups/almanac-shelf-render.cjs
// (PW_CHROMIUM=<path> to use an installed Chromium build.) Renders the Almanac shelf spec mockups next to this
// file, phone first (360 and 390), then desktop (1280 and 1440), plus the states board.
const { chromium } = require('playwright');
const path = require('path');
const DIR = __dirname;
const url = (q) => 'file://' + path.join(DIR, 'almanac-shelf.html') + q;
(async () => {
  const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
  const shot = async (q, out, w, h, full = false) => {
    const page = await b.newPage({ viewport: { width: w, height: h } });
    await page.goto(url(q)); await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(DIR, out), fullPage: full });
    await page.close();
  };
  for (const v of ['free', 'studying', 'locked', 'short']) await shot(`?view=${v}`, `almanac-shelf-${v}-390.png`, 390, 844);
  await shot('?view=free', 'almanac-shelf-free-360.png', 360, 780);
  await shot('?view=studying', 'almanac-shelf-studying-360.png', 360, 780);
  await shot('?view=free&dev=desktop', 'almanac-shelf-free-1280.png', 1280, 800);
  await shot('?view=studying&dev=desktop', 'almanac-shelf-studying-1440.png', 1440, 900);
  await shot('?view=states', 'almanac-shelf-states.png', 780, 900, true);
  await b.close();
})();
