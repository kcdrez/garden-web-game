// Care rings (R1, D97; #55): sizes against round 12's 0.9× line, payback per profile, solved picks, honey share (#32).
// Run: npx tsx tools/progression/care-rings.ts        (~1 min; report: design/sim/2026-12-10-care-rings.md)
//      SEEDS=6 npx tsx tools/progression/care-rings.ts   (quicker)
//
// Source: design/proposals/2026-12-10-care-and-plots.md, "Follow-up to #55: permanent care", R1; D97 in
// design/open-questions.md. Care is off in the build (CARE.enabled, D95), so the rings are simulated here; src/ is untouched.
//
// Two layers:
// 1. Backdrop, the BUILT game (real rules in src/game/, via play() in bplus-giftsize.ts, no care, research cheapest-first),
//    days 0–60: check-in times, the well's flow at each check-in, and the plot income an ordinary plot earns.
//    The befriend time comes from the same bot run with a pumpkin (or radish) friend.
// 2. One kept plant's life, replayed on those check-ins with the build's numbers (FRIENDS.stages, giftMs, giftWellHours,
//    GIFT_PER_WATER, LINE_SEEDS, PERSONALITIES): Friend → Grown → ready → Rooted (graduates at the first check-in once
//    ready, always seated, so their gift ripens without pause). A ring is earned at each stage. Filling a ring takes the
//    place of collecting a ripe gift (the gift is skipped). Gifts are counted at their expected value (💧-eq, 1 💧 = 1 🍯 =
//    1 📖 = 12 🪙) and their expected 🍯 (odds share), so the only randomness is the check-in jitter (seeded).
// The plant's gifts aren't fed back into the backdrop (A3 in the report): the earlier care sim found care moves income ≤2%.

import { FRIENDS, HOUR, LINE_SEEDS, PERSONALITIES, PLANTS, type PersonalityId, type PlantId } from '../../src/game/content';
import { PROFS, VARIANTS, play, type Prof, type PetalOpts } from './bplus-giftsize';

type Run = ReturnType<typeof play>;
const V = VARIANTS.find((v) => v.id === 'WC0.8*-U1')!; // the build's gift (0.8 h of flow)
const NSEEDS = Number(process.env.SEEDS ?? 12);
const SEEDS = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const DAYS = 60, D = 24 * HOUR;
const NEVER: PetalOpts = { on: false, water: 2, portions: 0.5 };

// ---------------------------------------------------------------- profiles and backdrop
const DAILY: Prof = { name: 'daily', times: [13] }; // 20:00 once a day (the low end of "casual")
const SCHED: Prof[] = [DAILY, ...PROFS]; // daily, casual (2/day), regular (4/day), active (hourly 07–23)
interface Who { name: string; sched: Prof; breeder: boolean }
const WHO: Who[] = [...SCHED.map((p) => ({ name: p.name, sched: p, breeder: false })), { name: 'breeder', sched: PROFS[1], breeder: true }];

interface Back { t: number[]; arr: number[]; flow: number[]; loopWe: number[]; plots: number[]; honey: number[]; befriend: Record<'pumpkin' | 'radish', number> }
const backs: Record<string, Back[]> = {};
const t0 = Date.now();
for (const p of SCHED) {
  backs[p.name] = SEEDS.map((sd) => {
    const n: Run = play(V, p, 'never', 'cheapest', sd, DAYS, NEVER);
    const bf = (k: 'pumpkin' | 'radish') => play(V, p, k, 'cheapest', sd, 21, NEVER).befriendedAt ?? 2 * D;
    return {
      t: n.loop.map((l) => l.t), arr: n.arrivals.map((a) => a.t), flow: n.flow, plots: n.loop.map((l) => l.plots), honey: n.loop.map((l) => l.honey),
      loopWe: n.loop.map((l) => l.coins / 12 + l.honey + l.notes), befriend: { pumpkin: bf('pumpkin'), radish: bf('radish') },
    };
  });
}
const tBack = (Date.now() - t0) / 1000;

