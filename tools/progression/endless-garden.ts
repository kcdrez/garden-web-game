// D135 / #12 endless garden: the designer's option A (the plot ladder keeps going past plot 12), days 0–90.
// Source: design/proposals/2026-12-10-endless-garden.md ("What the simulator should test" 1, 2, 3, 5; 4 skipped).
// Report: design/sim/2026-12-10-endless-garden.md
// Run: npx tsx tools/progression/endless-garden.ts      (EG_SEEDS=4 by default; EG_DAYS=90; EG_LADDER=x1.5 for one ladder)
//
// The BUILT game through src/game/ via midgame-coins.ts's `play` (crops, water, builds, hive, research, the friend,
// D52 pots modelled there), with D80's coins on top (trees 2,400 / 6,000 / 10,000 / 12,000; Soil 5 / Water 5 / Herbs 3
// at 28,000 🪙 each) and the built D99 ladder for plots 2–12. In this process only, the grid grows to 40 tiles
// (still 4 wide: new rows below, left half area 0, right half behind 🌱 Soil 2 as today) and PLOT_UNLOCKS gets plots 13–40.
// Pots stay on the first 12 tiles (corners.ts reads the grid size at import). The Well stops at level 12 as built.
// Assumptions E1.. are listed in the report.

export {};
process.env.MC_DAYS ??= String(Number(process.env.EG_DAYS ?? 90) + 1);
const M = await import('./midgame-coins');
const { GARDEN, HOUR, PLANTS, PLANT_IDS, PLOT_UNLOCKS, WELL_LEVELS } = await import('../../src/game/content');
const { seedUnlocked } = await import('../../src/game/seeds');
type GameState = import('../../src/game/state').GameState;
type Policy = import('./midgame-coins').Policy;
type Prices = import('./midgame-coins').Prices;
type Run = import('./midgame-coins').Run;

const D = 24 * HOUR, DAYS = Number(process.env.EG_DAYS ?? 90), NSEEDS = Number(process.env.EG_SEEDS ?? 4);
const TODAY_PLOTS = PLOT_UNLOCKS.map((p) => ({ ...p })); // plots 2–12 (D99)
const MAX_PLOT = 40;

// ---------------------------------------------------------------- ladders
/** E1: plot n (13+) costs 1,800 × m^(n−12), rounded to 100 (< 10k), 500 (< 100k) or 5,000. Times 24 h, 30 h, then 36 h (cap). */
const round = (x: number) => { const s = x < 10_000 ? 100 : x < 100_000 ? 500 : 5000; return Math.round(x / s) * s; };
function ladder(m: number | null) {
  const cost = TODAY_PLOTS.map((p) => p.cost), ms = TODAY_PLOTS.map((p) => p.buildMs);
  if (m !== null) for (let n = 13; n <= MAX_PLOT; n++) { cost.push(round(1800 * m ** (n - 12))); ms.push((n === 13 ? 24 : n === 14 ? 30 : 36) * HOUR); }
  return { cost, ms };
}
const LADDERS = [
  { id: 'today', m: null },
  { id: 'x1.3', m: 1.3 },
  { id: 'x1.5', m: 1.5 },
  { id: 'x2', m: 2 },
].filter((l) => !process.env.EG_LADDER || l.id === process.env.EG_LADDER);

/** D80 as set by KC: trees at k2, the three late studies at 28,000 🪙 (midgame-coins's BASE otherwise: built Wells, D99 plots). */
function prices(l: (typeof LADDERS)[number]): Prices {
  const { cost, ms } = ladder(l.m);
  return { ...M.BASE, plots: cost, plotMs: ms, pots: [...M.BASE.pots], well: [...M.BASE.well],
    fruit: { ...M.BASE.fruit, grapes: 2400, cherry: 6000, apple: 10000, lemon: 12000 },
    study: { soil5: 28000, water5: 28000, herbs3: 28000 } };
}
/** Grow the grid and the plot table in this process (play() then writes the prices into it). */
function grid(l: (typeof LADDERS)[number]) {
  const n = l.m === null ? 11 : MAX_PLOT - 1;
  PLOT_UNLOCKS.length = 0;
  for (let i = 0; i < n; i++) PLOT_UNLOCKS.push({ cost: 0, buildMs: 0 });
  (GARDEN as { size: number }).size = l.m === null ? 12 : MAX_PLOT;
}

