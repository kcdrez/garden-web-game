// The first day's water rhythm (#90 option B; design/proposals/2026-12-10-goals-and-ramp.md Part 2, targets restated
// in Part 1 §1.7). Question: which drop schedule should Devin build? Scores a schedule of growing gaps (+5 💧 drops
// after the gardener's gift, then a steady rhythm until 💧 Water 1) on the restated R1, R2, R3, R3b, R5, R6, G2, D1;
// checks the hand-over (D171 check 1: 📦 Boxes off day 1; Water 1 / Water 2 still matter); compares the water an
// away player gets with today's; tries the coin cliff (the 90 🪙 Hive) and R6's unlock moves in numbers.
// Plays the BUILT game (src/game/). The schedule is a sim-only MECHANIC (drops added on top of the rules); other
// levers patch content numbers in this process only. Forked from tools/ramp.ts (its bot and policies, unchanged).
// Run: npx tsx tools/rhythm.ts              (every scheme, ~1–2 min)
//      npx tsx tools/rhythm.ts ref          (one scheme, with gap lists and per-pair detail)
//      npx tsx tools/rhythm.ts supply       (water delivered by hour, no play: the away comparison)
//      npx tsx tools/rhythm.ts round4 [id] | round5   (#91 rounds 4–5: the abundant tutorial, H1, track joins)
//      TRACE=perWater,hiveFirst,5,ref npx tsx tools/rhythm.ts   (session 1 of one patience-x bot)
// Report: design/sim/2026-12-10-water-rhythm.md

import { BATCH_LEVELS, FRIENDS, PLANTS, PLANT_IDS, PLOT_UNLOCKS, RESEARCH, START, TUTORIAL, WELL_BATCHES, WELL_LEVELS, HIVE, chapterOffered, type PlantId, type ResearchId } from '../src/game/content';
import { newGame, type GameState } from '../src/game/state';
import { settle } from '../src/game/settle';
import { harvest, type HarvestUse } from '../src/game/harvest';
import { buyAndPlant, tileStatus } from '../src/game/plots';
import { startResearch, notesOpen, hasResearched, researchDoneAt } from '../src/game/research';
import { buildHive, hiveCapacity, hiveHasRoom, hiveStatus, hiveTakesFlowers } from '../src/game/hive';
import { rebaseWater, upgradeWell, waterAt, wellUpgradeDoneAt } from '../src/game/well';
import { drinkCost, giveDrink } from '../src/game/fruitDrink';
import { freePlots, nextPlotHeld, ownedPlots, plotBuildStatus, unlockPlot } from '../src/game/plotUnlocks';
import { seedUnlocked } from '../src/game/seeds';
import { isBuilding } from '../src/game/buildSlot';
import { seededRng } from '../src/game/seededRng';
import { tutorialDone } from '../src/game/tutorial';

const SEC = 1_000, MIN = 60 * SEC, HOUR = 60 * MIN, DAY = 24 * HOUR;
const THINK = 2 * SEC; // one tap
const S1_CAP = 120 * MIN; // session 1 is measured over its first two hours
const S1_RUN = 4 * HOUR; // ...but played on past them, so a leave just after 2 h isn't cut short
const HORIZON = 3 * DAY; // days 1–3; day 1 starts 07:00 at the first check-in, sleep 23:00–07:00
const LOOK = 8 * HOUR; // how far the stay-rung lookahead searches
const SEEDS = 3; // visit-time jitter seeds (± 10 min) for the day 1–3 profiles; session 1 has no randomness
const fixedRng = () => 0.5;
// A10: patience applies from the gardener's gift on (the tutorial's rails are exempt). STRICT=1 applies it from 0:00.
let STRICT = !!process.env.STRICT;

// ---------------------------------------------------------------- profiles (Desmond §1.2: x is the patience while present)
interface Profile { id: string; x: number; perDay: number[]; name: string }
const PROFILES: Profile[] = [
  { id: 'casual', x: 1, perDay: [0, 13], name: 'casual, x 1 m, 2/day (07, 20)' },
  { id: 'daily', x: 2, perDay: [0], name: 'once a day, x 2 m (07)' },
  { id: 'regular', x: 5, perDay: [0, 3, 6, 10, 14], name: 'regular, x 5 m, 5/day (07, 10, 13, 17, 21)' },
  { id: 'active', x: 10, perDay: Array.from({ length: 16 }, (_, k) => k), name: 'active, x 10 m, hourly 07–22' },
  { id: 'racer', x: 20, perDay: Array.from({ length: 16 }, (_, k) => k), name: 'racer, x 20 m, hourly 07–22' },
];
const XS = [1, 2, 5, 10, 20];

// ---------------------------------------------------------------- policies (as in tools/drywell.ts, A3–A7)
type CropPolicy = 'priciest' | 'perWater' | 'saver' | 'quick';
const POLS: CropPolicy[] = ['priciest', 'perWater', 'saver', 'quick'];
type BuildPolicy = 'cheapest' | 'hiveFirst';
const BUILDS: BuildPolicy[] = ['cheapest', 'hiveFirst'];

// ---------------------------------------------------------------- schemes (the schedule + sim-only number patches)
/** A drop schedule: +amount 💧 at each offset (minutes after the gift), then +thenAmount every thenEvery minutes,
 * until 💧 Water 1 lands (its own batches then take over, as built). No schedule = today's +5 every 15 m from 0:00. */
interface Sched { offsets: number[]; amount: number; thenEvery: number; thenAmount: number; /** per-drop sizes (override `amount`) */ amounts?: number[] }
interface Lever {
  id: string; name: string;
  sched?: Sched;
  plants?: Partial<Record<PlantId, { water?: number; sells?: number; seed?: number; start?: boolean }>>;
  hiveCost?: number; giftCoins?: number;
  /** #91 (core loop): retime the tutorial (radish 4 s, carrot 30 s · 2 💧, plot 3 open in it, 1½ m). */
  tut?: boolean; startWater?: number; giftWater?: number;
  /** The first batch row (before Water 1) when there's no schedule. */
  batch0?: { everyMs: number; amount: number };
  /** The schedule counts from minute 0 instead of from the gift (#91 B's fallback). */
  anchor0?: boolean;
  /** Story B (D176): the Almanac opens on day 2; the first ready plant after the Hive is built is offered as a friend. */
  storyB?: boolean;
  /** #91 follow-up: the friend's first gift (it carries the Almanac's page) lands this many hours after keeping;
   * later gifts every 12 h. Unset: the Almanac opens on day 2 (story B as written). */
  firstGiftH?: number;
  /** Story B's friend, but the Almanac stays on day 1 (Desmond's way out 2). */
  almanacDay1?: boolean;
  /** #82 sketch: water's batch steps come with these Well levels (0-based: 1 = Well 2) instead of 💧 Water 1 / 3 / 5. */
  wellSteps?: number[];
  /** The friend is offered at the first ready plant after the Hive build *starts* (not finishes). */
  friendAtHiveStart?: boolean;
  /** #91 offset tracks: every plot starts as rocks; the first action clears plot 1 (free, 3 s). */
  rocks?: boolean;
  /** #91 round 4: the abundant tutorial (radish 4 s; carrot 20 s · 2 💧 · seed 3 · sells 12, shown after 6 harvests;
   * pumpkin 2 m · 4 💧 · seed 10 · sells 45, shown after 20; plot 3 in it at 25 🪙 · 30 s; peas 2 m → 5 m, light). */
  abund?: boolean;
  /** #91 round 4 H1: honey at harvest (flowers' Hive time 0, no Boxes limit), no bee knobs on the book's shelf. */
  h1?: boolean;
  /** #91 round 6: plot 4 (45 🪙, 1 m) clearable once a pumpkin is in; the pumpkin shows after 6 carrot harvests; the
   * page at the first visit after friend + first gift (with a jar = the first three studies' honey); the book's
   * studies in a fixed order on Desmond's ladder at these honey prices (notes 0); Well levels gated on the friend's
   * third gift; the friend's second gift at this many hours after keeping (third = second + 12 h). */
  plot4Wait?: boolean; reveal2?: number; pageNextVisit?: boolean; bookPrices?: number[]; gateWell?: boolean; gift2H?: number;
  /** 💧 Water 1's batch row (A: ablate it to test whether Water 1 still matters). */
  w1?: { everyMs: number; amount: number };
}
// The reference: +5 at 9, 11, 14, 18, 24, 32, 44, 60, 80 m of play (ramp.ts's ladder2), i.e. 1, 3, 6, 10, 16, 24, 36,
// 52, 72 m after the gift (it lands at 7:47 for every bot), then +10 every 30 m.
const REF_OFFSETS = [1, 3, 6, 10, 16, 24, 36, 52, 72];
// The recommendation: two early gaps a minute shorter (gaps 1, 2, 3, 3, 5, 8, 12, 16, 20 m), drops of +4, then +10 every 30 m.
const REC_OFFSETS = [1, 3, 6, 9, 14, 22, 34, 50, 70];
const sched = (offsets: number[], o: Partial<Sched> = {}): Sched => ({ offsets, amount: 5, thenEvery: 30, thenAmount: 10, ...o });
/** Every gap scaled by f (the first offset too). */
const scaled = (base: number[], f: number) => base.map((o) => +(o * f).toFixed(2));
/** Each gap times its own factor in [1 − r, 1 + r] (seeded). */
function jittered(base: number[], seed: number, r = 0.2): number[] {
  const rng = seededRng(seed * 104729 + 3);
  let t = 0;
  return base.map((o, k) => { const gap = k ? o - base[k - 1] : o; t += gap * (1 - r + 2 * r * rng()); return +t.toFixed(2); });
}
const W1_ROW = { ...WELL_BATCHES[1] };
/** The ±20% family around one schedule (item 1): every gap ×0.8 / ×1.2, every drop −20% / +20%, six random jitters. */
const family = (id: string, b: Sched): Lever[] => [
  { id: `${id}-20`, name: `${id}, every gap −20% (${scaled(b.offsets, 0.8).join(', ')})`, sched: { ...b, offsets: scaled(b.offsets, 0.8) } },
  { id: `${id}+20`, name: `${id}, every gap +20% (${scaled(b.offsets, 1.2).join(', ')})`, sched: { ...b, offsets: scaled(b.offsets, 1.2) } },
  { id: `${id}-d-20`, name: `${id}, every drop −20% (+${Math.round(b.amount * 0.8)}, then +${Math.round(b.thenAmount * 0.8)} / ${b.thenEvery} m)`, sched: { ...b, amount: Math.round(b.amount * 0.8), thenAmount: Math.round(b.thenAmount * 0.8) } },
  { id: `${id}-d+20`, name: `${id}, every drop +20% (+${Math.round(b.amount * 1.2)}, then +${Math.round(b.thenAmount * 1.2)} / ${b.thenEvery} m)`, sched: { ...b, amount: Math.round(b.amount * 1.2), thenAmount: Math.round(b.thenAmount * 1.2) } },
  ...[1, 2, 3, 4, 5, 6].map((k) => ({ id: `${id}-jit${k}`, name: `${id}, each gap ×[0.8, 1.2] at random (seed ${k}): ${jittered(b.offsets, k).join(', ')}`, sched: { ...b, offsets: jittered(b.offsets, k) } })),
];
const rec = () => sched(REC_OFFSETS, { amount: 4 });
const LEVERS: Lever[] = [
  { id: 'base', name: 'as built (E: gift 16, start 30; +5 💧 every 15 m from 0:00)' },
  { id: 'ref', name: 'reference: +5 at gift +1, 3, 6, 10, 16, 24, 36, 52, 72 m, then +10 every 30 m', sched: sched(REF_OFFSETS) },
  { id: 'rec5', name: 'rec\'s times with +5 drops: +5 at gift +1, 3, 6, 9, 14, 22, 34, 50, 70 m, then +10 every 30 m', sched: sched(REC_OFFSETS) },
  { id: 'rec', name: 'recommended: +4 at gift +1, 3, 6, 9, 14, 22, 34, 50, 70 m, then +10 every 30 m', sched: rec() },
  // 1. ±20%
  ...family('ref', sched(REF_OFFSETS)), ...family('rec', rec()),
  // 2. the hand-over
  { id: 'rec-then15', name: 'rec, then today\'s +5 every 15 m', sched: sched(REC_OFFSETS, { amount: 4, thenEvery: 15, thenAmount: 5 }) },
  { id: 'rec-then20', name: 'rec, then +7 every 20 m (21/h)', sched: sched(REC_OFFSETS, { amount: 4, thenEvery: 20, thenAmount: 7 }) },
  { id: 'rec-noW1', name: 'rec, Water 1 ablated (its row = +10 every 30 m): does Water 1 still matter?', sched: rec(), w1: { everyMs: 30 * MIN, amount: 10 } },
  { id: 'base-noW1', name: 'as built, Water 1 ablated (its row = +5 every 15 m)', w1: { everyMs: 15 * MIN, amount: 5 } },
  // 4. the coin cliff (on rec)
  { id: 'hive75', name: 'rec + Hive 90 → 75 🪙', sched: rec(), hiveCost: 75 },
  { id: 'hive60', name: 'rec + Hive 90 → 60 🪙', sched: rec(), hiveCost: 60 },
  { id: 'gc30', name: 'rec + the gift brings 30 🪙', sched: rec(), giftCoins: 30 },
  { id: 'hive75+gc15', name: 'rec + Hive 75 + the gift brings 15 🪙', sched: rec(), hiveCost: 75, giftCoins: 15 },
  // 5. R6's unlock moves (on rec)
  { id: 'corn', name: 'rec + 🌽 corn from the start (seed 95 🪙, 30 💧)', sched: rec(), plants: { corn: { start: true } } },
  { id: 'garlic', name: 'rec + 🧄 garlic 12 h from the start (seed 280 🪙, 55 💧)', sched: rec(), plants: { garlic: { start: true } } },
  { id: 'corn+garlic', name: 'rec + corn + garlic from the start', sched: rec(), plants: { corn: { start: true }, garlic: { start: true } } },
];
// A candidate schedule from the command line: OFFSETS=1,3,6,… [AMOUNT=5 THEN=30,10] npx tsx tools/rhythm.ts cand
if (process.env.OFFSETS) {
  const [te, ta] = (process.env.THEN ?? '30,10').split(',').map(Number);
  LEVERS.push({ id: 'cand', name: `candidate: +${process.env.AMOUNT ?? 5} at gift +${process.env.OFFSETS} m, then +${ta} every ${te} m`,
    sched: { offsets: process.env.OFFSETS.split(',').map(Number), amount: Number(process.env.AMOUNT ?? 5), thenEvery: te, thenAmount: ta } });
}
const ORIG_BATCH_LEVELS = [...BATCH_LEVELS];
const ORIG = {
  batch0: { ...WELL_BATCHES[0] }, hive: HIVE.cost, hiveCap: HIVE.capacity, plot2Ms: PLOT_UNLOCKS[0].buildMs, plot4Ms: PLOT_UNLOCKS[2].buildMs,
  research: Object.fromEntries(Object.entries(RESEARCH).map(([id, d]) => [id, { cost: d.cost, notes: d.notes, durationMs: d.durationMs }])) as Record<ResearchId, { cost: number; notes: number; durationMs: number }>, start: START.water, gift: TUTORIAL.gift.water, tutPlots: TUTORIAL.plots, plot3Ms: PLOT_UNLOCKS[1].buildMs,
  plants: Object.fromEntries(PLANT_IDS.map((id) => [id, { ...PLANTS[id] }])) as Record<PlantId, (typeof PLANTS)[PlantId]>,
};
let LEVER: Lever = LEVERS[0];
function applyLever(l: Lever) {
  LEVER = l;
  Object.assign(WELL_BATCHES[0], ORIG.batch0, l.batch0 ?? {});
  START.water = l.startWater ?? ORIG.start; TUTORIAL.gift.water = l.giftWater ?? ORIG.gift;
  TUTORIAL.plots = l.tut ? 3 : ORIG.tutPlots; PLOT_UNLOCKS[1].buildMs = l.tut ? 90 * SEC : ORIG.plot3Ms;
  BATCH_LEVELS.splice(0, BATCH_LEVELS.length, ...(l.wellSteps ? [] : ORIG_BATCH_LEVELS));
  if (l.sched) Object.assign(WELL_BATCHES[0], { everyMs: 1000 * DAY, amount: 0 });
  Object.assign(WELL_BATCHES[1], W1_ROW, l.w1 ?? {});
  HIVE.cost = l.hiveCost ?? ORIG.hive;
  REL = schedDrops(l.sched);
  PLANT_IDS.forEach((id) => Object.assign(PLANTS[id], ORIG.plants[id]));
  if (l.tut) { PLANTS.radish.growMs = 4 * SEC; PLANTS.carrot.growMs = 30 * SEC; PLANTS.carrot.waterCost = 2; }
  PLOT_UNLOCKS[0].buildMs = ORIG.plot2Ms; PLOT_UNLOCKS[2].buildMs = l.plot4Wait ? MIN : ORIG.plot4Ms;
  (Object.keys(ORIG.research) as ResearchId[]).forEach((id) => Object.assign(RESEARCH[id], ORIG.research[id]));
  if (l.bookPrices) BOOK_ORDER.forEach((id, k) => Object.assign(RESEARCH[id], { durationMs: bookLen(k), cost: bookPrice(l.bookPrices!, k), notes: 0 }));
  HIVE.capacity = l.h1 ? 99 : ORIG.hiveCap;
  if (l.abund) {
    Object.assign(PLANTS.carrot, { growMs: 20 * SEC, waterCost: 2, seedPrice: 3, sellPrice: 12 });
    Object.assign(PLANTS.pumpkin, { growMs: 2 * MIN, waterCost: 4, seedPrice: 10, sellPrice: 45 });
    Object.assign(PLANTS.peas, { growMs: 5 * MIN, waterCost: 4, sellPrice: 67, seedPrice: 17 }); // A23: the 5 m row, light
    PLOT_UNLOCKS[1].buildMs = 30 * SEC;
  }
  if (l.h1) PLANT_IDS.forEach((id) => { if (PLANTS[id].honey !== undefined) PLANTS[id].hiveMs = 0; });
  for (const [id, p] of Object.entries(l.plants ?? {}) as [PlantId, NonNullable<Lever['plants']>[PlantId]][]) {
    const d = PLANTS[id];
    if (p!.water !== undefined) d.waterCost = p!.water;
    if (p!.sells !== undefined) d.sellPrice = p!.sells;
    if (p!.seed !== undefined) d.seedPrice = p!.seed;
    if (p!.start) d.unlock = 'start';
  }
}
/** Story B: research waits until this time of play (the Almanac on day 2). */
let ALMANAC_FROM = 0;
/** The time the bot is deciding at (for gates that depend on the clock). */
let CUR_NOW = 0;
/** The tutorial policy (#91 W0): greedy = the priciest seed that fits (the ramp bot's); spam = a pumpkin if it fits, else
 * a radish; patient = waits for the pumpkin's water once it can pay for its seed. */
