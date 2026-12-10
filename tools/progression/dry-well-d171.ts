// D171 check 1 for the dry-well options (#89; design/sim/2026-12-10-dry-well.md): with gate A′
// (`boxes: ['soil3', 'water2']`, `richComb: ['soil4']`) and Boxes bought, do 0 of 10 active seeds (5 seeds × 2 research
// orders) see Boxes open on day 1? Same bot and profiles as calendar-after-b.ts part 2 (midgame-coins.ts `play`).
// Option B: Well 2 costs 60 🪙 and takes 20 m (a well table passed to the bot); its bigger batches start at the first
// observed moment Well 2 is done (the bot's own event, so up to one batch early: a slight overestimate of B's water).
// The 'upper bound' rows give the deeper well's batches from t = 0.
// Run: npx tsx tools/progression/dry-well-d171.ts   (~5 s)

export {};
process.env.MC_DAYS ??= '3';
const M = await import('./midgame-coins');
const { HOUR, RESEARCH, HERBS, SEEDING_GIVES, BEES_OPENS_AFTER, START, WELL_BATCHES, WELL_LEVELS, TUTORIAL } = await import('../../src/game/content');
const { boxesOpen } = await import('../../src/game/boxes');
type GameState = import('../../src/game/state').GameState;
type Prof = import('./midgame-coins').Prof;
type ResearchId = import('../../src/game/content').ResearchId;

const D = 24 * HOUR;
const every = (gapMin: number) => Array.from({ length: Math.floor((16 * 60) / gapMin) + 1 }, (_, i) => (i * gapMin) / 60);
const PROFS: Prof[] = [
  { name: 'active', times: every(60), firstTutorial: true },
  { name: 'regular', times: [0, 16 / 3, 32 / 3, 16], firstTutorial: true },
];
const ORDER: ResearchId[] = ['soil1', 'soil2', 'soil3', 'water1', 'water2', 'water3', 'soil4', 'water4', 'soil5', 'water5'];
const ORIG = { gift: TUTORIAL.gift.water, water: START.water, batches: WELL_BATCHES.map((b) => ({ ...b })) };
const OPTIONS: { id: string; start?: number; every?: number; amount?: number; atWell2?: boolean; gift?: number }[] = [
  { id: 'base' },
  { id: 'A-48', start: 48 },
  { id: 'A-96', start: 96 },
  { id: 'B-8+48 (from Well 2: 60 🪙, 20 m)', start: 48, amount: 1.6, atWell2: true },
  { id: 'B-8 (from Well 2: 60 🪙, 20 m)', amount: 1.6, atWell2: true },
  { id: 'B-8+48 (upper bound: × 1.6 batches from t = 0)', start: 48, amount: 1.6 },
  { id: 'B-10+48 (upper bound: × 2/3 intervals from t = 0)', start: 48, every: 2 / 3 },
  // Option E: the gardener's gift water (TUTORIAL.gift.water, today 1).
  { id: 'E gift 16, start 24', gift: 16 },
  { id: 'E gift 16, start 30', gift: 16, start: 30 },
  { id: 'E gift 20, start 24', gift: 20 },
  { id: 'E gift 20, start 30', gift: 20, start: 30 },
  // #90 option B, the water rhythm (design/sim/2026-12-10-water-rhythm.md): its schedule is never more than +20 💧 ahead of
  // today's batches, and runs at today's 20/h after; start 50 (+20 from t = 0) is an upper bound on it.
  { id: 'E + rhythm, upper bound (gift 16, start 50)', gift: 16, start: 50 },
];

HERBS.enabled = false;
SEEDING_GIVES.splice(0, SEEDING_GIVES.length, 'lavender');
BEES_OPENS_AFTER.boxes.splice(0, BEES_OPENS_AFTER.boxes.length, 'soil3', 'water2');
RESEARCH.busyWings1.after = [];
RESEARCH.richComb1.after = ['soil4'];
const dayOf = (t: number) => Math.floor((t + 7 * HOUR) / D) + 1;

for (const o of OPTIONS) {
  START.water = o.start ?? ORIG.water;
  TUTORIAL.gift.water = o.gift ?? ORIG.gift;
  const deepen = (on: boolean) => WELL_BATCHES.forEach((b, i) => {
    b.everyMs = Math.round(ORIG.batches[i].everyMs * (on ? o.every ?? 1 : 1));
    b.amount = Math.round(ORIG.batches[i].amount * (on ? o.amount ?? 1 : 1));
  });
  const wellTable = o.atWell2 ? WELL_LEVELS.map((w, i) => (i === 1 ? { ...w, cost: 60, buildMs: HOUR / 3 } : { ...w })) : undefined;
  const out: string[] = [];
  for (const prof of PROFS) {
    let day1 = 0, n = 0;
    const firsts: number[] = [];
    for (const kinds of [false, true]) for (let sd = 1; sd <= 5; sd++) {
      let open = Infinity;
      deepen(!o.atWell2);
      const prices = { ...M.BASE, study: {}, research: {}, boxes: true, ...(kinds ? { kindsFirst: ORDER } : {}), ...(wellTable ? { wellTable } : {}) };
      M.play(prices, prof, 'cheapest', sd, (s: GameState, now, _k, ev) => {
        if (o.atWell2 && s.well.level >= 1 && WELL_BATCHES[0].amount === ORIG.batches[0].amount) deepen(true);
        if (ev === 'leave' && boxesOpen(s) && open === Infinity) open = now;
      });
      n++;
      if (dayOf(open) === 1) day1++;
      firsts.push(open);
    }
    firsts.sort((a, b) => a - b);
    out.push(`${prof.name}: Boxes open on day 1 for ${day1}/${n} seeds (earliest d${Number.isFinite(firsts[0]) ? dayOf(firsts[0]) : '—'})`);
  }
  console.log(`${o.id.padEnd(50)} ${out.join(' · ')}`);
}
