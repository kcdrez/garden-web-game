// Well and unlock timing (KC playtest 2026-12-10, pacing: "Well getting bigger is only 2m ... will likely come after a
// few days"). Question: in the CURRENT build, when does each profile start each Well level and the other major unlocks
// (hive, plots, Soil 2's land, pots, research), and how long is each build compared with the wait to reach it?
// Report: design/sim/2026-12-10-well-and-unlock-timing.md
// Run: npx tsx tools/progression/unlock-timing.ts      (~1–2 min; UT_SEEDS=5, UT_DAYS=45)
//
// The BUILT game through src/game/ (content.ts as is), via midgame-coins.ts's `play` bot with today's prices (BASE).
// Pots are the bot's model of D52 (same prices and times as content.ts POT); Boxes is not bought (the bot predates it).
// Clock: t = 0 is 07:00 on day 1; awake 07:00–23:00. Medians over seeds. Assumptions U1.. are in the report.

export {};
process.env.MC_DAYS ??= process.env.UT_DAYS ?? '45';
const M = await import('./midgame-coins');
const { HIVE, HOUR, PLOT_UNLOCKS, RESEARCH, WELL_LEVELS, POT } = await import('../../src/game/content');
type GameState = import('../../src/game/state').GameState;
type Policy = import('./midgame-coins').Policy;
type Prof = import('./midgame-coins').Prof;

const S = 1000, MIN = 60 * S, D = 24 * HOUR;
const DAYS = Number(process.env.MC_DAYS);
const NSEEDS = Number(process.env.UT_SEEDS ?? 5);
const every = (gapMin: number) => Array.from({ length: Math.floor((16 * 60) / gapMin) + 1 }, (_, i) => (i * gapMin) / 60);
const PROFS: Prof[] = [
  { name: 'racer (every 5 min)', times: every(5), jitterMin: 0, firstTutorial: true },
  { name: 'active (hourly)', times: every(60), firstTutorial: true },
  { name: 'regular (4/day)', times: [0, 16 / 3, 32 / 3, 16], firstTutorial: true },
  { name: 'casual (2/day)', times: [0, 13], firstTutorial: true },
  { name: 'casual (1/day)', times: [0], firstTutorial: true }, // 07:00 (a later first visit would find the well already filled since t = 0)
];
const POLICIES: Policy[] = ['cheapest', 'well', 'wellFirst'];

type Ev = { start: number; ms: number };
function once(prof: Prof, pol: Policy, seed: number) {
  const research: Record<string, Ev> = {};
  let hiveOpen = Infinity, hive: Ev | null = null;
  const run = M.play(M.BASE, prof, pol, seed, (s: GameState, now) => {
    if (hiveOpen === Infinity && s.hive.unlocked) hiveOpen = now;
    if (!hive && s.hive.buildStartedAt !== null) hive = { start: s.hive.buildStartedAt, ms: HIVE.buildMs };
    const c = s.research.current;
    if (c && !research[c.id]) research[c.id] = { start: c.startedAt, ms: RESEARCH[c.id].durationMs };
  });
  const well = run.buys.filter((b) => b.sink === 'well').map((b, i) => ({ start: b.t, ms: WELL_LEVELS[i + 1].buildMs }));
  const plots = run.buys.filter((b) => b.sink === 'plot').map((b, i) => ({ start: b.t, ms: PLOT_UNLOCKS[i].buildMs }));
  const pots = run.buys.filter((b) => b.sink === 'pot').map((b, i) => ({ start: b.t, ms: POT.buildMs[Math.min(i, POT.buildMs.length - 1)] }));
  const full = run.visits.find((v) => v.full)?.t ?? Infinity; // first check-in that finds the well full (water was lost)
  const fullBeforeW2 = run.visits.filter((v) => v.level === 0 && v.t > 0).map((v) => v.full);
  return { well, plots, pots, hive: hive as Ev | null, hiveOpen, research, full, fullBeforeW2 };
}

