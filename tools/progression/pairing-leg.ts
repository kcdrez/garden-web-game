// D129 (the pairing leg): the three checks the designer listed. Report: design/sim/2026-12-10-pairing-leg.md
// Source: design/proposals/2026-12-10-pairing-leg.md, "Recommendation" and "Simulator runs that would confirm it".
// Run: npx tsx tools/progression/pairing-leg.ts        (~15 s; SEEDS=12 by default)
//
// Backdrop: the BUILT game (src/game/ via bplus-giftsize.ts's bot, no friends, cheapest research), days 0–60, for
// casual / regular / active. Its arrivals give the water in hand, plots owned, the well's flow and the seeds open.
// On top of it, by hand (nothing of the leg is built at these times):
//   1. hybrid crop: at every check-in on days 14–60, the best way to fill the plots with the water in hand (a small
//      knapsack, one harvest per plot before the next check-in), with and without hybrid seeds on offer.
//   2. leg timeline: Keep opens when notes do (D32: Soil 1 or Water 1 learned); stages and pairing from the proposal.
//   3. S3: one pumpkin seedling raised in a plot (Keep, 21 d, gifts) vs in the Meadow (k × stages, no gifts, no plot).
// Assumptions (L1..) are listed in the report.

import { FRIENDS, HOUR, PLANTS, RESEARCH, type PlantId } from '../../src/game/content';
import { PROFS, VARIANTS, play, type Prof } from './bplus-giftsize';

const D = 24 * HOUR, MIN = HOUR / 60;
const V = VARIANTS.find((v) => v.id === 'WC0.8*-U1')!; // the build's gift (0.8 h of well flow)
const NSEEDS = Number(process.env.SEEDS ?? 12), SEEDS = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const CPW = 12; // 🪙 per 💧-equivalent (the build's parity)
type Run = ReturnType<typeof play>;
const backs: Record<string, Run[]> = {};
for (const p of PROFS) backs[p.name] = SEEDS.map((sd) => play(V, p, 'never', 'cheapest', sd, 61, { on: false, water: 2, portions: 0.5 }));

// ---------------------------------------------------------------- check 1: the hybrid crop
interface C { id: string; grow: number; water: number; net: number }
const veg = (id: PlantId): C => ({ id, grow: PLANTS[id].growMs, water: PLANTS[id].waterCost, net: PLANTS[id].sellPrice - PLANTS[id].seedPrice });
// L2: "full" = every veggie in content.ts (cucumber, tomato, garlic…: D29 has them from the seed track by week 3); "built" = what the build opens
const FULL = (Object.keys(PLANTS) as PlantId[]).filter((id) => PLANTS[id].kind === 'veggie' && id !== 'hybrid' && PLANTS[id].growMs <= D).map(veg);
const HYB = [
  { id: 'proposal 1h·💧64·380', grow: HOUR, water: 64, net: 380 },
  { id: 'fallback 💧80', grow: HOUR, water: 80, net: 380 },
  { id: 'fallback sells 320', grow: HOUR, water: 64, net: 320 },
];
/** Best coins from P plots and W water, one crop per plot that's ready by the next check-in. maxH = hybrid seeds on hand. */
function best(crops: C[], P: number, W: number, gap: number, hyb: C | null, maxH: number): number {
  const cs = crops.filter((c) => c.grow <= gap);
  // dp over plots and water for shop crops (unbounded), then add k hybrids
  const w = Math.min(W, 3000);
  let dp = new Float64Array(w + 1); // p = 0
  const byP: Float64Array[] = [dp];
  for (let p = 1; p <= P; p++) {
    const nx = new Float64Array(w + 1);
    for (let x = 0; x <= w; x++) {
      let b = dp[x]; // leave the plot empty
      for (const c of cs) if (c.water <= x) { const v = dp[x - c.water] + c.net; if (v > b) b = v; }
      nx[x] = b;
    }
    dp = nx; byP.push(dp);
  }
  let out = byP[P][w];
  if (hyb && hyb.grow <= gap) for (let k = 1; k <= Math.min(maxH, P); k++) if (k * hyb.water <= w) out = Math.max(out, byP[P - k][w - k * hyb.water] + k * hyb.net);
  return out;
}
interface Pt { t: number; gap: number; W: number; P: number; flow: number; open: PlantId[] }
const points = (r: Run, from: number, to: number): Pt[] =>
  r.arrivals.flatMap((a, k) => (a.t >= from && a.t < to && r.arrivals[k + 1] ? [{ t: a.t, gap: r.arrivals[k + 1].t - a.t, W: a.water, P: a.plots, flow: r.flow[k], open: a.open }] : []));

