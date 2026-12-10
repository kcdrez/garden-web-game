// Gap 0 (design/proposals/2026-12-10-intended-path.md §5 item 1, KC's scope 2026-12-10): in today's build, what did each
// visit in days 1–5 leave blocked (the next plot up to 7, and Soil 2), and the measured spread of each milestone vs regular.
// Report: design/sim/2026-12-10-visit-shortfall.md
// Run: npx tsx tools/progression/visit-shortfall.ts         (~1 min) · VS_PART=1 (blockers) | 2 (spread) · WO_SEEDS=5 · WO_TRACE=1
//      prints every visit of seed 1 in part 1
//
// The BUILT game through src/game/ via midgame-coins.ts's `play` bot (policy "cheapest", as unlock-timing.ts).
// Numbers: content.ts as is. The one variant is a research order ("Soil 2 first"), not a number change.
// Clock: t = 0 is 07:00 on day 1; awake 07:00–23:00. Medians over seeds.

export {};
process.env.MC_DAYS ??= '45';
const M = await import('./midgame-coins');
const { HOUR, PLOT_UNLOCKS, RESEARCH, WELL_LEVELS } = await import('../../src/game/content');
const { plotBuildStatus, nextPlotHeld } = await import('../../src/game/plotUnlocks');
const { isBuilding } = await import('../../src/game/buildSlot');
const { almanacOpen, hasResearched } = await import('../../src/game/research');
type GameState = import('../../src/game/state').GameState;
type Prices = import('./midgame-coins').Prices;
type Prof = import('./midgame-coins').Prof;

const S = 1000, MIN = 60 * S, D = 24 * HOUR;
const NSEEDS = Number(process.env.WO_SEEDS ?? 5);
const seeds = Array.from({ length: NSEEDS }, (_, i) => i + 1);
const every = (gapMin: number) => Array.from({ length: Math.floor((16 * 60) / gapMin) + 1 }, (_, i) => (i * gapMin) / 60);
const RACER: Prof = { name: 'racer', times: every(5), jitterMin: 0, firstTutorial: true };
const ACTIVE: Prof = { name: 'active', times: every(60), firstTutorial: true };
const REGULAR: Prof = { name: 'regular', times: [0, 16 / 3, 32 / 3, 16], firstTutorial: true };
const CAS2: Prof = { name: 'casual 2/day', times: [0, 13], firstTutorial: true };
const CAS1: Prof = { name: 'casual 1/day', times: [0], firstTutorial: true };

