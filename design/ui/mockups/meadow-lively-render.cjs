// Usage: with a dev server on your own port, `URL=http://localhost:5193 CHROME=<chromium> node design/ui/mockups/meadow-lively-render.cjs <out dir>`
// (Playwright on NODE_PATH). The approved Meadow (D81: B with C's lively feel) and the D78 words (Awake / Napping / Resting),
// proposal ../2026-12-10-meadow-lift.md. The real build in a mid-game save; the live Meadow grid is read, laid invisibly
// over the drawing (so a tap still opens the real details), and the field is drawn as specified. All drawn CSS is mock-only (mk-*),
// but it uses only the tokens in src/theme.css, so it doubles as a reference for the build.
const { chromium } = require('playwright');
const { setup } = require('./meadow-lift-state.cjs');
const URL = process.env.URL || 'http://localhost:5193';
const OUT = process.argv[2] || 'shots';

// D78 words (lower case under a plant; the build keeps them in mothers/labels.ts).
const WORDS = { drinking: 'awake', napping: 'napping', resting: 'resting' };
const MARK = { napping: '😴', resting: '🌙' };

const CSS = `
.dev { display: none !important; }
/* ---------- the field ---------- */
.mk-field { position: relative; overflow: hidden; margin-top: var(--space-4); padding: 0 var(--space-4) 0;
  border: var(--outline); border-radius: var(--radius-bed); box-shadow: var(--lift), inset 0 0 0 4px var(--color-grass-dark);
  background:
    radial-gradient(circle at 30% 30%, rgb(255 255 255 / .22) 0 1.5px, transparent 2.5px) 0 0 / 26px 26px,
    radial-gradient(circle at 70% 70%, rgb(40 70 20 / .10) 0 2px, transparent 3px) 0 0 / 32px 32px, var(--color-grass); }
/* Sky band, hill and fence: one decoration strip. */
.mk-sky { position: relative; margin: 0 calc(-1 * var(--space-4)); height: var(--meadow-sky-h); pointer-events: none;
  background:
    radial-gradient(ellipse 22px 9px at 18% 34%, var(--color-surface) 98%, transparent) ,
    radial-gradient(ellipse 14px 7px at 24% 26%, var(--color-surface) 98%, transparent),
    radial-gradient(ellipse 18px 8px at 78% 40%, var(--color-surface) 98%, transparent),
    var(--color-sky); }
.mk-sky::after { content: ''; position: absolute; left: -8%; right: -8%; bottom: 0; height: var(--meadow-hill-h);
  border-radius: 50% 50% 0 0 / 100% 100% 0 0; background: var(--color-grass-dark); }
.mk-fence { position: absolute; z-index: 1; left: 0; right: 0; bottom: calc(var(--meadow-hill-h) - 10px); height: 20px;
  background:
    linear-gradient(var(--color-wood-dark), var(--color-wood-dark)) 0 6px / 100% 3px no-repeat,
    linear-gradient(var(--color-wood-dark), var(--color-wood-dark)) 0 13px / 100% 3px no-repeat,
    repeating-linear-gradient(90deg, transparent 0 8px, var(--color-wood-dark) 8px 9px, var(--color-surface) 9px 15px, var(--color-wood-dark) 15px 16px, transparent 16px 26px); }
/* Dot flowers: drawn, not emoji (emoji flowers are seeds you grow). No outline: scenery. */
.mk-flowers { position: absolute; left: 0; right: 0; height: 14px; pointer-events: none; z-index: 1;
  background:
    radial-gradient(circle, var(--color-accent) 0 2px, var(--color-surface) 2.5px 5px, transparent 5.5px) 6px 0 / 46px 14px repeat-x,
    radial-gradient(circle, var(--color-accent) 0 2px, var(--color-friend-soft) 2.5px 5px, transparent 5.5px) 29px 4px / 46px 14px repeat-x; }
.mk-sky .mk-flowers { bottom: 4px; }
.mk-verge { position: relative; height: 22px; margin: 0 calc(-1 * var(--space-4)); }
.mk-verge .mk-flowers { bottom: 6px; }
/* The clearing: test 2's hatch lands here. */
.mk-clearing { position: relative; margin: -6px auto 2px; width: 62%; height: var(--meadow-clearing-h); border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, var(--color-accent-soft), rgb(253 231 176 / 0)); }
.mk-clearing::before, .mk-clearing::after { content: ''; position: absolute; top: 50%; width: 11px; height: 11px; margin-top: -5px; border-radius: 50%;
  background: radial-gradient(circle, var(--color-accent) 0 2px, var(--color-surface) 2.5px 5px, transparent 5.5px); }
.mk-clearing::before { left: 12%; } .mk-clearing::after { right: 12%; background: radial-gradient(circle, var(--color-accent) 0 2px, var(--color-friend-soft) 2.5px 5px, transparent 5.5px); }

/* ---------- the spots ---------- */
.mk-spots { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 4px; align-items: start; }
.mk-spot { position: relative; min-width: 0; min-height: 44px; display: flex; flex-direction: column; align-items: center; gap: 3px;
  padding: 6px 2px 8px; background: none; border: 0; border-radius: var(--radius-lg); box-shadow: none; color: var(--color-text); cursor: pointer; }
.mk-spot:nth-child(3n+2) { padding-top: calc(6px + var(--meadow-stagger)); }
.mk-art { position: relative; width: var(--meadow-mound-w); max-width: calc(100% - 8px); height: calc(var(--meadow-art) + 12px);
  display: flex; align-items: flex-end; justify-content: center; }
.mk-art .plot-icon { position: relative; z-index: 1; width: var(--meadow-art); height: var(--meadow-art); font-size: var(--meadow-art);
  line-height: 1; display: flex; align-items: flex-end; justify-content: center; margin-bottom: 7px; }
.mk-art::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: var(--meadow-mound-h); border-radius: 50%;
  background: var(--color-soil); border: var(--border-hair); box-shadow: inset 0 3px 0 var(--color-soil-empty); }
/* A little flower tuft beside each mound (mirrored on every other spot). */
.mk-art::before { content: ''; position: absolute; z-index: 2; bottom: -2px; right: -6px; width: 22px; height: 16px; pointer-events: none;
  background:
    radial-gradient(circle, var(--color-accent) 0 2px, var(--color-surface) 2.5px 5px, transparent 5.5px) 0 4px / 11px 11px no-repeat,
    radial-gradient(circle, var(--color-accent) 0 1.5px, var(--color-friend-soft) 2px 4px, transparent 4.5px) 11px 0 / 9px 9px no-repeat; }
.mk-spot:nth-child(even) .mk-art::before { right: auto; left: -6px; transform: scaleX(-1); }
.mk-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 0 8px;
  font-size: var(--text-xs); line-height: 19px; font-weight: 800; color: var(--color-text);
  background: var(--color-friend-soft); border: var(--border-hair); border-color: var(--color-friend); border-radius: var(--radius-pill); }
.mk-word { font-size: var(--text-xs); line-height: 16px; font-weight: 800; color: var(--color-text); }
.mk-chip .gift-chip { height: 26px; padding: 0 8px; font-size: var(--text-xs); }
/* Marks: dark discs (M1). */
.mk-mark { position: absolute; z-index: 3; top: 0; left: 0; width: var(--mark); height: var(--mark); border-radius: 50%;
  display: flex; align-items: center; justify-content: center; font-size: var(--mark-glyph); line-height: 1; border: var(--border-hair); }
.mk-mark.resting, .mk-mi.resting { background: var(--color-rest); }
.mk-mark.napping, .mk-mi.napping { background: var(--color-nap); }
.mk-mi { display: inline-flex; vertical-align: middle; align-items: center; justify-content: center; width: var(--mark-inline); height: var(--mark-inline);
  border-radius: 50%; border: var(--border-hair); font-size: var(--mark-inline-glyph); line-height: 1; margin-right: 3px; }
/* States */
.napping .mk-art .plot-icon { transform: rotate(-12deg); transform-origin: 50% 100%; filter: grayscale(.35); opacity: .85; }
.napping .mk-art::after { border-style: dashed; background: var(--color-soil-empty); box-shadow: none; }
.mk-spot.resting::before { content: ''; position: absolute; left: 2px; right: 2px; top: 2px; height: calc(var(--meadow-art) + 22px); border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, var(--color-rest-shade) 55%, rgb(77 74 140 / 0)); }
.ripe .mk-art::after { box-shadow: inset 0 3px 0 var(--color-soil-empty), 0 0 0 3px var(--color-accent), 0 0 0 4.5px var(--color-outline); }
.mk-spot.is-hover { background: rgb(255 248 236 / .35); }
.mk-spot.is-pressed .mk-art { transform: translateY(var(--press-depth)); }
.mk-spot.is-focus, .mk-spot:focus-visible { outline: none; box-shadow: var(--focus-ring); }
.mk-spot.selected { background: rgb(255 248 236 / .45); box-shadow: 0 0 0 2px var(--color-outline); }
/* The switch with the new words; Awake's chosen half is morning-pale. */
.rest-switch button.chosen:not(.rest) { background: var(--color-awake-soft) !important; }
@media (min-width: 1200px) {
  .mk-name, .mk-word { font-size: var(--text-sm); }
  .mk-chip .gift-chip { font-size: var(--text-sm); height: 28px; }
  .mk-field { padding: 0 var(--space-5); } .mk-sky, .mk-verge { margin: 0 calc(-1 * var(--space-5)); }
}
.mk-note { position: absolute; z-index: 60; background: var(--color-toast); color: #fff; font: 800 12px/1.25 Nunito, system-ui; padding: 4px 8px; border-radius: 8px; white-space: nowrap; }
`;

