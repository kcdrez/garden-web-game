// Care rings, R1 revised (2026-12-10): the confirming run the designer listed.
// Run: npx tsx tools/progression/care-rings-revised.ts        (~30 s; report: design/sim/2026-12-10-care-rings.md, follow-up)
//
// Source: design/proposals/2026-12-10-care-and-plots.md, "R1 revised after the care-rings sim" → "Simulator run to confirm".
// Same two layers as care-rings.ts: the BUILT game as backdrop (check-ins, well flow, plot income, and now the currency
// that's short at each check-in), and one kept plant replayed on it. Revised traits:
//   🌱 fertiliser: every gift +f of its size (grows with the well)   🎵 singing: every gift also brings +X 📖 (fixed, B1)
//   🐛 weeding: Rooted ring only, +1 seed a take and +1 pouch room     repeats allowed. src/ untouched (CARE.enabled off).
// Valuation (B2): 🪙 always counts; 🍯 and 📖 count only until the backdrop's research is all started (their only sink in
// the build). "Blind" = every currency at par, all the way (care-rings.ts's measure).

import { FRIENDS, HOUR, LINE_SEEDS, PERSONALITIES, PLANTS, RESEARCH, type Currency, type PersonalityId } from '../../src/game/content';
import { PROFS, VARIANTS, play, type Prof, type PetalOpts } from './bplus-giftsize';

type Run = ReturnType<typeof play>;
const V = VARIANTS.find((v) => v.id === 'WC0.8*-U1')!;
const NSEEDS = Number(process.env.SEEDS ?? 12);
const SEEDS = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const DAYS = 60, D = 24 * HOUR, NLEVELS = Object.keys(RESEARCH).length;
const NEVER: PetalOpts = { on: false, water: 2, portions: 0.5 };
const DAILY: Prof = { name: 'daily', times: [13] };
const SCHED: Prof[] = [DAILY, ...PROFS];
interface Who { name: string; sched: Prof; breeder: boolean }
const WHO: Who[] = [...SCHED.map((p) => ({ name: p.name, sched: p, breeder: false })), { name: 'breeder', sched: PROFS[1], breeder: true }];

interface Back { t: number[]; arr: number[]; flow: number[]; loopWe: number[]; plots: number[]; honey: number[]; short: (Currency | null)[]; done: number; befriend: number }
const t0 = Date.now();
const mkBack = (p: Prof, sd: number): Back => {
  const n: Run = play(V, p, 'never', 'cheapest', sd, DAYS, NEVER);
  return {
    t: n.loop.map((l) => l.t), arr: n.arrivals.map((a) => a.t), flow: n.flow, plots: n.loop.map((l) => l.plots), honey: n.loop.map((l) => l.honey),
    loopWe: n.loop.map((l) => l.coins / 12 + l.honey + l.notes), short: n.loop.map((l) => l.short ?? null),
    done: n.research.length >= NLEVELS ? n.research.at(-1)!.t : Infinity,
    befriend: play(V, p, 'pumpkin', 'cheapest', sd, 21, NEVER).befriendedAt ?? 2 * D,
  };
};
const backs: Record<string, Back[]> = {};
for (const p of SCHED) backs[p.name] = SEEDS.map((sd) => mkBack(p, sd));

type Trait = 'S' | 'F' | 'W';
type Plan = Trait[] | 'need'; // three rings, or the need-aware bot
interface Sizes { fert: number; sing: number }
const PLANS: Trait[][] = (['F', 'S'] as Trait[]).flatMap((a) => (['F', 'S'] as Trait[]).flatMap((b) => (['F', 'S', 'W'] as Trait[]).map((c) => [a, b, c])));
const nm = (p: Plan | null) => (p === null ? '···' : p === 'need' ? 'need-bot' : p.join(''));
const giftH = FRIENDS.giftMs / HOUR;