// ---------------------------------------------------------------- print
const med = (xs: number[]) => { const a = xs.filter(Number.isFinite).sort((x, y) => x - y); return a.length * 2 > xs.length ? a[Math.floor((a.length - 1) / 2)] : Infinity; };
const clock = (t: number) => {
  if (!Number.isFinite(t)) return '—';
  const d = Math.floor((t + 7 * HOUR) / D) + 1, m = Math.floor(((t + 7 * HOUR) % D) / MIN);
  return `d${d} ${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
const dur = (ms: number) => (!Number.isFinite(ms) ? '—' : ms < MIN ? `${Math.round(ms / S)}s` : ms < HOUR ? `${Math.round(ms / MIN)}m` : ms < 2 * D ? `${(ms / HOUR).toFixed(1)}h` : `${(ms / D).toFixed(1)}d`);
const seeds = Array.from({ length: NSEEDS }, (_, i) => i + 1);

/** One ladder row: median start, build time, wait since the previous step finished (or game start), build ÷ wait. */
function row(label: string, R: ReturnType<typeof once>[], pick: (r: ReturnType<typeof once>) => Ev | null | undefined, prev: (r: ReturnType<typeof once>) => number) {
  const starts = R.map((r) => pick(r)?.start ?? Infinity);
  const st = med(starts), fin = starts.filter(Number.isFinite);
  const range = fin.length > 1 ? ` [${clock(Math.min(...fin))}..${clock(Math.max(...fin))}]` : '';
  const got = R.filter((r) => pick(r)).length;
  const ms = R.map((r) => pick(r)?.ms).find((x) => x !== undefined) ?? NaN;
  const wait = med(R.map((r) => (pick(r) ? pick(r)!.start - prev(r) : Infinity)));
  const ratio = Number.isFinite(wait) && wait > 0 ? ms / wait : NaN;
  const flag = Number.isFinite(ratio) && ratio < 0.05 && wait > 4 * HOUR ? '  <-- tiny' : '';
  console.log(`${label.padEnd(14)} start ${clock(st).padEnd(9)} (${got}/${R.length}) build ${dur(ms).padStart(5)} · waited ${dur(wait).padStart(5)} · build/wait ${Number.isFinite(ratio) ? `${(100 * ratio).toFixed(1)}%` : '—'}${flag}${range}`);
}
const end = (e: Ev | null | undefined) => (e ? e.start + e.ms : Infinity);

for (const prof of PROFS) for (const pol of POLICIES) {
  const t0 = prof.times[0] * HOUR; // the first check-in: the game's start for this player
  const R = seeds.map((sd) => once(prof, pol, sd));
  console.log(`\n==== ${prof.name} · policy ${pol} · ${NSEEDS} seeds · ${DAYS} days`);
  console.log(`hive opens (sunflower blooms) ${clock(med(R.map((r) => r.hiveOpen)))} · first check-in finding the well full ${clock(med(R.map((r) => r.full)))} · check-ins before Well 2 finding it full ${R.reduce((n, r) => n + r.fullBeforeW2.filter(Boolean).length, 0)}/${R.reduce((n, r) => n + r.fullBeforeW2.length, 0)}`);
  row('Hive', R, (r) => r.hive, (r) => r.hiveOpen);
  for (let i = 0; i < WELL_LEVELS.length - 1; i++) row(`Well ${i + 2}`, R, (r) => r.well[i], (r) => (i ? end(r.well[i - 1]) : t0));
  for (let i = 0; i < PLOT_UNLOCKS.length; i++) row(`Plot ${i + 2}`, R, (r) => r.plots[i], (r) => (i ? end(r.plots[i - 1]) : t0));
  for (const id of ['soil1', 'water1', 'soil2', 'water2', 'soil3', 'water3', 'herbs1', 'soil4', 'water4', 'soil5', 'water5'])
    row(id, R, (r) => r.research[id], () => t0);
  for (let i = 0; i < 4; i++) row(`Pot ${i + 2}`, R, (r) => r.pots[i], (r) => (i ? end(r.pots[i - 1]) : end(r.research.herbs1)));
}
