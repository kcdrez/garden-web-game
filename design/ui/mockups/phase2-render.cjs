// Renders phase2-visual.html sections to PNGs (proposal: ../2026-12-10-phase2-visual.md).
// Usage: NODE_PATH=<dir with playwright> [CHROME=<chromium binary>] node design/ui/mockups/phase2-render.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const url = 'file://' + path.join(__dirname, 'phase2-visual.html');
  const jobs = [['s1', 'phase2-1-keep-heart-phone', 390], ['s2', 'phase2-2-pollinate-phone', 390], ['s3', 'phase2-3-move-button-phone', 390],
    ['s5', 'phase2-5-partner-picker-phone', 390], ['s6', 'phase2-6-herb-pots-phone', 390], ['s7', 'phase2-7-progress-phone', 390],
    ['s4', 'phase2-4-meadow-scroll-desktop', 1920]];
  for (const [id, name, w] of jobs) {
    const p = await b.newPage({ viewport: { width: w, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'no-preference' });
    await p.goto(url); await p.waitForTimeout(700);
    await p.locator('#' + id).screenshot({ path: path.join(__dirname, name + '.png'), animations: 'allow' });
    await p.close();
  }
  await b.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
