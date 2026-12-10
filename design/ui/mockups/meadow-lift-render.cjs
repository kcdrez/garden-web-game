// Usage: with a dev server on your own port, `URL=http://localhost:5197 CHROME=<chromium> node design/ui/mockups/meadow-lift-render.cjs <out dir>`
// (Playwright on NODE_PATH). Meadow lift (#120) and the rest marks (#121), proposal ../2026-12-10-meadow-lift.md.
// The real build in a mid-game save; the Meadow's tiles are read from the live grid, then redrawn as each option
// beside it (the live grid is hidden, so React's 1s clock can't undo the edits). Everything drawn here is mock-only CSS (mk-*).
const { chromium } = require('playwright');
const { setup } = require('./meadow-lift-state.cjs');
const URL = process.env.URL || 'http://localhost:5197';
const OUT = process.argv[2] || 'shots';

// The state words live in one place so the game designer's renames (#45) drop straight in.
const WORDS = { drinking: 'drinking', napping: 'napping', resting: 'resting' };
const MARK = { napping: '😴', resting: '🌙' };

// Proposed tokens (mock-only until approved): napping mark backing, a resting plant's ground.
const CSS = `
:root { --color-nap: #5A4A3E; --color-grass-dusk: #849E7F; }
.dev { display: none !important; }
.mk-hide { display: none !important; }
/* ---- #121: the state mark, a filled disc so the pale emoji has something dark behind it ---- */
.mk-mark { position: absolute; z-index: 2; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center;
  justify-content: center; font-size: 17px; line-height: 1; border: var(--border-hair); font-family: var(--font-ui); }
.mk-mark.resting { background: var(--color-rest); }
.mk-mark.napping { background: var(--color-nap); }
.mk-ground { background:
    radial-gradient(circle at 30% 30%, rgb(255 255 255 / .22) 0 1.5px, transparent 2.5px) 0 0 / 26px 26px,
    radial-gradient(circle at 70% 70%, rgb(40 70 20 / .10) 0 2px, transparent 3px) 0 0 / 32px 32px, var(--color-grass); }
/* The plant on a little soil mound: the bed look, in the open. */
.mk-art { position: relative; width: 64px; height: 60px; display: flex; align-items: flex-end; justify-content: center; }
.mk-art .plot-icon { position: relative; z-index: 1; font-size: 50px; line-height: 1; margin-bottom: 4px; width: auto; height: auto; }
.mk-art::after { content: ''; position: absolute; left: 6px; right: 6px; bottom: 0; height: 14px; border-radius: 50%;
  background: var(--color-soil); border: var(--border-hair); }
.mk-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 0 8px;
  font-size: var(--text-xs); line-height: 19px; font-weight: 800; color: var(--color-text);
  background: var(--color-friend-soft); border: 1.5px solid var(--color-friend); border-radius: var(--radius-pill); }
.mk-word { font-size: var(--text-xs); line-height: 16px; font-weight: 800; color: var(--color-text); }
.mk-chip .gift-chip { height: 26px; padding: 0 8px; font-size: var(--text-xs); }
.napping .mk-art .plot-icon { transform: rotate(-12deg); transform-origin: 50% 100%; filter: grayscale(.35); opacity: .85; }
.napping .mk-art::after { border-style: dashed; background: var(--color-soil-empty); }
@media (min-width: 1200px) { .mk-name, .mk-word { font-size: var(--text-sm); } .mk-chip .gift-chip { font-size: var(--text-sm); height: 28px; } }

/* ---- A: patch cards (each tile is a patch of meadow) ---- */
.mk-a { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-5); padding-top: var(--space-4); }
.mk-patch { position: relative; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 3px;
  padding: 10px 4px 8px; border: var(--outline); border-radius: var(--radius-lg); box-shadow: var(--lift-sm); color: var(--color-text); }
.mk-patch .mk-mark { top: -9px; left: -7px; }
.mk-patch.napping { border-style: dashed; box-shadow: none; }
.mk-patch.napping.mk-ground { background-color: var(--color-grass-dark); }
.mk-patch.resting.mk-ground { background-color: var(--color-grass-dusk); }
.mk-patch.ripe { border: var(--border-ready); box-shadow: 0 0 0 2px var(--color-outline); }

/* ---- B: one fenced field, plants standing in it ---- */
.mk-field { position: relative; margin-top: var(--space-4); padding: 30px 8px 14px; border: var(--outline); border-radius: var(--radius-bed);
  box-shadow: var(--lift), inset 0 0 0 4px var(--color-grass-dark); }
.mk-fence { position: absolute; left: 10px; right: 10px; top: 8px; height: 22px; pointer-events: none;
  background: linear-gradient(var(--color-wood-dark), var(--color-wood-dark)) 0 7px / 100% 3px no-repeat,
    linear-gradient(var(--color-wood-dark), var(--color-wood-dark)) 0 15px / 100% 3px no-repeat,
    repeating-linear-gradient(90deg, transparent 0 9px, var(--color-surface) 9px 16px, transparent 16px 26px); opacity: .9;
  -webkit-mask: linear-gradient(#000 0 0); }
.mk-clearing { position: relative; margin: 2px auto 8px; width: 62%; height: 46px; border-radius: 50%;
  background: radial-gradient(closest-side, var(--color-accent-soft), rgb(253 231 176 / 0)); display: flex; align-items: center; justify-content: center; gap: 14px; font-size: 13px; }
.mk-clearing i { font-style: normal; opacity: .9; }
.mk-spots { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px 4px; }
.mk-spot { position: relative; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 2px 6px;
  background: none; border: 2px solid transparent; border-radius: var(--radius-lg); box-shadow: none; color: var(--color-text); }
.mk-spot .mk-mark { top: 2px; left: 6px; }
.mk-spot.resting::before { content: ''; position: absolute; inset: 0 0 auto; height: 86px; border-radius: 50%; background: radial-gradient(closest-side, rgb(77 74 140 / .30), rgb(77 74 140 / 0)); }
.mk-spot.ripe .mk-art::after { box-shadow: 0 0 0 3px var(--color-accent), 0 0 0 4.5px var(--color-outline); }
.mk-spot.selected { background: rgb(255 248 236 / .45); box-shadow: 0 0 0 2px var(--color-outline); }
@media (min-width: 1200px) { .mk-field { padding: 30px 10px 16px; } .mk-field .mk-art { width: 76px; height: 70px; } .mk-field .mk-art .plot-icon { font-size: 60px; } }

/* ---- C: the Meadow is a second scene (the bed's place, swapped while the Meadow is open) ---- */
.mk-scene { position: relative; width: 100%; padding: 0 0 var(--pad-bed); border: var(--outline); border-radius: var(--radius-bed); box-shadow: var(--lift); overflow: hidden; }
.mk-sky { height: 64px; background: linear-gradient(var(--color-sky), var(--color-sky)) top / 100% 40px no-repeat;
  position: relative; }
.mk-sky::after { content: ''; position: absolute; left: -10%; right: -10%; top: 24px; height: 80px; border-radius: 50% 50% 0 0;
  background: var(--color-grass-dark); border-top: var(--border-hair); }
.mk-sky .mk-clearing { position: absolute; z-index: 1; left: 0; right: 0; top: 28px; margin: 0 auto; width: 46%; }
.mk-scene .mk-spots { position: relative; z-index: 1; grid-template-columns: repeat(4, minmax(0, 1fr)); padding: 8px var(--pad-bed) 0; gap: 14px 6px; }
.mk-scene .mk-spot:nth-child(8n+5), .mk-scene .mk-spot:nth-child(8n+6), .mk-scene .mk-spot:nth-child(8n+7), .mk-scene .mk-spot:nth-child(8n+8) { transform: translateX(12%); }
.mk-scene .mk-sign { position: absolute; z-index: 2; left: 12px; top: 10px; padding: 2px 10px; font: 800 var(--text-sm)/22px var(--font-display);
  background: var(--color-wood); color: var(--color-text-on-soil); border-radius: 6px; border: var(--border-hair); }
@media (min-width: 1200px) {
  .mk-scene { width: calc(4 * var(--plot) + 3 * var(--gap-plot) + 2 * var(--pad-bed) + 4px); }
  .mk-sky { height: 120px; } .mk-sky::after { top: 46px; height: 120px; } .mk-sky .mk-clearing { top: 60px; height: 56px; }
  .mk-scene .mk-spots { gap: 26px 12px; padding: 10px 16px 6px; }
  .mk-scene .mk-art { width: 110px; height: 100px; } .mk-scene .mk-art .plot-icon { font-size: 86px; }
  .mk-scene .mk-mark { width: 38px; height: 38px; font-size: 22px; top: 0; left: 14px; }
}
/* Mock annotations (not part of the design). */
.mk-note { position: absolute; z-index: 60; background: var(--color-toast); color: #fff; font: 800 12px/1.25 Nunito, system-ui; padding: 4px 8px; border-radius: 8px; white-space: nowrap; }
`;