// ---------------------------------------------------------------- the rings
type Trait = 'S' | 'F' | 'W'; // 🎵 singing, 🌱 fertiliser, 🐛 weeding
type Plan = (Trait | null)[]; // one entry per ring (Friend, Grown, Rooted); null = never filled
interface Sizes { fert: number; singH: number; weed: number; /** base gift hours (default FRIENDS.giftMs, 12 h): option only */ base?: number }
/** Designer's numbers: fertiliser `+24 🪙, or +2 🍯, or +2 📖` on a 16 💧-eq gift (flow 20/h) = +12.5%; singing 12 h → 10 h; weeding +1 seed a take. */
const BASE: Sizes = { fert: 0.125, singH: 2, weed: 1 };
const giftH = FRIENDS.giftMs / HOUR;
const giftHours = (z: Sizes, nS: number) => Math.max(1, (z.base ?? giftH) - z.singH * nS);

interface Life {
  /** cumulative 💧-eq at each check-in (gifts collected + line seeds' worth), and 🍯 */
  cum: number[]; honey: number[];
  fills: { t: number; trait: Trait; skipped: number; slot: number }[];
  gradAt: number; since: number; lineSeeds: number; taps: number;
  /** gift 💧-eq per hour over a window */
  rate: (a: number, b: number) => number;
}
function live(b: Back, kind: 'pumpkin' | 'radish', pers: PersonalityId, plan: Plan, z: Sizes, breeder: boolean): Life {
  const st = FRIENDS.stages[kind]!;
  const odds = PERSONALITIES[pers].odds, pH = odds.honey / (odds.coins + odds.honey + odds.notes);
  // A6: a line seed's worth = the seed you didn't buy + Generous's +15% on the sale; Eager's faster growth is ~0 for check-in players
  const seedWe = (PLANTS[kind].seedPrice + (PERSONALITIES[pers].bonus.value ? (PERSONALITIES[pers].bonus.value! - 1) * PLANTS[kind].sellPrice : 0)) / 12;
  let k0 = b.t.findIndex((t) => t >= b.befriend[kind]);
  if (k0 < 0) k0 = b.t.length - 1;
  const since = b.t[k0];
  let mother = false, gradAt = Infinity, gStart = since, gDur = giftHours(z, 0) * HOUR, we = 0, hon = 0, seeds = 0, pouch = 0, taps = 0;
  const filled: boolean[] = [false, false, false], n = { S: 0, F: 0, W: 0 };
  const fills: Life['fills'] = [], cum: number[] = [], honey: number[] = [], got: { t: number; we: number }[] = [];
  for (let k = 0; k < b.t.length; k++) {
    const t = b.t[k];
    if (k > k0) {
      const age = t - since;
      if (!mother && age >= st.readyMs) { mother = true; gradAt = t; }
      const earned = 1 + (age >= st.grownMs ? 1 : 0) + (mother ? 1 : 0);
      // A2: a gift ripe on arrival is collected then; one that ripens during the session, when it ripens
      const ripeAt = gStart + gDur;
      if (ripeAt <= t) {
        const ct = Math.max(b.arr[k], ripeAt);
        const water = FRIENDS.giftWellHours * b.flow[k] * (1 + n.F * z.fert);
        const slot = [0, 1, 2].find((j) => j < earned && !filled[j] && plan[j] !== null);
        const tap = LINE_SEEDS.perTap + n.W * z.weed, cap = LINE_SEEDS.pouch + n.W * z.weed;
        if (slot !== undefined) {
          const tr = plan[slot]!; filled[slot] = true; n[tr]++; fills.push({ t: ct, trait: tr, skipped: water, slot });
        } else if (mother && breeder && cap - pouch >= tap) {
          pouch += tap; taps++; // A7: the breeder takes a full tap of seeds whenever it fits, else the gift
        } else { we += water; hon += water * pH; got.push({ t: ct, we: water }); }
        gStart = ct; gDur = giftHours(z, n.S) * HOUR;
      }
      // A7: the breeder plants one line seed per check-in (one plot of their line on the go)
      if (breeder && mother && pouch > 0) { pouch--; seeds++; we += seedWe; }
    }
    cum.push(we); honey.push(hon);
  }
  const rate = (a: number, b2: number) => got.filter((g) => g.t > a && g.t <= b2).reduce((s, g) => s + g.we, 0) / Math.max(1, (b2 - a) / HOUR);
  return { cum, honey, fills, gradAt, since, lineSeeds: seeds, taps, rate };
}

