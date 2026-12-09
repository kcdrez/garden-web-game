// B+ layout payoff with personality MATCHING (KC, round 12 §4). Follow-up to Q5 of design/sim/2026-12-09-bplus-mechanics.md.
// Question: with Grown friends passing their personality to the 4 plots beside them (one per crop, player picks when two
// touch), and each personality worth most on the crop it suits, how much better is a planned garden than an all-crop one?
// Reproduce: npx tsx tools/progression/bplus-layout.ts   (report: design/sim/2026-12-09-bplus-layout.md)
// Sources: design/proposals/2026-12-09-plant-friends-bplus.md (personalities, neighbour influence, gifts round 12, water
// round 13); design/plans/2026-12-09-bplus-playable-test.md (Eager x0.8 grow, Generous x1.25 value). Plant stats: data.ts.
// Grid sizes, unlocked kinds, currency mix and water slack come from the D29 model (bplus.ts baseline) with round-13 water
// (upkeep 4/hr, guard 3/4, deep shaft 11+ x2, mothers drinking). Every number not in those files is marked L1.. (ASSUMPTION).
// Deterministic: personalities and random layouts use seeded draws.

import { PLANTS, type Plant } from './data';
import { BP12, PROFILES, baseline, simulate, type Base } from './bplus';
import { days } from './model';

// ---------------------------------------------------------------- personality effects
export interface Fx {
  eager: number; generous: number; thrifty: number; sweet: number; curious: number;
  genCoinsOnly?: boolean; // round 14 G2: Generous on coin crops only
  thriftyCoin?: number; // round 14 T1: Thrifty sells coin crops for xN (default 1)
  base?: number; // portions in a no-petal gift (round 12: 6; round 14 C2: 7)
}
export const FX0: Fx = {
  eager: 0.8, // plan: grows in x0.8 the time
  generous: 1.25, // plan: sells for x1.25 (L1: applied to every currency, "bigger harvest")
  thrifty: 0.8, // L2: water x0.8 (no number in the design; mirrors Eager's size)
  sweet: 1.25, // L3: honey x1.25 (mirrors Generous)
  curious: 1.25, // L3: notes x1.25
};
const scaleFx = (k: number): Fx => ({ eager: 1 - 0.2 * k, generous: 1 + 0.25 * k, thrifty: 1 - 0.2 * k, sweet: 1 + 0.25 * k, curious: 1 + 0.25 * k });
export const PERS = ['Eager', 'Generous', 'Thrifty', 'Sweet', 'Curious', 'Sunny'] as const; // L4: Sunny has no crop bonus
export type Pers = (typeof PERS)[number] | 'none';
export type Route = 0 | 1 | 2; // coins, honey, notes
const WE = [1 / 4, 1.25, 1]; // A4 (D27): 4 coins = 0.8 honey = 1 note = one water's harvest
const RN = ['coins', 'honey', 'notes'];

// ---------------------------------------------------------------- check-ins (same pattern as model.ts schedule)
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function acts(perDay: number, taper: [number, number][] | undefined, from: number, to: number, seed = 1): number[] {
  const r = rng(seed * 7919 + perDay); const out: number[] = [];
  for (let d = 0; d < to; d++) {
    let n = perDay; if (taper) { for (const [f, v] of taper) if (d >= f) n = v; n = Math.floor(n * (d + 1)) - Math.floor(n * d); }
    for (let i = 0; i < n; i++) {
      const tod = n === 1 ? 19 * 60 : 7 * 60 + (i * 16 * 60) / (n - 1);
      const at = Math.round(d * 1440 + Math.min(23 * 60, Math.max(7 * 60, tod + (r() * 2 - 1) * 20)));
      if (d >= from) for (let m = 0; m <= 5; m++) out.push(at + m); // 5-minute sessions, 1-minute steps
    }
  }
  return out.sort((a, b) => a - b);
}
/** Harvests per day for one plot replanted at every chance (fruit: planted once, picked on regrow). */
export function harvestsPerDay(A: number[], p: Plant, growMul: number): number {
  const next = (t: number) => { let lo = 0, hi = A.length; while (lo < hi) { const m = (lo + hi) >> 1; if (A[m] < t) lo = m + 1; else hi = m; } return lo < A.length ? A[lo] : Infinity; };
  const end = A[A.length - 1]; let t = A[0], n = 0;
  let ready = t + (p.grow_s / 60) * growMul;
  for (;;) {
    const a = next(ready); if (a > end) break; n++;
    ready = a + ((p.kind === 'fruit' ? p.regrow_s! : p.grow_s) / 60) * growMul;
  }
  return n / ((end - A[0]) / 1440);
}