/** In-page: read the live tiles, hide the live grid, draw option `opt`. */
async function draw(page, opt) {
  await page.addStyleTag({ content: CSS });
  await page.evaluate(({ opt, WORDS, MARK }) => {
    const grid = document.querySelector('.mother-grid');
    const plants = [...grid.querySelectorAll('[data-role=mother]')].map((el) => ({
      name: el.querySelector('.plot-label').textContent, state: el.dataset.state, ripe: el.classList.contains('ripe'),
      art: el.querySelector('.plot-icon').outerHTML, chip: el.querySelector('.gift-chip').outerHTML,
    }));
    if (opt === 'now') return;
    const label = (p) => `${p.name}, ${WORDS[p.state]}`;
    const mark = (p) => (MARK[p.state] ? `<span class="mk-mark ${p.state}" aria-hidden="true">${MARK[p.state]}</span>` : '');
    const inner = (p) => `${mark(p)}<span class="mk-art">${p.art}</span><span class="mk-name">${p.name}</span>` +
      `<span class="mk-word">${WORDS[p.state]}</span><span class="mk-chip">${p.chip}</span>`;
    grid.classList.add('mk-hide');
    const box = document.createElement('div');
    if (opt === 'a') {
      box.className = 'mk-a';
      box.innerHTML = plants.map((p) => `<button class="mk-patch mk-ground ${p.state}${p.ripe ? ' ripe' : ''}" aria-label="${label(p)}">${inner(p)}</button>`).join('');
      grid.after(box);
      return;
    }
    const spots = `<div class="mk-spots">${plants.map((p) => `<button class="mk-spot ${p.state}${p.ripe ? ' ripe' : ''}" aria-label="${label(p)}">${inner(p)}</button>`).join('')}</div>`;
    const clearing = `<div class="mk-clearing" aria-hidden="true"><i>🌼</i><i>🌱</i><i>🌼</i></div>`;
    if (opt === 'b') {
      box.className = 'mk-field mk-ground';
      box.innerHTML = `<span class="mk-fence" aria-hidden="true"></span>${clearing}${spots}`;
      grid.after(box);
      return;
    }
    // C: the field takes the bed's place in the scene; the panel keeps the cups line.
    box.className = 'mk-scene mk-ground';
    box.innerHTML = `<div class="mk-sky">${clearing}</div><span class="mk-sign">🌳 The meadow</span>${spots}`;
    const bed = document.querySelector('.bed');
    bed.classList.add('mk-hide');
    bed.after(box);
    document.querySelector('.dock')?.classList.add('mk-hide');
  }, { opt, WORDS, MARK });
}