interface Life { useful: number[]; blind: number[]; honey: number[]; got: { t: number; we: number }[]; fills: { t: number; slot: number; tr: Trait }[]; since: number; gradAt: number; plan: string }
function live(b: Back, pers: PersonalityId, plan: Plan | null, z: Sizes, breeder: boolean): Life {
  const st = FRIENDS.stages.pumpkin!, o = PERSONALITIES[pers].odds, tot = o.coins + o.honey + o.notes;
  const p = { coins: o.coins / tot, honey: o.honey / tot, notes: o.notes / tot };
  const seedWe = (PLANTS.pumpkin.seedPrice + ((PERSONALITIES[pers].bonus.value ?? 1) - 1) * PLANTS.pumpkin.sellPrice) / 12;
  let k0 = b.t.findIndex((t) => t >= b.befriend); if (k0 < 0) k0 = b.t.length - 1;
  const since = b.t[k0];
  let mother = false, gradAt = Infinity, gStart = since, useful = 0, blind = 0, hon = 0, pouch = 0;
  const n = { S: 0, F: 0, W: 0 }, fills: Life['fills'] = [], chosen: Trait[] = [];
  const U: number[] = [], B: number[] = [], H: number[] = [], got: Life['got'] = [];
  for (let k = 0; k < b.t.length; k++) {
    const t = b.t[k];
    if (k > k0) {
      const age = t - since;
      if (!mother && age >= st.readyMs) { mother = true; gradAt = t; }
      const earned = 1 + (age >= st.grownMs ? 1 : 0) + (mother ? 1 : 0);
      const ripe = gStart + giftH * HOUR;
      if (ripe <= t) {
        const ct = Math.max(b.arr[k], ripe), slot = fills.length;
        const water = FRIENDS.giftWellHours * b.flow[k] * (1 + n.F * z.fert);
        const tap = LINE_SEEDS.perTap + n.W, cap = LINE_SEEDS.pouch + n.W;
        if (plan !== null && slot < earned && slot < 3) {
          let tr: Trait;
          if (plan === 'need') tr = slot === 2 && breeder ? 'W' : b.short[k] === 'notes' ? 'S' : 'F'; // B3: ring toward the short currency
          else tr = plan[slot];
          n[tr]++; chosen.push(tr); fills.push({ t: ct, slot, tr });
        } else if (mother && breeder && cap - pouch >= tap) { pouch += tap; }
        else {
          const sideOk = ct <= b.done; // 🍯 / 📖 still have a use
          const c = water * p.coins, h = water * p.honey, nt = water * p.notes + n.S * z.sing;
          blind += c + h + nt; useful += c + (sideOk ? h + nt : 0); hon += h; got.push({ t: ct, we: c + h + nt });
        }
        gStart = ct;
      }
      if (breeder && mother && pouch > 0) { pouch--; useful += seedWe; blind += seedWe; }
    }
    U.push(useful); B.push(blind); H.push(hon);
  }
  return { useful: U, blind: B, honey: H, got, fills, since, gradAt, plan: plan === 'need' ? chosen.join('') : nm(plan) };
}

const mean = (xs: number[]) => { const v = xs.filter(Number.isFinite); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : NaN; };
const at = (b: Back, xs: number[], t: number) => { let i = b.t.findIndex((x) => x > t); if (i < 0) i = b.t.length; return i ? xs[i - 1] : 0; };
const rate = (L: Life, a: number, c: number) => L.got.filter((g) => g.t > a && g.t <= c).reduce((s, g) => s + g.we, 0) / ((c - a) / HOUR);
const loopRate = (b: Back, a: number, c: number) => (at(b, b.loopWe, c) - at(b, b.loopWe, a)) / ((c - a) / HOUR);
const plotRate = (b: Back, a: number, c: number) => { const ps = b.t.map((t, i) => (t > a && t <= c ? b.plots[i] : NaN)).filter(Number.isFinite); return loopRate(b, a, c) / (mean(ps) || 1); };
const f0 = (x: number) => (Number.isFinite(x) ? x.toFixed(0) : '—'), f2 = (x: number) => (Number.isFinite(x) ? x.toFixed(2) : '—');
const over = (w: Who, pers: PersonalityId, plan: Plan | null, z: Sizes, f: (L: Life, N: Life, b: Back) => number) =>
  mean(backs[w.sched.name].map((b) => f(live(b, pers, plan, z, w.breeder), live(b, pers, null, z, w.breeder), b)));