type TutPol = 'greedy' | 'spam' | 'patient' | 'keep';
/** keep (round 4): at most two pumpkins; the third plot stays on quick crops. */
let TUT_POL: TutPol = 'greedy';
/** Story B's first friend: when it was offered in this run (and assumed kept), or null. */
let FRIEND_AT: number | null = null;
/** The schedule's drops (ms after the gift, 💧) up to the horizon. */
function schedDrops(sc: Sched | undefined): [number, number][] {
  if (!sc) return [];
  const out: [number, number][] = sc.offsets.map((m, k) => [m * MIN, sc.amounts?.[k] ?? sc.amount]);
  const last = sc.offsets[sc.offsets.length - 1];
  for (let m = last + sc.thenEvery; m * MIN <= HORIZON; m += sc.thenEvery) out.push([m * MIN, sc.thenAmount]);
  return out;
}
let REL: [number, number][] = [];
/** When this run's gift landed (the schedule's anchor), or null before it. */
let GIFT_AT: number | null = null;
/** Settle to `to`, adding the schedule's drops on the way (only before Water 1 lands). */
function settleTo(s: GameState, from: number, to: number): GameState {
  // A14: with a gift-anchored schedule, the well runs as today (+5 every 15 m from 0:00) until the gift.
  if (LEVER.sched && !LEVER.anchor0 && GIFT_AT === null) for (let at = Math.ceil((from + 1) / (15 * MIN)) * 15 * MIN; at <= to; at += 15 * MIN) {
    s = settle(s, at);
    const w = waterAt(s, at);
    s = { ...s, water: rebaseWater(w, at, Math.min(w.capacity, w.amount + 5)) };
  }
  // The well-step sketch (#82): note when each step's Well level lands (its build's end is fixed once started).
  if (LEVER.wellSteps) {
    const done = wellUpgradeDoneAt(s);
    const k = LEVER.wellSteps.indexOf(s.well.level + 1);
    if (done !== null && done <= to && k >= 0 && STEP_AT[k] === undefined) STEP_AT[k] = done;
  }
  const ev: [number, number][] = [];
  const anchor = LEVER.anchor0 ? 0 : GIFT_AT;
  const firstStep = LEVER.wellSteps ? STEP_AT[0] ?? Infinity : Infinity;
  if (anchor !== null) for (const [rel, amt] of REL) {
    const at = anchor + rel;
    if (at <= from) continue;
    if (at > to) break;
    if (at < firstStep) ev.push([at, amt]);
  }
  ev.push(...stepDrops(from, to));
  ev.sort((a, b) => a[0] - b[0]);
  for (const [at, amt] of ev) {
    s = settle(s, at);
    if (!LEVER.wellSteps && hasResearched(s, 'water1')) continue;
    const w = waterAt(s, at);
    s = { ...s, water: rebaseWater(w, at, Math.min(w.capacity, w.amount + amt)) };
  }
  return settle(s, to);
}
/** When each well step landed in this run (#82 sketch). */
let STEP_AT: number[] = [];
/** The well steps' batches in (from, to]: step k gives WELL_BATCHES[k + 1] from STEP_AT[k] until the next step. */
function stepDrops(from: number, to: number): [number, number][] {
  const out: [number, number][] = [];
  STEP_AT.forEach((t0, k) => {
    if (t0 === undefined) return;
    const end = STEP_AT[k + 1] ?? Infinity, b = WELL_BATCHES[k + 1];
    for (let at = t0 + Math.max(1, Math.ceil((from - t0) / b.everyMs)) * b.everyMs; at <= to && at < end; at += b.everyMs) if (at > from) out.push([at, b.amount]);
  });
  return out;
}
const nextDrop = (now: number) => {
  const st = stepDrops(now, now + 3 * HOUR)[0];
  if (st) return st[0];
  const anchor = LEVER.anchor0 ? 0 : GIFT_AT;
  if (LEVER.wellSteps && STEP_AT[0] !== undefined) return null;
  if (anchor === null) return LEVER.sched ? (Math.floor(now / (15 * MIN)) + 1) * 15 * MIN : null;
  for (const [rel] of REL) if (anchor + rel > now) return anchor + rel;
  return null;
};

// ---------------------------------------------------------------- the bot (tools/drywell.ts's, with Devin's fixes)
const profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
const perWater = (id: PlantId) => profit(id) / PLANTS[id].waterCost;
const shelfOrder = (Object.keys(RESEARCH) as ResearchId[]).filter((id) => chapterOffered(RESEARCH[id].chapter));
const chapterRank: Record<string, number> = { soil: 0, water: 1, bees: 2, herbs: 3 };
function researchGoal(s: GameState): ResearchId | null {
  if (!s.hive.built || CUR_NOW < ALMANAC_FROM) return null;
  const open = shelfOrder.filter((id) => !(LEVER.h1 && RESEARCH[id].knob) && !hasResearched(s, id) && s.research.current?.id !== id && RESEARCH[id].after.every((a) => hasResearched(s, a)));
  open.sort((a, b) => RESEARCH[a].cost - RESEARCH[b].cost || chapterRank[RESEARCH[a].chapter] - chapterRank[RESEARCH[b].chapter]);
  return open[0] ?? null;
}
function honeyWanted(s: GameState): number {
  const g = researchGoal(s);
  if (!g) return 0;
  const queued = s.hive.queue.reduce((n, q) => n + (PLANTS[q].honey ?? 0), 0);
  const growing = s.plots.reduce((n, p) => n + (p && PLANTS[p.plant].honey ? PLANTS[p.plant].honey! : 0), 0);
  return Math.max(0, RESEARCH[g].cost - s.honey - queued - growing);
}
const notesWanted = (s: GameState) => { const g = researchGoal(s); return g && notesOpen(s) ? Math.max(0, RESEARCH[g].notes - s.notes) : 0; };

/** Round 4: the tutorial shows the carrot after 6 harvests and the pumpkin after 20 (A24). */
const harvestsSoFar = (s: GameState) => Object.values(s.harvested).reduce((n, k) => n + k, 0);
const REVEAL: Partial<Record<PlantId, number>> = { carrot: 6, pumpkin: 20 };
const revealed = (s: GameState, id: PlantId) => !LEVER.abund || tutorialDone(s) ||
  (LEVER.reveal2 && id === 'pumpkin' ? s.harvested.carrot >= LEVER.reveal2 : harvestsSoFar(s) >= (REVEAL[id] ?? 0));
