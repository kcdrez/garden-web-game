// Usage: with `npm run dev` running, `node design/ui/mockups/researcher-chip-render.cjs <out dir> [base url]`
// (needs Playwright on NODE_PATH). Researcher chip placement (#35): option A (a second hanging tag on
// phone, a second chip on desktop) and option B (the Almanac's rail entry carries the researcher).
// Real build in a mid-game state (hive built, Almanac open, studying 🌱 Soil 2); the researcher chip is a
// clone of the real builder chip with its sprite and words swapped. 🧑‍🌾📖 is a placeholder (identity: #35, GD).
const { chromium } = require('playwright');
const OUT = process.argv[2] || 'shots';
const BASE = process.argv[3] || 'http://localhost:5173';

async function setup(page, { busy }) {
  await page.goto(BASE);
  await page.waitForTimeout(400);
  await page.evaluate(({ busy }) => {
    const s = JSON.parse(localStorage.getItem('garden.save'));
    const now = Date.now(), m = 60000;
    s.coins = 146; s.honey = 12; s.notes = 9;
    s.water = { amount: 118, updatedAt: now };
    s.owned = s.owned.map((_, i) => [0, 1, 4, 5, 8, 9].includes(i));
    s.plots = s.plots.map(() => null);
    s.plots[0] = { plant: 'pumpkin', plantedAt: now - 2 * m };
    s.plots[1] = { plant: 'carrot', plantedAt: now - 5 * m };
    s.plots[4] = { plant: 'peas', plantedAt: now - 0.4 * m };
    s.plots[5] = { plant: 'radish', plantedAt: now - 1 * m };
    s.plots[9] = { plant: 'lettuce', plantedAt: now - 0.05 * m };
    s.seedsSeen = ['radish', 'lettuce', 'carrot', 'peas', 'pumpkin', 'sunflower'];
    for (const k of s.seedsSeen) s.harvested[k] = 4;
    s.hive = { built: true, buildStartedAt: null, queue: [], since: now };
    s.research = { done: ['soil1'], current: busy ? { id: 'soil2', startedAt: now - 20 * m } : null };
    localStorage.setItem('garden.save', JSON.stringify(s));
    localStorage.setItem('garden.devOpen', 'false');
    localStorage.setItem('garden.tab', 'research');
  }, { busy });
  await page.reload();
  await page.waitForTimeout(800);
}

const CSS = `
.dev{display:none!important}
/* The researcher reuses the builder chip's classes; only the sprite and its own position differ. */
@media (max-width: 759px) { header.top button.builder.mk-researcher { right: calc(var(--space-4) + var(--mk-builder-w) + var(--space-3)); } }
.mk-researcher .builder-badge.book { right: -6px; bottom: -2px; top: auto; position: absolute; }
.mk-note{position:absolute;z-index:70;background:var(--color-toast);color:#fff;font:800 13px/1.25 Nunito,system-ui;padding:5px 9px;border-radius:8px;max-width:230px}
.mk-ring{position:absolute;z-index:55;border:3px dashed var(--color-focus);border-radius:14px;pointer-events:none}
.mk-rail-who{display:inline-flex;align-items:center;gap:4px;margin-top:2px;font:800 13px/1.2 Nunito,system-ui;color:var(--color-text-muted)}
`;

/** Clone the builder chip into a researcher chip (option A). */
const addResearcherChip = ({ busy, phone }) => {
  const b = document.querySelector('button.builder');
  const r = b.cloneNode(true);
  r.classList.add('mk-researcher');
  r.classList.toggle('busy', busy); r.classList.toggle('free', !busy);
  r.querySelector('.builder-body').textContent = '🧑‍🌾';
  const badge = r.querySelector('.builder-badge');
  // The book is the researcher's mark, always on (bottom-right); free adds the 💤 (top-right), as the builder's.
  badge.className = 'builder-badge ' + (busy ? 'tool book' : 'zz'); badge.textContent = busy ? '📖' : '💤';
  if (!busy) { const bk = document.createElement('span'); bk.className = 'builder-badge tool book'; bk.textContent = '📖'; badge.after(bk); }
  r.querySelector('.builder-words b').textContent = busy ? 'Studying 🌱 Soil 2' : 'Free to study';
  // The real time left, from the Almanac's rail status ("Studying · 9m 59s").
  const rail = [...document.querySelectorAll('button, a')].find((e) => /Almanac/.test(e.textContent) && /Studying/.test(e.textContent));
  const left = rail ? rail.textContent.split('·').pop().trim() : '9m 59s';
  r.setAttribute('aria-label', busy ? 'Studying Soil 2, ' + left + ' left' : 'Free to study. Open the Almanac.');
  r.querySelector('.builder-words small').textContent = busy ? left + ' left' : 'Tap to pick a chapter';
  r.querySelector('.builder-short').textContent = busy ? left.split(' ')[0] : 'free';
  const line = r.querySelector('.builder-line');
  if (line && !busy) line.remove();
  if (line && busy) { const i = line.querySelector('i, .progress-line'); if (i) i.style.width = '33%'; }
  document.documentElement.style.setProperty('--mk-builder-w', b.getBoundingClientRect().width + 'px');
  b.after(r);
  // The Almanac's own "Studying …" row moves into the chip: hide it.
  document.querySelectorAll('.place-panel .row').forEach((row) => { if (/^Studying/.test(row.textContent.trim())) row.style.display = 'none'; });
};

/** Option B: no chip; the Almanac's rail entry carries the researcher. */
const railCarries = ({ busy }) => {
  const entries = [...document.querySelectorAll('[data-action="place"], .place-entry, .rail button')];
  const al = entries.find((e) => /Almanac/.test(e.textContent));
  if (!al) return;
  const icon = al.querySelector('.place-icon, [class*="icon"]');
  if (icon) { icon.style.position = 'relative'; const s = document.createElement('span'); s.textContent = busy ? '🧑‍🌾' : '💤'; s.style.cssText = 'position:absolute;right:-8px;bottom:-6px;font-size:16px'; icon.append(s); }
};

const shoot = async (b, name, [w, h], busy, fn, extra) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  await setup(p, { busy });
  await p.addStyleTag({ content: CSS });
  await p.evaluate(fn, { busy, phone: w < 760 });
  if (extra) await p.evaluate(extra); else await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(200);
  await p.screenshot({ path: `${OUT}/${name}.png` });
  await p.close();
};

(async () => {
  const b = await chromium.launch();
  const P = [390, 844], D = [1280, 720];
  await shoot(b, 'researcher-a-phone-busy', P, true, addResearcherChip);
  await shoot(b, 'researcher-a-phone-free', P, false, addResearcherChip);
  await shoot(b, 'researcher-a-desktop-busy', D, true, addResearcherChip);
  await shoot(b, 'researcher-b-phone-busy', P, true, railCarries, () => window.scrollTo(0, document.querySelector('.place-panel, nav')?.getBoundingClientRect().top + scrollY - 120));
  await shoot(b, 'researcher-b-desktop-busy', D, true, railCarries);
  await b.close();
})();