const clock = (t: number) => {
  if (!Number.isFinite(t)) return '—';
  const d = Math.floor((t + 7 * HOUR) / D) + 1, m = Math.floor(((t + 7 * HOUR) % D) / MIN);
  return `d${d} ${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
const med = (xs: number[]) => { const a = [...xs].sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) / 2)] : Infinity; };
const pct = (a: number, b: number) => (b ? `${Math.round((100 * a) / b)}%` : '—');

// ---------------------------------------------------------------- part 1: what blocked the next buy, days 1–5
/** The next plot (2–12) at this moment: being built, done, or what holds it back. */
function plotBlock(s: GameState, now: number): string {
  const owned = s.owned.filter(Boolean).length, pb = plotBuildStatus(s, now);
  if (pb.kind === 'building') return 'building';
  const i = owned - 1; // PLOT_UNLOCKS index of the next plot; plot number = owned + 1
  if (i >= PLOT_UNLOCKS.length) return 'done';
  if (nextPlotHeld(s)) return 'tutorial';
  if (owned >= 6 && !hasResearched(s, 'soil2')) return 'Soil 2';
  if (isBuilding(s)) return s.well.upgradeStartedAt !== null ? 'builder: well' : s.hive.buildStartedAt !== null ? 'builder: hive' : 'builder: other';
  if (s.coins < PLOT_UNLOCKS[i].cost) return 'coins';
  return 'not taken'; // affordable, builder free: the bot kept the coins (another buy first, or the stuck guard)
}
function soilBlock(s: GameState): string {
  if (hasResearched(s, 'soil2')) return 'done';
  if (s.research.current?.id === 'soil2') return 'studying';
  if (!almanacOpen(s)) return 'no hive yet';
  if (!hasResearched(s, 'soil1')) return s.research.current?.id === 'soil1' ? 'Soil 1 studying' : 'Soil 1 first';
  const parts: string[] = [];
  if (s.research.current) parts.push(`slot: ${String(s.research.current.id).replace(/\d+$/, '')}`);
  const r = RESEARCH.soil2;
  if (s.honey < r.cost) parts.push('🍯');
  if (s.notes < r.notes) parts.push('📖');
  return parts.length ? parts.join(' + ') : 'not taken';
}

function part1() {
  const pols: [string, Prices][] = [['cheapest research first (bot default)', M.BASE], ['Soil 2 first (Soil 1, then Soil 2, then cheapest)', { ...M.BASE, studyFirst: ['soil1', 'soil2'] }]];
  console.log('\n######## PART 1: what each visit left blocked, days 1–5, today\'s build (policy cheapest)');
  for (const [polName, prices] of pols) for (const prof of [RACER, ACTIVE, REGULAR, CAS2, CAS1]) {
    const plotTally: Record<string, Record<string, number>> = {}, soilTally: Record<string, number> = {};
    const starts: Record<string, number[]> = { p5: [], p6: [], p7: [], soil2: [], hive: [] };
    let soilVisits = 0;
    for (const sd of seeds) {
      const trace: string[] = [];
      let arrive = 0, soilStart = Infinity, hiveStart = Infinity;
      const run = M.play(prices, prof, 'cheapest', sd, (s, now, k, ev) => {
        if (s.research.current?.id === 'soil2' && soilStart === Infinity) soilStart = s.research.current.startedAt;
        if (s.hive.buildStartedAt !== null && hiveStart === Infinity) hiveStart = s.hive.buildStartedAt;
        if (ev === 'arrive') arrive = now;
        if (ev !== 'leave' || arrive >= 5 * D || k === 0) return;
        const owned = s.owned.filter(Boolean).length, pb = plotBlock(s, now), sb = soilBlock(s);
        if (owned <= 6) { // the next plot (owned + 1, being built or not) is plot 7 or below
          const key = `plot ${owned + 1}`;
          (plotTally[key] ??= {})[pb] = (plotTally[key][pb] ?? 0) + 1;
        }
        if (sb !== 'done' && sb !== 'studying') { soilVisits++; soilTally[sb] = (soilTally[sb] ?? 0) + 1; }
        trace.push(`  ${clock(arrive)}  🪙${String(Math.round(s.coins)).padStart(4)} 🍯${String(Math.round(s.honey)).padStart(3)} 📖${String(s.notes).padStart(3)}  plots ${owned}  next plot: ${pb.padEnd(13)} Soil 2: ${sb}${s.research.current ? `  [studying ${s.research.current.id}]` : ''}`);
      });
      const plotBuys = run.buys.filter((b) => b.sink === 'plot');
      starts.p5.push(plotBuys[3]?.t ?? Infinity); starts.p6.push(plotBuys[4]?.t ?? Infinity); starts.p7.push(plotBuys[5]?.t ?? Infinity);
      starts.soil2.push(soilStart); starts.hive.push(hiveStart);
      if (process.env.WO_TRACE && sd === 1) { console.log(`\n-- trace: ${prof.name} · ${polName} · seed 1 (state when leaving each visit)`); trace.forEach((l) => console.log(l)); }
    }
    console.log(`\n==== ${prof.name} · ${polName} · ${NSEEDS} seeds`);
    console.log(`  starts (median): hive ${clock(med(starts.hive))} · plot 5 ${clock(med(starts.p5))} · plot 6 ${clock(med(starts.p6))} · plot 7 ${clock(med(starts.p7))} · Soil 2 ${clock(med(starts.soil2))}`);
    for (const [k, v] of Object.entries(plotTally)) { const n = Object.values(v).reduce((a, b) => a + b, 0); console.log(`  ${k}: ${Object.entries(v).sort((a, b) => b[1] - a[1]).map(([r, c]) => `${r} ${pct(c, n)}`).join(' · ')}  (${n} visits)`); }
    console.log(`  Soil 2 (visits it was open to want but not started): ${Object.entries(soilTally).sort((a, b) => b[1] - a[1]).map(([r, c]) => `${r} ${pct(c, soilVisits)}`).join(' · ')}  (${soilVisits} visits)`);
  }
}


// ---------------------------------------------------------------- part 2: the measured spread, today's build
/** Each milestone's start (ms since 07:00 on day 1), from one run. Research = when the study starts (as unlock-timing.ts). */
function milestones(prof: Prof, sd: number, prices: Prices): Record<string, number> {
  const at: Record<string, number> = {};
  const set = (k: string, t: number) => { if (at[k] === undefined) at[k] = t; };
  const run = M.play(prices, prof, 'cheapest', sd, (s, now) => {
    if (s.hive.buildStartedAt !== null) set('Hive', s.hive.buildStartedAt);
    const c = s.research.current; if (c) set(c.id, c.startedAt);
    if (s.plots.some((p) => p?.friend)) set('first friend stays', now);
  });
  const plots = run.buys.filter((b) => b.sink === 'plot'), wells = run.buys.filter((b) => b.sink === 'well'), pots = run.buys.filter((b) => b.sink === 'pot');
  [4, 5, 6, 7, 12].forEach((n) => { if (plots[n - 2]) at[`Plot ${n}`] = plots[n - 2].t; });
  if (wells[0]) at['Well 2'] = wells[0].t;
  if (pots[0]) at['Pot 2'] = pots[0].t;
  return at;
}
const ROWS: [string, string][] = [
  ['Hive', 'Hive'], ['Plot 4', 'Plot 4'], ['soil1', 'Soil 1 (or Water 1: first study)'], ['first friend stays', 'First friend stays'],
  ['Plot 5', 'Plot 5'], ['Plot 6', 'Plot 6'], ['soil2', 'Soil 2'], ['Plot 7', 'Plot 7'], ['Well 2', 'Well 2'], ['soil3', 'Soil 3'],
  ['water2', 'Water 2'], ['water3', 'Water 3'], ['Plot 12', 'Plot 12'], ['herbs1', 'Herbs 1'], ['Pot 2', 'Pot 2'], ['soil4', 'Soil 4'],
  ['herbs2', 'Herbs 2'], ['water4', 'Water 4'],
];
function part2() {
  const PROFS = [RACER, ACTIVE, REGULAR, CAS2, CAS1];
  for (const [polName, prices] of [['cheapest research first (bot default)', M.BASE], ['Soil 2 first', { ...M.BASE, studyFirst: ['soil1', 'soil2'] } as Prices]] as [string, Prices][]) {
    const R = PROFS.map((p) => seeds.map((sd) => milestones(p, sd, prices)));
    console.log(`\n######## SPREAD · ${polName} · ${NSEEDS} seeds · ${process.env.MC_DAYS} days. Cell: median start, then speed vs regular = regular's elapsed time ÷ this profile's (target: active 1.3–1.5, casual 2/day ~0.6)`);
    console.log(`milestone | ${PROFS.map((p) => p.name).join(' | ')}`);
    for (const [k, label] of ROWS) {
      const t = R.map((runs) => med(runs.map((m) => m[k === 'soil1' ? 'soil1' : k] ?? (k === 'soil1' ? m.water1 : undefined) ?? Infinity)));
      const reg = t[2];
      console.log(`${label} | ${t.map((x) => `${clock(x)} (${Number.isFinite(x) && Number.isFinite(reg) && x > 0 ? (reg / x).toFixed(2) : '—'})`).join(' | ')}`);
    }
  }
}

const part = process.env.VS_PART;
if (!part || part === '1') part1();
if (!part || part === '2') part2();