const pc = (x: number) => `${Math.round(100 * x)}%`;
console.log('## Check 1: the hybrid crop, days 14–60 (check-ins where the best fill of the plots uses ≥1 hybrid if seeds were unlimited · coins one hybrid seed adds over the best shop fill, median / max · as % of that check-in\'s best fill)');
for (const set of ['built', 'full'] as const) for (const h of HYB) {
  const cells: string[] = [];
  for (const p of PROFS) {
    let n = 0, picked = 0; const gain: number[] = [], share: number[] = [];
    for (const r of backs[p.name]) for (const x of points(r, 14 * D, 60 * D)) {
      const crops = set === 'full' ? FULL : FULL.filter((c) => x.open.includes(c.id as PlantId));
      const v0 = best(crops, x.P, x.W, x.gap, null, 0), vU = best(crops, x.P, x.W, x.gap, h, 99), v1 = best(crops, x.P, x.W, x.gap, h, 1);
      n++; if (vU > v0) picked++; gain.push(v1 - v0); share.push(v0 > 0 ? (v1 - v0) / v0 : 0);
    }
    gain.sort((a, b) => a - b); share.sort((a, b) => a - b);
    cells.push(`${p.name}: ${pc(picked / n)} · +${Math.round(gain[gain.length >> 1])}/${Math.round(gain.at(-1)!)} 🪙 · ${pc(share[share.length >> 1])}`);
  }
  console.log(`${set} | ${h.id} | ${cells.join(' | ')}`);
}
// where water binds: share of check-ins where the best shop fill leaves a plot empty or uses all the water
{
  const cells = PROFS.map((p) => {
    let n = 0, bound = 0, wpp: number[] = [];
    for (const r of backs[p.name]) for (const x of points(r, 14 * D, 60 * D)) {
      n++; wpp.push(x.W / x.P);
      const v = best(FULL, x.P, x.W, x.gap, null, 0), vMore = best(FULL, x.P, x.W + 64, x.gap, null, 0);
      if (vMore > v) bound++;
    }
    wpp.sort((a, b) => a - b);
    return `${p.name}: water binds at ${pc(bound / n)} of check-ins · 💧 per plot on arrival, median ${Math.round(wpp[wpp.length >> 1])}`;
  });
  console.log('backdrop: ' + cells.join(' | '));
}
// per-unit rows (the designer's table, net of seed)
console.log('\nper unit (net of seed; hybrid seed free): ' + [...FULL.filter((c) => ['cucumber', 'melon', 'onion', 'corn', 'potato'].includes(c.id)), HYB[0]].map((c) => `${c.id} ${Math.round(c.net / (c.grow / HOUR))}/h · ${(c.net / c.water).toFixed(1)}/💧`).join(' · '));

// ---------------------------------------------------------------- check 2: leg timeline
const doneAt = (r: Run, id: keyof typeof RESEARCH) => { const x = r.research.find((y) => y.id === id); return x ? x.t + RESEARCH[id].durationMs : Infinity; };
const arrAfter = (r: Run, t: number) => r.arrivals.find((a) => a.t >= t)?.t ?? Infinity;
const ST = FRIENDS.stages, R_ROOT = ST.radish!.readyMs, P_ROOT = ST.pumpkin!.readyMs, H_ROOT = 28 * D, PAIR = 12 * HOUR;
type Pol = 'eager' | 'one-at-a-time';
function timeline(r: Run, pol: Pol) {
  const open = arrAfter(r, Math.min(doneAt(r, 'soil1'), doneAt(r, 'water1')));
  // eager: keeps 2 radishes at the check-in Keep opens (radish 10 s) and a pumpkin at the next (5 min > a short visit)
  // one-at-a-time: one kept plant in a plot at a time: radish, radish, then pumpkin (each starts when the last roots)
  let rad1: number, rad2: number, pum: number;
  if (pol === 'eager') { rad1 = arrAfter(r, open + R_ROOT); rad2 = rad1; pum = arrAfter(r, arrAfter(r, open + 1) + P_ROOT); }
  else { rad1 = arrAfter(r, open + R_ROOT); rad2 = arrAfter(r, rad1 + R_ROOT); pum = arrAfter(r, rad2 + P_ROOT); }
  const sameKind = rad2; // pollinate the two radishes the check-in the second one roots
  const pairStart = Math.max(pum, arrAfter(r, sameKind + PAIR)); // the clearing is free again
  const seedling = arrAfter(r, pairStart + PAIR), crop = arrAfter(r, seedling + HOUR);
  const rooted = arrAfter(r, crop + H_ROOT);
  return { open, sameKind, hybrid: pairStart, seedling, crop, rooted };
}
const day = (t: number) => (Number.isFinite(t) ? (t / D).toFixed(1) : '—');
const med = (xs: number[]) => { const a = [...xs].sort((x, y) => x - y); return a[(a.length - 1) >> 1]; };
console.log('\n## Check 2: leg timeline (days, median over seeds) · targets ~8 / ~22 / ~50');
console.log('profile | policy | Keep opens | 1st same-kind pairing | 1st hybrid pairing | hybrid crop ready | 1st rooted hybrid');
for (const p of PROFS) for (const pol of ['eager', 'one-at-a-time'] as Pol[]) {
  const T = backs[p.name].map((r) => timeline(r, pol));
  console.log(`${p.name} | ${pol} | ${day(med(T.map((x) => x.open)))} | ${day(med(T.map((x) => x.sameKind)))} | ${day(med(T.map((x) => x.hybrid)))} | ${day(med(T.map((x) => x.crop)))} | ${day(med(T.map((x) => x.rooted)))}`);
}

