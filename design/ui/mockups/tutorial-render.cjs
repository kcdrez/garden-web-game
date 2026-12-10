// Usage: with a dev server on your own port, `NODE_PATH=<dir with playwright> URL=http://localhost:5197 node design/ui/mockups/tutorial-render.cjs <out dir>`
// (needs Playwright on NODE_PATH; CHROME=<path> to pick a browser). Tutorial spec mockups (D61–D65):
// the real build in tutorial states, with the new parts drawn over it here (spec: ../2026-12-10-tutorial.md).
const { chromium } = require('playwright');
const URL = process.env.URL || 'http://localhost:5173';
const OUT = process.argv[2] || 'shots';

// The spec's CSS, as the developer would add it (tokens only; the four new tokens are defined here
// until theme.css has them).
const CSS = `
:root{--color-guide:#2F6F3E;--color-guide-soft:#D9EBC8;--icon-bee:calc(var(--icon-plot) * .46);--dur-bee:1.4s}
.dev-foot,.dev-toggle,.dev{display:none!important}
/* Held plot (D64) */
.plot.held{grid-template-rows:1fr auto;background:var(--color-path);border:2px dotted var(--color-wood-dark);box-shadow:none;color:var(--color-text)}
.plot.held .plot-icon{font-size:calc(var(--icon-plot-glyph) * .8)}
/* The gardener's word (option A) */
.guide-toast{position:absolute;z-index:50;display:flex;align-items:center;gap:10px;box-sizing:border-box;
  width:max-content;max-width:min(440px,calc(100vw - 16px));padding:var(--space-4) 40px var(--space-4) var(--space-4);
  background:var(--color-surface);border:2px solid var(--color-guide);border-radius:var(--radius-xl);box-shadow:var(--shadow-toast);color:var(--color-text)}
.guide-face{flex:none;align-self:flex-start;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;
  background:var(--color-guide-soft);border:1.5px solid var(--color-guide);font-size:var(--icon-ui);line-height:1}
.guide-text{display:flex;flex-direction:column;gap:var(--space-2);min-width:0}
.guide-line{font-size:var(--text-md);line-height:1.3;font-weight:800}
.guide-plain{font-size:var(--text-sm);line-height:1.35;font-weight:700;color:var(--color-text-muted)}
.guide-close{position:absolute;top:0;right:0;width:44px;height:44px;min-height:0;padding:0;border:none;background:none;box-shadow:none;
  font-size:var(--text-md);font-weight:800;color:var(--color-text-muted)}
/* Option B: the gardener at the bed's rim */
.guide-rim{position:absolute;z-index:50;width:56px;height:56px;display:grid;place-items:center;border-radius:50%;background:var(--color-guide-soft);
  border:var(--outline);box-shadow:var(--lift-sm);font-size:36px;line-height:1}
.guide-bubble{position:absolute;z-index:50;box-sizing:border-box;padding:var(--space-4) 14px;background:var(--color-surface);border:2px solid var(--color-guide);
  border-radius:var(--radius-voice);font-size:var(--text-md);line-height:1.35;font-weight:700;box-shadow:var(--shadow-toast)}
.guide-bubble small{display:block;margin-top:var(--space-2);font-size:var(--text-sm);color:var(--color-text-muted)}
/* The bee (bloom) */
.plot-icon{position:relative}
.bee{position:absolute;right:-26%;top:12%;width:var(--icon-bee);height:var(--icon-bee);display:grid;place-items:center;
  font-size:calc(var(--icon-bee) * .9);line-height:1;transform:rotate(-14deg)}
.bee-trail{position:absolute;z-index:40;pointer-events:none;border:2px dashed var(--color-accent-text);border-color:var(--color-accent-text) transparent transparent transparent;border-radius:50%}
.place.glow{box-shadow:0 0 0 3px var(--color-accent)}
/* Callout pointer for the mock */
.callout.mock{position:absolute}
.callout.mock::before{content:"";position:absolute;top:-8px;left:var(--arrow-x,40px);border:8px solid transparent;border-top:0;border-bottom-color:var(--color-toast)}
.unlock-price{margin:0}
.mock-note{position:absolute;z-index:60;padding:2px 8px;border-radius:8px;background:#2A2320;color:#fff;font:800 12px/1.3 Nunito,system-ui;opacity:.85}
`;

