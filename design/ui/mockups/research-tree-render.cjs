// Research tree (D29) mockups. Usage: NODE_PATH=/opt/node-tools/node_modules node design/ui/mockups/research-tree-render.cjs
// Renders research-tree.html (static, no build needed) to PNGs next to it. Proposal: ../2026-12-10-research-tree.md.
const { chromium } = require('playwright');
const path = require('path');
const page = 'file://' + path.join(__dirname, 'research-tree.html');
const SHOTS = [];
for (const opt of ['A', 'B', 'C']) {
  for (const view of ['1', '2']) SHOTS.push([`research-${opt.toLowerCase()}-phone-${view}`, opt, view, 'phone']);
  SHOTS.push([`research-${opt.toLowerCase()}-desktop`, opt, '1', 'desktop']);
}
(async () => {
  const b = await chromium.launch();
  for (const [file, opt, view, dev] of SHOTS) {
    const vp = dev === 'phone' ? { width: 390, height: 844 } : { width: 1440, height: 900 };
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1 });
    await p.goto(`${page}?opt=${opt}&view=${view}&dev=${dev}`);
    await p.waitForTimeout(800);
    await p.screenshot({ path: path.join(__dirname, file + '.png'), fullPage: dev === 'phone' });
    await p.close();
  }
  await b.close();
})();