// The tokens as proposed for src/theme.css (inlined so the mock renders even before the build picks them up).
const TOKENS = `:root { --color-nap: #5A4A3E; --color-rest-shade: #4D4A8C4D; --color-awake-soft: #FFF0C4;
  --meadow-art: 64px; --meadow-mound-w: 78px; --meadow-mound-h: 18px; --meadow-sky-h: 56px; --meadow-hill-h: 22px;
  --meadow-clearing-h: 46px; --meadow-stagger: 14px; --mark: 30px; --mark-glyph: 17px; --mark-inline: 22px; --mark-inline-glyph: 13px; }
@media (min-width: 1200px) { :root { --meadow-art: 80px; --meadow-mound-w: 96px; --meadow-mound-h: 20px; --meadow-sky-h: 68px; --meadow-hill-h: 26px;
  --meadow-clearing-h: 52px; --meadow-stagger: 18px; --mark: 34px; --mark-glyph: 20px; } }`;

async function draw(page) {
  await page.addStyleTag({ content: TOKENS + CSS });
  await page.evaluate(({ WORDS, MARK }) => {
    const grid = document.querySelector('.mother-grid');
    const tiles = [...grid.querySelectorAll('[data-role=mother]')];
    const plants = tiles.map((el) => ({
      name: el.querySelector('.plot-label').textContent, state: el.dataset.state, ripe: el.classList.contains('ripe'),
      art: el.querySelector('.plot-icon').outerHTML, chip: el.querySelector('.gift-chip').outerHTML,
    }));
    const mark = (p) => (MARK[p.state] ? `<span class="mk-mark ${p.state}" aria-hidden="true">${MARK[p.state]}</span>` : '');
    const spots = plants.map((p) => `<button class="mk-spot ${p.state}${p.ripe ? ' ripe' : ''}" aria-label="${p.name}, ${WORDS[p.state]}">` +
      `<span class="mk-art">${mark(p)}${p.art}</span><span class="mk-name">${p.name}</span>` +
      `<span class="mk-word">${WORDS[p.state]}</span><span class="mk-chip">${p.chip}</span></button>`).join('');
    const field = document.createElement('div');
    field.className = 'mk-field';
    field.innerHTML = `<div class="mk-sky" aria-hidden="true"><span class="mk-fence"></span><span class="mk-flowers"></span></div>` +
      `<div class="mk-clearing" aria-hidden="true"></div><div class="mk-spots">${spots}</div>` +
      `<div class="mk-verge" aria-hidden="true"><span class="mk-flowers"></span></div>`;
    grid.after(field);
    // The live tiles sit invisibly on top of the drawn spots, so the real details open in the right place.
    grid.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;padding:0;opacity:0;pointer-events:none;';
    const g = grid.getBoundingClientRect();
    const drawn = [...field.querySelectorAll('.mk-spot')];
    tiles.forEach((t, i) => { const r = drawn[i].getBoundingClientRect();
      t.style.cssText = `position:absolute;left:${r.left - g.left}px;top:${r.top - g.top}px;width:${r.width}px;height:${r.height}px;min-height:0;`; });
    // D78 words in the cups line.
    const cups = document.querySelector('.cups-line > span');
    if (cups) cups.textContent = cups.textContent.replace('💧', '☀️').replace('drinking', 'awake');
  }, { WORDS, MARK });
}