// ---------------------------------------------------------------- per-plot values for one profile and day
export interface Ctx { kinds: Plant[]; h: Map<string, [number, number]>; shadow: number; counts: number[]; label: string; n: number; A: number[]; day: number }
const yieldOf = (p: Plant, r: Route) => (r === 0 ? p.sell * WE[0] : r === 1 ? (p.kind === 'flower' ? (p.honey ?? 0) * WE[1] : 0) : p.notes * WE[2]);
/** Value per day (water-equivalents) of kind p on route r with personality q. L5: seeds free (Heirloom), no Tricks/research. */
export function val(c: Ctx, p: Plant, r: Route, q: Pers, fx: Fx): number {
  const [h, he] = c.h.get(p.id)!;
  const y = yieldOf(p, r); if (y <= 0) return 0;
  if (q === 'Eager') return he * y;
  if (q === 'Generous') return h * y * (fx.genCoinsOnly && r !== 0 ? 1 : fx.generous);
  if (q === 'Sweet' && r === 1) return h * y * fx.sweet;
  if (q === 'Curious' && r === 2) return h * y * fx.curious;
  if (q === 'Thrifty') return h * (y * (r === 0 ? fx.thriftyCoin ?? 1 : 1) + p.water * (1 - fx.thrifty) * c.shadow); // L6: water saved x shadow price (1 we/water when short)
  return h * y;
}
export const bestOn = (c: Ctx, r: Route, q: Pers, fx: Fx) => {
  let b = 0, k = ''; for (const p of c.kinds) { const v = val(c, p, r, q, fx); if (v > b) { b = v; k = p.id; } } return { v: b, k };
};

