// Usage: with the dev server running, `MOCK_URL=http://localhost:5173 node design/ui/mockups/speak-render.cjs <out dir>`
// (Playwright on NODE_PATH). Speaking plants (#36 V2, proposal 2026-12-11-speaking-plants.md).
// Real build in a mid-game state; the open details popover is cloned (frozen) and rewritten with the W1 words,
// the voice lines and the two presentation options. Everything drawn here is mock-only CSS (mk-*).
const { chromium } = require('playwright');
const { setup } = require('./speak-state.cjs');
const OUT = process.argv[2] || 'shots';

const CSS = `
.dev{display:none!important}
/* The voice: a rose-edged speech bubble (not a control, so no ink outline and no lift). */
.mk-say{position:relative;margin:0;padding:10px 14px;background:var(--color-surface);border:2px solid var(--color-friend);
  border-radius:16px;font:700 var(--text-md)/1.35 var(--font-ui);color:var(--color-text);font-style:normal}
.mk-say::before,.mk-say::after{content:'';position:absolute;left:var(--mk-tail,26px);width:0;height:0;border:9px solid transparent}
.mk-say::before{top:-20px;border-bottom:11px solid var(--color-friend)}
.mk-say::after{top:-15.5px;border-bottom:11px solid var(--color-surface)}
.mk-say + .mk-say::before,.mk-say + .mk-say::after{display:none}
.mk-say.in{box-shadow:0 0 0 4px var(--color-friend-soft)}
.mk-says{display:flex;flex-direction:column;gap:6px;margin-top:4px}
/* Option B: the bubble over the tile in the garden, tail down to the plant. */
.mk-tb{position:absolute;z-index:40;max-width:210px;padding:8px 12px;background:var(--color-surface);border:2px solid var(--color-friend);
  border-radius:16px;font:800 var(--text-sm)/1.3 var(--font-ui);color:var(--color-text);box-shadow:0 6px 18px rgba(42,35,32,.18)}
.mk-tb::before,.mk-tb::after{content:'';position:absolute;left:calc(50% - 9px);border:9px solid transparent}
.mk-tb::before{bottom:-20px;border-top:11px solid var(--color-friend)}
.mk-tb::after{bottom:-15.5px;border-top:11px solid var(--color-surface)}
.mk-tb.left::before,.mk-tb.left::after{left:var(--mk-tail,24px)}
/* Head: the personality word in ink, the character line across the head band. */
.details-head.mk-head{flex-wrap:wrap;row-gap:4px}
.details-head.mk-head .details-head-text{flex:1 1 0}
[data-role=new-choice]{display:none!important}
.mk-trait{color:var(--color-text);font-weight:800}
.mk-persona{flex-basis:100%;margin:0;font-size:var(--text-sm);line-height:1.3;font-weight:700;color:var(--color-text-muted)}
.mk-newpill{display:inline-block;margin-left:6px;padding:0 7px;line-height:19px;border-radius:var(--radius-pill);background:var(--color-accent);
  color:var(--color-text);border:var(--border-hair);font-size:var(--text-xs);font-weight:800;vertical-align:1px}
.mk-rel{position:relative}
.mk-flip{box-shadow:0 0 0 3px var(--color-accent)}
.mk-strong{font-weight:800}
.mk-young{font-size:36px!important}
/* Voice toast (moment 9): their face + the line + what happened, Undo. */
.mk-vtoast{position:fixed;z-index:90;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 8px;max-width:calc(100vw - 16px);
  background:var(--color-surface);border:2px solid var(--color-friend);border-radius:22px;box-shadow:0 3px 0 rgba(0,0,0,.25),0 10px 30px rgba(42,35,32,.18)}
.mk-vtoast .face{flex:none;width:44px;height:44px;border-radius:50%;background:var(--color-friend-soft);border:1.5px solid var(--color-friend);display:grid;place-items:center;font-size:28px}
.mk-vtoast .txt{display:flex;flex-direction:column;gap:2px;min-width:0}
.mk-vtoast b{font:800 var(--text-md)/1.3 var(--font-ui)}
.mk-vtoast small{font:700 var(--text-sm)/1.3 var(--font-ui);color:var(--color-text-muted)}
.mk-vtoast button{flex:none;min-height:44px;padding:0 16px;border:none;border-radius:var(--radius-pill);background:var(--color-accent);font-weight:800;box-shadow:none}
.mk-toastwrap{position:fixed;left:50%;transform:translateX(-50%);z-index:90;width:max-content;max-width:calc(100vw - 16px)}
.mk-note{position:fixed;z-index:95;background:var(--color-toast);color:#fff;font:800 13px/1.25 Nunito,system-ui;padding:5px 9px;border-radius:8px;max-width:240px}
.mk-strip{display:flex;align-items:center;gap:4px;font-size:var(--text-sm);font-weight:800}
.mk-strip .st{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:var(--radius-pill);border:1.5px dashed var(--color-border-strong);color:var(--color-text-muted)}
.mk-strip .st.on{border:1.5px solid var(--color-outline);background:var(--color-primary-soft);color:var(--color-text)}
.mk-strip .st.done{border-style:solid;border-color:var(--color-primary)}
.mk-strip i{flex:1;height:2px;background:var(--color-border-strong);min-width:6px}
`;