/** Round 6: the book's shelf in a fixed order, on Desmond's ladder (×5 past 15 h, A26), priced in honey (×3 past the list). */
const BOOK_ORDER: ResearchId[] = ['soil1', 'water1', 'soil2', 'water2', 'soil3', 'water3', 'soil4', 'water4', 'soil5', 'water5'];
const BOOK_LEN = [10 * SEC, MIN, 5 * MIN, 30 * MIN, 3 * HOUR, 15 * HOUR];
const bookLen = (k: number) => (k < BOOK_LEN.length ? BOOK_LEN[k] : BOOK_LEN[BOOK_LEN.length - 1] * 5 ** (k - BOOK_LEN.length + 1));
const bookPrice = (ps: number[], k: number) => (k < ps.length ? ps[k] : ps[ps.length - 1] * 3 ** (k - ps.length + 1));
const jarHoney = () => (LEVER.bookPrices ? [0, 1, 2].reduce((n, k) => n + bookPrice(LEVER.bookPrices!, k), 0) : 0);
/** Round 6: the friend's gifts, ms after keeping (first, second, third). */
const giftAt = (k: number) => [LEVER.firstGiftH ?? 1, LEVER.gift2H ?? (LEVER.firstGiftH ?? 1) + 12, (LEVER.gift2H ?? (LEVER.firstGiftH ?? 1) + 12) + 12][k] * HOUR;
const wellGateOpen = (now: number) => !LEVER.gateWell || (FRIEND_AT !== null && now >= FRIEND_AT + giftAt(2));
function choose(pol: CropPolicy, s: GameState, water: number): PlantId | 'wait' | null {
  const cap = WELL_LEVELS[s.well.level].capacity;
  const gift = s.giftSeeds.find((id) => s.seeds[id] > 0);
  if (gift) return PLANTS[gift].waterCost <= water ? gift : 'wait';
  const have = (id: PlantId) => s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice;
  const afford = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'herb' && seedUnlocked(s, id) && revealed(s, id) && have(id) && PLANTS[id].waterCost <= cap);
  if (!afford.length) return null;
  const fits = afford.filter((id) => PLANTS[id].waterCost <= water);
  if (honeyWanted(s) > 0 && hiveTakesFlowers(s) && s.hive.queue.length < hiveCapacity(s) && afford.includes('sunflower')) return fits.includes('sunflower') ? 'sunflower' : 'wait';
  if (!tutorialDone(s) && TUT_POL !== 'greedy') {
    const pk = afford.includes('pumpkin');
    if (TUT_POL === 'patient' && pk) return fits.includes('pumpkin') ? 'pumpkin' : 'wait';
    if (TUT_POL === 'keep' && s.plots.filter((p) => p?.plant === 'pumpkin').length >= 2) return fits.filter((id) => id !== 'pumpkin').sort((a, b) => PLANTS[b].seedPrice - PLANTS[a].seedPrice)[0] ?? 'wait';
    // Round 6 (two-kind reveal): the tapper follows the hint and taps carrots until the pumpkin shows (A29).
    if (TUT_POL === 'spam' && LEVER.reveal2 && !pk && afford.includes('carrot')) return fits.includes('carrot') ? 'carrot' : 'wait';
    if (TUT_POL === 'spam') return pk && fits.includes('pumpkin') ? 'pumpkin' : fits.includes('radish') ? 'radish' : 'wait';
  }
  if (pol === 'priciest' || !tutorialDone(s)) return fits.sort((a, b) => PLANTS[b].seedPrice - PLANTS[a].seedPrice || PLANTS[b].sellPrice - PLANTS[a].sellPrice)[0] ?? 'wait';
  const crops = (ids: PlantId[]) => ids.filter((id) => PLANTS[id].kind !== 'fruit').sort((a, b) => perWater(b) - perWater(a));
  if (pol === 'perWater') return crops(fits)[0] ?? 'wait';
  if (pol === 'quick') return fits.filter((id) => PLANTS[id].kind !== 'fruit').sort((a, b) => profit(b) / PLANTS[b].growMs - profit(a) / PLANTS[a].growMs)[0] ?? 'wait';
  const best = crops(afford)[0];
  return best && fits.includes(best) ? best : 'wait';
}

type Act = { s: GameState; what: string } | null;
/** O4: a player who doesn't keep the queues full starts builds and studies only on every other visit. */
let LAZY = false, LAZY_SKIP = false;
function tryBuild(pol: BuildPolicy, s: GameState, now: number): Act {
  if (LAZY_SKIP) return null;
  if (isBuilding(s)) return null;
  const hive = hiveStatus(s, now);
  const opts: { id: string; cost: number; run: () => ReturnType<typeof buildHive> }[] = [];
  if (hive.kind === 'available') opts.push({ id: 'hive', cost: hive.cost, run: () => buildHive(s, now) });
  const plot = plotBuildStatus(s, now);
  if (plot.kind === 'idle' && plot.next && !nextPlotHeld(s)) opts.push({ id: 'plot', cost: plot.next.cost, run: () => unlockPlot(s, now) });
  const well = WELL_LEVELS[s.well.level + 1];
  if (well && s.hive.built && wellGateOpen(now)) opts.push({ id: `well${s.well.level + 2}`, cost: well.cost, run: () => upgradeWell(s, now) }); // A6
  if (!opts.length) return null;
  let pick = opts.slice().sort((a, b) => a.cost - b.cost)[0];
  if (pol === 'hiveFirst' && opts.find((o) => o.id === 'hive')) pick = opts.find((o) => o.id === 'hive')!;
  if (s.coins < pick.cost) return null;
  const r = pick.run();
  return r.ok ? { s: r.state, what: pick.id } : null;
}

/** One meaningful action the policy would take now, or null. Pure (also used by the stay-rung lookahead). */
function act(pol: CropPolicy, bpol: BuildPolicy, s: GameState, now: number): Act {
  CUR_NOW = now;
  if (LEVER.plot4Wait) TUTORIAL.plots = s.plots.some((p) => p?.plant === 'pumpkin') ? 4 : 3;
  for (let i = 0; i < s.plots.length; i++) {
    const p = s.plots[i];
    if (!p || p.friend) continue;
    const st = tileStatus(s, i, now);
    if (st.kind === 'waiting' && waterAt(s, now).amount >= drinkCost(s, i)) {
      const r = giveDrink(s, i, now);
      if (r.ok) return { s: r.state, what: `drink ${p.plant}` };
    }
    if (st.kind !== 'ready') continue;
    const flower = PLANTS[p.plant].honey !== undefined;
    // A5 (D65): one bloom waits for the bees until the Hive is started; from the start of its build the bees take it
    // (D174, built), through harvest(…, 'bees') so the game's unlessStuck guard applies.
    const firstBloom = s.plots.findIndex((q, j) => !!q && PLANTS[q.plant].honey !== undefined && tileStatus(s, j, now).kind === 'ready');
    const broke = !PLANT_IDS.some((id) => seedUnlocked(s, id) && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice));
    if (flower && !hiveTakesFlowers(s) && i === firstBloom && !broke) continue;
    let use: HarvestUse = 'sell';
    if (flower && hiveTakesFlowers(s) && hiveHasRoom(s)) use = 'bees';
    else if (notesWanted(s) > 0) use = 'notes';
    const r = harvest(s, i, now, use);
    const ok = r.ok ? r : harvest(s, i, now, 'sell');
    if (ok.ok) return { s: ok.state, what: `harvest ${p.plant}${r.ok ? ` → ${use}` : ''}` };
  }
  const g = researchGoal(s);
  if (!LAZY_SKIP && g && !s.research.current && s.honey >= RESEARCH[g].cost && s.notes >= RESEARCH[g].notes) {
    const r = startResearch(s, g, now);
    if (r.ok) return { s: r.state, what: `research ${g}` };
  }
  const b = tryBuild(bpol, s, now);
  if (b) return b;
  const free = freePlots(s);
  if (free.length) {
    const pick = choose(pol, s, waterAt(s, now).amount);
    if (pick && pick !== 'wait') {
      const r = buyAndPlant(s, free[0], pick, now, fixedRng);
      if (r.ok) return { s: r.state, what: `plant ${pick}` };
    }
  }
  return null;
}

function nextEvent(s: GameState, now: number): number {
  const ts: number[] = [];
  s.plots.forEach((p, i) => {
    if (!p) return;
    const st = tileStatus(s, i, now);
    if (st.kind === 'growing' || st.kind === 'seeding') ts.push(now + st.remainingMs);
  });
  const wd = wellUpgradeDoneAt(s); if (wd !== null) ts.push(wd);
  const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(now + pb.remainingMs);
  const hv = hiveStatus(s, now);
  if (hv.kind === 'building') ts.push(now + hv.remainingMs);
  if (hv.kind === 'built' && hv.nextHoneyInMs !== null) ts.push(now + hv.nextHoneyInMs);
  const rd = researchDoneAt(s); if (rd !== null) ts.push(rd);
  const wn = waterAt(s, now).nextInMs; if (wn !== null) ts.push(now + wn);
  const nd = nextDrop(now); if (nd !== null) ts.push(nd);
  if (ALMANAC_FROM > now && ALMANAC_FROM < Infinity) ts.push(ALMANAC_FROM);
  const t = Math.min(...ts.filter((x) => x > now));
  return Number.isFinite(t) ? t : now + HOUR;
}

/** The stay rung: time from now until the policy has a meaningful action (∞ if none within LOOK). */
function stayRung(pol: CropPolicy, bpol: BuildPolicy, s: GameState, now: number): number {
  let u = now, st = s;
  while (u - now <= LOOK) {
    const n = nextEvent(st, u);
    st = settleTo(st, u, n); u = n;
    if (act(pol, bpol, st, u)) return u - now;
  }
  return Infinity;
}

/** The promise rung: the longest timer running (crops, builds, the study). */
function promise(s: GameState, now: number): number {
  const ts = [0];
  s.plots.forEach((p, i) => { if (!p) return; const st = tileStatus(s, i, now); if (st.kind === 'growing') ts.push(st.remainingMs); });
  const wd = wellUpgradeDoneAt(s); if (wd !== null) ts.push(wd - now);
  const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(pb.remainingMs);
  const hv = hiveStatus(s, now); if (hv.kind === 'building') ts.push(hv.remainingMs);
  const rd = researchDoneAt(s); if (rd !== null) ts.push(rd - now);
  return Math.max(...ts);
}
/** Water stops the garden: a free plot and a seed the player can pay for, but no seed's water fits. */
function waterBlocked(s: GameState, now: number): boolean {
  if (!freePlots(s).length) return false;
  const pay = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'herb' && seedUnlocked(s, id) && revealed(s, id) && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice));
  const w = waterAt(s, now).amount;
  return pay.length > 0 && !pay.some((id) => PLANTS[id].waterCost <= w);
}
const growing = (s: GameState, now: number) => s.plots.some((p, i) => !!p && ['growing', 'seeding'].includes(tileStatus(s, i, now).kind));

/** Firsts the bot can reach (G2): each new plant planted, the gardener's gift, the first plot, the Hive, first honey,
 * first notes, Well 2, each chapter level and each knob's first level. (Not reached by the bot: Let it stay, friends,
 * the Meadow, going to seed, pairing.) */
function firstsOf(s: GameState, planted: Set<PlantId>, notesUsed: boolean): string[] {
  const out = [...planted].map((id) => `${PLANTS[id].emoji}`);
  if (tutorialDone(s)) out.push('gift');
  if (ownedPlots(s) > 1) out.push('plot');
  if (s.hive.built) out.push('Hive');
  if (s.hive.madeHoney || s.honey > 0) out.push('🍯');
  if (notesUsed) out.push('📖');
  if (s.well.level >= 1) out.push('Well 2');
  for (const id of s.research.done) out.push(RESEARCH[id].knob ? (RESEARCH[id].level === 1 ? id : '') : id);
  return out.filter(Boolean);
}

// ---------------------------------------------------------------- send-off fit (R6)
type Fit = 'ok' | 'water' | 'coins' | 'both' | 'plots' | 'none';
function sendOff(s: GameState, now: number, away: number): Fit {
  const lo = away / 2, hi = away * 2, inW = (ms: number) => ms >= lo && ms <= hi;
  // Running timers count (crops and builds and the study), as does anything startable now.
  const running: number[] = [];
  s.plots.forEach((p, i) => { if (!p) return; const st = tileStatus(s, i, now); if (st.kind === 'growing') running.push(st.remainingMs); });
  const pr = promise(s, now); running.push(pr);
  CUR_NOW = now;
  if (FRIEND_AT !== null && FRIEND_AT <= now) { // story B: the kept friend's next gift (every 12 h) and Grown (56 h) are promises
    const gift = FRIENDS.giftMs, first = FRIEND_AT + (LEVER.firstGiftH !== undefined ? LEVER.firstGiftH * HOUR : gift);
    running.push(now < first ? first - now : first + gift * (Math.floor((now - first) / gift) + 1) - now);
    if (FRIEND_AT + 56 * HOUR > now) running.push(FRIEND_AT + 56 * HOUR - now);
  }
  if (running.some(inW)) return 'ok';
  if (!isBuilding(s)) {
    const pb = plotBuildStatus(s, now);
    if (pb.kind === 'idle' && pb.next && s.coins >= pb.next.cost && inW(pb.next.buildMs)) return 'ok';
    const wl = WELL_LEVELS[s.well.level + 1];
    if (s.hive.built && wl && s.coins >= wl.cost && inW(wl.buildMs)) return 'ok';
    if (hiveStatus(s, now).kind === 'available' && s.coins >= HIVE.cost && inW(HIVE.buildMs)) return 'ok';
  }
  const g = researchGoal(s);
  if (g && !s.research.current && s.honey >= RESEARCH[g].cost && s.notes >= RESEARCH[g].notes && inW(RESEARCH[g].durationMs)) return 'ok';
  const w = waterAt(s, now).amount;
  const cands = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'herb' && seedUnlocked(s, id) && inW(PLANTS[id].growMs));
  if (!cands.length) return 'none';
  const coinOk = (id: PlantId) => s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice, waterOk = (id: PlantId) => PLANTS[id].waterCost <= w;
  if (cands.some((id) => coinOk(id) && waterOk(id))) return freePlots(s).length ? 'ok' : 'plots';
  if (cands.some(coinOk)) return 'water';
  if (cands.some(waterOk)) return 'coins';
  return 'both';
}