// ---------------------------------------------------------------- one run, observed
interface Leave { t: number; taps: number; free: number; owned: number; water: number; minWater: number; long: number; growing: number; growH: number }
function once(l: (typeof LADDERS)[number], prof: import('./midgame-coins').Prof, pol: Policy, seed: number) {
  grid(l);
  const leaves: Leave[] = [];
  let taps = 0;
  const run: Run = M.play(prices(l), prof, pol, seed, (s: GameState, now, _v, ev) => {
    if (ev === 'arrive') taps = 0;
    else if (ev === 'act') taps++;
    else {
      const crops = s.plots.filter((p) => p && !p.friend && PLANTS[p.plant].kind !== 'fruit');
      const unlocked = PLANT_IDS.filter((id) => seedUnlocked(s, id) && PLANTS[id].kind !== 'fruit' && PLANTS[id].kind !== 'herb');
      leaves.push({
        t: now, taps, free: s.plots.filter((p, i) => p === null && s.owned[i]).length, owned: s.owned.filter(Boolean).length,
        water: waterAmt(s, now), minWater: Math.min(...unlocked.map((id) => PLANTS[id].waterCost)),
        long: crops.filter((p) => PLANTS[p!.plant].growMs >= 2 * HOUR).length, growing: crops.length,
        growH: crops.reduce((a, p) => a + PLANTS[p!.plant].growMs / HOUR, 0),
      });
    }
  });
  grid(LADDERS[0]); // leave the tables as built
  return { run, leaves };
}
const { waterAt } = await import('../../src/game/well');
const waterAmt = (s: GameState, now: number) => waterAt(s, now).amount;
type One = ReturnType<typeof once>;

// ---------------------------------------------------------------- measures
const med = (xs: number[]) => { const a = xs.filter(Number.isFinite).sort((x, y) => x - y); return a.length < xs.length / 2 ? Infinity : a[Math.floor((a.length - 1) / 2)]; };
const mean = (xs: number[]) => { const a = xs.filter(Number.isFinite); return a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN; };
const pc = (x: number) => (Number.isFinite(x) ? `${Math.round(100 * x)}%` : '—');
const dy = (t: number) => (Number.isFinite(t) ? (t / D).toFixed(1) : '—');
const k = (c: number) => (c >= 1000 ? `${Math.round(c / 1000)}k` : String(Math.round(c)));
const plotBuys = (r: Run) => r.buys.filter((b) => b.sink === 'plot').map((b, i) => ({ n: i + 2, t: b.t, price: b.price }));
const coinsAt = (r: Run, t: number) => ([...r.loop].reverse().find((x) => x.t <= t) ?? { coins: 0 }).coins;
const win = <T extends { t: number }>(xs: T[], a: number, b: number) => xs.filter((x) => x.t >= a * D && x.t < b * D);
/** midgame-coins's choice: ≥ 2 buys open and the purse can't cover them all (strict: and covers at least one). */
const choice = (r: Run, a: number, b: number, strict = false) => { const v = win(r.visits, a, b); return v.filter((x) => x.n >= 2 && x.purse < x.sum && (!strict || x.purse >= x.min)).length / v.length; };
/** Mean gap in days between plot purchases that fall in days a–b (needs 2+). */
const gap = (r: Run, a: number, b: number) => { const t = win(plotBuys(r), a, b).map((x) => x.t); return t.length >= 2 ? (t[t.length - 1] - t[0]) / (t.length - 1) / D : t.length === 1 ? NaN : Infinity; };
/** E4: a plot sits empty for water = owned, empty after the visit, and the Well can't pay for the cheapest crop. */
const emptyWater = (o: One, a: number, b: number) => mean(win(o.leaves, a, b).map((x) => (x.free > 0 && x.water < x.minWater ? x.free / x.owned : 0)));
const emptyAll = (o: One, a: number, b: number) => mean(win(o.leaves, a, b).map((x) => x.free / x.owned));
/** Builder jobs d14–90 in order: how often the job's kind switches between plot and Well (D53 "alternate"). */
const builderSeq = (r: Run, a: number, b: number) => win(r.buys, a, b).filter((x) => x.sink === 'plot' || x.sink === 'well').map((x) => x.sink[0]).join('');
const switches = (s: string) => [...s].filter((c, i) => i > 0 && c !== s[i - 1]).length;
/** Q5: the big buys (≥ 2,000 🪙) d14–90 as a letter sequence: P plot, S study, W well, T tree. */
const bigSeq = (r: Run) => win(r.buys, 14, DAYS).filter((x) => x.price >= 2000).map((x) => ({ plot: 'P', study: 'S', well: 'W', tree: 'T', pot: 'o', hive: 'h' })[x.sink]).join('');