// In-page helpers.
const H = `
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
/* Clone the open popover so React's 1s clock can't undo the edits; hide the live one. */
function freeze() {
  const live = $('[data-radix-popper-content-wrapper]');
  const c = live.cloneNode(true); live.style.visibility = 'hidden'; document.body.append(c);
  return c.querySelector('.details-pop');
}
/* After an edit, keep a popover that opens above its tile anchored by its bottom edge. */
function keepBottom(pop, bottom) { const w = pop.parentElement; const r = pop.getBoundingClientRect(); w.style.transform = 'translate(' + r.left + 'px,' + (bottom - r.height) + 'px)'; }
const SAY = (t, cls = '') => '<p class="mk-say ' + cls + '">“' + t + '”</p>';
const SAYS = (...ls) => '<div class="mk-says" role="status">' + ls.join('') + '</div>';
function head(pop, { hero = '🫜', sub = '<b class="mk-trait">Generous</b> radish', persona = 'Loves to share · gifts a mix of 🪙 🍯 📖', young = false, newPill = false } = {}) {
  const h = $('.details-head', pop); h.classList.add('mk-head');
  $('.details-hero', h).innerHTML = hero; if (young) $('.details-hero', h).classList.add('mk-young');
  $('.details-sub', h).innerHTML = sub + (newPill ? '<span class="mk-newpill">New</span>' : '');
  if (persona) h.insertAdjacentHTML('beforeend', '<p class="mk-persona">' + persona + '</p>');
}
const STAGE = (word, rest, time) => '<div class="details-box"><div class="details-row"><span>' + word + ' · ' + rest + '</span><strong class="num">' + time + '</strong></div></div>';
const GIFT = (label, when, pct, cls = '') => '<div class="details-box"><h4>Pip’s gift</h4><div class="details-row"><span class="gift-chip ripening ' + cls + '"><span class="gift-chip-text">' + label + '</span><i class="progress-line" style="width:' + pct + '%"></i></span><span class="muted num">' + when + '</span></div><div class="bar wide gift"><div class="bar-fill" style="width:' + pct + '%"></div></div></div>';
const CARE = (watered, fresh) => '<div class="details-box mk-rel">' + (fresh ? '<span class="new-mark">New</span>' : '') + '<h4>Care</h4><div class="details-row"><span>💧 Water Pip</span>' +
  (watered ? '<span class="petal-filled">✓ Watered</span>' : '<button>Water · 5 💧</button>') + '</div><span class="muted">' +
  (watered ? 'Until their gift ripens: a little bigger, more 🍯.' : 'Their next gift: a little bigger and sweeter (more 🍯).') + '</span></div>';
const MORE = '<button class="text-link">More info ▸</button>';
function body(pop, html) { $('.details-body', pop).innerHTML = html; }
function toast(text, undo = true, bottom = 24) {
  const d = document.createElement('div'); d.className = 'mk-toastwrap'; d.style.bottom = bottom + 'px';
  d.innerHTML = '<div class="toast">' + text + (undo ? '<button class="toast-undo">↩ Undo</button>' : '') + '</div>'; document.body.append(d); return d;
}
function vtoast(line, sub, { x = null, y = null, bottom = 24 } = {}) {
  const d = document.createElement('div'); d.className = 'mk-vtoast';
  d.innerHTML = '<span class="face" aria-hidden="true">🫜</span><span class="txt"><b>“' + line + '”</b><small>' + sub + '</small></span><button>↩ Undo</button>';
  document.body.append(d);
  if (x == null) { d.style.left = '50%'; d.style.transform = 'translateX(-50%)'; d.style.bottom = bottom + 'px'; } else { d.style.left = x + 'px'; d.style.top = y + 'px'; }
  return d;
}
function tileBubble(tile, text, { dx = 0, w = null, left = false } = {}) {
  const r = tile.getBoundingClientRect(); const d = document.createElement('div'); d.className = 'mk-tb' + (left ? ' left' : '');
  d.style.position = 'fixed'; if (w) d.style.width = w + 'px'; d.textContent = '“' + text + '”'; document.body.append(d);
  const b = d.getBoundingClientRect();
  d.style.left = Math.max(6, Math.min(innerWidth - b.width - 6, r.left + r.width / 2 - b.width / 2 + dx)) + 'px';
  d.style.top = (r.top + 18 - b.height - 12) + 'px';
  if (left) d.style.setProperty('--mk-tail', (r.left + r.width / 2 - parseFloat(d.style.left) - 9) + 'px');
  return d;
}
function note(t, x, y) { const d = document.createElement('div'); d.className = 'mk-note'; d.textContent = t; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.append(d); }
/* Keep button + New line (W1), measured for the report. */
function keepButton(sub = 'stays in this plot · gets a name · brings gifts') {
  const b = $$('[data-action=let-it-stay]').pop(); const pop = b.closest('.details-pop');
  b.innerHTML = '<span class="new-mark">New</span><span aria-hidden="true">💛</span><span>Keep this radish<small>' + sub + '</small></span>';
  const n = document.createElement('p'); n.className = 'details-note'; n.innerHTML = '<span class="mk-newpill" style="margin:0 6px 0 0">New</span>Keep a plant instead of harvesting it. They’ll get a name and bring gifts.';
  $('.details-body', pop).prepend(n);
  const sm = $('small', b); const lh = parseFloat(getComputedStyle(sm).lineHeight) || 19;
  window.__measure = { keepSublineLines: Math.round(sm.getBoundingClientRect().height / lh), keepSublineW: sm.scrollWidth, keepBtnW: b.clientWidth };
}
/* Gift label fit at this width: the longest form beside the longest time. */
function measureGift(pop) {
  const box = $$('.details-box', pop).find((x) => x.querySelector('.gift-chip')); if (!box) return;
  const row = $('.details-row', box).cloneNode(true); row.style.visibility = 'hidden'; row.style.position = 'absolute'; row.style.width = $('.details-row', box).clientWidth + 'px';
  $('.gift-chip-text', row).textContent = '🎁 Mixed, more coins'; $('.muted', row).textContent = 'ripe in 4h 48m'; box.append(row);
  const chip = $('.gift-chip', row), t = $('.muted', row);
  window.__measure = Object.assign(window.__measure || {}, { rowW: row.clientWidth, chipW: chip.getBoundingClientRect().width, timeW: t.getBoundingClientRect().width,
    chipCut: $('.gift-chip-text', row).scrollWidth > $('.gift-chip-text', row).clientWidth, oneRow: Math.abs(chip.getBoundingClientRect().top - t.getBoundingClientRect().top) < 8 });
  row.remove();
}
`;
const run = (b) => new Function(H + b);