const PHONE = { width: 390, height: 844 };
const DESK = { width: 1280, height: 800 };

/** Load the build with a save patched by `fn` (runs in the page with `now`, `m`). */
async function setup(page, patch, opts = {}) {
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(400);
  await page.evaluate(({ patch }) => {
    const s = JSON.parse(localStorage.getItem('garden.save'));
    const now = Date.now(), m = 60000;
    // eslint-disable-next-line no-new-func
    new Function('s', 'now', 'm', patch)(s, now, m);
    localStorage.setItem('garden.save', JSON.stringify(s));
    localStorage.setItem('garden.devOpen', 'false');
  }, { patch });
  await page.reload();
  await page.waitForTimeout(700);
  await page.addStyleTag({ content: CSS });
  if (opts.kind) { await page.click(`[data-action=kind][data-kind=${opts.kind}]`); await page.waitForTimeout(150); }
  if (opts.pick) { await page.click(`[data-action=select][data-plant=${opts.pick}]`); await page.waitForTimeout(150); }
  if (opts.place) { await page.click(`[data-tab=${opts.place}]`); await page.waitForTimeout(250); }
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); });
  await page.waitForTimeout(100);
}

/** Tutorial tray: only the three lessons; one kind. */
const tutorialTray = (page) => page.addStyleTag({ content: `
  .packet:not([data-plant=radish]):not([data-plant=carrot]):not([data-plant=pumpkin]){display:none!important}
  .kind:not([data-kind=veggie]){display:none!important}` });
/** After the tutorial: lettuce is out (D61). */
const afterTray = (page) => page.addStyleTag({ content: `.packet[data-plant=lettuce]{display:none!important}` });

/** Turn every clear-able (🪨) plot into a held one (D64). */
const holdPlots = (page) => page.evaluate(() => {
  document.querySelectorAll('.plot.locked.clear').forEach((p) => {
    p.className = 'plot held';
    p.setAttribute('aria-label', 'Plot, opens when your first pumpkin comes in');
    p.setAttribute('aria-disabled', 'true');
    p.innerHTML = '<span class="plot-icon" aria-hidden="true">🪧</span><span class="tag" aria-hidden="true">after 🎃</span>';
  });
});

/** A callout under a tile. */
const calloutUnder = (page, sel, text) => page.evaluate(({ sel, text }) => {
  const t = document.querySelector(sel).getBoundingClientRect();
  const c = document.createElement('div');
  c.className = 'callout mock'; c.setAttribute('role', 'status');
  c.innerHTML = `<span class="callout-text">${text}</span>`;
  document.body.appendChild(c);
  const w = Math.min(c.offsetWidth, innerWidth - 16);
  let left = Math.max(8, Math.min(t.left + t.width / 2 - w / 2, innerWidth - w - 8));
  c.style.left = left + 'px'; c.style.top = (t.bottom + scrollY + 10) + 'px';
  c.style.setProperty('--arrow-x', (t.left + t.width / 2 - left - 8) + 'px');
}, { sel, text });

const LINE = 'Look at that pumpkin! The bees helped. When this blooms, they’ll come looking for a hive.';
const PLAIN = '🎁 🌻 Sunflower seed · 💧 1';