const gainU = (L: Life, N: Life, b: Back) => at(b, L.useful, DAYS * D) - at(b, N.useful, DAYS * D);
const gainB = (L: Life, N: Life, b: Back) => at(b, L.blind, DAYS * D) - at(b, N.blind, DAYS * D);
const bedSteady = (L: Life, _N: Life, b: Back) => { const f = L.fills.filter((x) => x.slot < 2).at(-1)?.t ?? L.since, e = Math.min(L.gradAt, DAYS * D); return e - f > 3 * D ? rate(L, f, e) / plotRate(b, f, e) : NaN; };
/** One fully ringed Rooted plant's gifts ÷ all income (loop + plant), over the week before day `d`; and how many such plants make 40%. */
const share = (d: number) => (L: Life, _N: Life, b: Back) => { const a = Math.max(d * D - 7 * D, L.gradAt, L.fills.at(-1)?.t ?? 0); if (d * D - a < 2 * D) return NaN; const g = rate(L, a, d * D), l = loopRate(b, a, d * D); return g / (g + l); };
const to40 = (d: number) => (L: Life, _N: Life, b: Back) => { const a = Math.max(d * D - 7 * D, L.gradAt, L.fills.at(-1)?.t ?? 0); if (d * D - a < 2 * D) return NaN; return (0.4 / 0.6) * loopRate(b, a, d * D) / rate(L, a, d * D); };

const PERS: PersonalityId[] = ['eager', 'generous'];
const GRID: [string, Sizes][] = [['🌱7.5% 🎵+1', { fert: 0.075, sing: 1 }], ['🌱7.5% 🎵+2', { fert: 0.075, sing: 2 }], ['🌱10% 🎵+1', { fert: 0.1, sing: 1 }], ['🌱10% 🎵+2', { fert: 0.1, sing: 2 }]];
const avgGift = mean(SCHED.flatMap((p) => backs[p.name].flatMap((b) => b.flow.filter((_, i) => b.t[i] > 21 * D).map((f) => FRIENDS.giftWellHours * f))));
console.log(`backdrop ${((Date.now() - t0) / 1000).toFixed(0)} s · average Rooted-era gift ${avgGift.toFixed(1)} 💧-eq (🎵 +1 = ${(100 / avgGift).toFixed(1)}%, +2 = ${(200 / avgGift).toFixed(1)}%) · research all started by: ${SCHED.map((p) => `${p.name} d${f0(mean(backs[p.name].map((b) => b.done / D)))} (${backs[p.name].filter((b) => Number.isFinite(b.done)).length}/${NSEEDS})`).join(', ')}`);
console.log(`short currency at ring times (all check-ins d0–30): ${SCHED.map((p) => { const xs = backs[p.name].flatMap((b) => b.short.filter((_, i) => b.t[i] < 30 * D)); const c = (k: Currency | null) => Math.round((100 * xs.filter((x) => x === k).length) / xs.length); return `${p.name} 📖${c('notes')} 🍯${c('honey')} 🪙${c('coins')} none${c(null)}%`; }).join(' · ')}`);