const P = [390, 844], D = [1280, 800];
const tileScroll = async (p) => p.evaluate(() => { const t = document.querySelector('[data-plot="5"]'); window.scrollTo(0, t.getBoundingClientRect().top + scrollY - 112); });

// The friend's body in the A layout, per moment.
const young = `head(pop, { young: true });`;
const FRAMES = [
  // ---------- W1 strings before the voice starts ----------
  { name: 'speak-p0-keep', vp: P, st: { ripeCrop: true }, open: 'crop', js: `keepButton(); const pop = $$('.details-pop').pop();` },
  { name: 'speak-p0-keep-short', vp: P, st: { ripeCrop: true }, open: 'crop', js: `keepButton('stays here · gets a name · brings gifts');` },
  { name: 'speak-p0b-name', vp: P, st: { ripeCrop: true }, open: 'crop', js: `const pop = freeze(); body(pop,
      '<div class="details-box friend" style="margin-bottom:12px"><h4>💛 What’s their name?</h4><form class="name-field"><input value="Pip" aria-label="Name"><button class="primary" type="button">💛 Keep</button></form></div>');` },
  // ---------- Option A: their voice in their details ----------
  { name: 'speak-a1-named-one', vp: P, st: {}, open: 'friend', js: `const pop = freeze(); head(pop, { young: true, newPill: true });
      body(pop, SAYS(SAY('Pip. I like that. Thank you. I love to share, so my gifts are a bit of everything.', 'in')) + STAGE('🌱 Young', 'full-grown in', '2d 7h') + GIFT('🎁 Mixed', 'ripe in 11h 59m', 1) + MORE);
      toast('💛 Meet Pip');` },
  { name: 'speak-a1-named-beat1', vp: P, st: {}, open: 'friend', js: `const pop = freeze(); head(pop, { young: true, newPill: true });
      body(pop, SAYS(SAY('Pip. I like that. Thank you.', 'in')) + STAGE('🌱 Young', 'full-grown in', '2d 7h') + GIFT('🎁 Mixed', 'ripe in 11h 59m', 1) + MORE);
      toast('💛 Meet Pip');` },
  { name: 'speak-a1-named-beat2', vp: P, st: {}, open: 'friend', js: `const pop = freeze(); head(pop, { young: true, newPill: true });
      body(pop, SAYS(SAY('Pip. I like that. Thank you.'), SAY('I love to share, so my gifts are a bit of everything.', 'in')) + STAGE('🌱 Young', 'full-grown in', '2d 7h') + GIFT('🎁 Mixed', 'ripe in 11h 59m', 1) + MORE);
      toast('💛 Meet Pip'); measureGift(pop);` },
  { name: 'speak-a2-gift', vp: P, st: {}, open: 'friend', js: `const pop = freeze(); head(pop, { young: true });
      body(pop, SAYS(SAY('That one’s for you. There’s more on the way.', 'in')) + STAGE('🌱 Young', 'full-grown in', '1d 19h') + GIFT('🎁 Mixed', 'ripe in 11h 59m', 1) + CARE(false, true) + MORE);
      toast('🎁 +16 🍯 from Pip', false);` },
  { name: 'speak-a3-watered', vp: P, st: {}, open: 'friend', js: `const pop = freeze(); head(pop, { young: true });
      body(pop, SAYS(SAY('Ahh, thank you. My next gift will be sweeter.', 'in')) + STAGE('🌱 Young', 'full-grown in', '1d 6h') + GIFT('🎁 Mixed, more honey', 'ripe in 4h 48m', 60, 'mk-flip') + CARE(true) + MORE);
      toast('💧 Pip is watered');` },
  { name: 'speak-a4-grown', vp: P, st: { stage: 'grown' }, open: 'friend', js: `const pop = freeze(); head(pop, {});
      body(pop, SAYS(SAY('Look how tall I’ve grown.', 'in')) + STAGE('🌿 <b>Grown</b>', 'can move to the meadow in', '4d 20h') + GIFT('🎁 Mixed', 'ripe in 7h 12m', 40) + CARE(false) + MORE);` },
  { name: 'speak-a5-ready', vp: P, st: { stage: 'ready' }, open: 'friend', js: `const pop = freeze(); head(pop, {});
      body(pop, SAYS(SAY('I think I’m ready.', 'in')) + '<div class="details-box"><h4>Next step</h4><span>Pip can move to the meadow. They keep giving gifts there while they drink, and this plot frees up.</span><button class="primary friend wide">🌳 Put down roots<small>to the meadow · 3 of 4 drinking</small></button></div>' + GIFT('🎁 Mixed', 'ripe in 7h 12m', 40) + MORE);` },
  { name: 'speak-a6-moved', vp: P, st: { freed: true }, open: 'none', js: `
      const t = document.querySelector('[data-plot="5"]').getBoundingClientRect();
      vtoast('So much room. Thank you for all of it.', '🌳 Pip put down roots in the meadow', { x: 8, y: t.bottom + 8 });` },
  { name: 'speak-a7-meadow', vp: P, st: { mothers: true }, open: 'mother', js: `
      const pop = freeze(); const bottom = pop.getBoundingClientRect().bottom;
      head(pop, { sub: '<b class="mk-trait">Generous</b> radish · Rooted · 💧 Drinking' });
      body(pop, SAYS(SAY('So much room. Thank you for all of it.', 'in')) + $('.details-body', pop).innerHTML.replace('a bit of everything', 'Mixed').replace('Pip\\'s gift', 'Pip’s gift'));
      keepBottom(pop, bottom);` },
  { name: 'speak-a8-napping', vp: P, st: { mothers: true }, open: 'mother', nap: true, js: `
      const pop = freeze(); const bottom = pop.getBoundingClientRect().bottom;
      head(pop, { sub: '<b class="mk-trait">Generous</b> radish · Rooted · 😴 Napping' });
      body(pop, SAYS(SAY('Napping in the sun. I’ll wake when there’s water.')) + '<p class="details-note">😴 Napping: the well is short, so the newest arrivals nap. They wake on their own when a cup frees. Nothing is lost.</p>' +
        '<div class="details-box"><h4>Pip’s gift</h4><div class="details-row"><span class="gift-chip paused"><span class="gift-chip-text">⏸ Mixed</span></span><span class="muted num">waits · 9h 59m left</span></div></div>' + MORE);
      keepBottom(pop, bottom);` },
  { name: 'speak-a8b-napping-alt', vp: P, st: { mothers: true }, open: 'mother', nap: true, js: `
      const pop = freeze(); const bottom = pop.getBoundingClientRect().bottom;
      head(pop, { sub: '<b class="mk-trait">Generous</b> radish · Rooted · 😴 Napping' });
      body(pop, SAYS(SAY('A nap in the sun. Your gift is safe with me.')) + '<p class="details-note">😴 Napping: the well is short, so the newest arrivals nap. They wake on their own when a cup frees. Nothing is lost.</p>' +
        '<div class="details-box"><h4>Pip’s gift</h4><div class="details-row"><span class="gift-chip paused"><span class="gift-chip-text">⏸ Mixed</span></span><span class="muted num">waits · 9h 59m left</span></div></div>' + MORE);
      keepBottom(pop, bottom);` },
  // ---------- Option B (bold): they speak in the garden ----------
  { name: 'speak-b1-named', vp: P, st: {}, open: 'friend', js: `const pop = freeze(); head(pop, { young: true, newPill: true });
      body(pop, '<p class="say" style="font-style:normal">“Pip. I like that. Thank you.”</p>' + STAGE('🌱 Young', 'full-grown in', '2d 7h') + GIFT('🎁 Mixed', 'ripe in 11h 59m', 1) + MORE);
      tileBubble(document.querySelector('[data-plot="5"]'), 'Pip. I like that. Thank you.', { w: 190 });
      toast('💛 Meet Pip');` },
  { name: 'speak-b2-grown', vp: P, st: { stage: 'grown' }, open: 'none', js: `
      tileBubble(document.querySelector('[data-plot="5"]'), 'Look how tall I’ve grown.', { w: 150 });` },
  { name: 'speak-b3-meadow', vp: P, st: { mothers: true }, open: 'meadow', js: `
      const tile = [...document.querySelectorAll('.mother')].pop(); tileBubble(tile, 'So much room. Thank you for all of it.', { w: 200, left: true, dx: 40 });` },
  // ---------- Desktop ----------
  { name: 'speak-d-a1-named', vp: D, st: {}, open: 'friend', js: `const pop = freeze(); head(pop, { young: true, newPill: true });
      body(pop, SAYS(SAY('Pip. I like that. Thank you.'), SAY('I love to share, so my gifts are a bit of everything.', 'in')) + STAGE('🌱 Young', 'full-grown in', '2d 7h') + GIFT('🎁 Mixed', 'ripe in 11h 59m', 1) + MORE);
      toast('💛 Meet Pip'); measureGift(pop);` },
  { name: 'speak-d-a3-watered', vp: D, st: {}, open: 'friend', js: `const pop = freeze(); head(pop, { young: true });
      body(pop, SAYS(SAY('Ahh, thank you. My next gift will be sweeter.', 'in')) + STAGE('🌱 Young', 'full-grown in', '1d 6h') + GIFT('🎁 Mixed, more honey', 'ripe in 4h 48m', 60, 'mk-flip') + CARE(true) + MORE);
      toast('💧 Pip is watered');` },
  { name: 'speak-d-a6-moved', vp: D, st: { freed: true }, open: 'meadowDesk', js: `
      vtoast('So much room. Thank you for all of it.', '🌳 Pip put down roots in the meadow');` },
  { name: 'speak-d-well', vp: D, st: { mothers: true }, open: 'wellMore', js: `` },
  { name: 'speak-d-b2-grown', vp: D, st: { stage: 'grown' }, open: 'none', js: `
      tileBubble(document.querySelector('[data-plot="5"]'), 'Look how tall I’ve grown.', { w: 170 });` },
];

