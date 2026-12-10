// Well options A / B / C′ (design/proposals/2026-12-10-intended-path.md, §4 and §5 items 2, 7).
// PARKED 2026-12-10: KC is rethinking the player-type spread first; no report yet. Rerun once the spread is decided.
// (The visit-shortfall run that started here moved to visit-shortfall.ts; report design/sim/2026-12-10-visit-shortfall.md.)
// Run: npx tsx tools/progression/well-options.ts            (~1 min)
//      WO_PART=2 … (Well options A / B / C′ at 250 / 310 / 390, without and with 📦 Boxes; WO_BOXES=no|only)
//      WO_PART=3 … (probes: C′ 490 / 610 for casual, Well 2 ±20%, Soil 2 first) · WO_SEEDS=5 (default)
//
// The BUILT game through src/game/ via midgame-coins.ts's `play` bot (policy "cheapest", as unlock-timing.ts).
// Well tables are sim-only overrides (the bot's `wellTable`); src/game/content.ts is untouched.
// Clock: t = 0 is 07:00 on day 1; awake 07:00–23:00. Medians over seeds.

export {};
process.env.MC_DAYS ??= '14';
const M = await import('./midgame-coins');
const { HOUR, WELL_LEVELS } = await import('../../src/game/content');
const { waterAt } = await import('../../src/game/well');
type Prices = import('./midgame-coins').Prices;
type Prof = import('./midgame-coins').Prof;
type Row = { capacity: number; cost: number; buildMs: number };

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

// ---------------------------------------------------------------- part 2: Well options
const WELL0: Row[] = WELL_LEVELS.map((w) => ({ ...w }));
const B: Row[] = WELL0.map((w, i) => (i >= 1 && i <= 6 ? { ...w, buildMs: i * HOUR } : w)); // Wells 2–7: 1h … 6h
/** C′ by size (the proposal's table); 310 (only above a 250 start) keeps today's 100 🪙 and C′'s 4 h floor (assumption W2). */
const CP: Row[] = [
  { capacity: 310, cost: 100, buildMs: 4 * HOUR },
  { capacity: 390, cost: 160, buildMs: 4 * HOUR }, { capacity: 490, cost: 260, buildMs: 6 * HOUR }, { capacity: 610, cost: 420, buildMs: 8 * HOUR },
  { capacity: 760, cost: 670, buildMs: 8 * HOUR }, { capacity: 950, cost: 1070, buildMs: 12 * HOUR }, { capacity: 1190, cost: 1710, buildMs: 16 * HOUR },
  { capacity: 1490, cost: 2740, buildMs: 24 * HOUR }, { capacity: 1860, cost: 4380, buildMs: 36 * HOUR }, { capacity: 2325, cost: 7010, buildMs: 48 * HOUR },
];
const cPrime = (start: number): Row[] => [{ capacity: start, cost: 0, buildMs: 0 }, ...CP.filter((r) => r.capacity > start)];
const VARIANTS: [string, Row[]][] = [['A (today, 160)', WELL0], ['B (160, Wells 2–7 1–6h)', B], ["C' 250", cPrime(250)], ["C' 310", cPrime(310)], ["C' 390", cPrime(390)]];

const HEAD = 'variant | profile | Well 2 (size·🪙·build) start → done | full wk1 | full before W2 done | hive | plot 4 | plot 5 | plot 6 | plot 7 | Soil 2 | 🪙 end d1 | 💧 end s1 | 💧 left at leave wk1 | boxes by d7';
function part2() {
  const boxesModes = process.env.WO_BOXES === 'only' ? [true] : process.env.WO_BOXES === 'no' ? [false] : [false, true];
  for (const boxes of boxesModes) {
    console.log(`\n######## PART 2: Well options · policy cheapest · ${NSEEDS} seeds · 📦 Boxes ${boxes ? 'bought' : 'not bought'}`);
    console.log(HEAD);
    for (const [vName, table] of VARIANTS) for (const prof of [RACER, ACTIVE, REGULAR, CAS2, CAS1]) options(vName, { ...M.BASE, wellTable: table, boxes }, prof);
  }
}

