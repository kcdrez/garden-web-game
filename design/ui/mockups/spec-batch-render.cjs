// Usage: with a dev server on the repo (e.g. `npx vite --port 5194 --strictPort`),
// `URL=http://localhost:5194 node design/ui/mockups/spec-batch-render.cjs <out dir>` (Playwright on NODE_PATH; CHROME=<path>).
// Renders spec-batch.html (spec: ../2026-12-10-spec-batch.md) part by part at phone width, then the desktop board.
const { chromium } = require('playwright');
const URL = (process.env.URL || 'http://localhost:5194') + '/design/ui/mockups/spec-batch.html';
const OUT = process.argv[2] || 'shots';
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME });
  const names = { a: 'build-details', b: 'pot-details', c: 'what-i-can-build', d: 'short-seeds' };
  for (const [part, name] of Object.entries(names)) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    await page.goto(`${URL}?part=${part}`);
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${OUT}/spec-batch-${part}-${name}-phone.png`, fullPage: true });
    // Measurements for the spec.
    const m = await page.$$eval('[id] , [id] .job-row, [id] button, [id] .job-box, [id] .packet', (els) => els.map((e) => {
      const r = e.getBoundingClientRect(); return `${e.id || e.className}|${e.textContent.trim().slice(0, 30)}|${Math.round(r.width)}x${Math.round(r.height)}`; }));
    console.log(part, m.join('\n  '));
    await page.close();
  }
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(`${URL}?desk=1`);
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/spec-batch-desktop.png`, fullPage: true });
  await browser.close();
})();