// W1 words that live in the build's place panels (not inside a popover).
const W1_PANELS = `
  for (const h of document.querySelectorAll('.place-panel h2')) if (/Meadow/.test(h.textContent)) {
    const ic = h.querySelector('.place-icon, span'); if (ic) ic.textContent = '🌳';
    for (const n of h.childNodes) if (n.nodeType === 3 && /Meadow/.test(n.textContent)) n.textContent = 'The meadow';
    const last = [...h.querySelectorAll('*')].find((e) => e.children.length === 0 && /Meadow/.test(e.textContent)); if (last) last.textContent = 'The meadow';
  }
  for (const e of document.querySelectorAll('.place .place-icon')) if (/Meadow/.test(e.closest('.place').textContent)) e.textContent = '🌳';
  for (const e of document.querySelectorAll('.mothers-status .muted')) e.textContent = e.textContent.replace('Tap a friend for their gift and to rest them.', 'Tap one for their gift or to rest them.');
  for (const e of document.querySelectorAll('.gift-chip-text')) e.textContent = e.textContent.replace('a bit of everything', 'Mixed');
`;
const NAP = `
  const t = [...document.querySelectorAll('.mother')].pop(); t.classList.remove('drinking'); t.classList.add('napping');
  t.querySelector('.state-badge').textContent = '😴'; t.querySelector('.mother-state').textContent = '😴 napping';
  const c = t.querySelector('.gift-chip'); c.className = 'gift-chip paused'; c.innerHTML = '<span class="gift-chip-text">⏸ 9h 59m</span>';
`;