// ---------------------------------------------------------------- check 3: S3's two routes
// Value by day 60 in 💧-equivalents. A gift = giftWellHours of the well's flow then (the build's formula, V), every 12 h.
// Plot route: Keep at start s; gifts from s; plot held until rooted (s + 21 d), costing the plot's marginal value at each
// check-in (best fill with P vs P − 1 plots, built crop set). Meadow: rooted at s + k × 21 d, gifts from then, no plot.
// Upkeep: a rooted plant drinks u 💧/h while awake (MOTHERS, test 1/h; the design says 4/h), from when it roots.
const giftWe = (flow: number) => FRIENDS.giftWellHours * flow;
const flowAt = (r: Run, t: number) => { let k = r.arrivals.findIndex((a) => a.t > t) - 1; if (k < 0) k = r.arrivals.length - 1; return r.flow[Math.max(0, k)]; };
function routes(r: Run, kind: 'radish' | 'pumpkin', s: number, k: number, u: number, meadowGifts: 'none' | 'halfFromGrown' | 'halfAll' | 'full') {
  const end = 60 * D, st = ST[kind]!;
  const gifts = (from: number, to: number, mult = 1) => { let v = 0; for (let t = from + FRIENDS.giftMs; t <= Math.min(to, end); t += FRIENDS.giftMs) v += mult * giftWe(flowAt(r, t)); return v; };
  const upkeep = (from: number) => Math.max(0, end - from) / HOUR * u;
  const rootP = s + st.readyMs, rootM = s + k * st.readyMs, grownM = s + k * st.grownMs;
  let plotCost = 0;
  for (const x of points(r, s, Math.min(rootP, end))) plotCost += plotValue(x);
  const plot = gifts(s, end) - plotCost - upkeep(rootP);
  const young = meadowGifts === 'full' ? gifts(s, Math.min(rootM, end)) : meadowGifts === 'halfAll' ? gifts(s, Math.min(rootM, end), 0.5) : meadowGifts === 'halfFromGrown' ? gifts(grownM, Math.min(rootM, end), 0.5) : 0;
  const meadow = gifts(rootM, end) + young - upkeep(rootM);
  return { plot, meadow, plotCost, giftsInPlot: gifts(s, Math.min(rootP, end)) };
}
/** One plot's worth at a check-in, 💧-eq: best fill with P plots minus with P − 1 (built crop set). */
function plotValue(x: Pt) {
  const crops = FULL.filter((c) => x.open.includes(c.id as PlantId));
  return (best(crops, x.P, x.W, x.gap, null, 0) - best(crops, x.P - 1, x.W, x.gap, null, 0)) / CPW;
}
console.log('\n## Check 3a: what a plot and a gift are worth per day (💧-eq, median over seeds)');
for (const p of PROFS) {
  const cells = [[1, 4], [4, 8], [8, 14], [14, 22], [22, 40], [40, 60]].map(([a, b]) => {
    const pv = med(backs[p.name].map((r) => points(r, a * D, b * D).reduce((n, x) => n + plotValue(x), 0) / (b - a)));
    const gv = med(backs[p.name].map((r) => 2 * giftWe(flowAt(r, ((a + b) / 2) * D))));
    return `d${a}–${b}: plot ${Math.round(pv)} · gifts ${Math.round(gv)}`;
  });
  console.log(`${p.name} | ${cells.join(' | ')}`);
}
console.log('\n## Check 3b: S3, plot vs Meadow for one seedling (value by day 60, 💧-eq, median; plot wins in n of seeds)');
console.log('profile | seedling | Meadow stages × | Meadow gifts | upkeep 💧/h | plot route (gifts in plot − plot cost) | Meadow route | plot wins');
const S3: { k: number; u: number; g: 'none' | 'halfFromGrown' | 'halfAll' | 'full' }[] = [
  { k: 1.5, u: 1, g: 'none' }, { k: 1.5, u: 4, g: 'none' }, { k: 1.25, u: 1, g: 'none' }, { k: 2, u: 1, g: 'none' },
  { k: 1.5, u: 1, g: 'halfFromGrown' }, { k: 1, u: 1, g: 'halfAll' }, { k: 0.75, u: 1, g: 'none' }, { k: 1.5, u: 1, g: 'full' },
];
const STARTS: ['radish' | 'pumpkin', number][] = [['radish', 8], ['pumpkin', 22], ['pumpkin', 30]];
for (const p of PROFS) for (const [kind, sd] of STARTS) for (const o of S3) {
  const X = backs[p.name].map((r) => routes(r, kind, sd * D, o.k, o.u, o.g));
  const wins = X.filter((x) => x.plot > x.meadow).length;
  console.log(`${p.name} | ${kind} d${sd} | ${o.k} | ${o.g} | ${o.u} | ${Math.round(med(X.map((x) => x.plot)))} (${Math.round(med(X.map((x) => x.giftsInPlot)))} − ${Math.round(med(X.map((x) => x.plotCost)))}) | ${Math.round(med(X.map((x) => x.meadow)))} | ${wins}/${X.length}`);
}
