// #56 plot ladder: one smooth climb for plots 2–12. Today's ladder vs the designer's proposal vs a 2m/5m variant.
// Source: design/proposals/2026-12-10-care-and-plots.md, "Simulator run for #56". Report: design/sim/2026-12-10-plot-ladder.md
// Run: npx tsx tools/progression/plot-ladder.ts      (~1 min; PL_SEEDS=5 by default; PL_IDLE_S=60: how long a player
//      lingers for something about to finish; PL_IDLE_S=180 is the "waits for a 3-minute build" sensitivity)
//
// The BUILT game through src/game/ with the built tutorial (D62/D64), via midgame-coins.ts's `play` (crops, water,
// builds, hive, research, the pumpkin friend; D52 pots modelled there). Only PLOT_UNLOCKS changes, in this process.
// Days 0–7 (the 8th day is simulated so day 7 is complete). Clock: t = 0 is 07:00 on day 0; sleep 23:00–07:00.
// Assumptions (P1..) are listed in the report.

export {}; // a module, for top-level await
process.env.MC_DAYS ??= '8';
process.env.MC_IDLE_MS ??= String(Number(process.env.PL_IDLE_S ?? 60) * 1000);
const M = await import('./midgame-coins');
const { HIVE, HOUR, PLOT_UNLOCKS, RESEARCH, WELL_LEVELS } = await import('../../src/game/content');
const { tutorialDone } = await import('../../src/game/tutorial');
const { nextPlotHeld } = await import('../../src/game/plotUnlocks');
const { hasResearched } = await import('../../src/game/research');
const { waterAt } = await import('../../src/game/well');
type GameState = import('../../src/game/state').GameState;
type Policy = import('./midgame-coins').Policy;
type Prof = import('./midgame-coins').Prof;

const S = 1000, MIN = 60 * S, D = 24 * HOUR;
const NSEEDS = Number(process.env.PL_SEEDS ?? 5);

// ---------------------------------------------------------------- ladders (plots 2–12)
const TODAY = { ms: PLOT_UNLOCKS.map((p) => p.buildMs), cost: PLOT_UNLOCKS.map((p) => p.cost) };
const PROP_MS = [10 * S, 1 * MIN, 3 * MIN, 10 * MIN, 30 * MIN, 1 * HOUR, 2 * HOUR, 4 * HOUR, 8 * HOUR, 12 * HOUR, 16 * HOUR];
const PROP_COST = [10, 25, 45, 70, 110, 180, 300, 500, 800, 1200, 1800];
const LADDERS = [
  { id: 'today', ...TODAY },
  { id: 'proposal', ms: PROP_MS, cost: PROP_COST },
  { id: 'variant', ms: PROP_MS.map((m, i) => (i === 1 ? 2 * MIN : i === 2 ? 5 * MIN : m)), cost: PROP_COST },
  // price probe (the proposal: "if (2) fails only on coins, try prices before times"): plot 5 at 55, under the Wells' 60
  { id: 'probe-p5-55', ms: PROP_MS, cost: PROP_COST.map((c, i) => (i === 3 ? 55 : c)) },
];
const prices = (l: (typeof LADDERS)[number]) => ({ ...M.BASE, plots: l.cost, plotMs: l.ms });

// ---------------------------------------------------------------- profiles × policies
const every = (gapMin: number) => Array.from({ length: Math.floor((16 * 60) / gapMin) + 1 }, (_, i) => (i * gapMin) / 60);
const P5: Prof = { name: '5-min', times: every(5), jitterMin: 0, firstTutorial: true };
const PH: Prof = { name: 'hourly', times: every(60), firstTutorial: true };
const PC: Prof = { name: 'daily', times: [0, 13], firstTutorial: true }; // casual: 07:00 and 20:00
const RUNS: { id: string; prof: Prof; pol: Policy }[] = [
  { id: '5-min', prof: P5, pol: 'cheapest' },
  { id: 'hourly', prof: PH, pol: 'cheapest' },
  { id: 'daily', prof: PC, pol: 'cheapest' },
  { id: 'plots-first', prof: PH, pol: 'plotsFirst' },
  // the second policy for the 10-minute choice: the hive is one more cheapest-first buy
  { id: '5-min/cheapestAll', prof: P5, pol: 'cheapestAll' },
  { id: 'hourly/cheapestAll', prof: PH, pol: 'cheapestAll' },
  { id: 'daily/cheapestAll', prof: PC, pol: 'cheapestAll' },
];