// ---------------------------------------------------------------- measures
const mean = (xs: number[]) => { const v = xs.filter(Number.isFinite); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : NaN; };
const at = (b: Back, xs: number[], t: number) => { let i = b.t.findIndex((x) => x > t); if (i < 0) i = b.t.length; return i ? xs[i - 1] : 0; };
/** An ordinary plot's loop income in 💧-eq per hour over [a, b] (no-friend backdrop), as care.ts (G10). */
const plotRate = (b: Back, a: number, c: number) => {
  const ps = b.t.map((t, i) => (t > a && t <= c ? b.plots[i] : NaN)).filter(Number.isFinite);
  return (at(b, b.loopWe, c) - at(b, b.loopWe, a)) / (mean(ps) || 1) / ((c - a) / HOUR);
};
const PERS: PersonalityId[] = ['eager', 'generous'];
const KINDS = ['pumpkin', 'radish'] as const;
const TR: Trait[] = ['S', 'F', 'W'];
const ALL27: Plan[] = TR.flatMap((a) => TR.flatMap((b) => TR.map((c) => [a, b, c] as Plan)));
const NONE: Plan = [null, null, null];
const name = (p: Plan) => p.map((x) => x ?? '·').join('');
const f2 = (x: number) => (Number.isFinite(x) ? x.toFixed(2) : '—');
const f0 = (x: number) => (Number.isFinite(x) ? x.toFixed(0) : '—');

/** Mean over seeds and both personalities of f(life with plan, life with none, backdrop). */
function avg(w: Who, kind: 'pumpkin' | 'radish', plan: Plan, z: Sizes, f: (L: Life, N: Life, b: Back) => number) {
  const xs: number[] = [];
  for (const b of backs[w.sched.name]) for (const ps of PERS) xs.push(f(live(b, kind, ps, plan, z, w.breeder), live(b, kind, ps, NONE, z, w.breeder), b));
  return mean(xs);
}
const gain = (T: number) => (L: Life, N: Life, b: Back) => at(b, L.cum, T) - at(b, N.cum, T);
/** Days from the first fill until the plan's running total catches up with no rings (NaN: never by day 60). */
const payback = (L: Life, N: Life, b: Back) => {
  if (!L.fills.length) return NaN;
  const f = L.fills[0].t;
  for (let i = 0; i < b.t.length; i++) if (b.t[i] > f && L.cum[i] >= N.cum[i]) return (b.t[i] - f) / D;
  return NaN;
};

const out: string[] = [];
const log = (s = '') => { out.push(s); console.log(s); };
log(`backdrop: ${SCHED.length} schedules × ${NSEEDS} seeds × ${DAYS} days in ${tBack.toFixed(0)} s`);

// ---- 0. calibration and stage times
log('\n== 0. Calibration: no rings, pumpkin friend, gift ÷ plot d0–14 (care sim 2026-12-10: 0.46 casual / 0.51 regular / 0.62 active) ==');
for (const w of WHO.filter((x) => !x.breeder)) for (const kind of KINDS) {
  const r = avg(w, kind, NONE, BASE, (L, _N, b) => L.rate(L.since, 14 * D) / plotRate(b, L.since, 14 * D));
  const bf = mean(backs[w.sched.name].map((b) => b.befriend[kind] / D)), gr = avg(w, kind, NONE, BASE, (L) => L.gradAt / D);
  log(`${w.name.padEnd(8)} ${kind.padEnd(7)} ratio ${f2(r)} · befriended day ${bf.toFixed(1)} · Rooted day ${gr.toFixed(1)}`);
}