/** Open a plant's real details, then show D78's switch and kind line on it. */
async function openDetails(page, i) {
  await page.evaluate((i) => document.querySelectorAll('[data-role=mother]')[i].click(), i);
  await page.waitForTimeout(400);
  await page.evaluate((i) => {
    document.querySelectorAll('.mk-spot')[i].classList.add('selected');
    const sw = document.querySelector('.rest-switch');
    if (sw) {
      const [wake, rest] = sw.querySelectorAll('button');
      wake.textContent = '☀️ Wake';
      rest.innerHTML = '<span class="mk-mi resting" aria-hidden="true">🌙</span>Rest';
      sw.setAttribute('aria-label', sw.getAttribute('aria-label').replace('drink or rest', 'wake or rest'));
    }
    const walk = document.createTreeWalker(document.querySelector('[data-radix-popper-content-wrapper]') || document.body, NodeFilter.SHOW_TEXT);
    const hits = []; while (walk.nextNode()) if (/🌙 Resting|😴 Napping|💧 Drinking/.test(walk.currentNode.nodeValue)) hits.push(walk.currentNode);
    for (const n of hits) {
      const m = n.nodeValue.match(/(🌙|😴|💧) (Resting|Napping|Drinking)/);
      const st = { '🌙': 'resting', '😴': 'napping' }[m[1]];
      const span = document.createElement('span');
      const [before, after] = n.nodeValue.split(m[0]);
      span.innerHTML = before + (st ? `<span class="mk-mi ${st}" aria-hidden="true">${m[1]}</span>${m[2]}` : '☀️ Awake') + after;
      n.replaceWith(span);
    }
  }, i);
}

