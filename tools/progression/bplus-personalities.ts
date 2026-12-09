// B+ round 14: personality numbers on the layout sim (variants V0..V5 from the designer's table).
// Question: with the designer's number-only fixes (round 14), is any personality still a solved pick, does a planned
// garden still beat an all-crop one (whole stay and while Grown), and does the casual "target from ~12 plots" line hold?
// Reproduce: npx tsx tools/progression/bplus-personalities.ts   (report: design/sim/2026-12-09-bplus-personalities.md)
// Optional: pass variant ids to run a subset, e.g. `npx tsx tools/progression/bplus-personalities.ts V4 V5`.
// Sources: design/proposals/2026-12-09-plant-friends-bplus.md (Round 14 table "Sim variants to run"; stage table: Friend
// days 0-7, Grown 7-21 for pumpkin; gifts 6 + 1 per petal). Layout model, D29 context and earlier assumptions (L1..L11):
// ./bplus-layout.ts. New assumptions are marked P1.. here and in the report. Deterministic (seeded draws).

import { PROFILES } from './bplus';
import {
  FX0, PERS, allCrops, bestOn, contexts, d29, garden, planner, rng, shuffle, withEager,
  type Ctx, type Fx, type Pers, type Route,
} from './bplus-layout';

// ---------------------------------------------------------------- variants (round 14 table, exact numbers)
const V = (o: Partial<Fx>): Fx => ({ ...FX0, ...o });
export const V4: Fx = V({ generous: 1.1, sweet: 1.3, curious: 1.3, thrifty: 1, thriftyCoin: 1.3, eager: 0.8 }); // T1 replaces the water job
export const scale = (f: Fx, k: number): Fx => ({
  ...f, eager: 1 - (1 - f.eager) * k, generous: 1 + (f.generous - 1) * k, sweet: 1 + (f.sweet - 1) * k, curious: 1 + (f.curious - 1) * k,
  thriftyCoin: 1 + ((f.thriftyCoin ?? 1) - 1) * k,
});
const VARIANTS: [string, Fx][] = [
  ['V0', FX0],
  ['V1', V({ generous: 1.1, sweet: 1.3, curious: 1.3 })],
  ['V1b', V({ generous: 1.15, sweet: 1.25, curious: 1.25 })],
  ['V2', V({ generous: 1.25, genCoinsOnly: true })],
  ['V3', V({ generous: 1.1, sweet: 1.3, curious: 1.3, thrifty: 0.5 })],
  ['V4', V4],
  ['V4a', { ...V4, eager: 0.75 }],
  ['V4b', { ...V4, eager: 0.85 }],
  ['V5', { ...V4, base: 7 }],
  ['V4x0.8', scale(V4, 0.8)],
  ['V4x1.2', scale(V4, 1.2)],
];
const GROWN = 2 / 3; // P1: Grown is the last 2/3 of a friend's stay (pumpkin: Friend d0-7, Grown d7-21); no influence before
const DRAWS = 24;
const pc = (x: number) => `${x >= 0 ? '+' : ''}${Math.round(100 * x)}%`;
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const quarter = (n: number) => Math.max(1, Math.round(n / 4));
const NONE = (k: number) => Array<Pers>(k).fill('none');

/** P2: the planner's pick. Friends placed one at a time; each time the planner may choose ANY of the six personalities
 * and any free spot (crops re-matched), taking the best garden. Ties split the credit. Returns credit per personality. */
export function picks(c: Ctx, F: number, fx: Fx): Map<string, number> {
  const S: number[] = [], ps: Pers[] = [], credit = new Map<string, number>(PERS.map((q) => [q, 0]));
  for (let k = 0; k < F; k++) {
    const best = new Map<string, { v: number; j: number }>();
    for (const q of PERS) for (let j = 0; j < c.n; j++) if (!S.includes(j)) {
      const v = garden(c, [...S, j], [...ps, q], true, fx);
      if (!best.has(q) || v > best.get(q)!.v + 1e-9) best.set(q, { v, j });
    }
    const top = Math.max(...[...best.values()].map((x) => x.v));
    const win = PERS.filter((q) => best.get(q)!.v >= top - 1e-6 * Math.abs(top));
    for (const q of win) credit.set(q, credit.get(q)! + 1 / win.length);
    S.push(best.get(win[0])!.j); ps.push(win[0]);
  }
  return credit;
}
/** Best personality for one plot on each route (single touched plot, crop picked): "is each top on some crop family?" */
const routeTops = (c: Ctx, fx: Fx) => ([0, 1, 2] as Route[]).filter((r) => c.counts[r] > 0).map((r) => {
  const b = bestOn(c, r, 'none', fx).v; const xs = PERS.map((q) => ({ q, g: bestOn(c, r, q, fx).v / b - 1 })).sort((a, z) => z.g - a.g);
  return `${['🪙', '🍯', '📖'][r]} ${xs[0].g > 1e-9 ? xs.filter((x) => x.g >= xs[0].g - 1e-9).map((x) => x.q).join('=') : '-'} ${pc(xs[0].g)}`;
});

