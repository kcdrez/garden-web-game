// Batch 17 (#163 coin bar, #164 rocky plots) before/after shots on the live build, preset After tutorial.
// Usage: CHROME=<chromium> NODE_PATH=<dir with playwright> node design/ui/mockups/b17-render.cjs <out dir> [fix.css]
// (expects your own Vite on :5193; prints the coin box vs the bar, packet-relative px). Spec: ../2026-12-10-batch17-packet-rocks.md.
const { chromium } = require('playwright');
const fs = require('fs');
const FIX = fs.existsSync(process.argv[3] || '') ? fs.readFileSync(process.argv[3], 'utf8') : '';
const OUT = process.argv[2];
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  for (const [name, vp] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1440, height: 900 }]]) {
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: 2 });
    await p.goto('http://localhost:5193');
    await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(500);
    await p.click('[data-action="dev-toggle"]');
    await p.getByRole('button', { name: 'After tutorial' }).click();
    await p.click('[data-action=jump-afterTutorial-confirm]');
    await p.waitForTimeout(400);
    await p.click('[data-action="dev-toggle"]');
    await p.evaluate(() => document.querySelector('.toast-viewport')?.remove());
    if (name === 'desktop') await p.locator('button.place', { hasText: 'Seeds' }).first().click();
    if (FIX) await p.addStyleTag({ content: FIX });
    await p.waitForTimeout(300);
    const m = await p.evaluate(() => [...document.querySelectorAll('.packet')].filter((x) => x.querySelector('.save-line')).map((pk) => {
      const r = pk.getBoundingClientRect(), c = pk.querySelector('.price .ic').getBoundingClientRect(), l = pk.querySelector('.save-line').getBoundingClientRect();
      const km = pk.querySelector('.keep-mark')?.getBoundingClientRect();
      return { packet: pk.getAttribute('aria-label').slice(0, 30), coinY: [c.top - r.top, c.bottom - r.top].map((v) => +v.toFixed(1)), lineY: [l.top - r.top, l.bottom - r.top].map((v) => +v.toFixed(1)), overlap: l.top < c.bottom - 0.5 && l.bottom > c.top };
    }));
    console.log(name, JSON.stringify(m));
    await p.evaluate(() => scrollTo(0, 0));
    const bed = await p.$('.bed'); await bed.screenshot({ path: `${OUT}/${name}-bed.png` });
    const tray = await p.$('.seed-row'); if (tray) await tray.screenshot({ path: `${OUT}/${name}-tray.png` });
  }
  await b.close();
})();
