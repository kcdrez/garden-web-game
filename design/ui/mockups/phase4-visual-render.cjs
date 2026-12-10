// Usage: node design/ui/mockups/phase4-visual-render.cjs [chips]
// (PW_CHROMIUM=<path> to use an installed Chromium build.) Renders the phase-4 board, phone first (390, 360), then
// desktop (1280). `chips` also shoots the researcher tag from a dev server on GAME_URL (default http://localhost:5197),
// as built and with the §1 fix applied in the page (needs the Hive + Almanac dev preset).
const { chromium } = require('playwright');
const path = require('path');
const DIR = __dirname;
(async () => {
  const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
  if (process.argv[2] === 'chips') {
    for (const fix of [false, true]) {
      const page = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
      await page.goto(process.env.GAME_URL || 'http://localhost:5197/');
      await page.waitForSelector('.bed');
      await page.locator('[data-action=dev-toggle]').dispatchEvent('click');
      await page.locator('[data-action=jump-hiveAlmanac]').click();
      await page.getByRole('button', { name: 'Erase and jump' }).click();
      await page.waitForTimeout(400);
      if (await page.locator('.dev.open').count()) await page.locator('[data-action=dev-toggle]').dispatchEvent('click');
      if (fix) {
        await page.evaluate(() => document.querySelectorAll('.helper-badge.book').forEach((e) => { e.classList.remove('book'); e.classList.add('page'); }));
        await page.addStyleTag({ content: '.helper-badge.page { bottom: -3px; right: -9px; font-size: var(--icon-researcher-badge); }' });
      }
      await page.waitForTimeout(300);
      await page.locator('header.top .helpers').screenshot({ path: path.join(DIR, `phase4-chip-${fix ? 'fix' : 'now'}-390.png`) });
      await page.close();
    }
  }
  const url = 'file://' + path.join(DIR, 'phase4-visual.html');
  for (const [w, h, out] of [[390, 844, 'phase4-visual-390.png'], [360, 780, 'phase4-visual-360.png'], [1280, 800, 'phase4-visual-1280.png']]) {
    const page = await b.newPage({ viewport: { width: w, height: h } });
    await page.goto(url); await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(DIR, out), fullPage: true });
    await page.close();
  }
  await b.close();
})();