/** The gardener's word (option A): under a plot on phone, bottom centre on 760px+. */
const guideToast = (page, plotSel) => page.evaluate(({ plotSel, LINE, PLAIN }) => {
  const g = document.createElement('div');
  g.className = 'guide-toast'; g.setAttribute('role', 'status');
  g.innerHTML = `<span class="guide-face" aria-hidden="true">🧑‍🌾</span><span class="guide-text">
    <span class="sr-only">The master gardener says: </span><span class="guide-line">“${LINE}”</span>
    <span class="guide-plain">${PLAIN}</span></span><button class="guide-close" aria-label="Close">✕</button>`;
  document.body.appendChild(g);
  if (innerWidth < 760) {
    const t = document.querySelector(plotSel).getBoundingClientRect();
    const w = g.offsetWidth;
    g.style.left = Math.max(8, Math.min(t.left + t.width / 2 - w / 2, innerWidth - w - 8)) + 'px';
    g.style.top = (t.bottom + scrollY + 8) + 'px';
  } else {
    // 760px+: bottom centre of the scene column (under the bed), never over the rail or panel.
    const scene = (document.querySelector('.scene') || document.querySelector('.plot').closest('main, section, div')).getBoundingClientRect();
    g.style.position = 'fixed';
    g.style.left = (scene.left + scene.width / 2 - g.offsetWidth / 2) + 'px'; g.style.bottom = '24px';
  }
}, { plotSel, LINE, PLAIN });

/** Option B: the gardener leaning on the bed's rim, a bubble over the first row. */
const guideRim = (page) => page.evaluate(({ LINE, PLAIN }) => {
  const bed = document.querySelector('.plot').closest('.bed, .garden, .plots') || document.querySelector('.plot').parentElement;
  const r = bed.getBoundingClientRect();
  const f = document.createElement('div'); f.className = 'guide-rim'; f.textContent = '🧑‍🌾';
  f.style.left = (r.right - 70) + 'px'; f.style.top = (r.top + scrollY - 30) + 'px';
  const bub = document.createElement('div'); bub.className = 'guide-bubble';
  bub.innerHTML = `“${LINE}”<small>${PLAIN}</small>`;
  bub.style.left = (r.left + 8) + 'px'; bub.style.width = (r.width - 16) + 'px'; bub.style.top = (r.top + scrollY + 34) + 'px';
  document.body.append(f, bub);
}, { LINE, PLAIN });

/** The bee on the first ready flower, plus (optional) its flight path for the board. */
const bee = (page, trail) => page.evaluate((trail) => {
  const icon = document.querySelector('.plot.ready .plot-icon');
  const b = document.createElement('span'); b.className = 'bee'; b.setAttribute('aria-hidden', 'true'); b.textContent = '🐝';
  icon.appendChild(b);
  const tile = document.querySelector('.plot.ready');
  tile.setAttribute('aria-label', 'Sunflower, ready, a bee is resting on it');
  if (trail) {
    const r = b.getBoundingClientRect();
    const t = document.createElement('div'); t.className = 'bee-trail';
    t.style.left = (r.left + 10) + 'px'; t.style.top = (r.top + scrollY - 10) + 'px'; t.style.width = '150px'; t.style.height = '90px';
    document.body.appendChild(t);
  }
}, trail);

/** The Hive's rail entry, open, at the peak of its one-time glow. */
const hiveOpen = (page) => page.evaluate(() => {
  const h = document.querySelector('[data-tab=bees]');
  h.classList.remove('later'); h.classList.add('glow');
  h.querySelector('.place-status').textContent = 'Ready to build';
});

/** The first-bloom details: no Hive take; the wait note and Sell (D65). */
const firstBloomDetails = (page) => page.evaluate(() => {
  const pop = document.querySelector('.details-pop');
  pop.querySelector('[data-use=bees]')?.remove();
  pop.querySelectorAll('.details-note').forEach((n) => n.remove());
  const note = document.createElement('p'); note.className = 'details-note';
  note.innerHTML = 'This sunflower can wait in bloom until your <button class="req-link go-link">🐝 Hive</button> is built.';
  pop.querySelector('.details-body').prepend(note);
  document.querySelectorAll('.plot.ready .tag.gain').forEach((g) => { g.textContent = '+6 🪙'; });
});

/** The locked Hive panel: the new lock line, and (after the tutorial) the price as a disabled build row. */
const hivePanel = (page, { link, price }) => page.evaluate(({ link, price }) => {
  const hint = document.querySelector('.unlock-hint');
  const flower = link ? '<button class="req-link go-link" aria-label="Go to Sunflower seed">🌻 sunflower</button>' : '🌻 sunflower';
  hint.innerHTML = `<span aria-hidden="true">🔒 </span><span class="sr-only">Locked: </span>Opens when your first ${flower} blooms.`;
  if (price) {
    const row = document.createElement('div'); row.className = 'row';
    row.innerHTML = `<span class="stack">Beehive <span class="muted">Bees turn flowers into 🍯 · 10m</span></span>
      <button class="primary build" disabled><span><span class="build-who" aria-hidden="true">👷</span>Build</span><small aria-hidden="true">−90 🪙</small></button>`;
    hint.after(row);
  }
}, { link, price });

