// Usage: with a Vite server on your own port, `URL=http://localhost:5193 CHROME=<chromium path> node design/ui/mockups/hatch-render.cjs <out dir>`.
// Renders hatch.html's screens at 390×844 (phone) and 1440×900 (desktop). Spec: ../2026-12-10-hatch.md.
const { chromium } = require('playwright');
const URL = (process.env.URL || 'http://localhost:5173') + '/design/ui/mockups/hatch.html';
const OUT = process.argv[2] || 'shots';
const PHONE = { width: 390, height: 844 }, DESK = { width: 1440, height: 900 };
// [file, vp, screen, extra query, scroll target (phone), options]
const SHOTS = [
  ['hatch-1-pair-button-phone', 'phone', 'pair-button', '', '.meadow-spot[data-name="Pip"]'],
  ['hatch-1-pair-button-desktop', 'desk', 'pair-button'],
  ['hatch-2-picker-phone', 'phone', 'picker', '', '.meadow-spot[data-name="Pip"]'],
  ['hatch-2-picker-desktop', 'desk', 'picker'],
  ['hatch-3-pairing-phone', 'phone', 'pairing', '', '.meadow-field'],
  ['hatch-3-pairing-desktop', 'desk', 'pairing'],
  ['hatch-4-pairing-details-phone', 'phone', 'pairing-details', '', '.meadow-spot[data-name="Pip"]'],
  ['hatch-4-pairing-details-desktop', 'desk', 'pairing-details'],
  ['hatch-4b-busy-phone', 'phone', 'pair-busy', '', '.meadow-spot[data-name="Bean"]'],
  ['hatch-4c-seed-card-phone', 'phone', 'seed-card', '', '.meadow-clearing'],
  ['hatch-6-comeback-phone', 'phone', 'comeback', '', '.meadow-field'],
  ['hatch-6-comeback-desktop', 'desk', 'comeback'],
  ['hatch-7-card-phone', 'phone', 'card', '', '.meadow-clearing'],
  ['hatch-7-card-desktop', 'desk', 'card'],
  ['hatch-7b-card-takes-after-phone', 'phone', 'card', '&after=Pip', '.meadow-clearing'],
  ['hatch-7c-card-full-phone', 'phone', 'card', '&after=Pip&full', '.meadow-clearing'],
  ['hatch-7d-card-radish-phone', 'phone', 'card-radish', '', '.meadow-clearing'],
  ['hatch-8-tray-phone', 'phone', 'tray', '', '.seed-row'],
  ['hatch-8-tray-desktop', 'desk', 'tray'],
  ['hatch-8b-tray-full-phone', 'phone', 'tray-full', '', '.seed-row'],
  ['hatch-opt-pair-a-phone', 'phone', 'pairing', '', '.meadow-field'],
  ['hatch-opt-pair-b-phone', 'phone', 'pairing-b', '', '.meadow-field'],
  ['hatch-opt-pair-c-phone', 'phone', 'pairing-c', '', '.meadow-field'],
  ['hatch-opt-hatch-b-phone', 'phone', 'hatch-b', '', '.meadow-field'],
  ['hatch-opt-hatch-c-phone', 'phone', 'hatch-c', '', '.meadow-field'],
  ['hatch-opt-twotone-phone', 'phone', 'twotone'],
  ['hatch-opt-twotone-desktop', 'desk', 'twotone'],
  ['b17-keep-a-phone', 'phone', 'keep', '&opt=a', '.seed-row'],
  ['b17-keep-b-phone', 'phone', 'keep', '&opt=b', '.seed-row'],
  ['b17-keep-a-desktop', 'desk', 'keep', '&opt=a'],
  ['b17-keep-b-desktop', 'desk', 'keep', '&opt=b'],
  ['b17-keep2-q1-phone', 'phone', 'keep', '&opt=q1', '.seed-row'],
  ['b17-keep2-q2-phone', 'phone', 'keep', '&opt=q2', '.seed-row'],
  ['b17-keep2-q3-phone', 'phone', 'keep', '&opt=q3', '.seed-row'],
  ['b17-keep2-q1-desktop', 'desk', 'keep', '&opt=q1'],
  ['b17-keep2-q2-desktop', 'desk', 'keep', '&opt=q2'],
  ['b17-keep2-q3-desktop', 'desk', 'keep', '&opt=q3'],
  ['hatch-9-bed-phone', 'phone', 'bed', '', 'top'],
  ['hatch-9-bed-desktop', 'desk', 'bed'],
];
async function open(page, vp, screen, extra = '', target) {
  await page.goto(`${URL}?vp=${vp}&screen=${screen}${extra}`);
  await page.waitForFunction(() => window.mockReady);
  await page.evaluate(() => document.fonts.ready);
  if (vp === 'phone' && target) {
    await page.evaluate((t) => { if (t === 'top') return scrollTo(0, 0); const el = document.querySelector(t); scrollTo(0, el.getBoundingClientRect().top + scrollY - 150); }, target);
    // re-run so the popover lands next to its anchor at this scroll
    await page.evaluate(() => { document.querySelectorAll('.mock-pop,.toast-viewport').forEach((e) => e.remove()); });
    await page.evaluate(({ vp, screen, extra }) => { const y = scrollY; history.replaceState(null, '', `?vp=${vp}&screen=${screen}${extra}&y=${y}`); }, { vp, screen, extra });
    await page.reload(); await page.waitForFunction(() => window.mockReady);
  }
  // The bee (D111): show it mid-arc over the seed (3.2s into its 8s trip).
  await page.evaluate(() => document.getAnimations().forEach((a) => { if (/bee-visit|bee-sway/.test(a.animationName)) { a.pause(); a.currentTime = 3200; } }));
  // Phone: a details sheet is taller than the screen; show it from its top (its pointer says which spot).
  if (vp === 'phone' && screen !== 'bed') await page.evaluate(() => { const p = document.querySelector('.mock-pop'); if (p) scrollTo(0, p.getBoundingClientRect().top + scrollY - 96); });
  await page.waitForTimeout(250);
}
module.exports = { open, URL };
if (require.main === module) (async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const only = process.env.ONLY;
  for (const [file, vp, screen, extra, target] of SHOTS) {
    if (only && !file.includes(only)) continue;
    const page = await b.newPage({ viewport: vp === 'phone' ? PHONE : DESK, deviceScaleFactor: 2 });
    await open(page, vp, screen, extra, target);
    const board = await page.$('.tt-board');
    await (board || page).screenshot({ path: `${OUT}/${file}.png` });
    await page.close();
  }
  // The bee's trip as frames (phone), and its reduced-motion rest.
  if (!only || 'hatch-3b-bee-frames'.includes(only)) {
    const page = await b.newPage({ viewport: PHONE, deviceScaleFactor: 2 });
    const frames = [];
    for (const [t, cap] of [[1000, 'On Pip (0–30%)'], [3200, 'Over the seed'], [5200, 'On Moss (50–80%)'], [7200, 'Flying back']]) {
      await open(page, 'phone', 'pairing', '', '.meadow-field');
      await page.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), t);
      frames.push({ cap, src: 'data:image/png;base64,' + (await (await page.$('.meadow-clearing')).screenshot()).toString('base64') });
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, 'phone', 'pairing', '', '.meadow-field');
    frames.push({ cap: 'Reduced motion: resting on the seed, still', src: 'data:image/png;base64,' + (await (await page.$('.meadow-clearing')).screenshot()).toString('base64') });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setContent(`<body style="margin:0;padding:12px;background:#FCEFD9;font:800 14px Nunito,system-ui;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${
      frames.map((f) => `<figure style="margin:0"><img src="${f.src}" style="width:100%"><figcaption>${f.cap}</figcaption></figure>`).join('')}</body>`);
    await page.setViewportSize({ width: 1000, height: 400 });
    await page.screenshot({ path: `${OUT}/hatch-3b-bee-frames.png`, fullPage: true });
  }
  // The live hatch as a strip of frames (the clearing, paused at each time), phone size.
  if (!only || 'hatch-5-live'.includes(only)) {
    const page = await b.newPage({ viewport: PHONE, deviceScaleFactor: 2 });
    const frames = [];
    for (const t of [0, 250, 520, 760, 1000, 1600]) {
      await open(page, 'phone', 'live', '', '.meadow-field');
      await page.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), t);
      const el = await page.$('.meadow-clearing');
      frames.push({ t, src: 'data:image/png;base64,' + (await el.screenshot()).toString('base64') });
    }
    await open(page, 'phone', 'comeback', '', '.meadow-field');
    const rm = 'data:image/png;base64,' + (await (await page.$('.meadow-clearing')).screenshot()).toString('base64');
    await page.setContent(`<body style="margin:0;padding:12px;background:#FCEFD9;font:800 14px Nunito,system-ui;display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${
      frames.map((f) => `<figure style="margin:0"><img src="${f.src}" style="width:100%"><figcaption>${f.t} ms</figcaption></figure>`).join('')
    }<figure style="margin:0"><img src="${rm}" style="width:100%"><figcaption>Reduced motion: this, faded in over 200 ms</figcaption></figure></body>`);
    await page.setViewportSize({ width: 1100, height: 400 });
    await page.screenshot({ path: `${OUT}/hatch-5-live-frames.png`, fullPage: true });
  }
  await b.close();
})();
