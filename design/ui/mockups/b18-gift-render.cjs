// #176 before/after: the ripening gift corner mark at ~0%, grey glyph. Usage: CHROME=<chromium> NODE_PATH=<dir with playwright> node b18-gift-render.cjs (own Vite on :5231). Spec: ../2026-12-10-gift-mark-muted.md.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const OUT = '/Users/kcdrez/code/personal/garden-web-game/design/ui/mockups/';
  for (const [name, vp] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1440, height: 900 }]]) {
    const p = await b.newPage({ viewport: vp, deviceScaleFactor: 3 });
    await p.goto('http://localhost:5231/');
    await p.click('[data-action="dev-toggle"]');
    await p.getByRole('button', { name: 'Kept friend', exact: true }).click();
    await p.click('[data-action$="-confirm"]');
    await p.waitForTimeout(500);
    await p.click('[data-action="dev-toggle"]');
    await p.evaluate(() => { document.querySelector('.toast-viewport')?.remove(); document.querySelector('.dev')?.remove(); });
    console.log(await p.evaluate(() => [...document.querySelectorAll('.plot:has(.ribbon)')].map(e => e.getAttribute('aria-label'))));
    await p.click('.plot:has(.ribbon)');
    await p.waitForTimeout(300);
    console.log(await p.evaluate(() => [...document.querySelectorAll('.details-pop button')].map(e => e.textContent)));
    await p.getByRole('button', { name: /Collect/ }).first().click().catch(e => console.log('no collect'));
    await p.waitForTimeout(300);
    await p.keyboard.press('Escape');
    await p.evaluate(() => document.querySelector('.toast-viewport')?.remove());
    await p.mouse.move(1, 1);
    await p.waitForTimeout(300);
    const n = await p.evaluate(() => [...document.querySelectorAll('.gift-mark')].map(m => m.getAttribute('aria-label') + ' ' + m.style.cssText));
    console.log(name, n);
    // Pin the ring at 0% for the "first minute" case KC describes.
    await p.evaluate(() => document.querySelectorAll('.gift-mark').forEach(m => m.style.setProperty('--p', '0.04')));
    const tile = await p.$('.plot:has(.gift-mark)');
    if (!tile) { console.log('no tile'); continue; }
    await tile.screenshot({ path: `${OUT}b18-gift-before-${name}.png` });
    await p.evaluate(() => document.querySelectorAll('.gift-mark').forEach(m => { m.innerHTML = '<span class="gift-glyph" aria-hidden="true">🎁</span>'; }));
    await p.addStyleTag({ content: '.gift-mark .gift-glyph { filter: grayscale(1); }' });
    await tile.screenshot({ path: `${OUT}b18-gift-after-${name}.png` });
    await p.evaluate(() => document.querySelectorAll('.gift-mark').forEach(m => m.style.setProperty('--p', '0.6')));
    await tile.screenshot({ path: `${OUT}b18-gift-after60-${name}.png` });
  }
  await b.close();
})();