const note = (page, x, y, text) => page.evaluate(({ x, y, text }) => {
  const n = document.createElement('div'); n.className = 'mock-note'; n.textContent = text;
  n.style.left = x + 'px'; n.style.top = y + 'px'; document.body.appendChild(n);
}, { x, y, text });

// --- Saves ---
const TUTORIAL = `
  s.coins = 3; s.water = { amount: 9, updatedAt: now };
  s.owned = s.owned.map((_, i) => [0, 1].includes(i));
  s.plots = s.plots.map(() => null);
  s.plots[0] = { plant: 'pumpkin', plantedAt: now - 1.8 * m };
  s.plots[1] = { plant: 'carrot', plantedAt: now - 0.3 * m };
  s.seedsSeen = ['radish', 'carrot', 'pumpkin']; s.choicesSeen = ['sell'];`;
const AFTER = `
  s.coins = 96; s.water = { amount: 5, updatedAt: now };
  s.owned = s.owned.map((_, i) => [0, 1].includes(i));
  s.plots = s.plots.map(() => null);
  s.plots[1] = { plant: 'carrot', plantedAt: now - 0.3 * m };
  s.seeds.sunflower = 1; s.harvested.pumpkin = 0; // 0 only so today's build keeps the Hive locked
  s.seedsSeen = ['radish', 'carrot', 'pumpkin', 'sunflower', 'peas', 'strawberry']; s.choicesSeen = ['sell'];`;
const BLOOM = `
  s.coins = 96; s.water = { amount: 4, updatedAt: now };
  s.owned = s.owned.map((_, i) => [0, 1].includes(i));
  s.plots = s.plots.map(() => null);
  s.plots[0] = { plant: 'sunflower', plantedAt: now - 1 * m };
  s.plots[1] = { plant: 'carrot', plantedAt: now - 0.3 * m };
  s.harvested.pumpkin = 1;
  s.seedsSeen = ['radish', 'carrot', 'pumpkin', 'sunflower', 'peas', 'strawberry']; s.choicesSeen = ['sell', 'hive'];`;
const BLOOM_DETAILS = BLOOM + ' s.hive.built = true;';
const LOCKED_AFTER = `
  s.coins = 95; s.water = { amount: 4, updatedAt: now };
  s.owned = s.owned.map((_, i) => [0, 1].includes(i));
  s.plots = s.plots.map(() => null);
  s.plots[0] = { plant: 'sunflower', plantedAt: now - 0.1 * m };
  s.plots[1] = { plant: 'carrot', plantedAt: now - 0.3 * m };
  s.seedsSeen = ['radish', 'carrot', 'pumpkin', 'sunflower', 'peas', 'strawberry']; s.choicesSeen = ['sell'];`;

