// Pairing and the hatch mockups (spec: ../2026-12-10-hatch.md). Static: the real build's markup (captured from
// the "Meadow (mixed)" preset, in hatch.html's templates) with the new parts drawn in by the functions below.
// Open hatch.html?vp=phone|desk&screen=<name> through a Vite server (it links /src/theme.css and /src/style.css).
/* eslint-disable */
(function () {
  const q = new URLSearchParams(location.search);
  const VP = q.get('vp') || 'phone';
  const SCREEN = q.get('screen') || 'pairing';
  const OPT = q.get('opt') || '';

  // ---------- colour (as PlantArt.cssColour: HSB → HSL) ----------
  const css = ({ h, s, b }) => {
    const S = s / 100, V = b / 100, L = V * (1 - S / 2);
    const SL = L === 0 || L === 1 ? 0 : (V - L) / Math.min(L, 1 - L);
    return `hsl(${h} ${(SL * 100).toFixed(1)}% ${(L * 100).toFixed(1)}%)`;
  };
  // The cast. Pip (radish, the pink end) and Moss (pumpkin, the yellow end) pair; their seedling is a hybrid.
  const C = {
    pip: { h: 338, s: 62, b: 80 }, moss: { h: 42, s: 78, b: 92 }, bean: { h: 352, s: 74, b: 55 }, wren: { h: 345, s: 55, b: 62 },
    juniper: { h: 28, s: 80, b: 90 }, fern: { h: 330, s: 48, b: 60 },
    both: { h: 8, s: 70, b: 86 },   // midpoint 338 ↔ 42 the short way = 10, −2: "A bit of both"
    afterPip: { h: 352, s: 66, b: 82 },
    radishKid: { h: 344, s: 66, b: 70 },
  };

  // ---------- art ----------
  let uid = 0;
  const leafTop = '<g class="art-leaf"><path d="M16 12 C 10 11 8 4 10 2 C 15 3 16 8 16 12 Z"/><path d="M16 12 C 22 11 24 4 22 2 C 17 3 16 8 16 12 Z"/></g>';
  const sproutLeaves = '<g class="art-leaf"><path d="M16 20 C 9 19 7 12 9 9 C 14 10 16 15 16 20 Z"/><path d="M16 20 C 23 19 25 12 23 9 C 18 10 16 15 16 20 Z"/></g>';
  const BODIES = {
    radish: { grown: leafTop + '<path class="art-body" d="M16 30 L 14 25 C 7 24 6 13 16 12 C 26 13 25 24 18 25 Z"/>',
      sprout: sproutLeaves + '<path class="art-body" d="M10 27 C 10 21 22 21 22 27 Z"/>' },
    pumpkin: { grown: '<path class="art-stem" d="M15 10 C 15 7 16 5 19 4 L 19 6 C 17.5 7 17 8.5 17 10 Z"/><ellipse class="art-body" cx="10" cy="19" rx="7" ry="9"/><ellipse class="art-body" cx="22" cy="19" rx="7" ry="9"/><ellipse class="art-body" cx="16" cy="19" rx="6" ry="9.5"/>',
      sprout: sproutLeaves + '<ellipse class="art-body" cx="16" cy="24" rx="6" ry="4.5"/>' },
  };
  // The hybrid [PLACEHOLDER: name and real art]: a pumpkin's ribbed body under a radish's leaves, with a radish's tail.
  const HYB = {
    grown: (tone) => leafTop + '<path class="art-body" d="M15 29.5 L 16 31.5 L 17 29.5 Z"/>' +
      lobes(tone, [[10.5, 20, 6, 8], [21.5, 20, 6, 8], [16, 20, 5.5, 8.8]]),
    sprout: (tone) => sproutLeaves + lobes(tone, [[12.5, 24.5, 3.6, 3.6], [19.5, 24.5, 3.6, 3.6], [16, 24.5, 3.4, 4]]),
  };
  function lobes(tone, ls) {
    const e = (cls, [cx, cy, rx, ry]) => `<ellipse class="${cls}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
    const base = ls.map((l) => e('art-body', l)).join('');
    const yTop = Math.min(...ls.map(([, cy, , ry]) => cy - ry)), yBot = Math.max(...ls.map(([, cy, , ry]) => cy + ry));
    const split = yTop + (yBot - yTop) * 0.58;
    const id = `dip${++uid}`;
    if (tone === 'ribs') // A: the outer lobes pale, the middle one its colour
      return e('art-body tone2', ls[0]) + e('art-body tone2', ls[1]) + e('art-body', ls[2]);
    if (tone === 'speck') // C: speckles of the pale tone
      return base + [[12, yTop + 4], [19, yTop + 5.5], [15, split], [21, split + 2], [11, split + 2.5]]
        .map(([x, y]) => `<circle class="art-body tone2" cx="${x}" cy="${y}" r="${(yBot - yTop) > 10 ? 1.3 : .8}" style="stroke:none"/>`).join('');
    // B (recommended): dipped. The same lobes again, clipped below a wavy line, in the pale tone.
    const w = 2.2;
    const wave = `M0 ${split} q 2 ${-w} 4 0 t 4 0 t 4 0 t 4 0 t 4 0 t 4 0 t 4 0 t 4 0 V32 H0 Z`;
    return base + `<clipPath id="${id}"><path d="${wave}"/></clipPath><g clip-path="url(#${id})">${ls.map((l) => e('art-body tone2', l)).join('')}</g>`;
  }
  const TONE = OPT === 'ribs' || OPT === 'speck' ? OPT : 'dip';
  function art(kind, col, stage = 'grown', tone = TONE) {
    const body = kind === 'hybrid' ? HYB[stage](tone) : BODIES[kind][stage];
    return `<svg class="plant-art" viewBox="0 0 32 32" aria-hidden="true" style="--plant-tint:${css(col)}">${body}</svg>`;
  }
  const face = (kind, col, stage) => `<span class="plot-icon">${art(kind, col, stage)}</span>`;
  const seedSvg = () => `<svg class="seed-shell" viewBox="0 0 32 32" aria-hidden="true">
      <path class="shell" d="M16 3 C 24 9 26 19 23 25 C 20 30 12 30 9 25 C 6 19 8 9 16 3 Z"/>
      <path class="shell-lit" d="M12 11 C 11 14 10.5 17 11 20 C 9.5 17 10 13 12 11 Z"/>
      <path class="seam" d="M16 6 C 17.5 12 17.5 20 16 28"/></svg>`;
  const halfSvg = (side) => `<svg class="shell-half ${side}" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3 C 1 9 4 14 9 14 C 12 14 14 12 15 9 C 10 9 5 7 2 3 Z"/></svg>`;

  // ---------- the Meadow ----------
  const PLANTS = [
    { name: 'Pip', kind: 'radish', col: C.pip, state: 'drinking', gift: '🎁 Mixed', p: 35 },
    { name: 'Wren', kind: 'radish', col: C.wren, state: 'resting', gift: '⏸ 1m' },
    { name: 'Moss', kind: 'pumpkin', col: C.moss, state: 'drinking', gift: '🎁 Mostly 🍯', p: 60 },
    { name: 'Bean', kind: 'radish', col: C.bean, state: 'drinking', ripe: '🪙 ×16' },
    { name: 'Juniper', kind: 'pumpkin', col: C.juniper, state: 'drinking', gift: '🎁 Mixed', p: 20 },
    { name: 'Fern', kind: 'radish', col: C.fern, state: 'napping', gift: '⏸ 40s' },
  ];
  const ic = (t) => t.replace(/(\p{Extended_Pictographic}️?)/gu, '<span class="ic">$1</span>');
  function spot(m, i, o = {}) {
    const pairing = o.pairing && (m.name === 'Pip' || m.name === 'Moss');
    const mark = m.state === 'napping' ? '<span class="state-mark spot napping" aria-hidden="true">😴</span>'
      : m.state === 'resting' ? '<span class="state-mark spot resting" aria-hidden="true">🌙</span>'
      : pairing ? '<span class="state-mark spot pairing" aria-hidden="true">💐</span>' : '';
    let chip;
    if (m.ripe) chip = `<span class="gift-chip ripe"><span class="gift-chip-text">${ic(m.ripe)}</span></span>`;
    else if (pairing) chip = `<span class="gift-chip pair"><span class="gift-chip-text">${ic('💐 ' + o.left)}</span><i class="progress-line" style="width:${o.pct}%"></i></span>`;
    else if (m.state !== 'drinking') chip = `<span class="gift-chip paused"><span class="gift-chip-text">${ic(m.gift)}</span></span>`;
    else chip = `<span class="gift-chip ripening"><span class="gift-chip-text">${ic(m.gift)}</span><i class="progress-line" style="width:${m.p}%"></i></span>`;
    const cls = `meadow-spot ${m.state}${m.ripe ? ' ripe' : ''}${pairing ? ' pairing' : ''}${o.sel === m.name ? ' selected' : ''}`;
    return `<button class="${cls}" data-name="${m.name}"><span class="spot-art">${mark}${face(m.kind, m.col)}</span>
      <span class="spot-name">${m.name}</span><span class="spot-word">${{ drinking: 'Awake', napping: 'Napping', resting: 'Resting' }[m.state]}</span>${chip}</button>`;
  }
  function clearing(o) {
    const pip = PLANTS[0], moss = PLANTS[2];
    const parent = (m) => `<span class="clearing-parent">${face(m.kind, m.col)}</span>`;
    let middle;
    if (o.closed) middle = `<span class="clearing-middle"><span class="hatch-art">${seedSvg()}</span>
        <span class="gift-chip ripening"><span class="gift-chip-text">Opens in ${o.left}</span><i class="progress-line" style="width:${o.pct}%"></i></span></span>`;
    else middle = `<span class="clearing-middle"><span class="hatch-art"><span class="hatch-flowers"><i></i><i></i><i></i><i></i><i></i><i></i></span>
        ${o.live ? seedSvg() : ''}${halfSvg('left')}${halfSvg('right')}${face(o.kind || 'hybrid', o.col || C.both, 'grown')}</span>
        <span class="spot-name">Pip <span aria-hidden="true">×</span> Moss</span></span>`;
    const label = o.closed ? `Pip and Moss's seed, opens in ${o.left}` : `Pip and Moss's seedling${o.fresh ? ', new' : ''}`;
    return `<button class="meadow-clearing ${o.closed ? 'pairing' : 'open'}${o.fresh ? '' : ''}${o.sel ? ' selected' : ''}" aria-label="${label}">
      ${o.fresh ? '<em class="new-mark">New</em>' : ''}${parent(pip)}${middle}${parent(moss)}</button>`;
  }
  function meadow(o = {}) {
    const field = document.querySelector('.meadow-field');
    const old = field.querySelector('.meadow-clearing');
    if (o.clearing) old.outerHTML = clearing(o.clearing);
    field.querySelector('.meadow-spots').innerHTML = PLANTS.map((m, i) => spot(m, i, o)).join('');
    const status = document.querySelector('.place-panel .cups-line, .place-panel [data-role="cups"]');
    if (status) status.querySelectorAll('.cup').forEach((c, i) => c.classList.toggle('off', i >= 4));
    const awake = document.querySelector('.place-panel .cups-line');
    if (awake) awake.innerHTML = awake.innerHTML.replace(/\d+ of \d+ awake/, '4 of 6 awake');
  }
  function railStatus(text, chip) {
    const entry = [...document.querySelectorAll('button.place')].find((b) => b.textContent.includes('Meadow'));
    if (!entry) return;
    const st = entry.querySelector('.place-status');
    st.outerHTML = chip ? `<span class="place-status gift-chip ripe place-gifts">${ic(text)}</span>` : `<span class="place-status">${ic(text)}</span>`;
  }

  // ---------- details popover ----------
  function pop(anchor, side, head, body) {
    const el = document.createElement('div');
    el.className = 'details-pop mock-pop';
    el.dataset.side = side; el.dataset.state = 'open';
    el.innerHTML = head + `<div class="details-body">${body}</div>`;
    document.body.appendChild(el);
    const r = anchor.getBoundingClientRect(), sx = scrollX, sy = scrollY;
    el.style.position = 'absolute'; el.style.zIndex = 40; el.style.animation = 'none';
    if (side === 'left') { el.style.left = `${r.left + sx - el.offsetWidth - 10}px`; el.style.top = `${Math.max(sy + 84, r.top + sy - 140)}px`; }
    else { el.style.left = `${Math.max(8, Math.min(innerWidth - el.offsetWidth - 8, r.left + r.width / 2 - el.offsetWidth / 2))}px`; el.style.top = `${r.bottom + sy + 10}px`; }
    // pointer
    const pt = document.createElement('span');
    pt.className = 'mock-pointer ' + side;
    if (side === 'left') pt.style.top = `${r.top + sy + Math.min(r.height / 2, 60) - parseFloat(el.style.top)}px`;
    else pt.style.left = `${r.left + r.width / 2 - parseFloat(el.style.left)}px`;
    el.appendChild(pt);
    return el;
  }
  const head = ({ heroHtml, title, sub, note, pencil = true }) => `<div class="details-head friend">
      <span class="details-hero" aria-hidden="true">${heroHtml}</span>
      <div class="details-head-text"><div class="details-title-row"><span class="details-rename"><span class="details-title">${title}</span>${pencil ? '<span class="details-pencil" aria-hidden="true">✏️</span>' : ''}</span></div>
      <p class="details-sub">${sub}</p></div>
      <button type="button" class="details-close" aria-label="Close">✕</button>
      ${note ? `<p class="details-head-note"><span>${ic(note)}</span></p>` : ''}</div>`;
  const awakeWord = '<span class="nowrap"><span class="state-mark inline drinking" aria-hidden="true">☀️</span>Awake</span>';
  const pipHead = (sub) => head({ heroHtml: face('radish', C.pip), title: 'Pip', sub: sub || `<strong class="details-sub-word">Generous</strong> radish · Rooted · ${awakeWord}`, note: 'Loves to share · gifts a mix of 🪙 🍯 📖' });
  const restSwitch = (pairing) => `<div class="rest-switch" role="group"><button class="chosen"><span class="state-mark inline drinking" aria-hidden="true">☀️</span>Awake</button>
      ${pairing ? `<button class="with-sub" disabled><span><span class="state-mark inline resting" aria-hidden="true">🌙</span>Resting</span><small>Pairing · 40s</small></button>` : '<button><span class="state-mark inline resting" aria-hidden="true">🌙</span>Resting</button>'}</div>`;
  const stateNote = (pairing) => `<p class="details-note state-note"><span class="state-mark inline drinking" aria-hidden="true">☀️</span><span>${pairing
    ? 'Awake · pairing with Moss · 40s'
    : ic('Awake: 1 💧/hr from your Well. Their gift keeps growing.')}</span></p>`;
  const giftBox = (paused) => `<div class="details-box"><h4>Pip's gift</h4><div class="details-row">
      <span class="gift-chip ${paused ? 'paused' : 'ripening'}"><span class="gift-chip-text">${ic(paused ? '⏸ 39s' : '🎁 Mixed')}</span>${paused ? '' : '<i class="progress-line" style="width:35%"></i>'}</span>
      <span class="muted num">${paused ? 'Paused · Pairing' : 'Ripe in 39s'}</span></div>
      <div class="bar wide gift"><div class="bar-fill" style="width:35%"></div></div></div>`;
  const pairBtn = (why) => `<button class="sub wide pair" ${why ? 'disabled' : ''}><span>${ic('💐 Pair')}</span><small>${why || 'Both skip a gift · 1m'}</small></button>`;
  const moreInfo = '<button class="text-link">More info ▸</button>';
  const voice = (t) => `<div class="voice-lines"><p class="voice">${t}</p></div>`;

  function pickerBody() {
    const cands = [['Moss', 'pumpkin', C.moss, 'Makes a hybrid'], ['Bean', 'radish', C.bean, 'Makes a radish'], ['Juniper', 'pumpkin', C.juniper, 'Makes a hybrid']];
    return `${voice('“So much room. Thank you for all of it.”')}<div class="details-box friend"><h4>Pair Pip with:</h4></div>
      <div class="who-rests-grid pair">${cands.map(([n, k, c, w]) => `<button>${face(k, c)}${n}<small>${w}</small></button>`).join('')}</div>
      <button class="wide sub">Cancel</button>`;
  }
  function seedlingCard(o) {
    const col = o.col || C.both, kind = o.kind || 'hybrid';
    const near = o.after; // 'Pip' | 'Moss' | undefined
    const heroHtml = o.closed ? seedSvg() : face(kind, col, 'grown');
    const sub = o.closed ? 'Opens in 40s' : `<strong class="details-sub-word">Generous</strong> ${kind === 'hybrid' ? 'hybrid' : 'radish'} · Seedling`;
    const h = head({ heroHtml, title: 'Pip<span class="cross" aria-hidden="true"> × </span><span class="sr-only"> and </span>Moss', sub, note: o.closed ? '' : 'Loves to share · gifts a mix of 🪙 🍯 📖', pencil: false });
    const link = (side, who) => `<i class="family-link ${side}${near === who || (!near && !o.closed) ? ' near' : ''}"></i>`;
    const fam = `<div class="family-row" aria-hidden="true">
        <span class="family-who">${face('radish', C.pip)}<span>Pip</span></span>
        <span class="family-child">${link('left', 'Pip')}${o.closed ? seedSvg() : face(kind, col, 'grown')}${link('right', 'Moss')}</span>
        <span class="family-who">${face('pumpkin', C.moss)}<span>Moss</span></span></div>`;
    if (o.closed) return { h, body: fam };
    const says = `<p class="family-says">${near ? `Takes after ${near}` : 'A bit of both'}</p>`;
    const btn = o.full ? '<button class="primary wide" disabled>Your seeds are full<small>Plant one to make room</small></button>'
      : '<button class="primary wide">Take the seedling</button>';
    return { h, body: `<div>${fam}${says}</div>${btn}` };
  }

  // ---------- toast ----------
  function toast(html, undo) {
    const vp = document.createElement('ol');
    vp.className = 'toast-viewport';
    vp.innerHTML = `<li class="toast ok" data-state="open" style="animation:none">${html}${undo ? '<button class="toast-undo">↩ Undo</button>' : ''}</li>`;
    document.body.appendChild(vp);
  }

  // ---------- the tray and the bed ----------
  function seedlingPacket(col, sel, kind = 'hybrid', pa = [['radish', C.pip], ['pumpkin', C.moss]]) {
    return `<button class="packet seedling${sel ? ' selected' : ''}" aria-pressed="${!!sel}" aria-label="Pip and Moss's seedling, ${kind}, can be kept">
      <span class="keep-mark packet" aria-hidden="true">💛</span>
      <span class="packet-icon" aria-hidden="true">${art(kind, col, 'grown')}</span>
      <span class="packet-parents" aria-hidden="true">${pa.map(([k, c]) => face(k, c)).join('')}</span></button>`;
  }
  function tray(packets, unselect = true) {
    const seeds = document.querySelector('.seeds');
    if (!seeds) return;
    if (unselect) seeds.querySelectorAll('.packet.selected').forEach((p) => p.classList.remove('selected'));
    const next = [...seeds.children].find((b) => b.classList.contains('short') && !b.classList.contains('line'));
    const html = packets.join('');
    const lines = [...seeds.querySelectorAll('.packet.line')];
    if (lines.length) lines[lines.length - 1].insertAdjacentHTML('afterend', html);
    else seeds.insertAdjacentHTML('beforeend', html);
  }
  function bed(o) {
    const plots = [...document.querySelectorAll('.plots > .plot')];
    const grow = plots.find((p) => p.classList.contains('empty')) || plots[2];
    grow.outerHTML = `<button class="plot growing"><span class="plot-icon">${art('hybrid', C.both, 'sprout')}</span><span class="plot-label">Hybrid</span>
      <span class="plot-line"><span class="bar"><span class="bar-fill" style="width:40%"></span></span><span class="plot-time">36s</span></span></button>`;
    const ready = document.querySelector('.plots > .plot.ready');
    if (ready) ready.outerHTML = `<button class="plot ready${o.sel ? ' selected' : ''}" data-mock="ready"><span class="corner-pill">✓ Ready</span>
      <span class="plot-icon bounce">${art('hybrid', C.afterPip, 'grown')}</span><span class="tag">Hybrid</span></button>`;
  }

  // ---------- screens ----------
  const S = {};
  S['pair-button'] = () => { meadow({ sel: 'Pip' }); const a = spotEl('Pip');
    pop(a, VP === 'desk' ? 'left' : 'bottom', pipHead(), voice('“So much room. Thank you for all of it.”') + restSwitch() + stateNote() + giftBox() + pairBtn() + moreInfo); };
  S['pair-busy'] = () => { meadow({ sel: 'Bean', pairing: true, left: '40s', pct: 33, clearing: { closed: true, left: '40s', pct: 33 } }); const a = spotEl('Bean');
    pop(a, VP === 'desk' ? 'left' : 'bottom', head({ heroHtml: face('radish', C.bean), title: 'Bean', sub: `<strong class="details-sub-word">Eager</strong> radish · Rooted · ${awakeWord}`, note: "Can't wait to grow · gifts mostly 🪙 and 🍯" }),
      restSwitch() + stateNote() + `<div class="details-box"><h4>Bean's gift</h4><div class="details-row"><span class="gift-chip ripe"><span class="gift-chip-text">${ic('🪙 ×16')}</span></span></div><button class="primary wide">Collect<small>+16 🪙</small></button></div>` + pairBtn('The clearing is busy') + moreInfo); };
  S['picker'] = () => { meadow({ sel: 'Pip' }); pop(spotEl('Pip'), VP === 'desk' ? 'left' : 'bottom', pipHead(), pickerBody()); };
  S['pairing'] = () => { meadow({ pairing: true, left: '1m', pct: 2, clearing: { closed: true, left: '1m', pct: 2 } }); railStatus('Pairing · 1m');
    toast(ic('💐 Pip and Moss are pairing · back in 1m'), true); };
  S['pairing-details'] = () => { meadow({ sel: 'Pip', pairing: true, left: '40s', pct: 33, clearing: { closed: true, left: '40s', pct: 33 } }); railStatus('Pairing · 40s');
    pop(spotEl('Pip'), VP === 'desk' ? 'left' : 'bottom', pipHead(`<strong class="details-sub-word">Generous</strong> radish · Rooted · ${awakeWord}`),
      voice('“Moss and I are making something. Wait and see!” <small class="mock-ph">[PLACEHOLDER: paired line]</small>') + restSwitch(true) + stateNote(true) + giftBox(true) + moreInfo); };
  S['seed-card'] = () => { meadow({ pairing: true, left: '40s', pct: 33, clearing: { closed: true, left: '40s', pct: 33, sel: true } });
    const c = seedlingCard({ closed: true }); pop(document.querySelector('.meadow-clearing'), VP === 'desk' ? 'left' : 'bottom', c.h, c.body); };
  // Option B for the pairing: the two step into the clearing; their spots wait, empty.
  S['pairing-b'] = () => { meadow({ pairing: true, left: '1m', pct: 2, clearing: { closed: true, left: '1m', pct: 2 } });
    document.querySelectorAll('.meadow-spot.pairing').forEach((b) => { b.classList.add('away'); b.querySelector('.plot-icon').style.visibility = 'hidden';
      b.querySelector('.state-mark')?.remove(); b.querySelector('.spot-word').textContent = 'In the clearing'; });
    document.querySelectorAll('.clearing-parent .plot-icon').forEach((f) => { f.style.fontSize = 'var(--meadow-art)'; });
    document.querySelectorAll('.clearing-parent').forEach((f) => { f.style.width = f.style.height = 'var(--meadow-art)'; });
    document.querySelector('.meadow-clearing').style.gridTemplateColumns = 'var(--meadow-art) auto var(--meadow-art)';
    document.querySelector('.meadow-clearing').style.width = '100%'; };
  // Option C: a rose thread from each parent to the seed; nothing else changes.
  S['pairing-c'] = () => { meadow({ pairing: true, left: '1m', pct: 2, clearing: { closed: true, left: '1m', pct: 2 } });
    const cl = document.querySelector('.meadow-clearing'); cl.querySelectorAll('.clearing-parent').forEach((f) => { f.style.visibility = 'hidden'; });
    const field = document.querySelector('.meadow-field'); const fr = field.getBoundingClientRect(); const seed = cl.querySelector('.hatch-art').getBoundingClientRect();
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2');
    ['Pip', 'Moss'].forEach((n) => { const a = spotEl(n).querySelector('.spot-art').getBoundingClientRect();
      const x1 = a.left + a.width / 2 - fr.left, y1 = a.top + 6 - fr.top, x2 = seed.left + seed.width / 2 - fr.left, y2 = seed.bottom - fr.top;
      svg.innerHTML += `<path d="M${x1} ${y1} Q ${(x1 + x2) / 2} ${y1 - 10} ${x2} ${y2}" fill="none" stroke="var(--color-friend)" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>`; });
    field.appendChild(svg); };
  // Hatch options B and C, as one still frame each.
  S['hatch-b'] = () => { meadow({ clearing: { fresh: true } }); const cl = document.querySelector('.meadow-clearing'); const f = document.querySelector('.meadow-field');
    let petals = ''; for (let i = 0; i < 26; i++) { const x = (i * 37) % 100, y = (i * 53) % 70, r = (i * 47) % 360;
      petals += `<i style="position:absolute;left:${x}%;top:${y}%;width:10px;height:14px;border-radius:50% 50% 50% 0;transform:rotate(${r}deg);background:var(${i % 3 ? '--color-friend-soft' : '--color-accent-soft'});border:1.5px solid var(--color-friend)"></i>`; }
    f.insertAdjacentHTML('beforeend', `<div style="position:absolute;inset:0;pointer-events:none;z-index:4">${petals}</div>`);
    cl.style.background = 'radial-gradient(closest-side, #fff7d6, var(--color-accent-soft) 60%, transparent)'; };
  S['hatch-c'] = () => { meadow({ clearing: { fresh: true } }); const cl = document.querySelector('.meadow-clearing');
    cl.querySelector('.hatch-flowers').remove(); cl.querySelectorAll('.shell-half').forEach((h) => h.remove());
    cl.querySelector('.hatch-art .plot-icon').style.filter = 'drop-shadow(0 0 6px var(--color-accent))'; };
  // Two-tone options side by side, three sizes each, on soil.
  S['twotone'] = () => { document.getElementById('app').innerHTML = `<div class="tt-board">${['ribs', 'dip', 'speck'].map((t, i) => `<section>
      <h3>${['A · Ribbed', 'B · Dipped (recommended)', 'C · Speckled'][i]}</h3>
      <div class="tt-row">${[C.both, C.afterPip, { h: 200, s: 55, b: 70 }, { h: 120, s: 50, b: 60 }].map((c) => `<span class="tt-soil"><span class="tt-big">${art('hybrid', c, 'grown', t)}</span></span>`).join('')}</div>
      <div class="tt-row small">${[C.both, C.afterPip].map((c) => `<span class="tt-soil s"><span class="tt-mid">${art('hybrid', c, 'grown', t)}</span></span><span class="tt-soil s"><span class="tt-sm">${art('hybrid', c, 'grown', t)}</span></span><span class="tt-soil s"><span class="tt-mid">${art('hybrid', c, 'sprout', t)}</span></span>`).join('')}</div></section>`).join('')}</div>`; };
  // #165: the drawn keep mark, look A or B (opt=a|b), on the tray with a seedling packet and the seed card's note.
  S['keep'] = () => { document.body.dataset.keep = OPT || 'a'; tray([seedlingPacket(C.both, false)], false); };
  S['comeback'] = () => { meadow({ clearing: { fresh: true } }); railStatus('🌱 Seedling', true); };
  S['live'] = () => { meadow({ clearing: { fresh: true, live: true } }); document.querySelector('.meadow-clearing').classList.add('hatching'); };
  S['greeting'] = () => { meadow({ clearing: { fresh: true } }); document.querySelector('.meadow-clearing').classList.add('greeting'); };
  S['card'] = () => { meadow({ clearing: { sel: true } }); const c = seedlingCard({ after: q.get('after') || undefined, col: q.get('after') ? C.afterPip : C.both, full: q.has('full') });
    pop(document.querySelector('.meadow-clearing'), VP === 'desk' ? 'left' : 'bottom', c.h, c.body); };
  S['card-radish'] = () => { meadow({ clearing: { sel: true, kind: 'radish', col: C.radishKid } }); const c = seedlingCard({ kind: 'radish', col: C.radishKid, after: 'Pip' });
    pop(document.querySelector('.meadow-clearing'), VP === 'desk' ? 'left' : 'bottom', c.h, c.body); };
  S['tray'] = () => { tray([seedlingPacket(C.both, true)]);
    const led = document.querySelector('.ledger'); if (led) led.innerHTML = `<div class="ledger-row"><span class="ledger-lab">Plant</span><span class="ledger-item">${ic("−1 🌱 Pip and Moss's seedling")}</span></div>
      <span class="ledger-note"><span class="keep-mark inline" aria-hidden="true">💛</span>Can be kept when it's ready</span>`; toast(ic("+1 🌱 Pip and Moss's seedling · tap an empty plot to plant")); };
  S['tray-full'] = () => { tray([seedlingPacket(C.afterPip), seedlingPacket(C.both), seedlingPacket(C.radishKid, false, 'radish', [['radish', C.pip], ['radish', C.bean]])]); };
  S['bed'] = () => { bed({ sel: true }); const r = document.querySelector('[data-mock="ready"]');
    pop(r, 'bottom', head({ heroHtml: face('hybrid', C.afterPip), title: 'Hybrid', sub: 'Pip × Moss · ready', pencil: false }),
      `<p class="details-note">${ic('Sell, Bees or Notes as any crop (unchanged, not drawn here)')}</p>
       <button class="primary friend wide icon-row"><span class="ic" aria-hidden="true">💛</span><span>Keep this hybrid<small>Stays here · gets a name</small></span></button>`); };
  function spotEl(name) { return document.querySelector(`.meadow-spot[data-name="${name}"]`); }

  // ---------- boot ----------
  document.getElementById('app').innerHTML = document.getElementById(`base-${VP}${['tray', 'tray-full', 'keep'].includes(SCREEN) && VP === 'desk' ? '-seeds' : ''}`).innerHTML;
  document.body.dataset.screen = SCREEN;
  if (q.has('y')) { history.scrollRestoration = 'manual'; scrollTo(0, +q.get('y')); }
  (S[SCREEN] || (() => {}))();
  const HEART = '<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20.5 C 5.5 15.5 1.5 11.6 1.5 7.2 C 1.5 3.9 4 1.5 7.1 1.5 C 9.2 1.5 11 2.7 12 4.4 C 13 2.7 14.8 1.5 16.9 1.5 C 20 1.5 22.5 3.9 22.5 7.2 C 22.5 11.6 18.5 15.5 12 20.5 Z"/></svg>';
  if (document.body.dataset.keep) document.querySelectorAll('.keep-mark').forEach((k) => { k.innerHTML = HEART; });
  if (document.body.dataset.keep === 'q3') document.querySelectorAll('.keep-mark.packet').forEach((k) => {
    const row = k.parentElement.querySelector('.price, .packet-parents'); if (row) row.insertAdjacentHTML('afterbegin', `<span class="keep-heart-row" aria-hidden="true">${HEART}</span>`); });
  window.mockReady = true;
})();
