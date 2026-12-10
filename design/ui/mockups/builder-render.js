// Usage: with `npm run dev` running, `node design/ui/mockups/builder-render.js <out dir>` (needs Playwright on NODE_PATH).
// Builder visibility mockups (#44): (a) the top-bar slot chip, (b) the walking builder skeleton.
// Real build in a mid-game state; chip, figure, path and edge tag are overlays drawn here.
const { chromium } = require('playwright');
const { midgame } = require('./mockup-midgame-state');
const OUT = process.argv[2] || 'shots';

const CSS = `
.dev{display:none!important}
.mk-chip{display:inline-flex;flex-direction:column;justify-content:center;gap:1px;position:relative;overflow:hidden;
  min-height:46px;padding:4px 14px 8px 12px;border:2px solid var(--color-outline);border-radius:var(--radius-sticker);
  background:var(--color-surface);box-shadow:var(--lift-sm);font:inherit;text-align:left;color:var(--color-text);white-space:nowrap}
.mk-chip b{font-size:var(--text-md);font-weight:800;line-height:1.15}
.mk-chip small{font-size:var(--text-sm);font-weight:700;color:var(--color-text-muted);line-height:1.15;font-variant-numeric:tabular-nums}
.mk-chip .line{position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--color-border)}
.mk-chip .line i{display:block;height:100%;background:var(--color-primary)}
.mk-chip.free{border-style:dashed;background:var(--color-primary-soft);box-shadow:none}
.mk-chip.row{flex-direction:row;align-items:center;gap:6px;min-height:44px;padding:0 12px 3px}
.mk-chip.row small{font-size:var(--text-sm)}
.mk-strip{width:100%;display:flex;gap:8px;padding:6px 0 2px}
.mk-chip .who{display:inline-flex;align-items:center;gap:6px}
.mk-abs{position:absolute;z-index:50;pointer-events:none}
.mk-fig{position:absolute;z-index:60}
.mk-ghost{opacity:.28}
.mk-note{position:absolute;z-index:70;background:var(--color-toast);color:#fff;font:800 13px/1.25 Nunito,system-ui;padding:5px 9px;border-radius:8px;max-width:220px}
.mk-ring{position:absolute;z-index:55;border:3px dashed var(--color-focus);border-radius:16px}
.mk-edge{position:fixed;z-index:80;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 12px;
  background:var(--color-surface);border:2px solid var(--color-outline);border-radius:var(--radius-pill);box-shadow:var(--lift-sm);
  font:800 14px/1.1 Nunito,system-ui;color:var(--color-text)}
.mk-seat{position:absolute;z-index:58;width:34px;height:8px;border-radius:3px;background:var(--color-wood);border:2px solid var(--color-outline)}
.mk-seat.empty{background:transparent;border-style:dashed;border-color:var(--color-border-strong)}
`;