// ---------------------------------------------------------------- #91 offset tracks (O1–O4)
type Track = 'crops' | 'builds' | 'hive' | 'research' | 'friends';
const TRACKS: Track[] = ['crops', 'builds', 'hive', 'research', 'friends'];
/** Every running timer by track: [full length, remaining] (ms). */
function timers(s: GameState, now: number): Record<Track, [number, number][]> {
  const out: Record<Track, [number, number][]> = { crops: [], builds: [], hive: [], research: [], friends: [] };
  s.plots.forEach((p, i) => { if (!p) return; const st = tileStatus(s, i, now); if (st.kind === 'growing') out.crops.push([PLANTS[p.plant].growMs, st.remainingMs]); });
  const pb = plotBuildStatus(s, now); if (pb.kind === 'building') out.builds.push([pb.progress < 1 ? pb.remainingMs / (1 - pb.progress) : pb.remainingMs, pb.remainingMs]);
  const hv = hiveStatus(s, now);
  if (hv.kind === 'building') out.builds.push([HIVE.buildMs, hv.remainingMs]);
  if (hv.kind === 'built' && hv.nextHoneyInMs !== null && s.hive.queue.length) out.hive.push([PLANTS[s.hive.queue[0]].hiveMs ?? hv.nextHoneyInMs, hv.nextHoneyInMs]);
  const wd = wellUpgradeDoneAt(s); if (wd !== null) out.builds.push([WELL_LEVELS[s.well.level + 1].buildMs, wd - now]);
  const rd = researchDoneAt(s); if (rd !== null && s.research.current) out.research.push([RESEARCH[s.research.current.id].durationMs, rd - now]);
  if (FRIEND_AT !== null && FRIEND_AT <= now) {
    const gift = FRIENDS.giftMs, first = FRIEND_AT + (LEVER.firstGiftH !== undefined ? LEVER.firstGiftH * HOUR : gift);
    if (now < first) out.friends.push([first - FRIEND_AT, first - now]);
    else { const nx = first + gift * (Math.floor((now - first) / gift) + 1); out.friends.push([gift, nx - now]); }
    if (FRIEND_AT + 56 * HOUR > now) out.friends.push([56 * HOUR, FRIEND_AT + 56 * HOUR - now]);
  }
  return out;
}
/** O1: short, medium and long all running. Session 1 bins by a timer's length; later visits (away given) take the
 * short one by length (≤ 10% of the time away) and the medium and long ones by what's left (long: lasts the absence). */
function o1ok(s: GameState, now: number, away?: number): boolean {
  const all = TRACKS.flatMap((k) => timers(s, now)[k]);
  if (away === undefined) return all.some(([l]) => l <= 5 * MIN) && all.some(([l]) => l > 5 * MIN && l < HOUR) && all.some(([l]) => l >= HOUR);
  return all.some(([l]) => l <= 0.1 * away) && all.some(([l, r]) => l > 0.1 * away && r < away) && all.some(([, r]) => r >= away);
}
const SNAPS = [10 * MIN, 30 * MIN, 2 * HOUR, 16 * HOUR, DAY + 16 * HOUR, 2 * DAY + 4 * HOUR, 2 * DAY + 16 * HOUR];

// ---------------------------------------------------------------- one run
interface Visit {
  start: number; end: number; acts: number[]; firsts: [number, string][]; deadMs: number;
  leaveRung: number; leavePromise: number; capped: boolean; fit: Fit | null; away: number | null; arrival: GameState; fitArrival?: Fit;
  arrivalWater: number;
  /** #91 W1: minutes present with the garden stopped by water (dry, nothing growing or building, a seed affordable). */
  w1Ms: number;
  /** …the same, but with a build, a study or the Hive running (KC's complaint was "nothing building"). */
  w1BusyMs: number;
}
interface Run {
  visits: Visit[]; samples: { t: number; wait: number; promise: number; water: number }[]; marks: Record<number, number>;
  giftAt: number; used: number[]; learned: Partial<Record<ResearchId | 'hive', number>>;
  /** #91: seconds water-blocked before the first pumpkin is planted (W0), when it was planted, when the first friend was
   * offered (any kind, story B's "first ready plant after the Hive"), and the first of a keepable kind (FRIENDS.kinds). */
  w0: number; pumpkinAt: number; friendAt: number | null; friendKindAt: number | null;
  /** O1 (present ms meeting it, present ms counted) for session 1 from minute 10, and later visits; O2 snapshots;
   * O3 first timer per track; O4 present ms with the build slot / the open book empty; coins earned; firsts by day 3. */
  o1s1: [number, number]; o1later: [number, number]; snaps: Record<Track, number[]>[]; join: Partial<Record<Track, number>>;
  slotEmpty: [number, number]; bookEmpty: [number, number]; earned: number; firsts: number; firstActEnd: number;
  /** Round 4: harvest times; the tutorial's new things; dry seconds before the gift; coins in the 10 s after the gift
   * (incl. its 🪙); pumpkins planted in the tutorial; what the gift's water went to; first honey. Round 5: when the
   * book opened (the page) and the honey banked then; when Well 2 was first affordable while present. */
  harvests: number[]; news: [number, string][]; w0g: number; coinsGift: number; pumpkins: number; giftUse: string; firstHoney: number;
  pageAt: number; honeyAtPage: number; well2At: number; s1CoinsMax: number;
  studies: [number, ResearchId][]; burstEnd: string; s1CoinsEnd: number;
}
const MARKS = [15, 30];
const TRACKED: ResearchId[] = ['soil1', 'water1', 'water2', 'soil3'];

function runOne(pol: CropPolicy, bpol: BuildPolicy, x: number, visitsAt: number[], horizon: number, trace = false): Run {
  let s = newGame(0);
  GIFT_AT = null; FRIEND_AT = null; STEP_AT = [];
  ALMANAC_FROM = !LEVER.storyB || LEVER.almanacDay1 ? 0 : LEVER.firstGiftH !== undefined ? Infinity : DAY;
  let friendKindAt: number | null = null, pumpkinAt = Infinity, w0 = 0;
  const o1s1: [number, number] = [0, 0], o1later: [number, number] = [0, 0], slotEmpty: [number, number] = [0, 0], bookEmpty: [number, number] = [0, 0];
  const snaps: Record<Track, number[]>[] = [], join: Partial<Record<Track, number>> = {};
  let earned = 0, firstActEnd = Infinity;
  const studies: [number, ResearchId][] = []; let burstEnd = '', s1CoinsEnd = NaN;
  const harvests: number[] = [], news: [number, string][] = [], newsSeen = new Set<string>();
  let s1CoinsMax = 0, w0g = 0, coinsGift = 0, pumpkins = 0, giftUse = '', firstHoney = Infinity, honeyAtPage = NaN, well2At = Infinity;
  const addNews = (at: number, k: string) => { if (!newsSeen.has(k)) { newsSeen.add(k); news.push([at, k]); } };
  const newsCheck = (at: number) => {
    if (GIFT_AT !== null) return;
    const running = s.plots.filter((p, i) => !!p && ['growing', 'ready'].includes(tileStatus(s, i, at).kind)).length;
    if (harvestsSoFar(s) > 0) addNews(at, 'harvest');
    if (isBuilding(s) || ownedPlots(s) > 1) addNews(at, 'builder');
    if (running >= 2) addNews(at, 'two at once');
    if (LEVER.abund && harvestsSoFar(s) >= REVEAL.carrot!) addNews(at, 'carrot');
    if (ownedPlots(s) >= 3) addNews(at, 'third plot');
    if (running >= 3) addNews(at, 'three at once');
    if (LEVER.abund && revealed(s, 'pumpkin')) addNews(at, 'pumpkin seed');
    if (ownedPlots(s) >= 4 || (ownedPlots(s) >= 3 && isBuilding(s))) addNews(at, 'plot 4');
    if (s.plots.some((p) => p?.plant === 'pumpkin')) addNews(at, 'pumpkin planted');
  };
  const awayOf = (k: number) => (visitsAt[k + 1] !== undefined ? visitsAt[k + 1] - visitsAt[k] : null);
  let t = 0, here = true, vi = 0;
  const planted = new Set<PlantId>();
  let notesUsed = false;
  const seen = new Set<string>();
  const visits: Visit[] = [];
  let cur: Visit = { start: 0, end: 0, acts: [], firsts: [], deadMs: 0, leaveRung: 0, leavePromise: 0, capped: false, fit: null, away: null, arrival: s, arrivalWater: START.water, w1Ms: 0, w1BusyMs: 0 };
  const samples: Run['samples'] = [];
  const used = [0, 0, 0];
  const learned: Run['learned'] = {};
  const noteFirsts = () => {
    newsCheck(t);
    if (here && vi === 0) s1CoinsMax = Math.max(s1CoinsMax, s.coins);
    if (firstHoney === Infinity && s.honey > 0) firstHoney = t;
    if (Number.isNaN(honeyAtPage) && t >= ALMANAC_FROM && ALMANAC_FROM > 0) honeyAtPage = s.honey;
    if (here && well2At === Infinity && s.hive.built && wellGateOpen(t) && (s.well.level >= 1 || s.coins >= WELL_LEVELS[1].cost)) well2At = t;
    for (const f of firstsOf(s, planted, notesUsed)) if (!seen.has(f)) { seen.add(f); if (here) cur.firsts.push([t, f]); else pendingFirsts.push(f); }
    for (const id of TRACKED) if (learned[id] === undefined && hasResearched(s, id)) learned[id] = t;
    if (learned.hive === undefined && s.hive.built) learned.hive = t;
    if (LEVER.firstGiftH !== undefined && FRIEND_AT !== null && t >= FRIEND_AT + LEVER.firstGiftH * HOUR && !seen.has('gift1')) { seen.add('gift1'); if (here) cur.firsts.push([t, 'gift1']); else pendingFirsts.push('gift1'); }
  };
  let pendingFirsts: string[] = [];
  const marks: Record<number, number> = {};
  const advance = (to: number) => {
    for (const m of MARKS) if (t < m * MIN && m * MIN <= to && vi === 0) marks[m] = promise(settleTo(s, t, m * MIN), m * MIN);
    for (const at of SNAPS) if (t < at && at <= to) { const st = settleTo(s, t, at); const tm = timers(st, at); snaps.push(Object.fromEntries(TRACKS.map((k) => [k, tm[k].map(([len]) => len)])) as Record<Track, number[]>); }
    if (here && to > t) {
      const dt = to - t;
      if (vi === 0 && t >= 10 * MIN) { o1s1[1] += dt; if (o1ok(s, t)) o1s1[0] += dt; }
      const aw = awayOf(vi);
      if (vi > 0 && aw) { o1later[1] += dt; if (o1ok(s, t, aw)) o1later[0] += dt; }
      slotEmpty[1] += dt; if (!isBuilding(s)) slotEmpty[0] += dt;
      if (s.hive.built && CUR_NOW >= ALMANAC_FROM) { bookEmpty[1] += dt; if (!s.research.current) bookEmpty[0] += dt; }
    }
    { const tm = timers(s, t); for (const k of TRACKS) if (join[k] === undefined && tm[k].length) join[k] = t; }
    if (here && !growing(s, t)) {
      const busy = isBuilding(s) || !!s.research.current || s.hive.queue.length > 0;
      if (!busy) cur.deadMs += to - t;
      if (waterBlocked(s, t)) { if (busy) cur.w1BusyMs += to - t; else cur.w1Ms += to - t; }
    }
    s = settleTo(s, t, to); t = to;
    noteFirsts();
  };
  if (LEVER.rocks) { cur.acts.push(0); cur.firsts.push([0, 'clear']); join.builds = 0; addNews(0, 'soil'); advance(3 * SEC); }
  while (t < horizon) {
    if (here) {
      LAZY_SKIP = LAZY && vi % 2 === 1;
      const a = act(pol, bpol, s, t);
      if (a) {
        if (a.what.startsWith('plant ')) planted.add(a.what.slice(6) as PlantId);
        if (a.what === 'plant pumpkin' && pumpkinAt === Infinity) pumpkinAt = t;
        if (a.what === 'plant pumpkin' && GIFT_AT === null) pumpkins++;
        if (a.what.startsWith('harvest ')) harvests.push(t);
        if (GIFT_AT !== null && !giftUse && a.what.startsWith('plant ') && a.what !== 'plant sunflower') giftUse = a.what.slice(6);
        if (LEVER.storyB && a.what.startsWith('harvest ') && (s.hive.built || (LEVER.friendAtHiveStart && s.hive.buildStartedAt !== null))) { // story B beat 3: the first ready plant after the Hive turns toward you
          const kind = a.what.split(' ')[1] as PlantId;
          if (FRIEND_AT === null) {
            FRIEND_AT = t; cur.firsts.push([t, 'friend']);
            if (LEVER.firstGiftH !== undefined && !LEVER.almanacDay1 && !LEVER.pageNextVisit) ALMANAC_FROM = t + LEVER.firstGiftH * HOUR;
          }
          if (friendKindAt === null && FRIENDS.kinds.includes(kind)) friendKindAt = t;
        }
        if (a.what.endsWith('→ notes')) notesUsed = true;
        if (a.what.startsWith('research ')) studies.push([t, a.what.slice(9) as ResearchId]);
        const spent = waterAt(s, t).amount - waterAt(a.s, t).amount;
        if (spent > 0) used[Math.min(2, Math.floor(t / DAY))] += spent;
        if (a.s.coins > s.coins && a.what.startsWith('harvest')) earned += a.s.coins - s.coins;
        if (firstActEnd === Infinity) firstActEnd = LEVER.rocks ? 3 * SEC : t;
        s = a.s; cur.acts.push(t);
        if (GIFT_AT === null && tutorialDone(s)) { GIFT_AT = t; addNews(t, 'gift'); s = { ...s, coins: s.coins + (LEVER.giftCoins ?? 0) }; }
        if (GIFT_AT !== null && t <= GIFT_AT + 10 * SEC) coinsGift = Math.max(coinsGift, s.coins);
        newsCheck(t);
        if (trace) console.log(mm(t), a.what, `🪙${s.coins}`, `💧${waterAt(s, t).amount}`);
        advance(t + THINK);
        continue;
      }
      const r = stayRung(pol, bpol, s, t);
      if (pumpkinAt === Infinity && !tutorialDone(s) && freePlots(s).length && choose(pol, s, waterAt(s, t).amount) === 'wait') w0 += Math.min(r, HOUR);
      if (!tutorialDone(s) && waterBlocked(s, t)) w0g += Math.min(r, HOUR);
      const capped = vi === 0 && t >= S1_CAP && horizon === S1_RUN;
      const bedtime = (t + r) % DAY >= 16 * HOUR || Math.floor((t + r) / DAY) > Math.floor(t / DAY); // 23:00: everyone sleeps
      if ((r <= x * MIN || (!STRICT && !tutorialDone(s))) && !capped && !bedtime && t + r < horizon) {
        if (vi === 0 && t < S1_CAP) samples.push({ t, wait: r, promise: promise(s, t), water: waterAt(s, t).amount });
        while ((visitsAt[vi + 1] ?? Infinity) <= t + r) vi++; // a check-in inside a long visit is part of it
        const to = t + r;
        while (t < to) advance(Math.min(nextEvent(s, t), to));
        continue;
      }
      if (vi === 0) samples.push({ t, wait: r, promise: promise(s, t), water: waterAt(s, t).amount });
      cur.end = t; cur.leaveRung = r; cur.leavePromise = promise(s, t);
      if (vi === 0) s1CoinsEnd = s.coins;
      if (!burstEnd && ALMANAC_FROM <= t && ALMANAC_FROM >= cur.start) { const g = researchGoal(s); burstEnd = `${s.research.current ? 'running' : 'idle'}·${g && s.honey < RESEARCH[g].cost ? 'honey' : 'other'}`; } cur.capped = capped || (horizon !== S1_RUN && t + r >= horizon);
      const next = visitsAt[vi + 1];
      if (next !== undefined && next < horizon) { cur.away = next - t; cur.fit = sendOff(s, t, next - t); cur.fitArrival = sendOff(cur.arrival, cur.start, next - cur.start); }
      if (trace) console.log(mm(t), `LEAVE (stay rung ${mm(r)}, promise ${mm(cur.leavePromise)}${cur.fit ? `, send-off ${cur.fit}` : ''})`);
      visits.push(cur);
      here = false;
      if (horizon === S1_RUN) break;
    } else {
      const nextVisit = visitsAt[vi + 1] ?? horizon;
      advance(Math.min(nextEvent(s, t), nextVisit, horizon));
      if (t >= nextVisit && nextVisit < horizon) {
        vi++; here = true;
        if (LEVER.pageNextVisit && FRIEND_AT !== null && ALMANAC_FROM === Infinity && t >= FRIEND_AT + giftAt(0)) { ALMANAC_FROM = t; s = { ...s, honey: s.honey + jarHoney() }; }
        cur = { start: t, end: t, acts: [], firsts: pendingFirsts.map((f) => [t, f] as [number, string]), deadMs: 0, leaveRung: 0, leavePromise: 0, capped: false, fit: null, away: null, arrival: s, arrivalWater: waterAt(s, t).amount, w1Ms: 0, w1BusyMs: 0 };
        pendingFirsts = [];
      }
    }
  }
  if (here) { cur.end = t; visits.push(cur); }
  return { visits, samples, marks, giftAt: GIFT_AT ?? 0, used, learned, w0, pumpkinAt, friendAt: FRIEND_AT, friendKindAt,
    o1s1, o1later, snaps, join, slotEmpty, bookEmpty, earned, firsts: seen.size, firstActEnd,
    harvests, news, w0g, coinsGift, pumpkins, giftUse, firstHoney, pageAt: ALMANAC_FROM, honeyAtPage, well2At, s1CoinsMax, studies, burstEnd, s1CoinsEnd };
}