export function evalCtx(c0: Ctx, fx: Fx, gShare = GROWN, withPicks = true) {
  const c = withEager(c0, c0.A, fx.eager), F = quarter(c.n), seed = 1000 + c.n * 10 + F;
  const base = allCrops(c, fx), R0 = rng(seed); const D = Array.from({ length: DRAWS }, () => Array.from({ length: F }, () => PERS[Math.floor(R0() * PERS.length)] as Pers));
  const grown: number[] = [], whole: number[] = [];
  D.forEach((ps, k) => {
    const p = planner(c, ps, fx, seed * 31 + k); const pre = garden(c, p.S, NONE(F), true, fx);
    grown.push(p.v / base - 1); whole.push((gShare * p.v + (1 - gShare) * pre) / base - 1);
  });
  const R = rng(seed + 99);
  const rndM = avg(D.map((ps) => avg(Array.from({ length: 4 }, () => garden(c, shuffle([...Array(c.n).keys()], R).slice(0, F), ps, true, fx))))) / base - 1;
  const eg = Math.max(...([0, 1, 2] as Route[]).filter((r) => c.counts[r] > 0).map((r) => bestOn(c, r, 'Eager', fx).v / bestOn(c, r, 'none', fx).v - 1));
  return { c, F, grown: avg(grown), gMin: Math.min(...grown), gMax: Math.max(...grown), whole: avg(whole), rndM, pk: withPicks ? picks(c, F, fx) : new Map<string, number>(), tops: routeTops(c, fx), eg };
}