async function frame(b, f) {
  const p = await b.newPage({ viewport: { width: f.vp[0], height: f.vp[1] }, deviceScaleFactor: 2 });
  p.on('pageerror', (e) => console.log('ERR', f.name, e.message));
  await setup(p, f.st);
  await p.addStyleTag({ content: CSS });
  const phone = f.vp[0] < 760;
  const openMeadow = async () => { await p.locator('.place', { hasText: 'Meadow' }).click(); await p.waitForTimeout(300); };
  if (f.open === 'crop' || f.open === 'friend' || f.open === 'none') {
    if (phone && f.open !== 'none' && !f.name.includes('-b')) await tileScroll(p);
    if (f.open === 'crop') { await p.click('[data-plot="5"]'); }
    if (f.open === 'friend') { await p.click('[data-action=friend]'); }
    await p.waitForTimeout(450);
    if (f.name === 'speak-p0b-name') { await p.click('[data-action=let-it-stay]'); await p.waitForTimeout(300); }
  }
  if (f.open === 'meadowDesk') await openMeadow();
  if (f.open === 'meadow' || f.open === 'mother') {
    await openMeadow();
    if (phone) await p.evaluate(() => { const t = [...document.querySelectorAll('.mother')].pop(); window.scrollTo(0, t.getBoundingClientRect().top + scrollY - 520); });
    await p.waitForTimeout(200);
    await p.evaluate(new Function(W1_PANELS + (f.nap ? NAP : '')));
    if (f.open === 'mother') { await p.evaluate(() => [...document.querySelectorAll('.mother')].pop().click()); await p.waitForTimeout(450); await p.evaluate(new Function(f.nap ? NAP : '')); }
  }
  if (f.open === 'wellMore') {
    await p.locator('[data-action=well-mothers-details]').click(); await p.waitForTimeout(300);
    await p.evaluate(() => {
      const m = document.querySelector('[data-role=well-mothers-details]') || document.querySelector('.well-mothers .more-info');
      const spans = [...document.querySelectorAll('.well-mothers .more-info span, .well-mothers [data-role] span')];
      for (const s of spans) {
        s.textContent = s.textContent.replace(/^Each drinking friend: (\d+) 💧\/hr\. Napping and resting cost nothing\./, 'Everyone in the meadow: $1 💧/hr each. Napping and resting cost nothing.')
          .replace(/the next friend to put down roots naps/, 'the next to put down roots will nap')
          .replace(/the next friend drinks/, 'the next one drinks');
      }
    });
  }
  if (f.open !== 'mother' && f.open !== 'meadow') await p.evaluate(new Function(W1_PANELS));
  await p.evaluate(run(f.js));
  await p.waitForTimeout(120);
  await p.screenshot({ path: `${OUT}/${f.name}.png` });
  const m = await p.evaluate(() => window.__measure);
  if (m) console.log(f.name, JSON.stringify(m));
  await p.close();
}

(async () => {
  const b = await chromium.launch();
  const only = process.env.ONLY;
  for (const f of FRAMES) if (!only || f.name.includes(only)) await frame(b, f);
  await b.close();
  console.log('done');
})();