// ---------------------------------------------------------------- one run, observed
type Reason = 'tutorial' | 'soil2' | 'builder' | 'both' | 'coins' | 'other';
interface Obs { now: number; visit: number; ev: 'arrive' | 'act' | 'leave'; coins: number; water: number; free: number; growing: number; owned: number; building: boolean; next: number; held: boolean; gated: boolean; hiveOpen: boolean; wellLv: number; wellUp: boolean; hiveStart: number | null; soil2Start: number | null; tut: boolean }
function once(l: (typeof LADDERS)[number], prof: Prof, pol: Policy, seed: number) {
  const obs: Obs[] = [];
  let hiveStart: number | null = null, soil2Start: number | null = null;
  const run = M.play(prices(l), prof, pol, seed, (s: GameState, now, visit, ev) => {
    if (hiveStart === null && s.hive.buildStartedAt !== null) hiveStart = s.hive.buildStartedAt;
    if (soil2Start === null && s.research.current?.id === 'soil2') soil2Start = s.research.current.startedAt;
    const owned = s.owned.filter(Boolean).length, next = owned + (s.plotBuild ? 1 : 0) - 1;
    obs.push({
      now, visit, ev, coins: s.coins, water: waterAt(s, now).amount, free: s.plots.filter((p, i) => p === null && s.owned[i]).length,
      growing: s.plots.filter((p) => p && !p.friend).length, owned, building: false, next, held: nextPlotHeld(s),
      gated: !hasResearched(s, 'soil2') && owned + (s.plotBuild ? 1 : 0) >= 6, hiveOpen: s.hive.unlocked && !s.hive.built && s.hive.buildStartedAt === null,
      wellLv: s.well.level, wellUp: s.well.upgradeStartedAt !== null, hiveStart, soil2Start, tut: tutorialDone(s),
    });
  });
  const busyAt = (t: number) => run.builder.some((j) => t >= j.t && t < j.t + j.ms);
  for (const o of obs) o.building = busyAt(o.now);
  const plotBuys = run.buys.filter((b) => b.sink === 'plot').map((b, i) => ({ n: i + 2, t: b.t, done: b.t + l.ms[i] }));
  const wellBuys = run.buys.filter((b) => b.sink === 'well').map((b, i) => ({ lv: i + 1, t: b.t, done: b.t + WELL_LEVELS[i + 1].buildMs }));
  const visits = run.visits.map((v, k) => ({ a: v.t, b: run.loop[k].t }));
  const sessionOf = (t: number) => { let k = visits.findIndex((v) => t >= v.a && t <= v.b + 1); if (k < 0) k = visits.findIndex((v) => v.a > t) - 1; return k + 1; };
  // waits: each leave's reason holds until the next leave (or the buy)
  const leaves = obs.filter((o) => o.ev === 'leave');
  const waits: Record<number, Partial<Record<Reason, number>>> = {};
  leaves.forEach((o, i) => {
    if (o.next >= 11) return;
    const n = o.next + 2, end = Math.min(leaves[i + 1]?.now ?? 8 * D, plotBuys.find((b) => b.n === n)?.t ?? Infinity);
    if (end <= o.now) return;
    const price = l.cost[o.next];
    const r: Reason = o.held ? 'tutorial' : o.gated ? 'soil2' : o.building && o.coins < price ? 'both' : o.building ? 'builder' : o.coins < price ? 'coins' : 'other';
    (waits[n] ??= {})[r] = (waits[n][r] ?? 0) + (end - o.now);
  });
  const acts = obs.filter((o) => o.ev === 'act').map((o) => o.now);
  const notice = plotBuys.map((b) => ({
    present: visits.reduce((m, v) => m + Math.max(0, Math.min(v.b, b.done) - Math.max(v.a, b.t)), 0),
    acted: acts.some((t) => t > b.t + 2 * S && t < b.done),
    seen: visits.some((v) => b.done >= v.a && b.done <= v.b),
  }));
  const hiveDone = hiveStart !== null ? (hiveStart as number) + HIVE.buildMs : Infinity;
  const soil2Done = soil2Start !== null ? (soil2Start as number) + RESEARCH.soil2.durationMs : Infinity;
  const plot5 = plotBuys.find((b) => b.n === 5)?.t ?? Infinity, well2 = wellBuys.find((w) => w.lv === 2)?.t ?? Infinity;
  const tenFirst = ([['plot 5', plot5], ['hive', hiveStart ?? Infinity], ['Well 2', well2]] as [string, number][]).sort((a, b) => a[1] - b[1]);
  const firstTen = tenFirst[0][1];
  // the 10-minute choice: most of {plot 5, hive, Well 2} open, affordable and builder free at once, before the first is bought
  const choice = Math.max(0, ...obs.filter((o) => o.now <= firstTen && !o.building).map((o) =>
    +(o.next === 3 && !o.held && o.coins >= l.cost[3]) + +(o.hiveOpen && o.coins >= HIVE.cost) + +(o.wellLv === 1 && !o.wellUp && o.coins >= WELL_LEVELS[2].cost)));
  const idle = (a: number, b: number) => (b <= a ? NaN : 1 - run.builder.reduce((m, j) => m + Math.max(0, Math.min(j.t + j.ms, b) - Math.max(j.t, a)), 0) / (b - a));
  const s1 = leaves[0];
  const ownedAt = (t: number) => 1 + plotBuys.filter((b) => b.done <= t).length;
  return {
    tutEnd: obs.find((o) => o.tut)?.now ?? Infinity, s1End: visits[0].b, plotBuys, wellBuys, waits, notice, hiveDone, soil2Done, tenFirst: tenFirst.map((x) => x[0]), choice,
    idleS1: idle(visits[0].a, visits[1].a), idleS2: idle(visits[1].a, visits[2].a), idleD: [idle(0, D), idle(2 * D, 3 * D), idle(6 * D, 7 * D)],
    d9: { water: s1.water, coins: s1.coins, free: s1.free, growing: s1.growing, building: s1.building },
    owned: [ownedAt(D), ownedAt(3 * D), ownedAt(7 * D)], sessionOf, visits,
  };
}
type One = ReturnType<typeof once>;