// ---------------------------------------------------------------- scoring
const median = (xs: number[]) => { const a = xs.filter((v) => !Number.isNaN(v)).sort((p, q) => p - q); return a.length ? a[Math.floor((a.length - 1) / 2)] : NaN; };
const mm = (ms: number) => (ms === Infinity ? '∞' : ms >= HOUR ? `${Math.floor(ms / HOUR)}h${String(Math.round((ms % HOUR) / MIN)).padStart(2, '0')}` : ms >= MIN ? `${Math.floor(ms / MIN)}:${String(Math.round((ms % MIN) / SEC)).padStart(2, '0')}` : `${Math.round(ms / SEC)}s`);
const short = (ms: number) => (ms === Infinity ? '∞' : ms >= HOUR ? `${(ms / HOUR).toFixed(1)}h` : ms >= MIN ? `${Math.round(ms / MIN)}m` : `${Math.round(ms / SEC)}s`);

/** R1 restated (§1.7): idle waits only (nothing the policy can do), from the gift on; a cliff is a new longest wait
 * more than 3× the longest so far (waits under 30 s don't set or break records, A11). Returns the record ladder. */
function r1(run: Run, floor = 30 * SEC): { records: string[]; cliffs: string[] } {
  let longest = 0; const records: string[] = [], cliffs: string[] = [];
  for (const smp of run.samples) {
    if (smp.t < run.giftAt || smp.wait === Infinity || smp.wait < floor || smp.wait <= longest) continue;
    const tag = `${short(smp.wait)}@${Math.round((smp.t - run.giftAt) / MIN)}`;
    if (longest && smp.wait > 3 * longest) cliffs.push(`${short(longest)}→${tag}`);
    records.push(tag); longest = smp.wait;
  }
  return { records, cliffs };
}
/** R2 restated: the stay rung by band of minutes after the gift (time-weighted median); limits 10–20 ≤ 5 m, 20–40 ≤ 10 m,
 * 40–60 within 10–20 m (still climbing). Promise at 15 / 30 m of play. */
const BANDS: [number, number, number, number][] = [[10, 20, 0, 5], [20, 40, 0, 10], [40, 60, 10, 20]];
function r2(run: Run) {
  const g = run.giftAt;
  const band = BANDS.map(([a, b]) => {
    const ws: [number, number][] = [];
    for (const smp of run.samples) {
      if (smp.wait === Infinity) continue;
      const ov = Math.min(g + b * MIN, smp.t + smp.wait) - Math.max(g + a * MIN, smp.t);
      if (ov > 0) ws.push([smp.wait, ov]);
    }
    ws.sort((p, q) => p[0] - q[0]);
    const tot = ws.reduce((n, w) => n + w[1], 0);
    let acc = 0; for (const [w, ov] of ws) { acc += ov; if (acc >= tot / 2) return w; }
    return 0;
  });
  const ok = BANDS.every(([, , lo, hi], k) => band[k] >= lo * MIN && band[k] <= hi * MIN) && (run.marks[15] ?? 0) >= 10 * MIN && (run.marks[30] ?? 0) >= 30 * MIN;
  return { band, p15: run.marks[15] ?? 0, p30: run.marks[30] ?? 0, ok };
}
/** R3 restated: x 2, 5, 10, 20 distinct and in order, each ≥ 4 m after the last (5 ± 1); x 1 may leave with x 2. */
const r3pass = (lv: number[]) => lv[1] >= lv[0] && [2, 3, 4].every((k) => lv[k] !== Infinity && lv[k] - lv[k - 1] >= 4 * MIN);
const r3exits = (lv: number[]) => 1 + [2, 3, 4].filter((k) => lv[k] - lv[k - 1] >= 4 * MIN).length;
/** R3b: water ends the racer's (x 20) first session within 60–90 m. */
const r3b = (l: number) => l >= 60 * MIN && l <= 90 * MIN;
/** Longest stretch present without a first, from the gift to the end (G2 / D1 in session 1). */
function noFirst(v: Visit, from: number): number {
  const fts = [from, ...v.firsts.map(([t]) => t).filter((t) => t > from), v.end];
  let d = 0; for (let k = 1; k < fts.length; k++) d = Math.max(d, fts[k] - fts[k - 1]);
  return d;
}

interface S1Row { pol: CropPolicy; b: BuildPolicy; leave: number[]; promise: number[]; rung: number[]; inf: Run; r1: ReturnType<typeof r1>; r1m: ReturnType<typeof r1>; r2: ReturnType<typeof r2>; g2: number[]; idleWet: number }
function sessionOne(lever: Lever, detail: boolean) {
  applyLever(lever);
  const rows: S1Row[] = [];
  for (const pol of POLS) for (const b of BUILDS) {
    const leave: number[] = [], prom: number[] = [], rung: number[] = [], g2: number[] = [];
    for (const x of XS) {
      const r = runOne(pol, b, x, [0], S1_RUN);
      const v = r.visits[0];
      leave.push(v.capped ? Infinity : v.end); prom.push(v.leavePromise); rung.push(v.leaveRung); g2.push(noFirst(v, r.giftAt));
    }
    const inf = runOne(pol, b, 1e9, [0], S1_RUN);
    // The coin cliff: idle minutes (x = ∞, 2 h, from the gift) while the tank held ≥ 3 💧 (a peas' worth): water wasn't the block.
    const idleWet = inf.samples.filter((z) => z.t >= inf.giftAt && z.t < S1_CAP && z.water >= 3 && z.wait !== Infinity).reduce((n, z) => n + Math.min(z.wait, S1_CAP - z.t), 0);
    rows.push({ pol, b, leave, promise: prom, rung, inf, r1: r1(inf), r1m: r1(inf, MIN), r2: r2(inf), g2, idleWet });
  }
  const r3ok = rows.filter((r) => r3pass(r.leave)).length;
  const r3bok = rows.filter((r) => r3b(r.leave[4])).length;
  const r5 = [0, 1, 2, 3].map((k) => rows.filter((r) => r.leave[k] !== Infinity && r.rung[k] <= 2 * XS[k] * MIN).length);
  const r1ok = rows.filter((r) => !r.r1.cliffs.length).length;
  const r2ok = rows.filter((r) => r.r2.ok).length;
  const bandMed = BANDS.map((_, k) => median(rows.map((r) => r.r2.band[k])));
  console.log(`\n=== ${lever.id}: ${lever.name}`);
  console.log(`  R3 leave minute by x = ${XS.join(' / ')} (∞ = still there at 2 h): pass ${r3ok}/${rows.length} · exits ${rows.map((r) => r3exits(r.leave)).join(' ')} · R3b racer 60–90 m ${r3bok}/${rows.length}`);
  for (const r of rows) console.log(`     ${r.pol.padEnd(8)} ${r.b.padEnd(9)} ${r.leave.map((l) => (l === Infinity ? '  ∞ ' : String(Math.round(l / MIN)).padStart(4))).join(' ')}   ${r3pass(r.leave) ? 'R3✓' : 'R3✗'} · rung at leave ${r.rung.map(short).join('/')} · no-first stretch ${r.g2.map(short).join('/')} · Hive ${short(r.inf.learned.hive ?? Infinity)} · idle with 💧 ${short(r.idleWet)}`);
  console.log(`  R5 (leave with an action within 2x), pairs for x 1/2/5/10: ${r5.join('/')} of ${rows.length}`);
  console.log(`  R1 (restated) pairs with no cliff ${r1ok}/${rows.length}; cliffs: ${rows.map((r) => r.r1.cliffs[0] ?? '–').join(' · ')} · counting waits from 1 m: no cliff ${rows.filter((r) => !r.r1m.cliffs.length).length}/${rows.length} ${rows.map((r) => r.r1m.cliffs[0] ?? '–').join(' · ')}`);
  console.log(`  R2 (restated) median wait, gift +10–20 | 20–40 | 40–60: ${bandMed.map(short).join(' | ')} (≤5m | ≤10m | 10–20m) · promise @15 ${short(median(rows.map((r) => r.r2.p15)))} @30 ${short(median(rows.map((r) => r.r2.p30)))} · pass ${r2ok}/${rows.length}`);
  console.log(`  G2/D1 S1 (x = ∞, 2 h) longest no-first stretch from the gift: median ${short(median(rows.map((r) => noFirst(r.inf.visits[0], r.inf.giftAt))))}, worst ${short(Math.max(...rows.map((r) => noFirst(r.inf.visits[0], r.inf.giftAt))))}`);
  if (detail) for (const r of rows) {
    console.log(`  --- ${r.pol} ${r.b}: idle-wait records (wait@min after gift): ${r.r1.records.join(' ')}`);
    console.log(`      firsts: ${r.inf.visits[0].firsts.map(([t, f]) => `${f}@${Math.round(t / MIN)}`).join(' ')}`);
    console.log(`      R2 bands ${r.r2.band.map(short).join(' | ')}, promise @15 ${short(r.r2.p15)} @30 ${short(r.r2.p30)}`);
  }
  return { r3ok, r3bok, r1ok, r2ok, r5, rows };
}