// ---- 1. sizes against the 0.9× line
const FERTS = [0.1, 0.125, 0.15, 0.2, 0.25], SINGS = [1, 2, 3, 4];
/** Bed: gift ÷ plot from befriending to Rooted (≤ 2 rings, skipped gifts count). Meadow: from the third fill to day 60 (all 3 rings). */
const bedR = (L: Life, _N: Life, b: Back) => L.rate(L.since, Math.min(L.gradAt, DAYS * D)) / plotRate(b, L.since, Math.min(L.gradAt, DAYS * D));
const meadowR = (L: Life, _N: Life, b: Back) => { const a = Math.max(L.gradAt, L.fills.at(-1)?.t ?? 0); return a < DAYS * D - 5 * D ? L.rate(a, DAYS * D) / plotRate(b, a, DAYS * D) : NaN; };
/** The steady rate after the last fill in the bed (befriend to Rooted), as if a plot could hold it: worst case for the line. */
const bedSteady = (L: Life, _N: Life, b: Back) => { const f = L.fills.filter((x) => x.slot < 2).at(-1)?.t ?? L.since; const e = Math.min(L.gradAt, DAYS * D); return e - f > 3 * D ? L.rate(f, e) / plotRate(b, f, e) : NaN; };
log('\n== 1. Fully ringed plant ÷ an ordinary plot (pumpkin; round 12: flag over 0.9, never over 1.0). bed steady (after ring 2) · Meadow (after ring 3, to d60) ==');
log('plan · sizes | ' + WHO.filter((x) => !x.breeder).map((w) => w.name).join(' | '));
const rowR = (plan: Plan, z: Sizes, label: string) => log(`${label} | ` + WHO.filter((x) => !x.breeder).map((w) => {
  const s = avg(w, 'pumpkin', plan, z, bedSteady), m = avg(w, 'pumpkin', plan, z, meadowR);
  const fl = (x: number) => `${f2(x)}${x > 1 ? '!!' : x > 0.9 ? '!' : ''}`;
  return `${fl(s)} · ${fl(m)}`;
}).join(' | '));
rowR(NONE, BASE, 'none');
for (const f of FERTS) rowR(['F', 'F', 'F'], { ...BASE, fert: f }, `FFF fert ${f}`);
for (const s of SINGS) rowR(['S', 'S', 'S'], { ...BASE, singH: s }, `SSS sing −${s} h`);
for (const f of [0.1, 0.125, 0.15]) for (const s of [2, 3]) rowR(['S', 'F', 'F'], { fert: f, singH: s, weed: 1 }, `SFF f${f} s−${s}`);
for (const f of [0.1, 0.125, 0.15]) for (const s of [2, 3]) rowR(['S', 'S', 'F'], { fert: f, singH: s, weed: 1 }, `SSF f${f} s−${s}`);

// ---- 1b. sizing grid: the highest Meadow ratio over all 27 plans, per profile (fert × singing)
log('\n== 1b. Worst plan\'s Meadow ratio (max over the 27 plans) per profile; bed steady in brackets. Pumpkin ==');
log('fert, sing | ' + WHO.filter((x) => !x.breeder).map((w) => w.name).join(' | '));
for (const f of [0.05, 0.075, 0.1, 0.125]) for (const sH of [1, 1.5, 2, 3]) {
  const z = { fert: f, singH: sH, weed: 1 };
  log(`${f}, −${sH} h | ` + WHO.filter((x) => !x.breeder).map((w) => {
    let mx = 0, mp = '', bx = 0;
    for (const p of ALL27) { const m = avg(w, 'pumpkin', p, z, meadowR), bs = avg(w, 'pumpkin', p, z, bedSteady); if (m > mx) { mx = m; mp = name(p); } if (bs > bx) bx = bs; }
    return `${f2(mx)}${mx > 0.9 ? '!' : ''} ${mp} [${f2(bx)}]`;
  }).join(' | '));
}
log('\n-- singing ring by ring (pumpkin, BASE): gain by d60 for S·· / SS· / SSS, and gifts a day in the Meadow');
for (const w of WHO.filter((x) => !x.breeder)) log(`${w.name.padEnd(8)} ` + [['S', null, null], ['S', 'S', null], ['S', 'S', 'S'], [null, null, null]].map((p) => {
  const g = avg(w, 'pumpkin', p as Plan, BASE, gain(DAYS * D)), gd = avg(w, 'pumpkin', p as Plan, BASE, (L, _N, b) => { const a = L.gradAt + 2 * D; return (L.rate(a, DAYS * D) * 24) / (FRIENDS.giftWellHours * b.flow.at(-1)!); });
  return `${name(p as Plan)} ${f0(g)} (${gd.toFixed(2)}/day)`;
}).join(' · '));

// ---- 2. payback per ring
log('\n== 2. One ring alone (others never filled), BASE sizes: gain by d60 (💧-eq) · days to pay back · cost (the skipped gift) ==');
for (const kind of KINDS) {
  log(`-- ${kind}`);
  log('ring | ' + WHO.map((w) => w.name).join(' | '));
  for (let slot = 0; slot < 3; slot++) for (const tr of TR) {
    const plan: Plan = [null, null, null]; plan[slot] = tr;
    log(`${['Friend', 'Grown', 'Rooted'][slot]} ${tr} | ` + WHO.map((w) => {
      const g = avg(w, kind, plan, BASE, gain(DAYS * D)), p = avg(w, kind, plan, BASE, payback), c = avg(w, kind, plan, BASE, (L) => L.fills[0]?.skipped ?? NaN);
      return `${g >= 0 ? '+' : ''}${f0(g)} · ${Number.isFinite(p) ? p.toFixed(1) + ' d' : 'never'} · ${f0(c)}`;
    }).join(' | '));
  }
}