// ---------------------------------------------------------------- the garden (4 wide, 4-neighbour)
const nb = (i: number, n: number) => [i - 4, i + 4, i % 4 ? i - 1 : -1, i % 4 < 3 ? i + 1 : -1].filter((j) => j >= 0 && j < n);
const FRIEND = 0.6 / 6; // round 12: 6 + 1 per petal portions, 6 = 0.6x a crop plot (portions track own crop income)
/** Value of a garden: friends at S with personalities ps; crop plots get routes (fixed counts) and crops. */
export function garden(c: Ctx, S: number[], ps: Pers[], match: boolean, fx: Fx, R?: () => number) {
  const n = c.n, at = new Map(S.map((s, i) => [s, ps[i]]));
  const crops = [...Array(n).keys()].filter((i) => !at.has(i));
  const cnt = routeCounts(c, crops.length);
  const base = ([0, 1, 2] as Route[]).map((r) => bestOn(c, r, 'none', fx));
  const opts = (i: number): Pers[] => { const t = nb(i, n).filter((j) => at.has(j)).map((j) => at.get(j)!); return t.length ? t : ['none']; };
  let cropV = 0;
  if (!match) { // routes placed at random, crops chosen without looking at friends; the bonus lands where it lands
    const rs: Route[] = []; ([0, 1, 2] as Route[]).forEach((r) => { for (let k = 0; k < cnt[r]; k++) rs.push(r); });
    for (let k = rs.length - 1; k > 0; k--) { const j = Math.floor(R!() * (k + 1)); [rs[k], rs[j]] = [rs[j], rs[k]]; }
    crops.forEach((i, k) => { const p = PLANTS.find((x) => x.id === base[rs[k]].k)!; cropV += Math.max(...opts(i).map((q) => (p ? val(c, p, rs[k], q, fx) : 0))); });
  } else { // DP: assign routes to plots (counts fixed) and the best crop + personality for each
    const v = crops.map((i) => ([0, 1, 2] as Route[]).map((r) => Math.max(...opts(i).map((q) => bestOn(c, r, q, fx).v))));
    let dp = new Map<string, number>([['0,0', 0]]);
    v.forEach((row, k) => {
      const nx = new Map<string, number>();
      for (const [key, x] of dp) {
        const [a, b] = key.split(',').map(Number), used0 = k - a - b;
        const tries: [Route, number, number][] = [[0, a, b], [1, a + 1, b], [2, a, b + 1]];
        for (const [r, a2, b2] of tries) {
          if (a2 > cnt[1] || b2 > cnt[2] || (r === 0 && used0 + 1 > cnt[0])) continue;
          const kk = `${a2},${b2}`; const y = x + row[r]; if ((nx.get(kk) ?? -1) < y) nx.set(kk, y);
        }
      }
      dp = nx;
    });
    cropV = dp.get(`${cnt[1]},${cnt[2]}`) ?? 0;
  }
  const plotV = allCrops(c, fx) / n;
  const friendV = S.reduce((s, i) => s + FRIEND * ((fx.base ?? 6) + 1 + (nb(i, n).some((j) => at.has(j)) ? 1 : 0)) * plotV, 0); // 💧 always, 😊 if touching a friend
  return cropV + friendV;
}
/** Plots per route: the D29 income mix at this day, converted to plots by each route's best value per plot. */
function routeCounts(c: Ctx, m: number): number[] {
  const raw = c.counts.map((x) => x * m), out = raw.map(Math.floor);
  const order = raw.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; out.reduce((a, b) => a + b, 0) < m; k++) out[order[k % 3][1]]++;
  return out;
}
export function allCrops(c: Ctx, fx: Fx) {
  const cnt = routeCounts(c, c.n); return ([0, 1, 2] as Route[]).reduce<number>((s, r) => s + cnt[r] * bestOn(c, r, 'none', fx).v, 0);
}
function choose(n: number, F: number, f: (S: number[]) => void, S: number[] = [], s = 0) { if (S.length === F) return f(S); for (let i = s; i < n; i++) choose(n, F, f, [...S, i], i + 1); }
const binom = (n: number, k: number) => { let x = 1; for (let i = 0; i < k; i++) x = (x * (n - i)) / (i + 1); return x; };
/** Planner: best positions (brute force if small, else hill-climb from 6 seeded starts) with crops matched. */
export function planner(c: Ctx, ps: Pers[], fx: Fx, seed: number) {
  const F = ps.length; let best = -1, bestS: number[] = [];
  if (binom(c.n, F) <= 4000) { choose(c.n, F, (S) => { const v = garden(c, S, ps, true, fx); if (v > best) { best = v; bestS = S; } }); return { v: best, S: bestS }; }
  const R = rng(seed);
  for (let s = 0; s < 6; s++) {
    let S = shuffle([...Array(c.n).keys()], R).slice(0, F), v = garden(c, S, ps, true, fx), imp = true;
    while (imp) {
      imp = false;
      for (let k = 0; k < F; k++) for (let j = 0; j < c.n; j++) if (!S.includes(j)) {
        const T = [...S]; T[k] = j; const w = garden(c, T, ps, true, fx); if (w > v + 1e-9) { v = w; S = T; imp = true; }
      }
    }
    if (v > best) { best = v; bestS = S; }
  }
  return { v: best, S: bestS };
}
export function shuffle<T>(a: T[], R: () => number) { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(R() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }

// ---------------------------------------------------------------- D29 context (round-13 water)
export const LATE2 = { from: 10, shaft: 2, store: 1 };
/** The D29 planner run with round-13 water and drinking mothers (quarter befriending). */
export function d29(i: number): Base {
  const prof = PROFILES[i];
  const b0 = baseline(prof, 'planner', { wellBoost: LATE2 });
  const mbd = simulate(b0, prof, 'quarter', BP12, 1).mothersByDay;
  return baseline(prof, 'planner', { wellBoost: LATE2, mothers: { count: (d) => mbd[Math.min(d, mbd.length - 1)] ?? 0, upkeep: 4, guard: 0.75 } });
}
export function contexts(i: number, dayList = [30, 60, 120], b: Base = d29(i)) {
  const prof = PROFILES[i];
  const unlock = new Map<string, number>(PLANTS.filter((p) => p.from === 'start').map((p) => [p.id, 0]));
  for (const u of b.r.unlockLog) if (!unlock.has(u.id)) unlock.set(u.id, days(u.t)!);
  const trees = b.r.milestones['trees'] ? days(b.r.milestones['trees'])! : 1e9, bush = b.r.milestones['bushes_vines'] ? days(b.r.milestones['bushes_vines'])! : 1e9;
  return dayList.map((d): Ctx => {
    const win = b.r.daily.slice(Math.max(0, d - 7), Math.min(d, 120) + 1);
    const A = acts(prof.perDay, prof.taper, Math.min(d, 113), Math.min(d, 113) + 7);
    const kinds = PLANTS.filter((p) => p.kind !== 'herb' && (unlock.get(p.id) ?? 1e9) <= d && (p.category !== 'tree' || trees <= d) && (p.category !== 'bush_vine' || bush <= d)); // L7: herbs live in corner pots, not plots
    const h = new Map(kinds.map((p) => [p.id, [harvestsPerDay(A, p, 1), harvestsPerDay(A, p, FX0.eager)] as [number, number]]));
    const ctx: Ctx = { kinds, h, shadow: 0, counts: [1, 0, 0], label: `${prof.name.split(' ')[0]} d${d}`, n: b.plots[Math.min(d, 120)], A, day: d };
    // shadow price of water: share of days in the window when the well didn't spill (L6)
    ctx.shadow = win.filter((x) => x.spilled < 0.05 * x.wellRate * 24).length / win.length;
    // income mix (value shares) -> plot shares, using each route's best plot value (L8)
    const inc = [win.reduce((s, x) => s + x.earnedCoins, 0) * WE[0], win.reduce((s, x) => s + x.honeyFlowers, 0) * WE[1], win.reduce((s, x) => s + x.earnedNotes, 0) * WE[2]];
    const per = ([0, 1, 2] as Route[]).map((r) => bestOn(ctx, r, 'none', FX0).v);
    const w = inc.map((x, r) => (per[r] > 0 ? x / per[r] : 0)), s = w.reduce((a, c) => a + c, 0) || 1;
    ctx.counts = w.map((x) => x / s);
    return ctx;
  });
}
/** Eager depends on the grow multiplier, so rebuild h for a sensitivity run. */
export function withEager(c: Ctx, A: number[], e: number): Ctx { return { ...c, h: new Map(c.kinds.map((p) => [p.id, [c.h.get(p.id)![0], harvestsPerDay(A, p, e)] as [number, number]])) }; }

// ---------------------------------------------------------------- run
if (process.argv[1]?.endsWith('bplus-layout.ts')) main();
function main() {
  const t0 = Date.now(); const pc = (x: number) => `${x >= 0 ? '+' : ''}${Math.round(100 * x)}%`;
  const DRAWS = 24;
  const draws = (F: number, seed: number) => { const R = rng(seed); return Array.from({ length: DRAWS }, () => Array.from({ length: F }, () => PERS[Math.floor(R() * PERS.length)] as Pers)); };
  const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const all = PROFILES.map((_, i) => contexts(i));
  console.log('## Context (D29, round-13 water): plots · plot share coins/honey/notes · water-short share of days · best crop per route');
  for (const cs of all) for (const c of cs) console.log(`${c.label}: ${c.n} plots · ${c.counts.map((x) => Math.round(100 * x)).join('/')}% · short ${Math.round(100 * c.shadow)}% · ${([0, 1, 2] as Route[]).map((r) => bestOn(c, r, 'none', FX0).k || '-').join(' / ')}`);

  const evalCtx = (c: Ctx, F: number, fx: Fx, seed: number) => {
    const base = allCrops(c, fx), D = draws(F, seed), R = rng(seed + 99);
    const rnd = avg(D.map((ps) => avg(Array.from({ length: 8 }, () => garden(c, shuffle([...Array(c.n).keys()], R).slice(0, F), ps, false, fx, R)))));
    const rndM = avg(D.map((ps) => avg(Array.from({ length: 8 }, () => garden(c, shuffle([...Array(c.n).keys()], R).slice(0, F), ps, true, fx)))));
    const pl = D.map((ps, k) => planner(c, ps, fx, seed * 31 + k).v);
    return { base, rnd: rnd / base - 1, rndM: rndM / base - 1, plan: avg(pl) / base - 1, planMin: Math.min(...pl) / base - 1, planMax: Math.max(...pl) / base - 1 };
  };
  console.log('\n## Payoff vs an all-crop garden while friends are Grown (mean of 24 personality draws; planner min..max)');
  console.log('| profile day | plots | friends | random | random + matched crops | planner (min..max) | checkerboard |'); console.log('|---|---|---|---|---|---|---|');
  for (const cs of all) for (const c of cs) {
    const checker = [...Array(c.n).keys()].filter((i) => (Math.floor(i / 4) + (i % 4)) % 2 === 0);
    const Dc = draws(checker.length, 7);
    const ch = avg(Dc.map((ps) => garden(c, checker, ps, true, FX0))) / allCrops(c, FX0) - 1;
    for (const F of [...new Set([Math.min(2, c.n - 1), Math.max(1, Math.round(c.n / 4))])]) {
      const e = evalCtx(c, F, FX0, 1000 + c.n * 10 + F);
      console.log(`| ${c.label} | ${c.n} | ${F} | ${pc(e.rnd)} | ${pc(e.rndM)} | ${pc(e.plan)} (${pc(e.planMin)}..${pc(e.planMax)}) | ${F === Math.max(1, Math.round(c.n / 4)) ? `${pc(ch)} (${checker.length} friends)` : ''} |`);
    }
  }

  console.log('\n## Best friend count (planner, all six personalities in turn = "you got lucky"; regular & active d60)');
  for (const c of [all[1][1], all[2][1], all[0][2]]) {
    const row: string[] = [];
    for (const q of PERS) {
      let bf = 0, bv = allCrops(c, FX0);
      for (let F = 1; F <= Math.ceil(c.n / 2); F++) { const v = planner(c, Array(F).fill(q), FX0, 5).v; if (v > bv) { bv = v; bf = F; } }
      row.push(`${q} ${bf} (${pc(bv / allCrops(c, FX0) - 1)})`);
    }
    console.log(`${c.label} (${c.n} plots): ${row.join(' · ')}`);
  }

  console.log('\n## Pairs: gain on one touched plot vs that route\'s unbonused best (crop picked) · design pair');
  const DESIGN: Record<string, [string, Route]> = { Eager: ['pumpkin', 0], Generous: ['radish', 0], Thrifty: ['potato', 0], Sweet: ['lavender', 1], Curious: ['mint', 2] };
  for (const cs of all) for (const c of [cs[0], cs[1]]) {
    const cells = (['Eager', 'Generous', 'Thrifty', 'Sweet', 'Curious'] as Pers[]).map((q) => {
      const g = ([0, 1, 2] as Route[]).filter((r) => c.counts[r] > 0).map((r) => { const b = bestOn(c, r, 'none', FX0).v, x = bestOn(c, r, q, FX0); return { r, k: x.k, g: b ? x.v / b - 1 : 0 }; }).sort((a, b) => b.g - a.g)[0];
      const [dk, dr] = DESIGN[q]; const p = c.kinds.find((x) => x.id === dk); const bd = bestOn(c, dr, 'none', FX0).v;
      const own = p ? val(c, p, dr, q, FX0) / Math.max(1e-9, val(c, p, dr, 'none', FX0)) - 1 : 0;
      const dg = p && bd ? `${dk}: own ${pc(own)}, vs best ${pc(val(c, p, dr, q, FX0) / bd - 1)}` : `${dk} n/a (herb pot)`;
      return `${q}: ${g.k} ${RN[g.r]} ${pc(g.g)} [${dg}]`;
    });
    const ts = { ...c, shadow: 1 }; const tb = bestOn(ts, 0, 'none', FX0).v, tt = bestOn(ts, 0, 'Thrifty', FX0);
    console.log(`${c.label}: ${cells.join(' · ')} · Thrifty if water were short every day: ${tt.k} ${pc(tt.v / tb - 1)}`);
  }

  console.log('\n## Sensitivity: personality effect sizes x0.8 / x1.2 (planner, quarter of plots, d60)');
  for (const [i, cs] of all.entries()) {
    const c = cs[1], prof = PROFILES[i], A = acts(prof.perDay, prof.taper, 60, 67), F = Math.max(1, Math.round(c.n / 4));
    const out = [0.8, 1, 1.2].map((k) => { const fx = scaleFx(k); const e = evalCtx(withEager(c, A, fx.eager), F, fx, 4242); return `x${k}: plan ${pc(e.plan)} / rnd ${pc(e.rnd)}`; });
    console.log(`${c.label}: ${out.join(' · ')}`);
  }
  console.error(`done in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
