// Layout pass Round 2 (2026-12-09): builders for the R2 mockups. Static mockup only; not game code.
const R2 = {};
R2.res = (e, label, num, extra = '', cls = '') =>
  `<div class="res ${cls}" role="button" aria-label="${label}"><span class="sprite" aria-hidden="true">${e}</span><b>${num}</b><small>${extra || label}</small></div>`;
R2.water = (n, cap, pct, sub) =>
  `<div class="res" role="button" aria-label="water ${n} of ${cap}"><span class="sprite" aria-hidden="true">💧</span><b>${n}<span class="of"> / ${cap}</span></b><small>${sub}<span class="wline"><i style="width:${pct}%"></i></span></small></div>`;
R2.top = (cur, right = '') =>
  `<header class="top"><div class="logo"><span aria-hidden="true">🌼</span> My Garden</div><div class="cur">${cur}</div><div class="spacer"></div>${right}<div class="iconbtn" aria-label="menu">☰</div></header>`;
R2.grow = (e, name, pct, time) =>
  `<div class="plot"><span class="sprite s-plot" aria-hidden="true">${e}</span><span class="nm">${name}</span><span class="line"><span class="bar"><i style="width:${pct}%"></i></span><span class="time">${time}</span></span></div>`;
R2.ready = (e, gain, cls = '') =>
  `<div class="plot ready ${cls}"><span class="pill">✓ Ready</span><span class="sprite s-plot" aria-hidden="true">${e}</span><span class="nm"></span><span class="line"><span class="gain">${gain}</span></span></div>`;
R2.empty = (e) =>
  `<div class="plot empty"><span class="sprite s-plot ghost" aria-hidden="true">${e}</span><span class="tag">Plant ${e}</span></div>`;
R2.clear = (price, cls = '') =>
  `<div class="plot locked ${cls}"><span class="sprite s-plot" style="font-size:44px" aria-hidden="true">🪨</span><span class="tag ${cls.includes('short') ? 'warn dash' : ''}">Clear · ${price}</span></div>`;
R2.fenced = (cls = '') =>
  `<div class="plot locked fenced ${cls}"><span class="sprite s-plot" style="font-size:40px" aria-hidden="true">🔒</span><span class="tag dash">📖 Soil 2</span></div>`;
R2.friend = ({ e, name, chip, petal = true, ripe = false }) =>
  `<div class="plot ${ripe ? 'ready' : ''}">${ripe ? '<span class="pill">✓ Gift</span>' : ''}${petal ? '<span class="petal on" aria-label="water petal filled">💧</span>' : ''}<span class="sprite s-plot" aria-hidden="true">${e}</span><span class="ribbon">💛 ${name}</span><span class="line">${chip}</span></div>`;
R2.packet = ({ e, price, cls = '', count = 0, save = 0, isNew = false, label }) =>
  `<div class="packet ${cls}" role="button" aria-label="${label || ''}">${isNew ? '<span class="new">New</span>' : ''}<span class="sprite" aria-hidden="true">${e}</span><span class="price">${price}</span>${count ? `<span class="count">×${count}</span>` : ''}${cls.includes('saving') ? `<span class="save"><i style="width:${save}%"></i></span>` : ''}</div>`;
R2.recipe = (e, name, steps) =>
  `<div class="recipe"><span class="who"><span class="sprite" aria-hidden="true">${e}</span>${name}</span>${steps}</div>`;
R2.st = (inner, cls = '') => `<span class="st ${cls}">${inner}</span>`;
R2.arrow = '<span class="arrow" aria-hidden="true">→</span>';
R2.place = (cls, ic, name, status, extra = '') =>
  `<div class="place ${cls}"><span class="ic ${ic[0]}" aria-hidden="true">${ic[1]}</span><b>${name}</b><span class="s">${status}</span>${extra}</div>`;
R2.cups = (n, of) => '<span class="cup"></span>'.repeat(n) + '<span class="cup off"></span>'.repeat(of - n);
R2.mom = ({ e, name, state, chip, ripe = false }) => {
  const st = { drinking: ['💧', 'drinking'], napping: ['😴', 'napping'], resting: ['🌙', 'resting'] }[state];
  return `<div class="mom ${state} ${ripe ? 'ripe' : ''}"><span class="badge" aria-hidden="true">${st[0]}</span><span class="sprite s-face" aria-hidden="true">${e}</span><span>${name}</span><span class="stw">${st[0]} ${st[1]}</span>${chip}</div>`;
};
R2.wellPanel = (water = '78 / 160', pct = 49) => `
  <h2><span class="ic t-well">🪣</span>Well</h2>
  <div class="status"><div class="row"><span>💧 ${water}</span><span class="m">+5 in 14m</span></div><div class="wbar"><i style="width:${pct}%"></i></div></div>
  <p class="section">Make it better</p>
  <div class="knob"><span class="name">🪣 Wide mouth <span class="lv">Lv 1</span></span><span class="result">holds 160 → <span class="to">200 💧</span></span><span class="btn"><span>Raise</span><small>60 🪙 · 2m</small></span></div>
  <div class="knob"><span class="name">⛏️ Deep shaft <span class="lv">Lv 1</span></span><span class="result">+5 → <span class="to">+6 💧</span> a batch</span><span class="btn disabled"><span>Raise</span><small>need 80 🪙</small></span></div>`;