if (process.argv[1]?.endsWith('bplus-personalities.ts')) main();
function main() {
  const t0 = Date.now(), want = process.argv.slice(2);
  const bases = PROFILES.map((_, i) => d29(i));
  const all = PROFILES.map((_, i) => contexts(i, [30, 60, 120], bases[i]));
  // casual by garden size: the day the casual planner's garden first reaches 6/9/12/15/18 plots
  const sizeDays = [6, 9, 12, 15, 18].map((n) => bases[0].plots.findIndex((x) => x >= n));
  const casualBySize = contexts(0, sizeDays, bases[0]);

  console.log('## Water days 1-21 (V3 question): days the well spilled <5% of its daily flow · check-ins short of water');
  bases.forEach((b, i) => {
    const D = b.r.daily.slice(1, 22), short = D.map((x, k) => (x.spilled < 0.05 * x.wellRate * 24 ? k + 1 : 0)).filter(Boolean);
    console.log(`${PROFILES[i].name}: ${short.length ? 'd' + short.join(', d') : 'none'} · short check-ins ${D.reduce((s, x) => s + x.waterShortVisits, 0)} · min spill ${Math.round(100 * Math.min(...D.map((x) => x.spilled / (x.wellRate * 24))))}% of flow`);
  });

  for (const [id, fx] of VARIANTS) {
    if (want.length && !want.includes(id)) continue;
    console.log(`\n## ${id}: Gen x${fx.generous}${fx.genCoinsOnly ? ' 🪙 only' : ''} · Sweet x${fx.sweet} · Curious x${fx.curious} · Thrifty ${fx.thriftyCoin ? `🪙 x${+fx.thriftyCoin.toFixed(2)}` : `water x${fx.thrifty}`} · Eager x${+fx.eager.toFixed(2)} · base ${fx.base ?? 6}`);
    console.log('| ctx | plots | friends | planner whole stay | planner Grown (min..max) | random spots, matched | Eager best plot | picks (share) | best per route |');
    console.log('|---|---|---|---|---|---|---|---|---|');
    const pooled = PROFILES.map(() => new Map<string, number>(PERS.map((q) => [q, 0])));
    const row = (e: ReturnType<typeof evalCtx>) => {
      const tot = [...e.pk.values()].reduce((a, b) => a + b, 0);
      const sh = [...e.pk].filter(([, x]) => x > 0).sort((a, b) => b[1] - a[1]).map(([q, x]) => `${q} ${Math.round((100 * x) / tot)}`).join(' ');
      console.log(`| ${e.c.label} | ${e.c.n} | ${e.F} | ${pc(e.whole)} | ${pc(e.grown)} (${pc(e.gMin)}..${pc(e.gMax)}) | ${pc(e.rndM)} | ${pc(e.eg)} | ${sh} | ${e.tops.join(' · ')} |`);
    };
    all.forEach((cs, i) => cs.forEach((c) => { const e = evalCtx(c, fx); row(e); for (const [q, x] of e.pk) pooled[i].set(q, pooled[i].get(q)! + x); }));
    console.log('pick share pooled over d30/60/120: ' + pooled.map((m, i) => {
      const tot = [...m.values()].reduce((a, b) => a + b, 0); const xs = [...m].sort((a, b) => b[1] - a[1]);
      return `${PROFILES[i].name.split(' ')[0]} ${xs.filter(([, x]) => x > 0).map(([q, x]) => `${q} ${Math.round((100 * x) / tot)}%`).join(' ')}${xs[0][1] / tot > 0.4 ? ' **SOLVED>40%**' : ''}`;
    }).join(' | '));
    if (['V0', 'V4', 'V5', 'V1'].includes(id)) { console.log('casual by garden size:'); casualBySize.forEach((c) => row(evalCtx(c, fx))); }
    if (id === 'V3') { // Thrifty's water job if the water-short share of days 1-21 applied (active is the only profile with any)
      bases.forEach((b, i) => {
        const D = b.r.daily.slice(1, 22), sh = D.filter((x) => x.spilled < 0.05 * x.wellRate * 24).length / D.length;
        const c = { ...all[i][0], shadow: sh }; const g = bestOn(c, 0, 'Thrifty', fx).v / bestOn(c, 0, 'none', fx).v - 1;
        const c1 = { ...all[i][0], shadow: 1 }; const g1 = bestOn(c1, 0, 'Thrifty', fx).v / bestOn(c1, 0, 'none', fx).v - 1;
        console.log(`Thrifty water x0.5, ${PROFILES[i].name}: short ${Math.round(100 * sh)}% of d1-21 → ${pc(g)} on a coin plot (if short every day: ${pc(g1)})`);
      });
    }
  }
  if (!want.length || want.includes('sweep')) sweep(all);
  console.error(`done in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}

/** Designer's fallback (round 14 "Pass"): specialist sizes x1.25-1.40 on V4, before any rule. Picks on all contexts;
 * planner payoff (Grown / whole stay) at d60 only, to keep runtime short. `npx tsx ... sweep` */
function sweep(all: Ctx[][]) {
  console.log('\n## Specialist-size sweep on V4 (Generous x1.1, Eager x0.8, base 6): pooled pick share per profile · d60 planner whole/Grown');
  console.log('route plot shares (coins/honey/notes) d30/60/120: ' + all.map((cs) => cs.map((c) => c.counts.map((x) => Math.round(100 * x)).join('/')).join(' ')).join(' | '));
  for (const cur of [1.15, 1.2, 1.25, 1.3]) for (const sw of [1.3, 1.4]) {
    const fx: Fx = { ...V4, curious: cur, sweet: sw, thriftyCoin: sw };
    const parts = all.map((cs) => {
      const m = new Map<string, number>(PERS.map((q) => [q, 0]));
      for (const c0 of cs) { const c = withEager(c0, c0.A, fx.eager); for (const [q, x] of picks(c, quarter(c.n), fx)) m.set(q, m.get(q)! + x); }
      const tot = [...m.values()].reduce((a, b) => a + b, 0), xs = [...m].filter(([, x]) => x > 0).sort((a, b) => b[1] - a[1]);
      const c = withEager(cs[1], cs[1].A, fx.eager), F = quarter(c.n), base = allCrops(c, fx), R0 = rng(1000 + c.n * 10 + F);
      const D = Array.from({ length: DRAWS }, () => Array.from({ length: F }, () => PERS[Math.floor(R0() * PERS.length)] as Pers));
      const g: number[] = [], w: number[] = [];
      D.forEach((ps, k) => { const p = planner(c, ps, fx, (1000 + c.n * 10 + F) * 31 + k); const pre = garden(c, p.S, NONE(F), true, fx); g.push(p.v / base - 1); w.push((GROWN * p.v + (1 - GROWN) * pre) / base - 1); });
      return `${xs.map(([q, x]) => `${q[0]}${q[1]} ${Math.round((100 * x) / tot)}`).join(' ')}${xs[0][1] / tot > 0.4 ? '*' : ''} · ${pc(avg(w))}/${pc(avg(g))}`;
    });
    console.log(`Curious x${cur} · Sweet=Thrifty x${sw}: casual ${parts[0]} | regular ${parts[1]} | active ${parts[2]}`);
  }
}