// ---------------------------------------------------------------- run
const t0 = Date.now();
const POLS: Policy[] = ['cheapest', 'plotsFirst'];
const seeds = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const all: Record<string, One[]> = {};
for (const l of LADDERS) for (const p of M.PROFS) for (const pol of POLS) all[`${l.id}|${p.name}|${pol}`] = seeds.map((sd) => once(l, p, pol, sd));
console.log(`(${NSEEDS} seeds, days 0–${DAYS}, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
console.log(`Well 12 caps at ${WELL_LEVELS[12].capacity} 💧`);

for (const pol of POLS) {
  console.log(`\n================ policy: ${pol}`);
  console.log('\n### Q1 plots 13–30: day bought (median over seeds; — = not by day ' + DAYS + ')');
  const NS = [12, 13, 14, 15, 16, 18, 20, 22, 24, 26, 28, 30];
  console.log(`| ladder · profile | ${NS.join(' | ')} | plots d35/60/90 |`);
  for (const l of LADDERS) for (const p of M.PROFS) {
    const R = all[`${l.id}|${p.name}|${pol}`];
    const owned = (t: number) => med(R.map((o) => 1 + plotBuys(o.run).filter((b) => b.t <= t).length));
    console.log(`| ${l.id} · ${p.name} | ${NS.map((n) => dy(med(R.map((o) => plotBuys(o.run).find((b) => b.n === n)?.t ?? Infinity)))).join(' | ')} | ${[35, 60, 90].map((d) => owned(d * D)).join('/')} |`);
  }
  console.log('\n### Q1 days between plots · coin choice · coins held');
  console.log('| ladder · profile | gap d30–60 · d60–90 | choice d14–60 (strict) | 🪙 d35 · d60 · d90 | plot price on d60 | earned 🪙/day d30–60 (E5) |');
  for (const l of LADDERS) for (const p of M.PROFS) {
    const R = all[`${l.id}|${p.name}|${pol}`].map((o) => o.run);
    const we = (r: Run, d: number) => ([...r.loop].reverse().find((x) => x.t <= d * D) ?? { we: 0 }).we;
    const earned = mean(R.map((r) => (12 * (we(r, 60) - we(r, 30))) / 30));
    const nextPrice = med(R.map((r) => { const b = plotBuys(r).filter((x) => x.t <= 60 * D).length; return ladder(l.m).cost[b] ?? NaN; }));
    console.log(`| ${l.id} · ${p.name} | ${mean(R.map((r) => gap(r, 30, 60))).toFixed(1)} · ${mean(R.map((r) => gap(r, 60, DAYS))).toFixed(1)} | ${pc(mean(R.map((r) => choice(r, 14, 60))))} (${pc(mean(R.map((r) => choice(r, 14, 60, true))))}) | ${[35, 60, 90].map((d) => k(med(R.map((r) => coinsAt(r, d * D))))).join(' · ')} | ${Number.isFinite(nextPrice) ? k(nextPrice) : 'all'} | ${k(earned)} |`);
  }
  console.log('\n### Q2 water and the builder');
  console.log('| ladder · profile | owned plots empty after a visit d14–60 · d60–90 | of which the Well is dry | Well 12 day | builder jobs d14–90 (p plot, w well) | switches |');
  for (const l of LADDERS) for (const p of M.PROFS) {
    const O = all[`${l.id}|${p.name}|${pol}`];
    const seq = builderSeq(O[0].run, 14, DAYS);
    console.log(`| ${l.id} · ${p.name} | ${pc(mean(O.map((o) => emptyAll(o, 14, 60))))} · ${pc(mean(O.map((o) => emptyAll(o, 60, DAYS))))} | ${pc(mean(O.map((o) => emptyWater(o, 14, 60))))} · ${pc(mean(O.map((o) => emptyWater(o, 60, DAYS))))} | ${dy(med(O.map((o) => o.run.at.well12 ?? Infinity)))} | ${seq.slice(0, 40)}${seq.length > 40 ? '…' : ''} | ${mean(O.map((o) => switches(builderSeq(o.run, 14, DAYS)))).toFixed(1)} |`);
  }
  console.log('\n### Q3 crops and chores: taps per visit · crops ≥ 2 h of growing crops · mean grow h (by window)');
  console.log('| ladder · profile | taps d7 · d30 · d60 · d85–90 | long share d14–60 · d60–90 | mean grow h d60–90 |');
  for (const l of LADDERS) for (const p of M.PROFS) {
    const O = all[`${l.id}|${p.name}|${pol}`];
    const tp = (a: number, b: number) => mean(O.flatMap((o) => win(o.leaves, a, b).map((x) => x.taps))).toFixed(1);
    const ls = (a: number, b: number) => { const L = O.flatMap((o) => win(o.leaves, a, b)); return L.reduce((n, x) => n + x.long, 0) / L.reduce((n, x) => n + x.growing, 0); };
    const gh = mean(O.flatMap((o) => win(o.leaves, 60, DAYS).filter((x) => x.growing).map((x) => x.growH / x.growing)));
    console.log(`| ${l.id} · ${p.name} | ${tp(7, 8)} · ${tp(30, 31)} · ${tp(60, 61)} · ${tp(85, 90)} | ${pc(ls(14, 60))} · ${pc(ls(60, DAYS))} | ${gh.toFixed(1)} |`);
  }
  console.log('\n### Q5 the 28k studies: day Soil 5 · Water 5 · Herbs 3 lands; big buys (≥ 2k) d14+ (seed 1)');
  console.log('| ladder · profile | Soil 5 · Water 5 · Herbs 3 | big buys: P plot S study W well T tree |');
  for (const l of LADDERS) for (const p of M.PROFS) {
    const O = all[`${l.id}|${p.name}|${pol}`];
    const st = (id: 'soil5' | 'water5' | 'herbs3') => dy(med(O.map((o) => o.run.at[id] ?? Infinity)));
    const seq = bigSeq(O[0].run);
    console.log(`| ${l.id} · ${p.name} | ${st('soil5')} · ${st('water5')} · ${st('herbs3')} | ${seq.slice(0, 44)}${seq.length > 44 ? '…' : ''} |`);
  }
}
console.log(`\nLadders (plots 13–30, 🪙): ${LADDERS.filter((l) => l.m).map((l) => `${l.id}: ${ladder(l.m).cost.slice(11, 29).map(k).join(' ')}`).join(' || ')}`);
console.log(`Runtime ${((Date.now() - t0) / 1000).toFixed(0)} s`);
