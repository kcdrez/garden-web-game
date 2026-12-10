// Sunflower vs lavender once lavender is learned (brief 2026-12-10 crop-mix pacing review, first check; D32 watch item).
// Question: once lavender is learned, is there any player (casual / regular / active) or situation where lavender beats
// sunflower? (Written for Bees 1; since D29 slice 1 lavender comes from a sunflower gone to seed, and the hives below
// are 📦 Boxes 5 (holds 10, was Roomy hive) and 🐝 Busy wings 3 (−26%, was Busy bees' −25%), as the v24 migration maps them.
// 🐝 Rich comb multiplies every flower's honey alike, so it doesn't change who wins and isn't modelled.)
// Reproduce: npm install, then npx tsx tools/progression/sunflower-vs-lavender.ts (< 1 s; report:
// design/sim/2026-12-10-sunflower-vs-lavender.md). Numbers are read from src/game/content.ts (as built, R16/D32);
// variants patch copies here, nothing on disk changes. No randomness.
//
// Model (paper-level, one check-in at a time; assumptions S1..S6 in the report):
// - The hive is a FIFO queue of `cap` flowers, one at a time, each `hiveMs` (less 🐝 Busy wings' %) (src/game/hive.ts).
// - The player stays `linger` minutes. Whenever a slot frees they queue another ready flower; at leaving they top the
//   queue up to `cap`. The queue left behind always finishes before the next check-in (checked below).
// - Ready flowers are always on hand (planted at the last visit or during this one). Mint: ceil(honey × 1.5) (herbs.ts).
// Policies: sun = sunflowers only; lav = lavender only; mix = sunflowers while here (one in the queue at a time),
// lavender for the slots that run while you're away.

import { BEE_KNOB_LEVELS, HIVE, PLANTS, WELL_BATCHES } from '../../src/game/content';

interface Flower { name: string; honey: number; water: number; seed: number; sells: number; growMin: number; hiveMin: number }
const MIN = 60_000;
const f = (id: 'sunflower' | 'lavender' | 'clover'): Flower => {
  const p = PLANTS[id];
  return { name: id, honey: p.honey!, water: p.waterCost, seed: p.seedPrice, sells: p.sellPrice, growMin: p.growMs / MIN, hiveMin: p.hiveMs! / MIN };
};
const SUN = f('sunflower'), LAV = f('lavender'), CLO = f('clover');

/** `busyWings`: the 🐝 Busy wings level (0 = none). */
interface Hive { cap: number; busyWings: number; mint: boolean }
/** Busy bees (−25%) became 🐝 Busy wings 3 (−26%) in the v24 migration. */
const BUSY = 3;
/** Roomy hive (holds 10) became 📦 Boxes 5 (5 + 5) in the v24 migration. */
const ROOMY = HIVE.capacity + 5;
const busyFactor = (level: number) => (level ? 1 - BEE_KNOB_LEVELS[level - 1].busyWings / 100 : 1);
const hiveMin = (fl: Flower, h: Hive) => fl.hiveMin * busyFactor(h.busyWings);
const honeyOf = (fl: Flower, h: Hive) => (h.mint ? Math.ceil(fl.honey * 1.5) : fl.honey);

/** One check-in: flowers queued in total (in session + left behind), by kind. */
function checkIn(pol: 'sun' | 'lav' | 'mix', linger: number, h: Hive, sun: Flower, lav: Flower) {
  const here = pol === 'lav' ? lav : sun; // what you queue while present
  const away = pol === 'sun' ? sun : lav; // what fills the slots at leaving
  // While present: the queue runs flat out on `here`. 'mix' keeps one sunflower in at a time (so it must refill each
  // minute); 'sun'/'lav' fill the queue at arrival and refill as slots free.
  const doneHere = Math.floor(linger / hiveMin(here, h));
  // At leaving: the one in progress (mix) or the whole queue (sun/lav) of `here`, plus `away` in the rest.
  const leftHere = pol === 'mix' ? 1 : h.cap;
  const leftAway = h.cap - leftHere;
  const n = { here: doneHere + leftHere, away: leftAway };
  const honey = n.here * honeyOf(here, h) + n.away * honeyOf(away, h);
  const water = n.here * here.water + n.away * away.water;
  const seed = n.here * here.seed + n.away * away.seed;
  const awayRunMin = leftHere * hiveMin(here, h) + leftAway * hiveMin(away, h);
  return { honey, water, seed, awayRunMin };
}

// Profiles (R15 G3 / R16 C2): casual 08 + 20, regular 4/day (~5.3 h apart), active hourly 07–23 (17).
const PROFILES = [
  { name: 'casual', perDay: 2, gapH: 12 },
  { name: 'regular', perDay: 4, gapH: 16 / 3 },
  { name: 'active', perDay: 17, gapH: 1 },
];
const LINGERS = [{ name: 'quick 1 min', min: 1 }, { name: 'patient 5 min', min: 5 }];
const flow = (b: (typeof WELL_BATCHES)[number]) => (b.amount / b.everyMs) * 60 * MIN; // water per hour