async function note(page, sel, text, dx = 0, dy = 0) {
  await page.evaluate(({ sel, text, dx, dy }) => {
    const el = document.querySelector(sel); if (!el) return;
    const r = el.getBoundingClientRect(); const n = document.createElement('div');
    n.className = 'mk-note'; n.textContent = text;
    n.style.left = `${r.left + window.scrollX + dx}px`; n.style.top = `${r.top + window.scrollY + dy}px`;
    document.body.appendChild(n);
  }, { sel, text, dx, dy });
}

const scrollToField = (page, above) => page.evaluate((above) => {
  const f = document.querySelector('.mk-field'); const sc = f.closest('.place-panel, .panel, [data-role=panel]');
  const y = f.getBoundingClientRect().top + window.scrollY - above;
  window.scrollTo(0, y);
  let p = f.parentElement; while (p) { if (p.scrollHeight > p.clientHeight + 4 && getComputedStyle(p).overflowY !== 'visible') { p.scrollTop += f.getBoundingClientRect().top - above; break; } p = p.parentElement; }
}, above);

(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const ctxFor = (size) => browser.newContext(size === 'phone' ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });

  // Phone: the field (8 plants), all ten (full page), a resting plant's details, and the spot states.
  {
    const ctx = await ctxFor('phone'); const page = await ctx.newPage();
    await setup(page, URL, { count: 8 }); await draw(page);
    await note(page, '.mk-clearing', 'test 2: the hatch lands here', 40, 6);
    await scrollToField(page, 150); await page.waitForTimeout(150);
    await page.screenshot({ path: `${OUT}/meadow-lively-phone.png` });
    await openDetails(page, 2); await page.waitForTimeout(150);
    await page.evaluate(() => document.querySelector('[data-radix-popper-content-wrapper]')?.scrollIntoView({ block: 'end' }));
    await page.screenshot({ path: `${OUT}/meadow-lively-phone-details.png` });
    await setup(page, URL, { count: 10 }); await draw(page);
    await page.screenshot({ path: `${OUT}/meadow-lively-phone-ten.png`, fullPage: true });
    // States strip: hover, pressed, focus, selected (forced classes on real spots).
    await page.evaluate(() => {
      const s = document.querySelectorAll('.mk-spot');
      s[1].classList.add('is-hover'); s[3].classList.add('is-pressed'); s[4].classList.add('is-focus'); s[5].classList.add('selected');
    });
    await note(page, '.mk-spot:nth-child(2)', 'hover', 30, -4); await note(page, '.mk-spot:nth-child(4)', 'pressed', 24, -4);
    await note(page, '.mk-spot:nth-child(5)', 'focus', 30, -4); await note(page, '.mk-spot:nth-child(6)', 'selected', 20, -4);
    await note(page, '.mk-spot:nth-child(1)', 'ripe', 34, -4); await note(page, '.mk-spot:nth-child(3)', 'resting', 24, -4);
    await note(page, '.mk-spot:nth-child(7)', 'napping', 22, -4);
    await scrollToField(page, 10); await page.waitForTimeout(150);
    await page.screenshot({ path: `${OUT}/meadow-lively-phone-states.png` });
    await ctx.close();
  }
  // Desktop: the panel, then a napping plant's details.
  {
    const ctx = await ctxFor('desktop'); const page = await ctx.newPage();
    await setup(page, URL, { count: 8 });
    await page.getByRole('button', { name: /Meadow/ }).first().click(); await page.waitForTimeout(300);
    await draw(page);
    await note(page, '.mk-clearing', 'test 2: the hatch lands here', 20, 4);
    await page.screenshot({ path: `${OUT}/meadow-lively-desktop.png` });
    await scrollToField(page, 90); await page.waitForTimeout(150);
    await openDetails(page, 6); await page.waitForTimeout(200);
    await page.screenshot({ path: `${OUT}/meadow-lively-desktop-details.png` });
    await ctx.close();
  }
  // Colour-blind check (Machado 2009, full severity) of the phone field and the phone details.
  const M = {
    protanopia: '0.152286 1.052583 -0.204868 0 0 0.114503 0.786281 0.099216 0 0 -0.003882 -0.048116 1.051998 0 0 0 0 0 1 0',
    deuteranopia: '0.367322 0.860646 -0.227968 0 0 0.280085 0.672501 0.047413 0 0 -0.011820 0.042940 0.968881 0 0 0 0 0 1 0',
    tritanopia: '1.255528 -0.076749 -0.178779 0 0 -0.078411 0.930809 0.147602 0 0 0.004733 0.691367 0.303900 0 0 0 0 0 1 0',
  };
  const fs = require('fs');
  const src = 'data:image/png;base64,' + fs.readFileSync(`${OUT}/meadow-lively-phone.png`).toString('base64');
  const cells = [['typical', ''], ...Object.keys(M).map((k) => [k, `url(#${k})`])]
    .map(([k, f]) => `<figure style="margin:0"><img src="${src}" style="width:260px;filter:${f}"><figcaption>${k}</figcaption></figure>`).join('');
  const defs = Object.entries(M).map(([k, v]) => `<filter id="${k}" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="${v}"/></filter>`).join('');
  const cb = await browser.newPage({ viewport: { width: 1124, height: 400 }, deviceScaleFactor: 1 });
  await cb.setContent(`<body style="margin:0;padding:12px;background:#fff;font:800 14px Nunito,system-ui"><svg width="0" height="0" style="position:absolute">${defs}</svg>
    <div style="display:flex;gap:12px">${cells}</div></body>`);
  await cb.waitForTimeout(300);
  await cb.screenshot({ path: `${OUT}/meadow-lively-colourblind.png`, fullPage: true });
  await browser.close();
})();