(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const shot = async (page, name) => { await page.waitForTimeout(150); await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true }); };

  for (const [size, vp] of [['phone', PHONE], ['desktop', DESK]]) {
    const page = await browser.newPage({ viewport: vp });
    const desk = size === 'desktop';

    // 1. During the tutorial: held plots, a held tile's callout, the Hive's new lock line (no link yet).
    await setup(page, TUTORIAL, { place: 'bees' });
    await tutorialTray(page); await holdPlots(page);
    await hivePanel(page, { link: false, price: false });
    // Colour-blind check of the three "not yours yet" looks side by side (Machado 2009, full severity):
    // held (path), 🪨 to clear (plot 2's look) and research-locked land. Phone only.
    if (!desk) {
      await page.evaluate(() => {
        const t = document.querySelector('.plot.held[data-plot="4"]');
        t.className = 'plot locked clear';
        t.innerHTML = '<span class="plot-icon rock">🪨</span><span class="tag"><span class="tag-short">−10 🪙</span></span>';
      });
      const M = {
        protan: '0.152286 1.052583 -0.204868 0 0  0.114503 0.786281 0.099216 0 0  -0.003882 -0.048116 1.051998 0 0  0 0 0 1 0',
        deutan: '0.367322 0.860646 -0.227968 0 0  0.280085 0.672501 0.047413 0 0  -0.011820 0.042940 0.968881 0 0  0 0 0 1 0',
        tritan: '1.255528 -0.076749 -0.178779 0 0  -0.078411 0.930809 0.147602 0 0  0.004733 0.691367 0.303900 0 0  0 0 0 1 0',
      };
      await page.waitForTimeout(600);
      const bed = await page.evaluate(() => { const r = document.querySelector('.plot').parentElement.getBoundingClientRect(); return { x: r.left - 6, y: r.top + scrollY - 6, width: r.width + 12, height: r.height + 12 }; });
      for (const [k, m] of Object.entries({ normal: null, ...M })) {
        await page.evaluate(({ m }) => {
          document.getElementById('cb')?.remove();
          if (!m) { document.documentElement.style.filter = ''; return; }
          const d = document.createElement('div'); d.id = 'cb';
          d.innerHTML = `<svg width="0" height="0" style="position:absolute"><filter id="cbf"><feColorMatrix type="matrix" values="${m}"/></filter></svg>`;
          document.body.appendChild(d); document.documentElement.style.filter = 'url(#cbf)';
        }, { m });
        await page.screenshot({ path: `${OUT}/cb-${k}.png`, clip: bed });
      }
      await page.evaluate(() => { document.documentElement.style.filter = ''; });
      await setup(page, TUTORIAL, { place: 'bees' });
      await tutorialTray(page); await holdPlots(page);
      await hivePanel(page, { link: false, price: false });
    }
    await calloutUnder(page, '.plot.held[data-plot="8"]', 'Opens when your first 🎃 pumpkin comes in.');
    await shot(page, `tutorial-1-held-${size}`);

    // 2. The gift: the gardener's word (A), the sunflower picked, Flowers open, +1 💧.
    await setup(page, AFTER, { kind: 'flower', pick: 'sunflower', place: desk ? undefined : undefined });
    await afterTray(page);
    if (desk) await page.click('[data-tab=seeds]').catch(() => {});
    await page.waitForTimeout(200);
    await guideToast(page, '.plot[data-plot="0"]');
    await shot(page, `tutorial-2-gift-${size}`);

    // 2b. Option B for comparison (phone only).
    if (!desk) {
      await setup(page, AFTER, { kind: 'flower', pick: 'sunflower' });
      await afterTray(page); await guideRim(page);
      await shot(page, `tutorial-2b-gift-option-b-${size}`);
    }

    // 3. The bloom: a bee on the first ready sunflower; the Hive opens (rail glow).
    await setup(page, BLOOM, { kind: 'flower', pick: 'sunflower' });
    await afterTray(page); await bee(page, false); await hiveOpen(page);
    await shot(page, `tutorial-3-bloom-${size}`);

    // 4. Tapping the first bloom before the Hive exists: details with the wait note and Sell.
    await setup(page, BLOOM_DETAILS, { kind: 'flower', pick: 'sunflower' });
    await afterTray(page);
    await page.click('.plot.ready'); await page.waitForTimeout(350);
    await bee(page, false); await firstBloomDetails(page); await hiveOpen(page);
    await page.evaluate(() => {
      document.querySelector('[data-tab=bees]').classList.remove('glow');
      const a = document.querySelector('[data-tab=research]'); a.classList.add('later'); a.querySelector('.place-status').textContent = 'Opens soon';
    });
    await shot(page, `tutorial-4-first-bloom-${size}`);

    // 5. After the tutorial, before the bloom: the Hive's lock line links the sunflower and shows the price.
    await setup(page, LOCKED_AFTER, { place: 'bees' });
    await afterTray(page);
    await hivePanel(page, { link: true, price: true });
    await shot(page, `tutorial-5-hive-coming-${size}`);

    await page.close();
  }
  await browser.close();
})();