// ---- 3. solved picks: rank the 27 plans per profile (and the 6 with three different cares)
function rank(w: Who, kind: 'pumpkin' | 'radish', z: Sizes, T = DAYS * D, distinct = false) {
  const plans = distinct ? ALL27.filter((p) => new Set(p).size === 3) : ALL27;
  return plans.map((p) => ({ p: name(p), g: avg(w, kind, p, z, gain(T)) })).sort((a, b) => b.g - a.g);
}
const top = (r: { p: string; g: number }[], n = 3) => r.slice(0, n).map((x) => `${x.p} ${f0(x.g)}`).join(', ') + ` … worst ${r.at(-1)!.p} ${f0(r.at(-1)!.g)}`;
log('\n== 3. Best plans by d60 (💧-eq gained vs no rings, line seeds at their worth), BASE sizes ==');
log('breeder line seeds planted by d60 (pumpkin): ' + ['···', 'FFF', 'SSS', 'WWW', 'SFW', 'WWF'].map((p) => `${p} ${f0(avg(WHO[4], 'pumpkin', [...p].map((c) => (c === '·' ? null : c)) as Plan, BASE, (L) => L.lineSeeds))} (${f0(avg(WHO[4], 'pumpkin', [...p].map((c) => (c === '·' ? null : c)) as Plan, BASE, (L) => L.taps))} taps)`).join(', '));
for (const kind of KINDS) for (const distinct of [false, true]) {
  log(`-- ${kind}, ${distinct ? 'three different cares' : 'repeats allowed'}`);
  for (const w of WHO) log(`${w.name.padEnd(8)} ${top(rank(w, kind, BASE, DAYS * D, distinct))}`);
}
log('\n-- d30 horizon (a plant you might not keep long), pumpkin, repeats allowed');
for (const w of WHO) log(`${w.name.padEnd(8)} ${top(rank(w, 'pumpkin', BASE, 30 * D))}`);

// ---- 4. sensitivity: ±20% on each size; does the top plan flip?
log('\n== 4. Sensitivity (pumpkin, repeats allowed): top plan per profile ==');
const VARS: [string, Sizes][] = [['BASE', BASE], ['fert ×0.8', { ...BASE, fert: 0.1 }], ['fert ×1.2', { ...BASE, fert: 0.15 }], ['sing −1.6 h', { ...BASE, singH: 1.6 }], ['sing −2.4 h', { ...BASE, singH: 2.4 }], ['sing −3 h', { ...BASE, singH: 3 }], ['sing −4 h', { ...BASE, singH: 4 }], ['fert 0.1 + sing −3 h', { fert: 0.1, singH: 3, weed: 1 }]];
log('sizes | ' + WHO.map((w) => w.name).join(' | '));
for (const [l, z] of VARS) log(`${l} | ` + WHO.map((w) => { const r = rank(w, 'pumpkin', z); return `${r[0].p} ${f0(r[0].g)} (2nd ${r[1].p} ${f0(r[1].g)})`; }).join(' | '));