// Plain-shape builder: straw hat, round head, green overalls, hammer. No face, no name (identity TBD).
const fig = (pose, s = 1) => {
  const W = 34 * s, H = 44 * s;
  const ink = '#2A2320', hat = '#F2B632', head = '#F3E2C4', body = '#2F6F3E', wood = '#A8713F';
  const legs = {
    sit: `<path d="M12 30 h-6 v6 M20 30 h6 v6" stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
    walk: `<path d="M14 30 L9 41 M20 30 L25 41" stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
    work: `<path d="M14 30 L12 41 M20 30 L22 41" stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
  }[pose];
  const arm = pose === 'work'
    ? `<path d="M22 21 L29 13" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><rect x="26" y="3" width="3" height="12" rx="1" fill="${wood}" stroke="${ink}" stroke-width="1.2" transform="rotate(40 28 10)"/><rect x="24" y="2" width="10" height="5" rx="1.5" fill="${ink}" transform="rotate(40 28 10)"/>`
    : `<path d="M22 21 L27 27" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><rect x="26" y="22" width="3" height="11" rx="1" fill="${wood}" stroke="${ink}" stroke-width="1.2"/><rect x="23.5" y="20" width="8" height="4.5" rx="1.5" fill="${ink}"/>`;
  return `<svg width="${W}" height="${H}" viewBox="0 0 34 44" aria-hidden="true">${legs}
    <rect x="9" y="17" width="16" height="15" rx="5" fill="${body}" stroke="${ink}" stroke-width="2"/>
    <path d="M12 21 L10 27" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>${arm}
    <circle cx="17" cy="11" r="6.5" fill="${head}" stroke="${ink}" stroke-width="2"/>
    <ellipse cx="17" cy="6" rx="11" ry="3" fill="${hat}" stroke="${ink}" stroke-width="2"/>
    <path d="M11 6 q6 -9 12 0" fill="${hat}" stroke="${ink}" stroke-width="2"/></svg>`;
};

async function frame(b, { name, w, h, build, run, full = false, scrollY = 0 }) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  await midgame(p, { build });
  await p.addStyleTag({ content: CSS });
  if (scrollY) await p.evaluate((y) => window.scrollTo(0, y), scrollY);
  await p.evaluate(run, { fig: { sit: fig('sit', 1.0), walk: fig('walk', 1.5), work: fig('work', 1.5), sitS: fig('sit', 1), walkS: fig('walk', 1), workS: fig('work', 1) } });
  await p.waitForTimeout(150);
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: full });
  await p.close();
}

// Helpers injected into the page.
const H = `
  const R = (sel, i = 0) => { const r = document.querySelectorAll(sel)[i].getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height, r: r.right + scrollX, b: r.bottom + scrollY }; };
  const add = (html, x, y, cls = 'mk-abs') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.append(d); return d; };
  const note = (t, x, y) => add(t, x, y, 'mk-note');
  const path = (pts, dashed = '2 7') => { const svg = '<svg width="' + document.documentElement.scrollWidth + '" height="' + document.documentElement.scrollHeight + '"><path d="M' + pts.map(p => p.join(' ')).join(' L') + '" stroke="#6E4523" stroke-width="3" stroke-linecap="round" fill="none" stroke-dasharray="' + dashed + '"/></svg>'; add(svg, 0, 0); };
  const header = document.querySelector('header.top');
  const chip = (cls, title, sub, pct, row) => { const c = document.createElement('button'); c.className = 'mk-chip ' + cls + (row ? ' row' : ''); c.innerHTML = row ? '<b>' + title + '</b><small>' + sub + '</small>' + (pct != null ? '<span class="line"><i style="width:' + pct + '%"></i></span>' : '') : '<b>' + title + '</b><small>' + sub + '</small>' + (pct != null ? '<span class="line"><i style="width:' + pct + '%"></i></span>' : ''); return c; };
  const deskChip = (c) => { c.style.marginLeft = '28px'; document.querySelector('.resources').after(c); return c; };
  const phoneStrip = (c) => { const s = document.createElement('div'); s.className = 'mk-strip'; s.append(c); header.append(s); header.style.flexWrap = 'wrap'; return c; };