function profiles(lever: Lever) {
  applyLever(lever);
  let boxesEarliest = Infinity;
  for (const p of PROFILES) {
    const agg = { s1: [] as number[], d1fit: [0, 0], d23fit: [0, 0], miss: {} as Record<string, number>, g2d1: [0, 0], g2days: [] as number[], g3: 0,
      laterVisits: 0, s1nf: [] as number[], d1half: 0, w1: [] as number[], w1runs: 0, w1b: [] as number[], w1bruns: 0, s1dens: [] as number[], f1: [] as number[], f1k: [] as number[], fits: 0, wshort: 0, arrW: [] as number[], used: [[], [], []] as number[][], learned: {} as Record<string, number[]> };
    for (const pol of POLS) for (const b of BUILDS) for (let seed = 1; seed <= SEEDS; seed++) {
      const rng = seededRng(seed * 7919 + 17);
      const visitsAt = [0];
      for (let d = 0; d < 3; d++) for (const h of p.perDay) { const at = d * DAY + h * HOUR + (d || h ? Math.round((rng() * 2 - 1) * 10 * MIN) : 0); if (at > 0) visitsAt.push(at); }
      visitsAt.sort((a, c) => a - c);
      const r = runOne(pol, b, p.x, visitsAt, HORIZON);
      if (process.env.DUMP === p.id || process.env.DUMP === "all") console.log(`DUMP ${p.id} ${pol} ${b} ${seed} planted ${r.used.reduce((n, u) => n + u, 0)} arrivals ${r.visits.slice(1).map((v) => v.arrivalWater).join(",")}`);
      const [v0, ...later] = r.visits;
      agg.s1.push(v0.end); agg.s1nf.push(noFirst(v0, r.giftAt));
      const w1 = r.visits.reduce((n, v) => n + v.w1Ms, 0); agg.w1.push(w1); if (w1 > 0) agg.w1runs++;
      const w1b = r.visits.reduce((n, v) => n + v.w1BusyMs, 0); agg.w1b.push(w1b); if (w1b > 0) agg.w1bruns++;
      const s1f = v0.firsts.filter(([ft]) => ft > r.giftAt).length; agg.s1dens.push(s1f ? (v0.end - r.giftAt) / MIN / s1f : Infinity);
      agg.f1.push(r.friendAt ?? Infinity); agg.f1k.push(r.friendKindAt ?? Infinity);
      for (const v of r.visits) if (v.fit) { agg.fits++; if (v.fit === 'water' || v.fit === 'both') agg.wshort++; }
      r.used.forEach((u, d) => agg.used[d].push(u));
      for (const id of [...TRACKED, 'hive'] as const) (agg.learned[id] ??= []).push(r.learned[id] ?? Infinity);
      boxesEarliest = Math.min(boxesEarliest, Math.max(r.learned.soil3 ?? Infinity, r.learned.water2 ?? Infinity));
      for (const v of r.visits) if (v.fit) { const arr = v.start < DAY ? agg.d1fit : agg.d23fit; arr[1]++; if (v.fit === 'ok') arr[0]++; else agg.miss[v.fit] = (agg.miss[v.fit] ?? 0) + 1; }
      for (const v of later) {
        agg.laterVisits++; agg.arrW.push(v.arrivalWater);
        if (v.firsts.length > 3) agg.g3++;
        if (v.start < DAY) { agg.g2d1[1]++; if (v.firsts.length) agg.g2d1[0]++; }
        if (v.end - v.start > 2 * MIN && noFirst(v, v.start) > (v.end - v.start) / 2 && !v.firsts.length) agg.d1half++;
      }
      for (const d of [1, 2]) agg.g2days.push(r.visits.reduce((n, v) => n + v.firsts.filter(([t]) => t >= d * DAY && t < (d + 1) * DAY).length, 0));
    }
    const pct = (a: number[]) => (a[1] ? `${Math.round((100 * a[0]) / a[1])}%` : '—');
    const lt = (id: string) => { const xs = agg.learned[id]; const day1 = xs.filter((z) => z < 16 * HOUR).length; return `${short(median(xs))} (day 1 ${day1}/${xs.length})`; };
    console.log(`  ${p.id.padEnd(7)} S1 ${short(median(agg.s1))}, no-first ${short(median(agg.s1nf))} · R6 day 1 ${pct(agg.d1fit)}, days 2–3 ${pct(agg.d23fit)} (misses ${Object.entries(agg.miss).map(([k, n]) => `${k} ${n}`).join(', ') || 'none'})` +
      ` · G2 day-1 visits with a first ${pct(agg.g2d1)}, days 2–3 ${agg.g2days.filter((n) => n > 0).length}/${agg.g2days.length} · G3 >3 ${agg.g3}/${agg.laterVisits} · D1 visits mostly no-first ${Math.round((100 * agg.d1half) / agg.laterVisits)}%`);
    console.log(`          W1 (dry and idle while present, days 1–3) truly idle: runs with any ${agg.w1runs}/${agg.w1.length}, median ${short(median(agg.w1))}, worst ${short(Math.max(...agg.w1))}; with a build/Hive running: ${agg.w1bruns}/${agg.w1b.length}, worst ${short(Math.max(...agg.w1b))} · S1 minutes per new thing after the gift ${median(agg.s1dens).toFixed(1)} · F1 friend offered (any kind / a keepable kind) median ${short(median(agg.f1))} / ${short(median(agg.f1k))}, by 35 m ${agg.f1.filter((z) => z <= 35 * MIN).length}/${agg.f1.length} / ${agg.f1k.filter((z) => z <= 35 * MIN).length}/${agg.f1k.length}, in session 1 ${agg.f1.filter((z, i) => z <= agg.s1[i]).length}/${agg.f1.length} · R6 water-short ${Math.round((100 * agg.wshort) / Math.max(1, agg.fits))}% of visits`);
    console.log(`          💧 planted day 1/2/3 ${agg.used.map((u) => Math.round(median(u))).join('/')} · tank on arrival ${Math.round(median(agg.arrW))} · Hive ${lt('hive')} · Soil 1 ${lt('soil1')} · Water 1 ${lt('water1')} · Water 2 ${lt('water2')} · Soil 3 ${lt('soil3')}`);
  }
  console.log(`  D171 check 1: earliest 📦 Boxes open (Soil 3 and Water 2 both learned), any profile/policy/seed: ${short(boxesEarliest)} (day 1 ends at 16 h)`);
}

/** Water delivered by hour h of play, no spending, uncapped (and when a full tank stops it). */
function supply() {
  const sim = (l: Lever) => {
    applyLever(l);
    const g = 7.8 * MIN, rel = REL.slice(), row = { ...WELL_BATCHES[0] }, w0 = START.water + TUTORIAL.gift.water;
    return (h: number) => {
      const t = h * HOUR; let w = w0;
      if (!l.sched) w += Math.floor(t / row.everyMs) * row.amount;
      else for (const [r, a] of rel) if (g + r <= t) w += a;
      return w;
    };
  };
  const hs = [0.25, 0.5, 1, 1.5, 2, 3, 4, 6, 8, 12];
  console.log(`\nWater delivered by hour of play (start 30 + gift 16 + batches; uncapped; the tank holds ${WELL_LEVELS[0].capacity} at Well 1):`);
  console.log(`  ${'scheme'.padEnd(10)} ${hs.map((h) => `${h}h`.padStart(5)).join('')}`);
  const base = sim(LEVERS[0]);
  for (const id of ['base', 'ref', 'rec5', 'rec', 'rec-then15', 'rec-then20', 'rec-20', 'rec+20', 'rec-d-20', 'rec-d+20', 'ref-d-20']) {
    const f = sim(LEVERS.find((l) => l.id === id)!);
    let worst = Infinity, at = 0;
    for (let m = 9; m <= 24 * 60; m++) { const d = f(m / 60) - base(m / 60); if (d < worst) { worst = d; at = m; } }
    console.log(`  ${id.padEnd(10)} ${hs.map((h) => String(f(h)).padStart(5)).join('')}   vs today: ${hs.map((h) => (f(h) - base(h) >= 0 ? '+' : '') + (f(h) - base(h))).join(' ')} · least ahead, any minute from the gift to 24 h: ${worst >= 0 ? '+' : ''}${worst} at ${short(at * MIN)}`);
  }
}

// ---------------------------------------------------------------- #91 core loop: the tutorial and session 1 from second 0
const BANDS0: [number, number, number][] = [[0, 1, 5 * SEC], [1, 3, 30 * SEC], [3, 9, 2 * MIN]];
function bands0(run: Run, list = BANDS0) {
  return list.map(([a, b]) => {
    const ws: [number, number][] = [];
    for (const smp of run.samples) {
      if (smp.wait === Infinity) continue;
      const ov = Math.min(b * MIN, smp.t + smp.wait) - Math.max(a * MIN, smp.t);
      if (ov > 0) ws.push([smp.wait, ov]);
    }
    ws.sort((p, q) => p[0] - q[0]);
    const tot = ws.reduce((n, w) => n + w[1], 0);
    let acc = 0; for (const [w, ov] of ws) { acc += ov; if (acc >= tot / 2) return w; }
    return 0;
  });
}
/** Idle-wait records from second 0 (waits under 3 s ignored), to minute 10; cliffs are a record > 3× the last. */
function ladder0(run: Run) {
  let longest = 0; const rec: string[] = []; let cliffs = 0;
  for (const smp of run.samples) {
    if (smp.t > 10 * MIN || smp.wait === Infinity || smp.wait < 3 * SEC || smp.wait <= longest) continue;
    if (longest && smp.wait > 3 * longest) cliffs++;
    rec.push(`${short(smp.wait)}@${mm(smp.t)}`); longest = smp.wait;
  }
  return { rec, cliffs };
}
function core(lever: Lever) {
  applyLever(lever);
  console.log(`\n### ${lever.id}: ${lever.name}`);
  for (const tp of ['greedy', 'spam', 'patient'] as TutPol[]) for (const b of BUILDS) {
    TUT_POL = tp;
    const r = runOne('perWater', b, 1e9, [0], S1_RUN);
    const bd = bands0(r), lad = ladder0(r);
    const ok = bd.every((w, k) => w <= BANDS0[k][2]);
    console.log(`  tutorial ${tp.padEnd(7)} ${b.padEnd(9)} W0 dry ${short(r.w0)} · pumpkin planted ${mm(r.pumpkinAt)}, harvested ${mm(r.giftAt)} · bands 0–1 | 1–3 | 3–9 m: ${bd.map(short).join(' | ')} ${ok ? '✓' : '✗'} · F1 ${short(r.friendAt ?? Infinity)} (keepable kind ${short(r.friendKindAt ?? Infinity)}) · records to 10 m (${lad.cliffs} > 3×): ${lad.rec.join(' ')}`);
  }
  TUT_POL = 'greedy';
  // R3 strict: patience applies in the tutorial too; nobody (x ≥ 1) may leave before the pumpkin is planted.
  STRICT = true;
  const early: string[] = [];
  for (const pol of POLS) for (const b of BUILDS) for (const x of XS) {
    const r = runOne(pol, b, x, [0], S1_RUN);
    if (r.visits[0].end < r.pumpkinAt) early.push(`${pol}·${b}·x${x}@${mm(r.visits[0].end)}`);
  }
  STRICT = !!process.env.STRICT;
  console.log(`  R3 strict: leaves before the pumpkin is planted: ${early.length}/${POLS.length * BUILDS.length * XS.length} ${early.slice(0, 6).join(' ')}`);
  sessionOne(lever, false);
  console.log('  Profiles (days 1–3; 4 crop × 2 build policies × ' + SEEDS + ' seeds):');
  profiles(lever);
}
const CORE_TUT = { tut: true, storyB: true };
// #91 follow-up: Desmond's updated B (water from minute 0, Hive 75, 15 🪙 in the gift, any ready plant keepable).
const B0_OFFS = [1, 2, 3, 5, 7, 9, 11, 14, 18, 24, 32, 44, 60, 80];
const B0 = { ...CORE_TUT, anchor0: true, hiveCost: 75, giftCoins: 15, sched: sched(B0_OFFS, { amount: 4 }) };
/** +5 instead of +4 for the drops in minutes 20–60. */
const B0_D5 = sched(B0_OFFS, { amount: 4, amounts: B0_OFFS.map((m) => (m >= 20 && m <= 60 ? 5 : 4)) });
const FOLLOW: Lever[] = [
  { id: 'F-B0', name: 'B from minute 0 + Hive 75 + 15 🪙 gift; Almanac on day 2 (story B as written)', ...B0 },
  { id: 'F-day1', name: 'same, but the Almanac stays on day 1 (way out 2)', ...B0, almanacDay1: true },
  ...[1, 2, 4].map((h) => ({ id: `F-g${h}`, name: `same, the friend's first gift (with the page) ${h} h after keeping`, ...B0, firstGiftH: h })),
  { id: 'F-g1-well', name: 'F-g1 + water steps on the Well: +12/30 m at Well 2, +30/1 h at Well 4, +80/2 h at Well 6', ...B0, firstGiftH: 1, wellSteps: [1, 3, 5] },
  { id: 'F-g1-well3', name: 'F-g1 + water steps on the Well: at Well 3, 5, 7', ...B0, firstGiftH: 1, wellSteps: [2, 4, 6] },
  { id: 'F-g1-d5', name: 'F-g1 + drops +5 in minutes 20–60', ...B0, firstGiftH: 1, sched: B0_D5 },
  { id: 'F-g1-sun0', name: 'F-g1 + sunflower 0 💧', ...B0, firstGiftH: 1, plants: { sunflower: { water: 0 } } },
  { id: 'F-g1-d5-sun0', name: 'F-g1 + both', ...B0, firstGiftH: 1, sched: B0_D5, plants: { sunflower: { water: 0 } } },
  { id: 'F-g1-hs', name: 'F-g1 + the friend offered once the Hive build starts', ...B0, firstGiftH: 1, friendAtHiveStart: true },
];
const CORE: Lever[] = [
  { id: 'today', name: 'as built (E), today\'s tutorial and Almanac' },
  { id: 'today-B', name: 'as built + story B gates (Almanac day 2, friend at the first ready plant after the Hive)', storyB: true },
  ...[30, 36, 40, 45, 50].map((w) => ({ id: `A-${w}`, name: `A: retimed tutorial, start ${w} 💧, story B`, ...CORE_TUT, startWater: w })),
  { id: 'A+', name: 'A (start 40) + #90 A\'s numbers: gift 20, cheap tomato, +8 every 15 m', ...CORE_TUT, startWater: 40, giftWater: 20, batch0: { everyMs: 15 * MIN, amount: 8 }, plants: { tomato: { start: true, water: 5, sells: 55, seed: 14 } } },
  { id: 'B-gift-30', name: 'B: retimed tutorial, start 30, the rhythm from the gift (rec)', ...CORE_TUT, sched: sched(REC_OFFSETS, { amount: 4 }) },
  { id: 'B-gift-40', name: 'B: retimed tutorial, start 40, the rhythm from the gift (rec)', ...CORE_TUT, startWater: 40, sched: sched(REC_OFFSETS, { amount: 4 }) },
  { id: 'B-0', name: 'B fallback: start 30, +4 from minute 0 at 1, 2, 3, 5, 7, 9, 11, 14, 18, 24, 32, 44, 60, 80, then +10 every 30 m', ...CORE_TUT, anchor0: true, sched: sched([1, 2, 3, 5, 7, 9, 11, 14, 18, 24, 32, 44, 60, 80], { amount: 4 }) },
];