function staticTable(sun: Flower, lav: Flower) {
  console.log('| per … | sunflower | lavender | clover |\n|---|---|---|---|');
  const row = (label: string, g: (x: Flower) => number) => console.log(`| ${label} | ${[sun, lav, CLO].map((x) => +g(x).toFixed(2)).join(' | ')} |`);
  row('🍯 per 💧', (x) => x.honey / x.water);
  row('🍯 per hive slot (away)', (x) => x.honey);
  row('🍯 per slot, mint', (x) => Math.ceil(x.honey * 1.5));
  row('🍯 per hive-minute (here)', (x) => x.honey / x.hiveMin);
  row('🍯 per plot-minute', (x) => x.honey / x.growMin);
  row('🪙 seed per 🍯', (x) => x.seed / x.honey);
  row('🪙 sold, net, per 💧', (x) => (x.sells - x.seed) / x.water);
  row('🪙 given up per 🍯 (sale − seed)', (x) => (x.sells - x.seed) / x.honey);
}

function perProfile(sun: Flower, lav: Flower) {
  const hives: [string, Hive][] = [['5 slots', { cap: HIVE.capacity, busyWings: 0, mint: false }], ['Boxes 5 (10)', { cap: ROOMY, busyWings: 0, mint: false }], ['Boxes 5 + Busy wings 3', { cap: ROOMY, busyWings: BUSY, mint: false }], ['5 slots, all mint', { cap: HIVE.capacity, busyWings: 0, mint: true }]];
  // A check-in's honey doesn't depend on the profile (every queue left behind finishes inside the shortest gap, 1 h);
  // profiles differ in check-ins per day and water per gap.
  console.log('\n🍯 per check-in, sun / lav / mix (💧 used) — same for every profile');
  console.log('| hive | quick 1 min | patient 5 min |\n|---|---|---|');
  for (const [hn, h] of hives) {
    const cells = LINGERS.map((l) => {
      const r = (['sun', 'lav', 'mix'] as const).map((pol) => checkIn(pol, l.min, h, sun, lav));
      r.forEach((x) => { if (x.awayRunMin > 60) console.log(`  ! ${hn}: queue runs ${x.awayRunMin} min > 1 h`); });
      const best = Math.max(r[0].honey, r[1].honey);
      return r.map((x, i) => (i < 2 && x.honey === best ? `**${x.honey}**` : `${x.honey}`)).join(' / ') + ` (${r.map((x) => x.water).join('/')})`;
    });
    console.log(`| ${hn} | ${cells.join(' | ')} |`);
  }
  console.log('\nPer day, quick 1 min, 5 slots → Boxes 5 (10): 🍯 sun / lav · share of the day\'s water (base flow, Water 1 flow)');
  console.log('| profile | 🍯/day sun / lav | 💧 share sun / lav |\n|---|---|---|');
  const wDay = (b: (typeof WELL_BATCHES)[number], p: (typeof PROFILES)[number]) => p.perDay * Math.min(160, flow(b) * p.gapH);
  for (const p of PROFILES) {
    const cells = [HIVE.capacity, ROOMY].map((cap) => {
      const h = { cap, busyWings: 0, mint: false };
      const s = checkIn('sun', 1, h, sun, lav), l = checkIn('lav', 1, h, sun, lav);
      const pct = (w: number, b: number) => Math.round((100 * w * p.perDay) / wDay(WELL_BATCHES[b], p));
      return { honey: `${s.honey * p.perDay} / ${l.honey * p.perDay}`, water: `${pct(s.water, 0)}–${pct(s.water, 1)}% / ${pct(l.water, 0)}–${pct(l.water, 1)}%` };
    });
    console.log(`| ${p.name} | ${cells.map((c) => c.honey).join(' → ')} | ${cells.map((c) => c.water).join(' → ')} |`);
  }
}

/** Breakeven linger (minutes) where sunflower-only matches lavender-only per check-in. */
function breakeven(sun: Flower, lav: Flower, h: Hive) {
  for (let m = 0; m <= 60; m += 0.25) if (checkIn('sun', m, h, sun, lav).honey >= checkIn('lav', m, h, sun, lav).honey) return m;
  return Infinity;
}

const VARIANTS: [string, Partial<Flower>][] = [
  ['as built (D32)', {}],
  ['V1 lavender 🍯 3 → 4', { honey: 4 }],
  ['V2 lavender 💧 2 → 1', { water: 1 }],
  ['V3 lavender hive 4 → 3 min', { hiveMin: 3 }],
];

for (const [vn, patch] of VARIANTS) {
  const lav = { ...LAV, ...patch };
  console.log(`\n\n## ${vn}\n`);
  staticTable(SUN, lav);
  perProfile(SUN, lav);
  const be = (h: Hive) => breakeven(SUN, lav, h);
  console.log(`\nBreakeven linger (sun-only = lav-only): 5 slots ${be({ cap: 5, busyWings: 0, mint: false })} min · Boxes 5 ${be({ cap: ROOMY, busyWings: 0, mint: false })} min · Boxes 5 + Busy wings 3 ${be({ cap: ROOMY, busyWings: BUSY, mint: false })} min · 5 slots+mint ${be({ cap: 5, busyWings: 0, mint: true })} min`);
  // R16 bot check: its flower pick sorts by 🍯 per 💧, ties kept in PLANTS order (sunflower first).
  const pick = [SUN, lav].sort((a, b) => b.honey / b.water - a.honey / a.water)[0].name;
  console.log(`R16 bot's flower pick (🍯 per 💧, ties → sunflower): ${pick}`);
}