`;
const run = (body) => new Function('{ fig }', H + body);

const D = [1280, 650], P = [390, 844];
const FRAMES = [
  // (a) slot chip
  { name: 'builder-a-desktop-free', w: D[0], h: D[1], run: run(`deskChip(chip('free', '🔨 Builder free', 'Tap to see what to build'));`) },
  { name: 'builder-a-desktop-busy', w: D[0], h: D[1], build: 'plot', run: run(`deskChip(chip('', '🔨 Clearing a plot', '29m left', 3));`) },
  { name: 'builder-a-phone-free', w: P[0], h: P[1], run: run(`phoneStrip(chip('free', '🔨 Builder free', '· tap to see what to build', null, true));`) },
  { name: 'builder-a-phone-busy', w: P[0], h: P[1], build: 'plot', run: run(`phoneStrip(chip('', '🔨 Clearing a plot', '· 29m left', 3, true));`) },
  // (b) walking builder, desktop
  { name: 'builder-b-d1-free', w: D[0], h: D[1], run: run(`
      const c = deskChip(chip('free', 'Builder free', 'Tap to see what to build')); c.style.paddingLeft = '50px';
      const r = c.getBoundingClientRect(); add(fig.sit, r.x + 8, r.y + 2, 'mk-fig');`) },
  { name: 'builder-b-d2-walk', w: D[0], h: D[1], build: 'plot', run: run(`
      const c = deskChip(chip('', 'Clearing a plot', 'On the way · 30m', 0)); c.style.paddingLeft = '50px';
      const r = c.getBoundingClientRect(); add('', r.x + 8, r.y + 34, 'mk-seat empty');
      const t = R('.plot', 4); const sx = r.x + 24, sy = r.y + 40;
      path([[sx, sy], [sx - 40, 70], [655, 100], [640, 300], [610, 470], [t.r + 40, t.b + 6], [t.r + 10, t.b - 20]]);
      add(fig.walk, 628, 84, 'mk-fig mk-ghost'); add(fig.walk, 612, 330, 'mk-fig');
      note('Hops off the bar and walks to the job: ~1s, ease-in-out', 380, 600 - 40);`) },
  { name: 'builder-b-d3-work', w: D[0], h: D[1], build: 'plot', run: run(`
      const c = deskChip(chip('', 'Clearing a plot', '29m left', 3)); c.style.paddingLeft = '50px';
      const r = c.getBoundingClientRect(); add('', r.x + 8, r.y + 30, 'mk-seat empty');
      const t = R('.plot', 4); add(fig.work, t.r - 20, t.y + 44, 'mk-fig');
      note('Works beside the tile: one hammer tap every 3s. Bar seat stays empty (dashed); the chip still says what and how long', 640, 520);`) },
  { name: 'builder-b-d4-well', w: D[0], h: D[1], build: 'well', run: run(`
      const c = deskChip(chip('', 'Well getting bigger', '6m left', 40)); c.style.paddingLeft = '50px';
      const r = c.getBoundingClientRect(); add('', r.x + 8, r.y + 30, 'mk-seat empty');
      const t = R('.place', 0); add(fig.work, t.r - 46, t.y - 30, 'mk-fig');
      note('Not in the garden: works beside the place in the rail (always on screen on desktop)', 900, 300);`) },
  { name: 'builder-b-d5-done', w: D[0], h: D[1], run: run(`
      const c = deskChip(chip('free', 'Builder free', 'Plot cleared ✓')); c.style.paddingLeft = '50px';
      const r = c.getBoundingClientRect(); add('', r.x + 8, r.y + 34, 'mk-seat');
      const t = R('.plot', 4); path([[t.r + 10, t.b - 20], [t.r + 40, t.b + 6], [610, 470], [640, 300], [655, 100], [r.x - 16, 70], [r.x + 24, r.y + 40]]);
      add(fig.walk, 614, 160, 'mk-fig'); add(fig.walk, 590, 390, 'mk-fig mk-ghost');
      note('Done: the tile pops (harvest-pop motion), the builder walks home and sits', 380, 560);`) },
  // (b) phone
  { name: 'builder-b-p1-free', w: P[0], h: P[1], run: run(`
      const h = R('header.top'); add(fig.sitS, h.r - 40, h.b - 22, 'mk-fig');
      add('<span class="mk-chip free row" style="min-height:22px;padding:0 6px;font-size:12px;box-shadow:none">free</span>', h.r - 92, h.b + 2);
      note('Sits on the top bar\\'s ledge, legs over the grass. 44×44 tap area: opens what you can build', 120, 470);`) },
  { name: 'builder-b-p2-work', w: P[0], h: P[1], build: 'plot', run: run(`
      const h = R('header.top'); add('<span class="mk-chip row" style="min-height:22px;padding:0 6px;font-size:12px;box-shadow:none">🔨 29m</span>', h.r - 70, h.b + 2);
      const t = R('.plot', 4); path([[h.r - 22, h.b], [h.r - 60, 200], [t.r + 20, t.y + 20], [t.r + 4, t.y + 50]]);
      add(fig.workS, t.r - 6, t.y + 46, 'mk-fig');
      note('On screen: walks down to the tile (~0.8s) and works there. The ledge keeps a "🔨 29m" tag', 120, 470);`) },
  { name: 'builder-b-p3-offscreen', w: P[0], h: P[1], build: 'well', run: run(`
      const h = R('header.top'); add('<span class="mk-chip row" style="min-height:24px;padding:0 8px;font-size:12px;box-shadow:var(--lift-sm)">🔨 Well · 6m ↓</span>', h.r - 118, h.b + 2);
      path([[h.r - 22, h.b], [h.r - 14, 300], [h.r - 18, 844]]);
      add(fig.walkS, h.r - 40, 790, 'mk-fig mk-ghost');
      note('Target off screen: the builder walks down the edge and out. The ledge tag says where they went (tap = scroll to the Well). Nothing new is pinned over the dock', 20, 560);`) },
  { name: 'builder-b-p4-there', w: P[0], h: P[1], build: 'well', scrollY: 560, full: false, run: run(`
      const t = R('.place', 0); add(fig.workS, t.r - 34, t.y - 22, 'mk-fig');
      const g = document.createElement('span'); g.className = 'mk-chip row'; g.style.cssText = 'position:fixed;z-index:90;min-height:24px;padding:0 8px;font-size:12px;top:58px;right:12px;box-shadow:var(--lift-sm)'; g.textContent = '🔨 Well · 6m'; document.body.append(g);
      note('Scrolled down: the builder is at the Well\\'s entry, working. The ledge tag stays with the sticky bar', 20, scrollY + 120);`) },
];

(async () => {
  const b = await chromium.launch();
  for (const f of FRAMES) await frame(b, f);
  await b.close();
  console.log('done');
})();