// ---- 5. honey share
log('\n== 5. 🍯 from one kept pumpkin ÷ all 🍯 (plant + loop), d14 · d30 · d60; Eager / Generous ==');
log('plan | ' + WHO.filter((x) => !x.breeder).map((w) => w.name).join(' | '));
for (const plan of [NONE, ['F', 'F', 'F'] as Plan, ['S', 'S', 'S'] as Plan, ['S', 'F', 'F'] as Plan]) {
  log(`${name(plan)} | ` + WHO.filter((x) => !x.breeder).map((w) => PERS.map((ps) => [14, 30, 60].map((d) => {
    const xs = backs[w.sched.name].map((b) => { const L = live(b, 'pumpkin', ps, plan, BASE, false); const h = at(b, L.honey, d * D); return h / Math.max(1, h + at(b, b.honey, d * D)); });
    return `${Math.round(100 * mean(xs))}`;
  }).join('·')).join(' / ')).join(' | '));
}
// ---- 6. option: a shorter base gift (the 12 h gift sits on a twice-a-day rhythm, so casual players miss it by minutes)
log('\n== 6. Option: base gift 12 / 11 / 10 h. Gifts a day in the Meadow (none → S··), gain by d60 S·· vs F·· (fert 0.1), worst Meadow ratio over 27 plans ==');
for (const base of [12, 11, 10]) for (const sH of [1, 2]) {
  const z = { fert: 0.1, singH: sH, weed: 1, base };
  log(`base ${base} h, sing −${sH} h | ` + WHO.filter((x) => !x.breeder).map((w) => {
    const gd = (p: Plan) => avg(w, 'pumpkin', p, z, (L, _N, b) => { const a = L.gradAt + 2 * D; return (L.rate(a, DAYS * D) * 24) / (FRIENDS.giftWellHours * b.flow.at(-1)!); });
    const gS = avg(w, 'pumpkin', ['S', null, null], z, gain(DAYS * D)), gF = avg(w, 'pumpkin', ['F', null, null], z, gain(DAYS * D));
    let mx = 0, mp = ''; for (const p of ALL27) { const m = avg(w, 'pumpkin', p, z, meadowR); if (m > mx) { mx = m; mp = name(p); } }
    const b0 = avg(w, 'pumpkin', NONE, z, (L, _N, b) => L.rate(L.since, 14 * D) / plotRate(b, L.since, 14 * D));
    return `${w.name} ${gd(NONE).toFixed(2)}→${gd(['S', null, null]).toFixed(2)}/day · S ${f0(gS)} vs F ${f0(gF)} · max ${f2(mx)} ${mp} · d0–14 ${f2(b0)}`;
  }).join(' | '));
}
// ---- 7. candidate sizes: best plans per profile, and twice-a-day players on other rhythms
log('\n== 7. Candidate sizes: top plans by d60 (pumpkin, repeats allowed) and worst Meadow / bed ratio ==');
const CANDS: [string, Sizes][] = [['designer f0.125 s−2', BASE], ['f0.1 s−1', { fert: 0.1, singH: 1, weed: 1 }], ['f0.075 s−1', { fert: 0.075, singH: 1, weed: 1 }], ['f0.1 s−1.5', { fert: 0.1, singH: 1.5, weed: 1 }]];
for (const [l, z] of CANDS) {
  log(`-- ${l}`);
  for (const w of WHO) {
    let mx = 0, bx = 0; for (const p of ALL27) { mx = Math.max(mx, avg(w, 'pumpkin', p, z, meadowR) || 0); bx = Math.max(bx, avg(w, 'pumpkin', p, z, bedSteady) || 0); }
    const r = rank(w, 'pumpkin', z), F1 = avg(w, 'pumpkin', ['F', null, null], z, gain(DAYS * D)), S1 = avg(w, 'pumpkin', ['S', null, null], z, gain(DAYS * D));
    log(`${w.name.padEnd(8)} ${top(r)} · ring 1 alone S ${f0(S1)} vs F ${f0(F1)} · max Meadow ${f2(mx)} · bed ${f2(bx)}`);
  }
}
log('\n-- twice-a-day rhythms (none → S·· gifts a day in the Meadow; S·· vs F·· gain by d60; f0.1 s−1)');
for (const times of [[1, 13], [1, 14], [2, 12], [0, 15], [3, 11]]) {
  const pr: Prof = { name: `2/day ${times.map((h) => `${String((7 + h) % 24).padStart(2, '0')}:00`).join('+')}`, times };
  backs[pr.name] = SEEDS.slice(0, 6).map((sd) => {
    const n: Run = play(V, pr, 'never', 'cheapest', sd, DAYS, NEVER);
    return { t: n.loop.map((l) => l.t), arr: n.arrivals.map((a) => a.t), flow: n.flow, plots: n.loop.map((l) => l.plots), honey: n.loop.map((l) => l.honey), loopWe: n.loop.map((l) => l.coins / 12 + l.honey + l.notes), befriend: { pumpkin: 2 * D, radish: 2 * D } };
  });
  const w: Who = { name: pr.name, sched: pr, breeder: false }, z = { fert: 0.1, singH: 1, weed: 1 };
  const gd = (p: Plan) => avg(w, 'pumpkin', p, z, (L, _N, b) => { const a = L.gradAt + 2 * D; return (L.rate(a, DAYS * D) * 24) / (FRIENDS.giftWellHours * b.flow.at(-1)!); });
  log(`${pr.name}: ${gd(NONE).toFixed(2)} → ${gd(['S', null, null]).toFixed(2)}/day · S ${f0(avg(w, 'pumpkin', ['S', null, null], z, gain(DAYS * D)))} vs F ${f0(avg(w, 'pumpkin', ['F', null, null], z, gain(DAYS * D)))}`);
}
log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(0)} s`);