// ---------------------------------------------------------------- print
const med = (xs: number[]) => { const a = [...xs].sort((x, y) => x - y); return a[Math.floor((a.length - 1) / 2)]; };
const clock = (t: number) => {
  if (!Number.isFinite(t)) return '—';
  if (t < 2 * HOUR) return `${Math.floor(t / MIN)}:${String(Math.floor((t % MIN) / S)).padStart(2, '0')}`;
  const d = Math.floor((t + 7 * HOUR) / D), m = Math.floor(((t + 7 * HOUR) % D) / MIN);
  return `d${d} ${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
const sec = (ms: number) => (ms < MIN ? `${Math.round(ms / S)}s` : hrs(ms));
const hrs = (ms: number) => (ms < HOUR ? `${Math.round(ms / MIN)}m` : `${(ms / HOUR).toFixed(1)}h`);
const pc = (x: number) => (Number.isFinite(x) ? `${Math.round(100 * x)}%` : '—');
const seeds = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const all: Record<string, One[]> = {};
const ONLY = process.env.PL_LADDER; // one ladder by id
const RUN_L = LADDERS.filter((l) => !ONLY || l.id === ONLY);
for (const l of RUN_L) for (const r of RUNS) all[`${l.id}|${r.id}`] = seeds.map((sd) => once(l, r.prof, r.pol, sd));

for (const l of RUN_L) {
  console.log(`\n================ ladder: ${l.id} (${l.ms.map(hrs).join(' ')} | ${l.cost.join(' ')})`);
  for (const r of RUNS) {
    const R = all[`${l.id}|${r.id}`], x = R[0]; // medians over seeds unless marked
    console.log(`\n-- ${r.id} (${r.pol}) · tutorial ends ${clock(med(R.map((y) => y.tutEnd)))} · session 1 ends ${clock(med(R.map((y) => y.s1End)))}`);
    console.log('plot | bought (session) | done | waited (h): tutorial/soil2/builder/both/coins/other | present while building · acted · saw it finish');
    for (let n = 2; n <= 12; n++) {
      const B = R.map((y) => y.plotBuys.find((p) => p.n === n));
      const got = B.filter(Boolean).length;
      const tb = med(B.map((b) => b?.t ?? Infinity)), td = med(B.map((b) => b?.done ?? Infinity));
      const ses = med(R.map((y, i) => (B[i] ? y.sessionOf(B[i]!.t) : Infinity)));
      const w = (k: Reason) => R.reduce((m, y) => m + (y.waits[n]?.[k] ?? 0), 0) / R.length;
      const N = R.flatMap((y) => (y.notice[n - 2] ? [y.notice[n - 2]] : []));
      const yes = (f: (x: (typeof N)[number]) => boolean) => `${N.filter(f).length}/${N.length}`;
      console.log(`${String(n).padStart(2)} | ${clock(tb)} (s${Number.isFinite(ses) ? ses : '—'}${got < R.length ? `, ${got}/${R.length} seeds` : ''}) | ${clock(td)} | ${(['tutorial', 'soil2', 'builder', 'both', 'coins', 'other'] as Reason[]).map((k) => (w(k) > 30 * S ? hrs(w(k)) : '·')).join('/')} | ${N.length ? `${sec(med(N.map((x) => x.present)))} · ${yes((x) => x.acted)} · ${yes((x) => x.seen)}` : ''}`);
    }
    const wl = (lv: number) => clock(med(R.map((y) => y.wellBuys.find((w) => w.lv === lv)?.done ?? Infinity)));
    console.log(`hive ${clock(med(R.map((y) => y.hiveDone)))} · wells 1–4 ${[1, 2, 3, 4].map(wl).join(' / ')} · soil 2 ${clock(med(R.map((y) => y.soil2Done)))}`);
    const firsts: Record<string, number> = {}; R.forEach((y) => (firsts[y.tenFirst.join('>')] = (firsts[y.tenFirst.join('>')] ?? 0) + 1));
    console.log(`10-min order ${Object.entries(firsts).map(([k, v]) => `${k} ×${v}`).join(', ')} · most affordable at once ${med(R.map((y) => y.choice))}`);
    console.log(`builder idle: s1 ${pc(med(R.map((y) => y.idleS1)))} · s2 ${pc(med(R.map((y) => y.idleS2)))} · day1 ${pc(med(R.map((y) => y.idleD[0])))} · day3 ${pc(med(R.map((y) => y.idleD[1])))} · day7 ${pc(med(R.map((y) => y.idleD[2])))}`);
    console.log(`D9 at session 1's end (seed 1): 💧 ${x.d9.water} · 🪙 ${x.d9.coins} · free plots ${x.d9.free} · growing ${x.d9.growing} · builder busy ${x.d9.building ? 'y' : 'n'}`);
    console.log(`plots owned d1/d3/d7: ${[0, 1, 2].map((i) => med(R.map((y) => y.owned[i]))).join(' / ')}`);
  }
}