for (const [label, z] of GRID) {
  console.log(`\n== ${label} ==`);
  console.log('profile · pers | best (useful) · runner-up gap | need-bot picks · vs best | best (blind) · gap | bed max | 1 Rooted plant share d30·d60 · plants to 40% d60 | 🐛 for breeder');
  for (const w of WHO) for (const ps of PERS) {
    const rk = (g: typeof gainU) => PLANS.map((p) => ({ p: nm(p), g: over(w, ps, p, z, g) })).sort((a, b) => b.g - a.g);
    const u = rk(gainU), bl = rk(gainB);
    const needG = over(w, ps, 'need', z, gainU), needPlan = backs[w.sched.name].map((b) => live(b, ps, 'need', z, w.breeder).plan);
    const common = Object.entries(needPlan.reduce((m, x) => ({ ...m, [x]: (m[x] ?? 0) + 1 }), {} as Record<string, number>)).sort((a, b) => b[1] - a[1])[0][0];
    const bed = Math.max(...PLANS.map((p) => over(w, ps, p, z, bedSteady)).filter(Number.isFinite));
    const bp = PLANS.find((p) => nm(p) === u[0].p)!;
    const s30 = over(w, ps, bp, z, share(30)), s60 = over(w, ps, bp, z, share(60)), n40 = over(w, ps, bp, z, to40(60));
    const gap = (r: { g: number }[]) => `${Math.round((100 * (r[0].g - r[1].g)) / Math.max(1, Math.abs(r[0].g)))}%`;
    const wRing = w.breeder ? (() => { const fw = over(w, ps, [u[0].p[0], u[0].p[1], 'W'] as Trait[], z, gainU), ff = over(w, ps, [u[0].p[0], u[0].p[1], 'F'] as Trait[], z, gainU); return `xxW ${f0(fw)} vs xxF ${f0(ff)}`; })() : (u[0].p.includes('W') ? 'TAKES W' : 'no W');
    console.log(`${w.name} · ${ps} | ${u[0].p} ${f0(u[0].g)} · ${u[1].p} −${gap(u)} | ${common} ${f0(needG)} (${Math.round((100 * needG) / u[0].g)}%) | ${bl[0].p} −${gap(bl)} | ${f2(bed)}${bed > 0.9 ? '!' : ''} | ${Math.round(100 * s30)}·${Math.round(100 * s60)}% · ${f2(n40)} | ${wRing}`);
  }
}

// honey share (10% / +2): one kept pumpkin's 🍯 ÷ all 🍯
console.log('\n== 🍯 share, one kept pumpkin (🌱10% 🎵+2), d14·d30·d60 ==');
const z0 = { fert: 0.1, sing: 2 };
for (const w of WHO.filter((x) => !x.breeder)) for (const ps of PERS) console.log(`${w.name} · ${ps}: ` + ([null, ['F', 'F', 'F'], ['S', 'S', 'S'], 'need'] as (Plan | null)[]).map((p) => `${nm(p)} ` + [14, 30, 60].map((d) => f0(100 * mean(backs[w.sched.name].map((b) => { const L = live(b, ps, p, z0, false); const h = at(b, L.honey, d * D); return h / Math.max(1, h + at(b, b.honey, d * D)); })))).join('·')).join(' | '));

// side check: gifts collected per rhythm, as a share of the gift's full rate, for 8 / 12 / 24 h and "two can wait"
console.log('\n== Side check: share of the full gift rate collected (equal value per day), d21–60 ==');
const RHY: Prof[] = [DAILY, { name: '08+20', times: [1, 13] }, { name: '09+19', times: [2, 12] }, { name: '08+21', times: [1, 14] }, PROFS[1], PROFS[2]];
for (const r of RHY) {
  const bs = backs[r.name] ?? (backs[r.name] = SEEDS.slice(0, 6).map((sd) => mkBack(r, sd)));
  const cells = ([[8, 1], [12, 1], [24, 1], [8, 2], [12, 2]] as [number, number][]).map(([h, hold]) => mean(bs.map((b) => {
    // a gift ripens every h hours; up to `hold` ripe gifts wait; while that many wait, the timer stops (B6)
    const ms = h * HOUR; let next: number | null = 21 * D + ms, held = 0, n = 0;
    for (let k = 0; k < b.t.length; k++) {
      const t = b.t[k]; if (t <= 21 * D) continue;
      while (next !== null && next <= t) { held++; next = held < hold ? next + ms : null; }
      if (held) { n += held; held = 0; if (next === null) next = t + ms; }
    }
    return n / ((39 * D) / ms);
  })));
  console.log(`${r.name.padEnd(8)} 8 h ${Math.round(100 * cells[0])}% · 12 h ${Math.round(100 * cells[1])}% · 24 h ${Math.round(100 * cells[2])}% · two wait 8 h ${Math.round(100 * cells[3])}% · two wait 12 h ${Math.round(100 * cells[4])}%`);
}
console.log(`\nRuntime ${((Date.now() - t0) / 1000).toFixed(0)} s`);
