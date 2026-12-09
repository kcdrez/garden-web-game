// Layout pass (2026-12-09): builders for the shared pieces, so every option shows the same
// B+ components. Static mockup only; not game code.
const LP = {};

LP.chip = (state, text, pct) =>
  `<span class="chip ${state}" role="img" aria-label="gift ${state === 'ripe' ? 'ripe: ' : state === 'paused' ? 'paused: ' : 'ripening: '}${text}">${text}${state === '' && pct != null ? `<i class="p" style="width:${pct}%"></i>` : ''}</span>`;

LP.grow = (e, name, pct, time, x = '') =>
  `<div class="plot ${x}"><span class="sprite s-plot" aria-hidden="true">${e}</span><span class="nm">${name}</span><span class="line"><span class="bar"><i style="width:${pct}%"></i></span><span class="time">${time}</span></span></div>`;
LP.ready = (e, gain, x = '') =>
  `<div class="plot ready ${x}"><span class="pill">✓ Ready</span><span class="sprite s-plot" aria-hidden="true">${e}</span><span class="nm">&nbsp;</span><span class="line"><span class="gain">${gain}</span></span></div>`;
LP.empty = (t = 'Plant 🫜') => `<div class="plot empty"><span class="tag">${t}</span></div>`;
LP.locked = (p = '30 🪙') => `<div class="plot locked"><span class="sprite s-ui" aria-hidden="true">🔒</span><span class="tag">Clear · ${p}</span></div>`;

// Friend tile: sprite, rose name ribbon, one status line (the gift chip). Petal dot top-left.
// Graduate-ready = rose pill top-left over the petal. Ripe gift = the ready ring + "✓ Gift" pill.
LP.friend = ({ e, name, petal = 'off', chip, grad = false, ripe = false, sel = false }) =>
  `<div class="plot friend ${ripe ? 'ready' : ''} ${sel ? 'sel' : ''}">` +
  (ripe ? '<span class="pill">✓ Gift</span>' : '') +
  (grad ? '<span class="pill grad">🎓 Ready</span>' : `<span class="petal ${petal}" role="img" aria-label="water petal ${petal === 'on' ? 'filled' : 'empty'}">💧</span>`) +
  `<span class="sprite s-plot" aria-hidden="true">${e}</span><span class="ribbon">${name}</span><span class="line">${chip}</span></div>`;

LP.mom = ({ e, name, state, chip, sel = false, ripe = false }) => {
  const st = { drinking: ['💧', 'drinking'], napping: ['😴', 'napping'], resting: ['🌙', 'resting'] }[state];
  return `<div class="mom ${state} ${ripe ? 'ripe' : ''} ${sel ? 'sel' : ''}"><span class="badge" aria-hidden="true">${st[0]}</span>` +
    `<span class="sprite s-face" aria-hidden="true">${e}</span><span class="nm">${name}</span><span class="st">${st[0]} ${st[1]}</span>${chip}</div>`;
};

LP.cups = (n, of) => '<span class="cup"></span>'.repeat(n) + '<span class="cup off"></span>'.repeat(of - n);

LP.bed = (plots, style = '') => `<div class="bed" style="${style}">${plots}</div>`;

LP.defaultPlots = (sel = '') =>
  LP.ready('🫜', '+4 🪙') +
  LP.friend({ e: '🫜', name: 'Pip', petal: 'on', chip: LP.chip('', '🎁 coins &amp; honey', 60), sel: sel === 'pip' }) +
  LP.grow('🎃', 'Pumpkin', 45, '2m 19s') +
  LP.friend({ e: '🎃', name: 'Clementine', chip: LP.chip('ripe', '🍯 ×4 · 🌱'), ripe: true }) +
  LP.friend({ e: '🫜', name: 'Juniper', grad: true, chip: LP.chip('', '🎁 bit of all', 30), sel: sel === 'juniper' }) +
  LP.grow('🌱', 'Radish', 30, '6s') +
  LP.ready('🫜', '+4 🪙') +
  LP.empty() +
  LP.locked() + LP.locked() + LP.locked('60 🪙') + LP.locked('60 🪙');