/** Part 3 (probes for the report's sensitivity lines): a bigger start for casual players, Well 2 at ±20% price, and Soil 2 first. */
function part3() {
  console.log(`\n######## PART 3: probes · policy cheapest · ${NSEEDS} seeds · no Boxes`);
  console.log(HEAD);
  for (const st of [490, 610]) for (const prof of [CAS2, CAS1]) options(`C' ${st}`, { ...M.BASE, wellTable: cPrime(st) }, prof);
  for (const k of [0.8, 1.2]) {
    const t = cPrime(310); t[1] = { ...t[1], cost: Math.round(t[1].cost * k) };
    for (const prof of [REGULAR, CAS2, CAS1]) options(`C' 310, Well 2 at ${t[1].cost}`, { ...M.BASE, wellTable: t }, prof);
  }
  for (const prof of [ACTIVE, REGULAR, CAS2, CAS1]) options("C' 310 + Soil 2 first", { ...M.BASE, wellTable: cPrime(310), studyFirst: ['soil1', 'soil2'] }, prof);
  for (const prof of [ACTIVE, REGULAR, CAS2, CAS1]) options('A + Soil 2 first', { ...M.BASE, studyFirst: ['soil1', 'soil2'] }, prof);
}

function options(vName: string, prices: Prices, prof: Prof) {
  {
    {
      const table = prices.wellTable ?? WELL0;
      const left: number[] = [];
      const w2: number[] = [], w2done: number[] = [], hive: number[] = [], soil: number[] = [], d1coins: number[] = [], s1water: number[] = [], bx: number[] = [];
      const plots: number[][] = [[], [], [], []];
      let full = 0, n = 0, fullPre = 0, nPre = 0;
      for (const sd of seeds) {
        let hs = Infinity, ss = Infinity, w1 = NaN, b7 = 0;
        const run = M.play(prices, prof, 'cheapest', sd, (s, now, k, ev) => {
          if (s.hive.buildStartedAt !== null && hs === Infinity) hs = s.hive.buildStartedAt;
          if (s.research.current?.id === 'soil2' && ss === Infinity) ss = s.research.current.startedAt;
          if (k === 0 && ev === 'leave') w1 = waterAt(s, now).amount;
          if (now < 7 * D) b7 = s.hive.boxes;
          if (ev === 'leave' && k > 0 && now < 7 * D) left.push(waterAt(s, now).amount);
        });
        const wb = run.buys.filter((b) => b.sink === 'well'), pb = run.buys.filter((b) => b.sink === 'plot');
        const t2 = wb[0]?.t ?? Infinity;
        w2.push(t2); w2done.push(t2 + table[1].buildMs); hive.push(hs); soil.push(ss); s1water.push(w1); bx.push(b7);
        for (let j = 0; j < 4; j++) plots[j].push(pb[2 + j]?.t ?? Infinity); // plots 4–7
        d1coins.push([...run.loop].reverse().find((x) => x.t < 17 * HOUR)?.coins ?? NaN);
        for (const v of run.visits) {
          if (v.t <= 0 || v.t >= 7 * D) continue;
          n++; if (v.full) full++;
          if (v.t < t2 + table[1].buildMs) { nPre++; if (v.full) fullPre++; }
        }
      }
      const w = table[1];
      console.log([vName, prof.name, `${w.capacity}·${w.cost}·${w.buildMs >= HOUR ? `${w.buildMs / HOUR}h` : `${w.buildMs / MIN}m`} ${clock(med(w2))} → ${clock(med(w2done))}`,
        `${pct(full, n)} (${full}/${n})`, `${pct(fullPre, nPre)} (${fullPre}/${nPre})`, clock(med(hive)), ...plots.map((p) => clock(med(p))), clock(med(soil)),
        String(Math.round(med(d1coins))), String(Math.round(med(s1water))), String(Math.round(med(left))), String(med(bx))].join(' | '));
    }
  }
}

const part = process.env.WO_PART;
if (!part || part === '2') part2();
if (!part || part === '3') part3();