// Round 4 (Desmond's abundant tutorial on F-g1 + rocks): base water (start 30, +4 at 1, 2, 3, 5 m…) and the three levers.
const R4B = { ...B0, firstGiftH: 1, rocks: true, abund: true };
const B0_D5E = sched(B0_OFFS, { amount: 4, amounts: B0_OFFS.map((m) => (m <= 5 ? 5 : 4)) });
const R4: (Lever & { full?: boolean; r5?: boolean })[] = [
  { id: 'R4', name: 'abundant tutorial, start 30, carrot 2 💧, +4 drops', ...R4B },
  { id: 'R4-c1', name: '+ carrot 1 💧', ...R4B, plants: { carrot: { water: 1 } } },
  { id: 'R4-s40', name: '+ start 40', ...R4B, startWater: 40 },
  { id: 'R4-d5', name: '+ drops +5 at minutes 1–5', ...R4B, sched: B0_D5E },
  { id: 'R4-today', name: 'abundant tutorial, carrot 1 💧, today\'s Hive (no H1), full run', ...R4B, plants: { carrot: { water: 1 } }, full: true },
  { id: 'R4-h1', name: 'abundant tutorial, carrot 1 💧 + H1 (honey at harvest, no Boxes limit, no bee knobs on the shelf), full run', ...R4B, plants: { carrot: { water: 1 } }, h1: true, full: true, r5: true },
];

const TRACK_LEVERS: Lever[] = [
  { id: 'T-g1', name: 'Desmond\'s B (F-g1: minute-0 water, Hive 75, 15 🪙 gift, first gift with the page at 1 h), plots start as rocks', ...B0, firstGiftH: 1, rocks: true },
  { id: 'T-g1-hs', name: 'T-g1 + the friend offered once the Hive build starts', ...B0, firstGiftH: 1, rocks: true, friendAtHiveStart: true },
];
function offsets(lever: Lever) {
  applyLever(lever);
  console.log(`\n### ${lever.id}: ${lever.name}`);
  // O5: first action and tutorial length, from second 0 (tutorial policies as in core()).
  for (const tp of ['greedy', 'spam'] as TutPol[]) {
    TUT_POL = tp;
    const r = runOne('perWater', 'cheapest', 1e9, [0], S1_RUN);
    console.log(`  O5 ${tp.padEnd(6)} first action done at ${mm(r.firstActEnd)} · pumpkin harvested ${mm(r.giftAt)} · records to 10 m: ${ladder0(r).rec.join(' ')}`);
  }
  TUT_POL = 'greedy';
  for (const p of PROFILES.filter((z) => ['regular', 'active', 'casual'].includes(z.id))) {
    const o1s: number[] = [], o1l: number[] = [], snap: Record<Track, number[]>[] = SNAPS.map(() => ({ crops: [], builds: [], hive: [], research: [], friends: [] }));
    let o3gap = 0, o3tracks = 0, o3research = 0, n = 0; const joins: string[] = [], s1gaps: string[] = [];
    const slot: number[] = [], book: number[] = [], full = { earned: 0, firsts: 0 }, lazy = { earned: 0, firsts: 0 };
    for (const pol of POLS) for (const b of BUILDS) for (let seed = 1; seed <= SEEDS; seed++) {
      const rng = seededRng(seed * 7919 + 17);
      const visitsAt = [0];
      for (let d = 0; d < 3; d++) for (const h of p.perDay) { const at = d * DAY + h * HOUR + (d || h ? Math.round((rng() * 2 - 1) * 10 * MIN) : 0); if (at > 0) visitsAt.push(at); }
      visitsAt.sort((a, c) => a - c);
      const r = runOne(pol, b, p.x, visitsAt, HORIZON);
      n++;
      if (r.o1s1[1]) o1s.push(r.o1s1[0] / r.o1s1[1]);
      if (r.o1later[1]) o1l.push(r.o1later[0] / r.o1later[1]);
      r.snaps.forEach((sn, k) => TRACKS.forEach((tk) => snap[k][tk].push(...sn[tk])));
      // O3, session 1 only: Hive, friend and research first timers (crops and builds at second 0 are one lesson).
      const s1end = r.visits[0].end, j = r.join;
      const hiveStart = r.learned.hive !== undefined ? r.learned.hive - HIVE.buildMs : Infinity; // the Hive track joins with its build
      const ts = [hiveStart, r.friendAt ?? Infinity, j.research ?? Infinity].filter((x) => x <= s1end).sort((a, c) => a - c);
      s1gaps.push(ts.map((x) => short(x)).join('/'));
      if (ts.some((x, k) => k > 0 && x - ts[k - 1] < 8 * MIN)) o3gap++;
      const fr = r.friendAt ?? Infinity;
      if (TRACKS.filter((tk) => (j[tk] ?? Infinity) < fr && tk !== 'friends').length > 3) o3tracks++;
      if (j.research !== undefined && j.research <= s1end && j.research - fr < 30 * MIN) o3research++;
      if (seed === 1 && pol === 'perWater') joins.push(`${b}: ${TRACKS.map((tk) => `${tk} ${short(j[tk] ?? Infinity)}`).join(', ')}`);
      if (r.slotEmpty[1]) slot.push(r.slotEmpty[0] / r.slotEmpty[1]);
      if (r.bookEmpty[1]) book.push(r.bookEmpty[0] / r.bookEmpty[1]);
      full.earned += r.earned; full.firsts += r.firsts;
      LAZY = true; const lz = runOne(pol, b, p.x, visitsAt, HORIZON); LAZY = false;
      lazy.earned += lz.earned; lazy.firsts += lz.firsts;
    }
    const pc = (xs: number[]) => (xs.length ? `${Math.round(100 * median(xs))}%` : 'n/a (gone by minute 10)');
    const md = (xs: number[]) => (xs.length ? short(median(xs)) : '—');
    console.log(`  ${p.id.padEnd(7)} O1 S1 from min 10 ${pc(o1s)} of present time · later visits ${pc(o1l)}`);
    console.log(`          O2 median running length crops / builds / hive / research / friends at ${SNAPS.map(short).join(', ')}:`);
    SNAPS.forEach((at, k) => console.log(`            ${short(at).padEnd(5)} ${TRACKS.map((tk) => `${tk} ${md(snap[k][tk])}`).join(' · ')}`));
    console.log(`          O3 runs with two joins < 8 m apart in S1 ${o3gap}/${n} · > 3 tracks before the friend ${o3tracks}/${n} · research < 30 m after the friend in the same visit ${o3research}/${n} · S1 joins (Hive build / friend / study), per-water seed 1: ${s1gaps.filter((_, i) => i % 3 === 0).slice(2, 4).join(' | ')} · e.g. ${joins.join(' | ')}`);
    console.log(`          O4 build slot empty ${pc(slot)} of present time, book empty (once open) ${pc(book)} · every-other-visit queues vs full by day 3: coins earned ${(100 * (lazy.earned / full.earned - 1)).toFixed(1)}%, firsts ${(100 * (lazy.firsts / full.firsts - 1)).toFixed(1)}%`);
  }
}


// ---------------------------------------------------------------- #91 round 4: the abundant tutorial and H1
const R4_TUT: TutPol[] = ['greedy', 'spam', 'patient', 'keep'];
/** Idle-wait records from second 0 to the gift (waits under 3 s ignored); a plateau step is a record > 4× the last. */
function plateaus(run: Run) {
  let longest = 0; const rec: string[] = []; let cliffs = 0;
  for (const smp of run.samples) {
    if (smp.t > run.giftAt || smp.wait === Infinity || smp.wait < 3 * SEC || smp.wait <= longest) continue;
    if (longest && smp.wait > 4 * longest) cliffs++;
    rec.push(`${short(smp.wait)}@${mm(smp.t)}`); longest = smp.wait;
  }
  return { rec, cliffs };
}
function round4(lever: Lever, full: boolean) {
  applyLever(lever);
  console.log(`\n### ${lever.id}: ${lever.name}`);
  for (const tp of R4_TUT) {
    TUT_POL = tp;
    const r = runOne('perWater', 'cheapest', 1e9, [0], S1_RUN);
    const h = r.harvests, stop = Math.min(r.pumpkinAt, r.giftAt);
    const gaps = (a: number, b: number) => h.slice(1).map((x, k) => [h[k], x - h[k]]).filter(([t0, g]) => t0 >= a && t0 < b && t0 + g <= stop).map(([, g]) => g);
    const inW = (a: number, b: number) => h.filter((x) => x >= a && x < b).length;
    const nt = r.news.filter(([t]) => t <= r.giftAt).map(([t]) => t);
    const maxGap = (a: number, b: number) => { const xs = [a, ...nt.filter((t) => t > a && t <= b)]; return Math.max(...xs.slice(1).map((x, k) => x - xs[k]), 0); };
    const at = (k: string) => mm(r.news.find(([, n]) => n === k)?.[0] ?? Infinity);
    const bd = bands0(r, [...BANDS0, [9, 20, 5 * MIN]]), pl = plateaus(r);
    console.log(`  ${tp.padEnd(7)} gift ${mm(r.giftAt)} · W0 dry before 1st pumpkin ${short(r.w0)}, before gift ${short(r.w0g)} · pumpkins ${r.pumpkins} · 🪙 at gift ${r.coinsGift}` +
      ` · A1 median pop gap 0–1 | 1–3 m ${short(median(gaps(0, MIN)))} | ${short(median(gaps(MIN, 3 * MIN)))} · A2 harvests 0–1 m ${inW(0, MIN)}, 1–3 m ${inW(MIN, 3 * MIN)} (${(inW(MIN, 3 * MIN) / 2).toFixed(1)}/m), by gift ${h.filter((x) => x <= r.giftAt).length}` +
      ` · A3 2 plots ${at('two at once')}, 3 plots ${at('three at once')} · A4 ${nt.length} new by gift, worst gap 1st min ${short(maxGap(0, MIN))}, to gift ${short(maxGap(0, r.giftAt))}` +
      ` · bands 0–1|1–3|3–9|9–20 m ${bd.map(short).join('|')} · plateau records (${pl.cliffs} > 4×) ${pl.rec.join(' ')} · gift 💧 → ${r.giftUse} · first 🍯 ${short(r.firstHoney)}`);
    if (process.env.NEWS) console.log('     ' + r.news.map(([t, n]) => `${mm(t)} ${n}`).join(' · '));
  }
  // C-gift and gift water use over every crop/build policy and patience (the tutorial's rails keep everyone in it).
  let ok = 0, n = 0; const hon: number[] = []; const uses: Record<string, number> = {}; const coins: number[] = [];
  for (const tp of R4_TUT) for (const pol of POLS) for (const b of BUILDS) for (const x of XS) {
    TUT_POL = tp;
    const r = runOne(pol, b, x, [0], S1_RUN);
    n++; coins.push(r.coinsGift); if (r.coinsGift >= 75) ok++;
    if (x === 20 && tp === 'greedy') hon.push(runOne(pol, b, 1e9, [0], S1_RUN).firstHoney);
    if (x === 20 && tp === 'greedy') uses[`${pol}→${r.giftUse || '—'}`] = 1;
  }
  TUT_POL = 'greedy';
  coins.sort((a, b) => a - b);
  console.log(`  C-gift ≥ 75 🪙 within 10 s of the gift: ${ok}/${n} runs (min ${coins[0]}, median ${median(coins)}) · first 🍯 (stays to 4 h; 4 crop × 2 build policies; cheapest builds plots first) median ${short(median(hon))}, range ${short(Math.min(...hon))}–${short(Math.max(...hon))} · gift water's first plant by crop policy: ${Object.keys(uses).join(', ')}`);
  if (!full) return;
  sessionOne(lever, false);
  console.log('  Profiles (days 1–3; 4 crop × 2 build policies × ' + SEEDS + ' seeds):');
  profiles(lever);
}