LP.mothers = (sel = '') => [
  LP.mom({ e: '🫜', name: 'Nutmeg', state: 'drinking', chip: LP.chip('ripe', '🍯 ×3'), ripe: true }),
  LP.mom({ e: '🫜', name: 'Dot', state: 'drinking', chip: LP.chip('', '🎁 1h 10m', 40) }),
  LP.mom({ e: '🎃', name: 'Sprout', state: 'drinking', chip: LP.chip('', '🎁 3h 05m', 20) }),
  LP.mom({ e: '🫜', name: 'Poppy', state: 'drinking', chip: LP.chip('', '🎁 6h', 10) }),
  LP.mom({ e: '🫜', name: 'Bramble', state: 'drinking', chip: LP.chip('', '🎁 8h', 5) }),
  LP.mom({ e: '🫜', name: 'Biscuit', state: 'resting', chip: LP.chip('paused', '⏸ 40m left') }),
  LP.mom({ e: '🫜', name: 'Hazel', state: 'napping', chip: LP.chip('paused', '⏸ 54m left'), sel: sel === 'hazel' }),
  LP.mom({ e: '🎃', name: 'Tilly', state: 'napping', chip: LP.chip('paused', '⏸ 2h left') }),
].join('');

LP.mg = (cols = 2, sel = '', extra = '') =>
  `<section class="mg" aria-label="Mother garden" ${extra}>
    <div class="mg-head"><h3>💛 Mother garden</h3>
      <div class="seats"><span style="width:100%">💧 5 of 8 drinking</span>${LP.cups(5, 8)}</div></div>
    <div class="mg-grid" style="--mg-cols:${cols}">${LP.mothers(sel)}</div>
  </section>`;

LP.dock = (style = '') =>
  `<div class="dock" style="${style}">
    <div class="dock-row"><span class="dock-label">Harvest to</span><span class="seedline">tap ready plots · tap the pick again to stop</span></div>
    <div class="seg fill"><button class="on">🪙 Sell</button><button>🍯 Bees</button><button>📖 Notes</button></div>
    <div class="dock-row" style="margin-top:2px"><span class="dock-label">Plant</span>
      <div class="seg small"><button class="on">🥕 Veg</button><button>🌸 Flowers</button><button>🍓 Fruit</button><button>🌿 Herbs</button></div></div>
    <div class="packets">
      <div class="packet on"><span class="count">×3</span><span class="sprite s-ui">🫜</span>1 🪙</div>
      <div class="packet"><span class="sprite s-ui">🥬</span>2 🪙</div>
      <div class="packet"><span class="sprite s-ui">🥕</span>5 🪙</div>
      <div class="packet"><span class="sprite s-ui">🎃</span>24 🪙</div>
      <div class="packet line"><span class="count" style="background:var(--color-friend)">3</span><span class="sprite s-ui">🫜</span>Pip's</div>
    </div>
    <span class="seedline"><b>🫜 Radish</b> · 1 💧 · 10s · sells 4 🪙 · <b>Pip's seeds</b> carry her Eager way</span>
  </div>`;

LP.top = () =>
  `<header class="top">
    <div class="logo">🌼 My Garden</div>
    <div class="res water" aria-label="water 78 of 160"><span class="sprite s-ui">💧</span>78/160<i class="fill" style="width:49%"></i></div>
    <div class="res"><span class="sprite s-ui">🪙</span>500</div>
    <div class="res"><span class="sprite s-ui">🍯</span>14</div>
    <div class="res"><span class="sprite s-ui">📖</span>6</div>
    <div class="spacer"></div>
    <div class="slot"><b>🔨 Wide mouth 5</b><span class="t">Well · 12m left</span><i class="prog" style="width:60%"></i></div>
    <div class="slot free"><b style="color:var(--color-primary-pressed)">📖 Study free</b><span class="t">Tap to study in the Almanac</span></div>
    <div class="iconbtn" aria-label="menu">☰</div>
  </header>`;

LP.rail = (on = 'well') => {
  const p = (id, ic, t, name, s, dot = '') =>
    `<div class="place ${on === id ? 'on' : ''}" ${on === id ? 'aria-current="page"' : ''}><span class="ic ${t}">${ic}</span><b>${name}</b><span class="s">${s}</span>${dot ? `<span class="dot">${dot}</span>` : ''}</div>`;
  return `<nav class="rail" aria-label="Places">
    ${p('well', '🪣', 't-well', 'Well', '78/160 · 5 of 8 drink')}
    ${p('hive', '🐝', 't-hive', 'Hive', 'Honey ready', '1')}
    ${p('alm', '📖', 't-alm', 'Almanac', 'Study free')}
    ${p('shop', '🛒', 't-shop', 'Shop', 'New: pumpkin')}
    <div class="foot"><div class="place"><span class="ic" style="background:var(--color-surface)">⚙️</span><b>Settings</b><span class="s">Sound, motion</span></div></div>
  </nav>`;
};