/** A dark mock note pinned near an element. */
async function note(page, sel, text, dx = 0, dy = 0) {
  await page.evaluate(({ sel, text, dx, dy }) => {
    const el = document.querySelector(sel); if (!el) return;
    const r = el.getBoundingClientRect(); const n = document.createElement('div');
    n.className = 'mk-note'; n.textContent = text;
    n.style.left = `${r.left + window.scrollX + dx}px`; n.style.top = `${r.top + window.scrollY + dy}px`;
    document.body.appendChild(n);
  }, { sel, text, dx, dy });
}

(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const shots = [
    ['phone', { width: 390, height: 844 }, 2], ['desktop', { width: 1280, height: 800 }, 1],
  ];
  for (const opt of ['now', 'a', 'b', 'c']) {
    for (const [size, viewport, dpr] of shots) {
      const ctx = await browser.newContext({ viewport, deviceScaleFactor: dpr });
      const page = await ctx.newPage();
      await setup(page, URL, { count: 8 });
      if (size === 'desktop') { await page.getByRole('button', { name: /Meadow/ }).first().click(); await page.waitForTimeout(300); }
      await draw(page, opt);
      if (opt === 'b' || opt === 'c') await note(page, '.mk-clearing', 'test 2: the hatch lands here', opt === 'c' ? 60 : 20, opt === 'c' ? 36 : -6);
      if (size === 'phone') {
        const target = opt === 'c' ? '.mk-scene' : opt === 'now' ? '.mother-grid' : '.mk-a, .mk-field';
        await page.evaluate((s) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - (s === '.mk-scene' ? 70 : 250)); }, target);
        await page.waitForTimeout(150);
      }
      await page.screenshot({ path: `${OUT}/meadow-lift-${opt}-${size}.png` });
      if (opt === 'b' && size === 'phone') {
        await setup(page, URL, { count: 10 });
        await draw(page, 'b');
        await page.screenshot({ path: `${OUT}/meadow-lift-b-phone-ten.png`, fullPage: true });
      }
      await ctx.close();
    }
  }
  // #121 marks board, then the colour-blind check (Machado 2009, full severity) of the board and option B on a phone.
  const path = require('path');
  const board = await browser.newPage({ viewport: { width: 940, height: 600 }, deviceScaleFactor: 2 });
  await board.goto('file://' + path.join(__dirname, 'meadow-marks.html'));
  await board.waitForTimeout(600);
  await board.screenshot({ path: `${OUT}/meadow-marks.png`, fullPage: true });
  const M = {
    protanopia: '0.152286 1.052583 -0.204868 0 0 0.114503 0.786281 0.099216 0 0 -0.003882 -0.048116 1.051998 0 0 0 0 0 1 0',
    deuteranopia: '0.367322 0.860646 -0.227968 0 0 0.280085 0.672501 0.047413 0 0 -0.011820 0.042940 0.968881 0 0 0 0 0 1 0',
    tritanopia: '1.255528 -0.076749 -0.178779 0 0 -0.078411 0.930809 0.147602 0 0 0.004733 0.691367 0.303900 0 0 0 0 0 1 0',
  };
  const fs = require('fs');
  for (const [name, file, w] of [['b', 'meadow-lift-b-phone.png', 260], ['marks', 'meadow-marks.png', 470]]) {
    const src = 'data:image/png;base64,' + fs.readFileSync(`${OUT}/${file}`).toString('base64');
    const cells = [['typical', ''], ...Object.keys(M).map((k) => [k, `url(#${k})`])]
      .map(([k, f]) => `<figure><img src="${src}" style="width:${w}px;filter:${f}"><figcaption>${k}</figcaption></figure>`).join('');
    const defs = Object.entries(M).map(([k, v]) => `<filter id="${k}" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="${v}"/></filter>`).join('');
    const cb = await browser.newPage({ viewport: { width: name === 'b' ? 1120 : 1000, height: 400 }, deviceScaleFactor: 1 });
    await cb.setContent(`<body style="margin:0;padding:12px;background:#fff;font:800 14px Nunito,system-ui"><svg width="0" height="0" style="position:absolute">${defs}</svg>
      <div style="display:flex;flex-wrap:wrap;gap:12px">${cells}</div></body>`);
    await cb.waitForTimeout(300);
    await cb.screenshot({ path: `${OUT}/meadow-lift-${name}-colourblind.png`, fullPage: true });
  }
  await browser.close();
})();