// ---------------------------------------------------------------- #91 round 5: each new track starts fast
/** Desmond's research ladder (round 5): ×5–6 a step; extended ×5 past 15 h (A26). */
const BOOK_LADDER = [10 * SEC, MIN, 5 * MIN, 30 * MIN, 3 * HOUR, 15 * HOUR, 75 * HOUR];
function round5(lever: Lever) {
  applyLever(lever);
  console.log(`\n### ${lever.id}: round 5 (track joins by session; book on Desmond's ladder, honey assumed enough after the bank, A25)`);
  for (const p of PROFILES.filter((z) => z.id !== 'daily')) {
    const ses = { book: [] as number[], build: [] as number[], rel: [] as number[] };
    let clash = 0, n = 0, order = 0, b40 = 0, b64 = 0, b3 = 0, withCrops = 0; const s1c: number[] = [], st3h: number[] = [], st15h: number[] = [];
    const bank: number[] = [], firstThree: number[] = [], len40: string[] = [];
    for (const pol of POLS) for (const b of BUILDS) for (let seed = 1; seed <= SEEDS; seed++) {
      const rng = seededRng(seed * 7919 + 17);
      const visitsAt = [0];
      for (let d = 0; d < 3; d++) for (const h of p.perDay) { const at = d * DAY + h * HOUR + (d || h ? Math.round((rng() * 2 - 1) * 10 * MIN) : 0); if (at > 0) visitsAt.push(at); }
      visitsAt.sort((a, c) => a - c);
      const r = runOne(pol, b, p.x, visitsAt, HORIZON);
      n++;
      const sIdx = (t: number) => { const k = r.visits.findIndex((v) => v.end >= t); return k < 0 || t === Infinity ? Infinity : k + 1; };
      const rel = r.friendAt !== null ? r.friendAt + ((lever.firstGiftH ?? 0) + 12) * HOUR : Infinity;
      const j = { book: sIdx(r.pageAt), build: sIdx(r.well2At), rel: sIdx(rel) };
      ses.book.push(j.book); ses.build.push(j.build); ses.rel.push(j.rel);
      const js = [1, j.book, j.build, j.rel].filter((x) => x !== Infinity);
      if (new Set(js).size < js.length) clash++;
      if (j.book === 2 && j.build === 3 && j.rel === 4) order++;
      if (!Number.isNaN(r.honeyAtPage)) bank.push(r.honeyAtPage);
      // The book, post hoc: from the page, start the next study whenever present and none is running.
      let idx = 0, runEnd = -1; const starts: number[] = [];
      for (const v of r.visits) {
        let t = Math.max(v.start, r.pageAt);
        while (t < v.end && idx < BOOK_LADDER.length) {
          if (runEnd <= t) { starts.push(t); runEnd = t + BOOK_LADDER[idx]; idx++; } else t = runEnd;
        }
      }
      const kJoin = sIdx(r.pageAt);
      if (starts.length >= 3 && sIdx(starts[2]) === kJoin) b3++;
      firstThree.push(starts.length >= 3 ? starts[2] + BOOK_LADDER[2] - (starts[0] ?? 0) : Infinity);
      const running = (at: number) => { let L = 0; starts.forEach((st, k) => { if (st <= at && st + BOOK_LADDER[k] > at) L = BOOK_LADDER[k]; }); return L; };
      const crop = (k: number) => Math.max(0, ...(r.snaps[k]?.crops ?? [])); // the longest crop running (0 = none)
      if (crop(4) > 0) withCrops++;
      if (running(SNAPS[4]) > crop(4)) b40++;
      if (running(SNAPS[6]) > crop(6)) b64++;
      s1c.push(r.s1CoinsMax); st3h.push(starts[4] ?? Infinity); st15h.push(starts[5] ?? Infinity);
      if (seed === 1 && pol === 'perWater' && b === 'cheapest') len40.push(`day-2 end study ${short(running(SNAPS[4]))} vs longest crop ${short(crop(4))}; day-3 end ${short(running(SNAPS[6]))} vs ${short(crop(6))}`);
    }
    const md = (xs: number[]) => { const m = median(xs); return m === Infinity ? '∞' : `S${m}`; };
    const dist = (xs: number[]) => [2, 3, 4].map((k) => xs.filter((x) => x === k).length).join('/') + ` (S1 ${xs.filter((x) => x === 1).length})`;
    bank.sort((a, b) => a - b);
    console.log(`  ${p.id.padEnd(7)} B3 joins (median session): book ${md(ses.book)}, Well 2 affordable ${md(ses.build)}, cousin seeds ${md(ses.rel)} · book in S2/S3/S4 ${dist(ses.book)} · Well 2 ${dist(ses.build)} · two joins in one session ${clash}/${n} · exactly S2 book, S3 builder, S4 cousins ${order}/${n}`);
    console.log(`          B4 honey banked when the book opens: min ${bank[0] ?? '—'}, p10 ${bank[Math.floor(bank.length / 10)] ?? '—'}, median ${median(bank)} · B1 book's first three steps in the joining session ${b3}/${n} · B5 study running > crops' median: day-2 end ${b40}/${n}, day-3 end ${b64}/${n} (runs with a crop running at day-2 end ${withCrops}) · book's 3 h study starts at ${short(median(st3h))}, 15 h study at ${short(median(st15h))} of play (day 1 = 0–16 h) · S1 most coins held median ${median(s1c)}, min ${Math.min(...s1c)} · e.g. ${len40.join('')}`);
  }
}


// ---------------------------------------------------------------- #91 round 6: Desmond's picked fixes, the confirm run
const R6W = { ...R4B, anchor0: false, sched: rec(), startWater: 40, h1: true };
const R6_PLANTS = { carrot: { water: 1, sells: 9 }, radish: { sells: 3 }, pumpkin: { sells: 35 }, peas: { water: 4, sells: 32, seed: 8 } };
const r6 = (prices: number[], o: Partial<Lever> = {}): Lever => ({ id: `R6-${prices.join('/')}`, name: `round 6, book prices ${prices.join(', ')} 🍯`, ...R6W,
  plants: R6_PLANTS, plot4Wait: true, reveal2: 6, pageNextVisit: true, gateWell: true, gift2H: 6, bookPrices: prices, ...o });
const R6_PRICES = [2, 3, 5, 30, 90, 400];
const R6: (Lever & { full?: boolean })[] = [
  { id: 'R6-water', name: 'R4-h1 with carrot 1 💧, start 40, drops from the gift (rec: +4 at 1, 3, 6, 9, 14, 22, 34, 50, 70 m)', ...R6W, plants: { carrot: { water: 1 } }, full: true },
  { ...r6(R6_PRICES), id: 'R6', full: true },
  { ...r6(R6_PRICES), id: 'R6-s40', name: 'round 6 without the trim, carrot back at 2 💧 (start 40 alone)', plants: { peas: R6_PLANTS.peas }, full: true },
  { ...r6(R6_PRICES), id: 'R6-s45', name: 'round 6 without the trim, carrot 2 💧, start 45', plants: { peas: R6_PLANTS.peas }, startWater: 45, full: true },
  ...[9, 12, 15].map((c) => ({ ...r6(R6_PRICES), id: `R6-s40-c${c}`, name: `R6-s40, the pumpkin after ${c} carrots`, plants: { peas: R6_PLANTS.peas }, reveal2: c, full: c === 12 })),
  ...[12, 15, 18].map((c) => ({ ...r6(R6_PRICES), id: `R6-c1-c${c}`, name: `round 6, no trim, carrot 1 💧 + start 40, the pumpkin after ${c} carrots`, plants: { carrot: { water: 1 }, peas: R6_PLANTS.peas }, reveal2: c, full: c === 15 })),
  { ...r6(R6_PRICES), id: 'R6-notrim', name: 'round 6 without the sell-price trim (radish 4, carrot 12, pumpkin 45)', plants: { carrot: { water: 1 }, peas: R6_PLANTS.peas }, full: true },
];
function round6Book(lever: Lever, brief = false) {
  applyLever(lever);
  console.log(`\n### ${lever.id}: ${lever.name} · jar ${jarHoney()} 🍯 · book ${BOOK_ORDER.slice(0, 7).map((id, k) => `${short(bookLen(k))} ${bookPrice(lever.bookPrices ?? [0], k)}`).join(' · ')}`);
  for (const p of PROFILES.filter((z) => z.id !== 'daily')) {
    const ses = { book: [] as number[], build: [] as number[], rel: [] as number[] };
    let clash = 0, n = 0, b1 = 0; const ends: Record<string, number> = {}; const st: number[][] = [[], [], [], [], [], []]; const cEnd: number[] = [], cMax: number[] = [];
    for (const pol of POLS) for (const b of BUILDS) for (let seed = 1; seed <= SEEDS; seed++) {
      const rng = seededRng(seed * 7919 + 17);
      const visitsAt = [0];
      for (let d = 0; d < 3; d++) for (const h of p.perDay) { const at = d * DAY + h * HOUR + (d || h ? Math.round((rng() * 2 - 1) * 10 * MIN) : 0); if (at > 0) visitsAt.push(at); }
      visitsAt.sort((a, c) => a - c);
      const r = runOne(pol, b, p.x, visitsAt, HORIZON);
      n++;
      const sIdx = (t: number) => { const k = r.visits.findIndex((v) => v.end >= t); return k < 0 || t === Infinity ? Infinity : k + 1; };
      const rel = r.friendAt !== null ? r.friendAt + giftAt(1) : Infinity;
      const j = { book: sIdx(r.pageAt), build: sIdx(r.well2At), rel: sIdx(rel) };
      ses.book.push(j.book); ses.build.push(j.build); ses.rel.push(j.rel);
      const js = [1, j.book, j.build, j.rel].filter((x) => x !== Infinity);
      if (new Set(js).size < js.length) clash++;
      if (r.studies.length >= 3 && sIdx(r.studies[2][0]) === j.book) b1++;
      ends[r.burstEnd || 'never'] = (ends[r.burstEnd || 'never'] ?? 0) + 1;
      for (let k = 0; k < 6; k++) st[k].push(r.studies[k]?.[0] ?? Infinity);
      cEnd.push(r.s1CoinsEnd); cMax.push(r.s1CoinsMax);
    }
    const md = (xs: number[]) => { const m = median(xs); return m === Infinity ? '∞' : `S${m}`; };
    const day = (ms: number) => (ms === Infinity ? '∞' : `day ${Math.floor(ms / DAY) + 1} ${short(ms % DAY)}`);
    const line2 = `book studies 1–6 start (median): ${st.map((xs) => day(median(xs))).join(' · ')} · 15 h study on day 2–3 ${st[5].filter((x) => x >= DAY && x < 3 * DAY).length}/${n}, on day 1 ${st[5].filter((x) => x < DAY).length}`;
    if (brief) { console.log(`  ${p.id.padEnd(7)} ${line2}`); continue; }
    console.log(`  ${p.id.padEnd(7)} B3 joins (median session): book ${md(ses.book)}, cousins (2nd gift) ${md(ses.rel)}, Well 2 (gate + price) ${md(ses.build)} · two joins in one session ${clash}/${n} · S1 coins at leave median ${median(cEnd)} (max held ${median(cMax)})`);
    console.log(`          B1 first three studies in the page's session ${b1}/${n} · B2 page session ends (study · what stops the next): ${Object.entries(ends).map(([k, v]) => `${k} ${v}`).join(', ')} · ${line2}`);
  }
}

// ---------------------------------------------------------------- main
const t0 = Date.now();
if (process.env.TRACE) {
  const [pol, b, x, lid] = process.env.TRACE.split(',');
  applyLever([...LEVERS, ...CORE, ...FOLLOW, ...R4, ...R6, ...TRACK_LEVERS].find((z) => z.id === (lid ?? 'ref'))!);
  runOne(pol as CropPolicy, b as BuildPolicy, Number(x), [0], S1_RUN, true);
  process.exit(0);
}
const arg = process.argv[2];
if (arg === 'supply') { supply(); process.exit(0); }
// #91: npx tsx tools/rhythm.ts core [id]   (the tutorial and first hour, options A and B; ~1 min)
// #91 offset tracks: npx tsx tools/rhythm.ts tracks [id]
if (arg === 'tracks') { for (const l of TRACK_LEVERS.filter((z) => !process.argv[3] || z.id === process.argv[3])) offsets(l); process.exit(0); }
// #91 follow-up: npx tsx tools/rhythm.ts follow [id]
if (arg === 'follow') { for (const l of FOLLOW.filter((z) => !process.argv[3] || z.id === process.argv[3])) core(l); process.exit(0); }
// #91 round 4 and 5: npx tsx tools/rhythm.ts round4 [id] | round5 [id]
if (arg === 'round4') { for (const l of R4.filter((z) => !process.argv[3] || z.id === process.argv[3])) round4(l, !!l.full); process.exit(0); }
if (arg === 'round5') { for (const l of R4.filter((z) => z.r5 && (!process.argv[3] || z.id === process.argv[3]))) round5(l); process.exit(0); }
// #91 round 6: npx tsx tools/rhythm.ts round6 [id] | book p0,p1,…  (the confirm run; a book-price trial)
if (arg === 'round6') { for (const l of R6.filter((z) => !process.argv[3] || z.id === process.argv[3])) { round4(l, !!l.full); if (l.bookPrices) round6Book(l); } process.exit(0); }
if (arg === 'book') { for (const ps of process.argv.slice(3)) round6Book(r6(ps.split(',').map(Number)), true); process.exit(0); }
if (arg === 'core') { for (const l of CORE.filter((z) => !process.argv[3] || z.id === process.argv[3])) core(l); process.exit(0); }
const chosen = arg ? LEVERS.filter((l) => l.id === arg) : LEVERS;
for (const l of chosen) {
  sessionOne(l, !!arg);
  if (arg || !/-(jit|d)|-20|\+20/.test(l.id)) { console.log('  Profiles (days 1–3; 4 crop × 2 build policies × ' + SEEDS + ' seeds):'); profiles(l); }
}
if (!arg) supply();
console.log(`\n(${((Date.now() - t0) / 1000).toFixed(1)} s)`);