LP.wellPanel = () =>
  `<section class="panel paper" aria-label="Well">
    <h2><span class="ic t-well">🪣</span>Well</h2>
    <div class="status">
      <div class="row"><span>💧 78 / 160</span><span class="m">+5 in 14m</span></div>
      <div class="wbar water"><i style="width:49%"></i></div>
      <div class="row" style="justify-content:flex-start;gap:6px"><span>Mothers</span><span class="seats">${LP.cups(5, 8)}</span><span>5 of 8 drinking</span></div>
      <div class="m">They drink 5 💧/hr. The well always keeps ¾ for planting. Next to drink: Hazel.</div>
    </div>
    <div class="section">Make it better</div>
    <div class="knob active"><div class="name">🪣 Wide mouth <span class="lv">Lv 4 → 5</span></div><div class="result">Building: holds <span class="from">160 →</span> <span class="to">185 💧</span></div><span class="btn secondary">🔨 12m<small>building</small></span><div class="wbar" style="grid-column:1/-1;margin-top:5px"><i style="width:60%"></i></div></div>
    <div class="knob"><div class="name">⛏️ Deep shaft <span class="lv">Lv 2</span></div><div class="result"><span class="from">+5 →</span> <span class="to">+6 💧</span> a batch</div><span class="btn disabled">🔨 Busy<small>70 🪙 · 25m</small></span></div>
    <div class="knob"><div class="name">🌙 Slow spring <span class="lv">Lv 0</span></div><div class="result">Fills every <span class="from">15m →</span> <span class="to">30m</span></div><span class="btn disabled">🔨 Busy<small>60 🪙 · 20m</small></span></div>
    <p class="note">The builder does one job at a time. Buttons say what they cost and how long.</p>
  </section>`;

LP.hivePanel = () =>
  `<section class="panel paper" aria-label="Hive">
    <h2><span class="ic t-hive">🐝</span>Hive</h2>
    <div class="status" style="background:var(--color-accent-soft);border-color:var(--color-accent-text)">
      <div class="row"><span>🍯 Honey ready: 6</span><span class="btn" style="min-height:44px">Collect<small>+6 🍯</small></span></div>
      <div class="m">Next jar in 40s. Bees visit the flowers in your beds.</div>
    </div>
    <div class="section">Flower slots</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="packet on" style="width:72px"><span class="sprite s-ui">🌻</span>Sunflower</span><span class="packet" style="width:72px"><span class="sprite s-ui">🌼</span>Daisy</span><span class="packet" style="width:72px;border-style:dashed;background:var(--color-disabled-bg)">＋<br>Empty</span></div>
    <div class="section">Make it better</div>
    <div class="knob"><div class="name">📦 Boxes <span class="lv">Lv 1</span></div><div class="result">Holds <span class="from">10 →</span> <span class="to">14 🍯</span></div><span class="btn disabled">🔨 Busy<small>40 🪙 · 30m</small></span></div>
    <div class="knob"><div class="name">🌼 Wildflower verge <span class="lv">Lv 0</span></div><div class="result">Bees <span class="from">every 60s →</span> <span class="to">45s</span></div><span class="btn disabled">🔨 Busy<small>80 🪙 · 1h</small></span></div>
  </section>`;

// Friend details (popover body, or inspector body in L1).
LP.friendBody = (who = 'pip') => who === 'juniper' ? `
  <div class="say">"I think I'm ready."</div>
  <div class="box"><h4>Next step</h4>
    <span>She can move to the mother garden. She keeps giving gifts there while she drinks, and frees this plot.</span>
    <span class="btn friend wide">🎓 Graduate<small>to the mother garden · 5 of 8 drinking</small></span></div>
  <div class="box"><h4>Her gift</h4><div class="row">${LP.chip('', '🎁 a bit of everything', 30)}<span class="muted num">ripe in 8h 20m</span></div><div class="wbar gift"><i style="width:30%"></i></div></div>
  <span class="textlink">More info ▸</span>` : `
  <div class="say">"The sun feels nice today."</div>
  <div class="box"><h4>Her gift</h4>
    <div class="row">${LP.chip('', '🎁 coins &amp; honey', 60)}<span class="muted num">ripe in 4h 48m</span></div>
    <div class="wbar gift"><i style="width:60%"></i></div></div>
  <div class="box"><h4>Petals</h4>
    <div class="row"><span>💧 Water petal</span><span style="color:var(--color-water)">✓ Filled</span></div>
    <span class="muted" style="font-size:13px">Her next gift leans to 🍯 and is a little bigger.</span></div>
  <span class="textlink">More info ▸</span>
  <div class="details">Odds 🪙/🍯/📖: Eager 50/40/10 → with 💧 <b>42/50/8</b> · Size: 6 + ½ 💧 = <b>6½ portions</b> · Grows up in 3m 02s</div>`;

LP.friendHead = (who = 'pip') => who === 'juniper'
  ? `<div class="pop-head friend"><span class="sprite s-hero">🫜</span><div><h3>Juniper</h3><div class="sub">Generous radish · Grown</div></div><span class="x" style="margin-left:auto">✕</span></div>`
  : `<div class="pop-head friend"><span class="sprite s-hero">🫜</span><div><h3>Pip</h3><div class="sub">Eager radish · Friend</div></div><span class="x" style="margin-left:auto">✕</span></div>`;

LP.cropBody = () => `
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
    <span class="btn secondary" style="min-width:0">🪙 Sell<small>+4 🪙</small></span>
    <span class="btn secondary" style="min-width:0">🍯 Bees<small>+1 🍯</small></span>
    <span class="btn secondary" style="min-width:0">📖 Notes<small>+1 📖</small></span></div>
  <span class="btn friend row wide"><span class="sprite s-ui">💛</span><span>Let it stay<small style="color:#fff">Keep her as a friend: a name and gifts</small></span></span>
  <span class="btn seed row wide"><span class="sprite s-ui">🌾</span><span>Let it go to seed<small>1h 10m · next: a relative</small></span></span>`;

LP.momHead = (name = 'Hazel', st = '😴 Napping', e = '🫜') =>
  `<div class="pop-head friend"><span class="sprite s-hero">${e}</span><div><h3>${name}</h3><div class="sub">Eager radish · Mother · ${st}</div></div><span class="x" style="margin-left:auto">✕</span></div>`;

LP.momBody = (step = 'switch') => step === 'who' ? `
  <div class="box" style="background:var(--color-friend-soft);border-color:var(--color-friend)"><h4 style="color:var(--color-text)">Who rests instead?</h4>
    <span>All 5 cups are taken. Pick one to rest so Hazel can drink. Your pick sticks.</span></div>
  <div class="who">
    <button class="focus"><span class="sprite s-ui">🫜</span>Nutmeg<small>gift ripe</small></button>
    <button><span class="sprite s-ui">🫜</span>Dot<small>1h 10m</small></button>
    <button><span class="sprite s-ui">🎃</span>Sprout<small>3h 05m</small></button>
    <button><span class="sprite s-ui">🫜</span>Poppy<small>6h</small></button>
    <button><span class="sprite s-ui">🫜</span>Bramble<small>8h</small></button>
  </div>
  <span class="btn secondary wide">Cancel<small>Hazel keeps napping</small></span>` : `
  <div class="switch" role="radiogroup" aria-label="Drink or rest"><button>💧 Drink</button><button class="on rest">🌙 Rest</button></div>
  <div class="box"><span>🌙 <b>Resting.</b> No water, no gift. Her gift waits where it was (40m left). Nothing is lost.</span></div>
  <span class="textlink">More info ▸</span>`;

LP.momBodyNap = () => `
  <div class="switch" role="radiogroup" aria-label="Drink or rest"><button class="on">💧 Drink</button><button>🌙 Rest</button></div>
  <div class="box"><span>😴 <b>Napping:</b> the well is short, so the newest mothers nap. She wakes on her own when a cup frees. Nothing is lost.</span>
    <div class="row">${LP.chip('paused', '⏸ 54m left')}<span class="muted">paused while she naps</span></div></div>
  <span class="btn wide">💧 Wake her now<small>someone else rests instead</small></span>`;

// Place a popover beside its target inside the same .desk/.phone frame (side: 'right' | 'left').
LP.anchor = (pop, target, side = 'right', dy = -40) => {
  const frame = pop.closest('.desk, .phone').getBoundingClientRect();
  const t = target.getBoundingClientRect();
  const top = Math.max(86, Math.min(t.top - frame.top + dy, frame.height - pop.offsetHeight - 12));
  pop.style.top = top + 'px';
  pop.style.left = (side === 'right' ? t.right - frame.left + 16 : t.left - frame.left - pop.offsetWidth - 16) + 'px';
  pop.classList.add(side === 'right' ? 'left' : 'right');
  pop.style.setProperty('--arrow', (t.top - frame.top + t.height / 2 - top - 9) + 'px');
};
