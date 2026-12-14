// The dry well (#89, D170 item 1; brief design/briefs/2026-12-10-dry-well.md).
// Question: at real-time pace, how many minutes is a new player dry (water blocks what they'd plant) with nothing
// growing and the builder idle, in the first session and on day 1? What do they plant in hour 1? How long does the
// first sunflower bloom wait for the 10-minute Hive? Then: do four water levers remove that state or only move it?
// Plays the BUILT game (src/game/, content/ as on main). Levers patch content numbers in this process only.
// Then scores Desireé's options A–C against her targets T1–T8 (design/proposals/2026-12-10-dry-well.md, Part 1 §1.5).
// Run: npx tsx tools/drywell.ts            (options × targets table, ~1 min)
//      npx tsx tools/drywell.ts base       (one option by id: per profile and policy pair, 30- and 60-min sessions)
//      npx tsx tools/drywell.ts E          (option E, the gift water, on §1.7's restated targets and T9; WHY=1 prints each T9 miss)
//      npx tsx tools/drywell.ts solved     (option B: does 'Well 2 first' win day-1 income under every policy?)
//      TRACE=active,quick,hiveFirst,base npx tsx tools/drywell.ts   (every action of one run)
//      Sensitivity: START_WATER=40 (adds option 'startN'), HIVE_MIN=2 (the Hive's build time for every option)
// Report: design/sim/2026-12-10-dry-well.md

import { HIVE, PLANTS, PLANT_IDS, RESEARCH, START, TUTORIAL, WELL_BATCHES, WELL_LEVELS, chapterOffered, type PlantId, type ResearchId } from '../src/game/content';
import { newGame, type GameState } from '../src/game/state';
import { settle } from '../src/game/settle';
import { harvest, type HarvestUse } from '../src/game/harvest';
import { buyAndPlant, tileStatus } from '../src/game/plots';
import { startResearch, notesOpen, hasResearched } from '../src/game/research';
import { buildHive, hiveCapacity, hiveStatus } from '../src/game/hive';
import { rebaseWater, upgradeWell, waterAt, waterFor, tankBatch, wellUpgradeDoneAt } from '../src/game/well';
import { drinkCost, giveDrink } from '../src/game/fruitDrink';
import { freePlots, nextPlotHeld, plotBuildStatus, unlockPlot } from '../src/game/plotUnlocks';
import { seedUnlocked } from '../src/game/seeds';
import { isBuilding } from '../src/game/buildSlot';
import { seededRng } from '../src/game/seededRng';
import { tutorialDone } from '../src/game/tutorial';

const SEC = 1_000, MIN = 60 * SEC, HOUR = 60 * MIN;
let SESSION = Number(process.env.SESSION ?? 30) * MIN; // A1: the first session: the player wants to play this long
const THINK = 2 * SEC; // one tap
const LINGER = 2 * MIN; // A2: a later visit waits for something this close, else leaves
const VISIT_MIN = Number(process.env.VISIT ?? 5) * MIN; // A2: and wants to play at least this long (stays, even if stuck)
const DAY = 24 * HOUR; // day 1 starts 07:00 at the first check-in; sleep 23:00–07:00 (t = 16 h–24 h)
const SEEDS = 5; // jitter seeds per cell (visit times ± 10 min); medians reported
const fixedRng = () => 0.5;

// ---------------------------------------------------------------- profiles (hours after the 07:00 first check-in)
interface Profile { id: string; name: string; later: number[] }
const PROFILES: Profile[] = [
  { id: 'active', name: 'active: hourly while awake (16/day)', later: Array.from({ length: 15 }, (_, k) => k + 1) },
  { id: 'regular', name: 'regular: 5/day (07, 10, 13, 17, 21)', later: [3, 6, 10, 14] },
  { id: 'casual', name: 'casual: 2/day (07, 20)', later: [13] },
];

// ---------------------------------------------------------------- policies
type CropPolicy = 'priciest' | 'perWater' | 'saver' | 'quick';
const CROP_POLICIES: Record<CropPolicy, string> = {
  priciest: "priciest seed you can buy and water now (KC's ladder)",
  perWater: 'best net 🪙 per 💧 among what fits the water now',
  saver: 'best net 🪙 per 💧 among seeds you can afford; waits for its water',
  quick: 'best net 🪙 per minute of growing among what fits now (the stay-and-tap player)',
};
type BuildPolicy = 'cheapest' | 'hiveFirst' | 'wellFirst' | 'wellEarly';
export const BUILD_POLICIES: Record<BuildPolicy, string> = {
  cheapest: 'cheapest next build (plot or Hive; Wells after the Hive), saving for it',
  hiveFirst: 'the Hive as soon as it opens, then cheapest',
  wellFirst: 'the Hive, then Well 2, then cheapest (only with the Well levers)',
  wellEarly: 'Well 2 first, as soon as the tutorial ends, then the Hive, then cheapest (only with the Well levers)',
};

// ---------------------------------------------------------------- options (sim-only number patches)
interface Lever {
  id: string; name: string;
  startWater?: number;
  /** Replaces the first batch row (option C). */
  batch?: { everyMs: number; amount: number };
  /** Scales every batch row's interval from the start (A's fast10, with Water lore rescaled the same way). */
  everyScale?: number;
  /** Option B: Well 2's price and build, and what it does to every batch row from the moment it lands. */
  well2?: { cost: number; buildMs: number; everyScale?: number; amountScale?: number };
  /** The Hive's build time, minutes (D170 item 2's number lever). */
  hiveMin?: number;
  /** Option E: the gardener's gift water at the tutorial's end (TUTORIAL.gift.water, today 1). */
  giftWater?: number;
  /** Desireé's sunflower pick: once the Hive is being built, the waiting bloom goes to it (honey when it's done). */
  bloomToHive?: boolean;
  builds?: BuildPolicy[];
}
const WELL_BUILDS: BuildPolicy[] = ['cheapest', 'hiveFirst', 'wellFirst', 'wellEarly'];
const B2 = { cost: 60, buildMs: 20 * MIN };
const LEVERS: Lever[] = [
  { id: 'base', name: 'as built: start 24, +5 every 15 m, Hive 10 m' },
  { id: 'A-48', name: 'A: start 48', startWater: 48 },
  { id: 'A-96', name: 'A: start 96', startWater: 96 },
  { id: 'A-f10', name: 'A: +5 every 10 m (30/h); Water lore intervals × 2/3 too', everyScale: 2 / 3 },
  { id: 'A-f5', name: '(reference) +5 every 5 m (60/h); Water lore × 1/3', everyScale: 1 / 3 },
  { id: 'X-30', name: '(reference) bigger, rarer: +10 every 30 m (same 20/h)', batch: { everyMs: 30 * MIN, amount: 10 } },
  { id: 'X-45', name: '(reference) bigger, rarer: +15 every 45 m (same 20/h)', batch: { everyMs: 45 * MIN, amount: 15 } },
  { id: 'C-6', name: 'C: +2 every 6 m (same 20/h)', batch: { everyMs: 6 * MIN, amount: 2 } },
  { id: 'C-3', name: 'C: +1 every 3 m (same 20/h)', batch: { everyMs: 3 * MIN, amount: 1 } },
  { id: 'B-10', name: 'B: Well 2 (60 🪙, 20 m) → +5 every 10 m (all rows × 2/3)', well2: { ...B2, everyScale: 2 / 3 }, builds: WELL_BUILDS },
  { id: 'B-8', name: 'B: Well 2 (60 🪙, 20 m) → +8 every 15 m (all rows × 1.6)', well2: { ...B2, amountScale: 1.6 }, builds: WELL_BUILDS },
  { id: 'B-8+36', name: 'B-8 + start 36', startWater: 36, well2: { ...B2, amountScale: 1.6 }, builds: WELL_BUILDS },
  { id: 'B-8+48', name: 'B-8 + start 48', startWater: 48, well2: { ...B2, amountScale: 1.6 }, builds: WELL_BUILDS },
  // Simon's variant (not Desireé's draft): Well 2 priced so it's affordable when the Hive finishes (~48 🪙 in hand at 18 min).
  { id: 'B-8@40', name: 'B-8 with Well 2 at 40 🪙', well2: { cost: 40, buildMs: 20 * MIN, amountScale: 1.6 }, builds: WELL_BUILDS },
  { id: 'B-8@40+36', name: 'B-8 with Well 2 at 40 🪙 + start 36', startWater: 36, well2: { cost: 40, buildMs: 20 * MIN, amountScale: 1.6 }, builds: WELL_BUILDS },
  { id: 'B-8@40+48', name: 'B-8 with Well 2 at 40 🪙 + start 48', startWater: 48, well2: { cost: 40, buildMs: 20 * MIN, amountScale: 1.6 }, builds: WELL_BUILDS },
  { id: 'A-48+pick', name: 'A-48 + the bloom goes to the Hive at its start', startWater: 48, bloomToHive: true },
  { id: 'B-8+48+pick', name: 'B-8+48 + the bloom goes to the Hive at its start', startWater: 48, well2: { ...B2, amountScale: 1.6 }, bloomToHive: true, builds: WELL_BUILDS },
  // Option E (Desireé, proposal §Option E): the gift waters something slow. Run: `npx tsx tools/drywell.ts E`.
  { id: 'E-16/24', name: 'E: gift water 16, start 24', giftWater: 16 },
  { id: 'E-16/30', name: 'E: gift water 16, start 30', giftWater: 16, startWater: 30 },
  { id: 'E-20/24', name: 'E: gift water 20, start 24', giftWater: 20 },
  { id: 'E-20/30', name: 'E: gift water 20, start 30', giftWater: 20, startWater: 30 },
  { id: 'E-16/24+pick', name: 'E-16/24 + the bloom goes to the Hive at its start', giftWater: 16, bloomToHive: true },
  // The sunflower section (T8): today's game with the Hive at 2 m, or with Desireé's pick.
  { id: 'hive2', name: 'today + Hive build 2 m', hiveMin: 2 },
  { id: 'pick', name: 'today + the bloom goes to the Hive at its start', bloomToHive: true },
];
if (process.env.START_WATER) LEVERS.push({ id: 'startN', name: `start ${process.env.START_WATER}`, startWater: Number(process.env.START_WATER) });
// The report's "today" is main before D174 (start 24, gift 1 💧); pinned so the levers stay reproducible now that E is built.
const ORIGINAL = {
  startWater: 24, batches: WELL_BATCHES.map((b) => ({ ...b })), well2: { ...WELL_LEVELS[1] },
  giftWater: 1,
  hiveMs: process.env.HIVE_MIN ? Number(process.env.HIVE_MIN) * MIN : HIVE.buildMs,
};
function applyLever(l: Lever) {
  START.water = l.startWater ?? ORIGINAL.startWater;
  TUTORIAL.gift.water = l.giftWater ?? ORIGINAL.giftWater;
  WELL_BATCHES.forEach((b, i) => Object.assign(b, ORIGINAL.batches[i]));
  if (l.everyScale) WELL_BATCHES.forEach((b) => (b.everyMs = Math.round(b.everyMs * l.everyScale!)));
  if (l.batch) Object.assign(WELL_BATCHES[0], l.batch);
  Object.assign(WELL_LEVELS[1], ORIGINAL.well2, l.well2 ? { cost: l.well2.cost, buildMs: l.well2.buildMs } : {});
  HIVE.buildMs = l.hiveMin ? l.hiveMin * MIN : ORIGINAL.hiveMs;
}
/** Option B: Well 2 lands. Keep the water so far (D18), then every batch row is bigger or quicker from that moment. */
function deepenWell(s: GameState, l: Lever, at: number): GameState {
  const before = waterFor(s.water, s.well, at, tankBatch(s));
  WELL_BATCHES.forEach((b) => {
    if (l.well2!.everyScale) b.everyMs = Math.round(b.everyMs * l.well2!.everyScale);
    if (l.well2!.amountScale) b.amount = Math.round(b.amount * l.well2!.amountScale);
  });
  return { ...s, water: rebaseWater(before, at), well: { ...s.well, batchesFrom: at } };
}
/** The shortest batch interval a player meets in hour 1 (T6). */
const firstHourEveryMs = (l: Lever) => {
  applyLever(l);
  const e = WELL_BATCHES[0].everyMs;
  return l.well2?.everyScale ? Math.round(e * l.well2.everyScale) : e;
};

// ---------------------------------------------------------------- the bot
const profit = (id: PlantId) => PLANTS[id].sellPrice - PLANTS[id].seedPrice;
const perWater = (id: PlantId) => profit(id) / PLANTS[id].waterCost;
const shelfOrder = (Object.keys(RESEARCH) as ResearchId[]).filter((id) => chapterOffered(RESEARCH[id].chapter));
const chapterRank: Record<string, number> = { soil: 0, water: 1, bees: 2, herbs: 3 };

/** A3: the Almanac goal: the cheapest open level (honey, then Soil before Water before Bees). */
function researchGoal(s: GameState): ResearchId | null {
  if (!s.hive.built) return null;
  const open = shelfOrder.filter((id) => !hasResearched(s, id) && s.research.current?.id !== id && RESEARCH[id].after.every((a) => hasResearched(s, a)));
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
function notesWanted(s: GameState): number {
  const g = researchGoal(s);
  return g && notesOpen(s) ? Math.max(0, RESEARCH[g].notes - s.notes) : 0;
}

/** What the policy plants on a free plot, given `water` (Infinity: "if water weren't the limit"). 'wait' = saver holds. */
function choose(pol: CropPolicy, s: GameState, water: number): PlantId | 'wait' | null {
  const cap = WELL_LEVELS[s.well.level].capacity;
  const gift = s.giftSeeds.find((id) => s.seeds[id] > 0);
  if (gift) return PLANTS[gift].waterCost <= water ? gift : 'wait'; // the gardener's gift goes in first
  const have = (id: PlantId) => s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice;
  const afford = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'herb' && seedUnlocked(s, id) && have(id) && PLANTS[id].waterCost <= cap);
  if (!afford.length) return null;
  const fits = afford.filter((id) => PLANTS[id].waterCost <= water);
  // A4: every policy feeds the bees while the next Almanac level wants honey (sunflower: best 🍯 per 💧).
  if (honeyWanted(s) > 0 && s.hive.queue.length < hiveCapacity(s) && afford.includes('sunflower')) return fits.includes('sunflower') ? 'sunflower' : 'wait';
  // A7: during the tutorial everyone follows its rails (radish → carrot → pumpkin: the priciest of the three that fits).
  if (pol === 'priciest' || !tutorialDone(s)) return fits.sort((a, b) => PLANTS[b].seedPrice - PLANTS[a].seedPrice || PLANTS[b].sellPrice - PLANTS[a].sellPrice)[0] ?? 'wait';
  const crops = (ids: PlantId[]) => ids.filter((id) => PLANTS[id].kind !== 'fruit').sort((a, b) => perWater(b) - perWater(a));
  if (pol === 'perWater') return crops(fits)[0] ?? 'wait';
  if (pol === 'quick') return fits.filter((id) => PLANTS[id].kind !== 'fruit').sort((a, b) => profit(b) / PLANTS[b].growMs - profit(a) / PLANTS[a].growMs)[0] ?? 'wait';
  const best = crops(afford)[0];
  return best && fits.includes(best) ? best : 'wait';
}

type Act = { s: GameState; what: string } | null;
function tryBuild(pol: BuildPolicy, s: GameState, now: number, wellUseful: boolean): Act {
  if (isBuilding(s)) return null;
  const hive = hiveStatus(s, now);
  const opts: { id: string; cost: number; run: () => ReturnType<typeof buildHive> }[] = [];
  if (hive.kind === 'available') opts.push({ id: 'hive', cost: hive.cost, run: () => buildHive(s, now) });
  const plot = plotBuildStatus(s, now);
  if (plot.kind === 'idle' && plot.next && !nextPlotHeld(s)) opts.push({ id: 'plot', cost: plot.next.cost, run: () => unlockPlot(s, now) });
  const well = WELL_LEVELS[s.well.level + 1];
  // A6: as built a bigger Well adds no water, so no Well upgrade before the Hive (a coin sink that starves seeds).
  // Under option B Well 2 adds water, so it's a normal build from the start.
  if (well && (s.hive.built || wellUseful || pol === 'wellFirst' || pol === 'wellEarly')) opts.push({ id: `well${s.well.level + 2}`, cost: well.cost, run: () => upgradeWell(s, now) });
  if (!opts.length) return null;
  let pick = opts.slice().sort((a, b) => a.cost - b.cost)[0];
  const first = (id: string) => opts.find((o) => o.id === id);
  if (pol === 'wellEarly' && s.well.level === 0 && first('well2') && (s.harvested.pumpkin > 0)) pick = first('well2')!;
  else if ((pol === 'hiveFirst' || pol === 'wellFirst' || pol === 'wellEarly') && first('hive')) pick = first('hive')!;
  else if (pol === 'wellFirst' && s.hive.built && s.well.level === 0 && first('well2')) pick = first('well2')!;
  if (s.coins < pick.cost) return null; // saving for it
  const r = pick.run();
  return r.ok ? { s: r.state, what: pick.id } : null;
}

function act(pol: CropPolicy, bpol: BuildPolicy, s: GameState, now: number, keepBloom: boolean, wellUseful: boolean): Act {
  const a = act0(pol, bpol, s, now, keepBloom, wellUseful);
  if (process.env.TRACE && a) console.log(mmss(now), a.what, s.coins, waterAt(s, now).amount);
  return a;
}
function act0(pol: CropPolicy, bpol: BuildPolicy, s: GameState, now: number, keepBloom: boolean, wellUseful: boolean): Act {
  // 1. Harvest (a flower waits in bloom until the Hive is built, D65, unless the policy sells it).
  for (let i = 0; i < s.plots.length; i++) {
    const p = s.plots[i];
    if (!p) continue;
    const st = tileStatus(s, i, now);
    if (st.kind === 'waiting' && waterAt(s, now).amount >= drinkCost(s, i)) {
      const r = giveDrink(s, i, now);
      if (r.ok) return { s: r.state, what: `drink ${p.plant}` };
    }
    if (st.kind !== 'ready') continue;
    const flower = PLANTS[p.plant].honey !== undefined;
    // A5: one bloom (the first, in plot order) waits for the bee; any other flower before the Hive is sold.
    const firstBloom = s.plots.findIndex((q, j) => !!q && PLANTS[q.plant].honey !== undefined && tileStatus(s, j, now).kind === 'ready');
    const broke = !PLANT_IDS.some((id) => seedUnlocked(s, id) && (s.seeds[id] > 0 || s.coins >= PLANTS[id].seedPrice));
    if (flower && !s.hive.built && keepBloom && i === firstBloom && !broke) continue; // broke: sell it for seed money
    let use: HarvestUse = 'sell';
    if (flower && s.hive.built && s.hive.queue.length < hiveCapacity(s)) use = 'bees';
    else if (notesWanted(s) > 0) use = 'notes';
    const r = harvest(s, i, now, use);
    const ok = r.ok ? r : harvest(s, i, now, 'sell');
    if (ok.ok) return { s: ok.state, what: `harvest ${p.plant}` };
  }
  // 2. Research (its own slot).
  const g = researchGoal(s);
  if (g && !s.research.current && s.honey >= RESEARCH[g].cost && s.notes >= RESEARCH[g].notes) {
    const r = startResearch(s, g, now);
    if (r.ok) return { s: r.state, what: `research ${g}` };
  }
  // 3. Build.
  const b = tryBuild(bpol, s, now, wellUseful);
  if (b) return b;
  // 4. Plant.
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

/** Water is what stops the player: a free plot whose pick (or a fruit's drink) waits only for water. */
function isDry(pol: CropPolicy, s: GameState, now: number): boolean {
  const w = waterAt(s, now).amount;
  if (s.plots.some((p, i) => tileStatus(s, i, now).kind === 'waiting' && w < drinkCost(s, i) && !!p)) return true;
  if (!freePlots(s).length) return false;
  const now_ = choose(pol, s, w), rich = choose(pol, s, Infinity);
  // Broke (no seed in hand or affordable: `choose` gives null either way) with a free plot counts as dead time too
  // (Devin's catch, 2026-12-10); before, a broke, idle garden read as "not dry".
  if (now_ === null) return true;
  return now_ === 'wait' && rich !== null && rich !== 'wait';
}
const growing = (s: GameState, now: number) => s.plots.some((_, i) => ['growing', 'seeding'].includes(tileStatus(s, i, now).kind));

function nextEvent(s: GameState, now: number, water = true): number {
  const ts: number[] = [];
  s.plots.forEach((_, i) => {
    const st = tileStatus(s, i, now);
    if (st.kind === 'growing' || st.kind === 'seeding') ts.push(now + st.remainingMs);
  });
  const wd = wellUpgradeDoneAt(s);
  if (wd !== null) ts.push(wd);
  const pb = plotBuildStatus(s, now);
  if (pb.kind === 'building') ts.push(now + pb.remainingMs);
  const hv = hiveStatus(s, now);
  if (hv.kind === 'building') ts.push(now + hv.remainingMs);
  if (hv.kind === 'built' && hv.nextHoneyInMs !== null) ts.push(now + hv.nextHoneyInMs);
  if (s.research.current) ts.push(s.research.current.startedAt + RESEARCH[s.research.current.id].durationMs);
  const wn = waterAt(s, now).nextInMs;
  if (wn !== null && water) ts.push(now + wn);
  const t = Math.min(...ts.filter((x) => x > now));
  return Number.isFinite(t) ? t : now + HOUR;
}

interface Run {
  badS1: number; dryS1: number; badLater: number; firstBad: number | null; firstDry: number | null; badDay: number; deadAwayH: number;
  visits: number; endsBad: number; laterEndsBad: number; endsNoPromise: number; maxVisitBad: number;
  hour1: Partial<Record<PlantId, number>>; day1: Partial<Record<PlantId, number>>;
  bloomAt: number | null; bloomGone: number | null; hiveStart: number | null; hiveDone: number | null;
  water1At: number | null; well2At: number | null; waterAtGift: number | null;
  /** T4: the longest crop or build timer running when the first session ends. */
  s1Promise: number; s1EndAt: number;
  /** Day-1 income: coins from sales + 5 🪙 per 🍯 queued (D27 parity), for the solved-pick check. */
  income: number; maxCoinsDry: number;
  /** Restated T4 (§1.7): the longest timer at session 1's natural end (after the tutorial, nothing left to do), and when. */
  natTimer: number | null; natAt: number | null;
  /** T9: a ≥ 1 h crop fits the water and coins in hand at the tutorial's end / at each later visit's start. */
  fitGift: boolean | null; fitVisits: number; laterVisits: number;
  /** Coins: coins at the tutorial's end; a ≥ 1 h crop planted in session 1; the Hive started in session 1. */
  coinsAtGift: number | null; longInS1: boolean; hiveInS1: boolean;
}
const HOUR_CROPS = PLANT_IDS.filter((id) => PLANTS[id].kind !== 'herb' && PLANTS[id].kind !== 'fruit' && PLANTS[id].growMs >= HOUR);
/** Coins in hand counts the ready crops waiting to be sold (a visit's first taps). */
const longFits = (s: GameState, now: number) => {
  const w = waterAt(s, now).amount;
  const coins = s.coins + s.plots.reduce((n, p, i) => n + (p && tileStatus(s, i, now).kind === 'ready' ? PLANTS[p.plant].sellPrice : 0), 0);
  return HOUR_CROPS.some((id) => seedUnlocked(s, id) && PLANTS[id].waterCost <= w && (s.seeds[id] > 0 || coins >= PLANTS[id].seedPrice));
};

function longestTimer(s: GameState, now: number): number {
  const ts = [0];
  s.plots.forEach((_, i) => { const st = tileStatus(s, i, now); if (st.kind === 'growing') ts.push(st.remainingMs); });
  const wd = wellUpgradeDoneAt(s); if (wd !== null) ts.push(wd - now);
  const pb = plotBuildStatus(s, now); if (pb.kind === 'building') ts.push(pb.remainingMs);
  const hv = hiveStatus(s, now); if (hv.kind === 'building') ts.push(hv.remainingMs);
  return Math.max(...ts);
}
const bloomOnPlot = (s: GameState, now: number) => s.plots.findIndex((p, i) => p?.plant === 'sunflower' && tileStatus(s, i, now).kind === 'ready');

function runOne(prof: Profile, pol: CropPolicy, bpol: BuildPolicy, lever: Lever, seed: number, keepBloom = true): Run {
  applyLever(lever);
  const rng = seededRng(seed * 7919 + 17);
  const visits = [0, ...prof.later.map((h) => h * HOUR + Math.round((rng() * 2 - 1) * 10 * MIN))];
  let s = newGame(0);
  let t = 0, vi = 0, here = true, deepened = false, visitBad = 0;
  const r: Run = { badS1: 0, dryS1: 0, badLater: 0, firstBad: null, firstDry: null, badDay: 0, deadAwayH: 0, visits: 1, endsBad: 0, laterEndsBad: 0,
    endsNoPromise: 0, maxVisitBad: 0, hour1: {}, day1: {}, bloomAt: null, bloomGone: null, hiveStart: null, hiveDone: null, water1At: null,
    well2At: null, waterAtGift: null, s1Promise: 0, s1EndAt: 0, income: 0, maxCoinsDry: 0,
    natTimer: null, natAt: null, fitGift: null, fitVisits: 0, laterVisits: 0, coinsAtGift: null, longInS1: false, hiveInS1: false };
  const advance = (to: number) => {
    const wd = wellUpgradeDoneAt(s);
    if (lever.well2 && !deepened && wd !== null && s.well.level === 0 && wd <= to) {
      s = deepenWell(settle(s, wd), lever, wd);
      deepened = true;
    }
    const dry = isDry(pol, s, t);
    const bad = dry && !growing(s, t) && !isBuilding(s);
    const span = to - t;
    if (here && dry && r.firstDry === null) r.firstDry = t;
    if (bad && here) {
      r.badDay += span;
      if (t < SESSION) r.badS1 += Math.min(to, SESSION) - t;
      else { r.badLater += span; visitBad += span; }
      if (r.firstBad === null) r.firstBad = t;
      r.maxCoinsDry = Math.max(r.maxCoinsDry, s.coins);
    }
    if (here && t < SESSION && dry) r.dryS1 += Math.min(to, SESSION) - t;
    if (!here && !growing(s, t) && !isBuilding(s)) r.deadAwayH += span / HOUR;
    t = to;
    s = settle(s, t);
    if (r.bloomAt === null && s.hive.unlocked) r.bloomAt = t;
    if (r.bloomAt !== null && r.bloomGone === null && bloomOnPlot(s, t) < 0) r.bloomGone = t;
    if (r.waterAtGift === null && s.harvested.pumpkin > 0) { r.waterAtGift = waterAt(s, t).amount; r.coinsAtGift = s.coins; r.fitGift = longFits(s, t); }
    if (r.hiveDone === null && s.hive.built) r.hiveDone = t;
    if (r.water1At === null && hasResearched(s, 'water1')) r.water1At = t;
    if (r.well2At === null && s.well.level >= 1) r.well2At = t;
  };
  while (t < DAY) {
    if (here) {
      // Desireé's pick: once the Hive is being built, the waiting bloom leaves its plot for the Hive's first slot.
      // Through the game's own harvest (D174 is built: a Hive being built takes flowers), so its `unlessStuck` guard
      // applies: a broke player's bloom is refused and stays to be sold (Devin's catch, 2026-12-10).
      if (lever.bloomToHive && s.hive.buildStartedAt !== null && !s.hive.built && bloomOnPlot(s, t) >= 0) {
        const res = harvest(s, bloomOnPlot(s, t), t, 'bees');
        if (res.ok) {
          s = res.state;
          r.income += 5 * (PLANTS.sunflower.honey ?? 0);
          advance(t + THINK);
          continue;
        }
      }
      const before = s;
      const a = act(pol, bpol, s, t, keepBloom, !!lever.well2);
      if (a) {
        s = a.s;
        if (a.what === 'hive') { r.hiveStart = t; if (vi === 0) r.hiveInS1 = true; }
        if (vi === 0 && a.what.startsWith('plant ') && PLANTS[a.what.slice(6) as PlantId].growMs >= HOUR) r.longInS1 = true;
        if (a.what.startsWith('harvest ')) {
          r.income += Math.max(0, s.coins - before.coins);
          if (s.hive.queue.length > before.hive.queue.length) r.income += 5 * (PLANTS[s.hive.queue[s.hive.queue.length - 1]].honey ?? 0);
        }
        if (a.what.startsWith('plant ')) {
          const id = a.what.slice(6) as PlantId;
          if (t < HOUR) r.hour1[id] = (r.hour1[id] ?? 0) + 1;
          r.day1[id] = (r.day1[id] ?? 0) + 1;
        }
        advance(t + THINK);
        continue;
      }
      // Restated T4: the first moment after the tutorial that the player has nothing to do and nothing within 2 min.
      if (vi === 0 && r.natAt === null && tutorialDone(s) && nextEvent(s, t, false) - t > LINGER) { r.natAt = t; r.natTimer = longestTimer(s, t); }
      if (t < SESSION) { advance(Math.min(nextEvent(s, t), SESSION)); continue; }
      const wantsUntil = vi > 0 ? visits[vi] + VISIT_MIN : 0;
      if (t < wantsUntil) { advance(Math.min(nextEvent(s, t), wantsUntil)); continue; }
      // A2: a player lingers for a crop, build or honey about to finish, not for the next drop of water.
      const ne = nextEvent(s, t, false);
      if (ne - t <= LINGER) { advance(Math.min(ne, nextEvent(s, t))); continue; }
      // Leave: does the visit end on a promise (something growing or building)?
      const promise = growing(s, t) || isBuilding(s);
      if (!promise) r.endsNoPromise++;
      if (!promise && isDry(pol, s, t)) { r.endsBad++; if (vi > 0) r.laterEndsBad++; }
      if (vi === 0) { r.s1Promise = longestTimer(s, t); r.s1EndAt = t; }
      else r.maxVisitBad = Math.max(r.maxVisitBad, visitBad);
      visitBad = 0;
      here = false;
    } else {
      while ((visits[vi + 1] ?? DAY) <= t) vi++; // a check-in that falls inside a long first session is part of it
      const nextVisit = visits[vi + 1] ?? DAY;
      const to = Math.min(nextEvent(s, t), nextVisit, DAY);
      advance(to);
      if (t >= nextVisit && nextVisit < DAY) { vi++; here = true; r.visits++; r.laterVisits++; if (longFits(s, t)) r.fitVisits++; else if (process.env.WHY) console.log('nofit', lever.id, prof.id, pol, bpol, mmss(t), 'water', waterAt(s, t).amount, 'coins', s.coins, 'free', freePlots(s).length); }
    }
  }
  return r;
}

// ---------------------------------------------------------------- reporting
const median = (xs: number[]) => { const a = xs.slice().sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) / 2)] : NaN; };
const m = (ms: number) => `${Math.round(ms / MIN)}`;
const clock = (ms: number | null) => {
  if (ms === null) return '—';
  const d = Math.floor((ms + 7 * HOUR) / DAY) + 1, h = Math.floor(((ms + 7 * HOUR) % DAY) / HOUR), mi = Math.floor((ms % HOUR) / MIN);
  return `${d > 1 ? `d${d} ` : ''}${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}`;
};
const mmss = (ms: number | null) => (ms === null ? '—' : `${Math.floor(ms / MIN)}:${String(Math.round((ms % MIN) / SEC)).padStart(2, '0')}`);

function cell(prof: Profile, pol: CropPolicy, bpol: BuildPolicy, lever: Lever) {
  const runs = Array.from({ length: SEEDS }, (_, k) => runOne(prof, pol, bpol, lever, k + 1));
  return { runs, med: (f: (r: Run) => number) => median(runs.map(f)) };
}
const fin = (x: number | null) => (x === null ? Infinity : x);
const orNull = (x: number) => (Number.isFinite(x) ? x : null);

const bloomWait = (r: Run) => (r.bloomGone === null ? Infinity : Math.max(0, r.bloomGone - (r.hiveStart ?? r.bloomGone)));

if (process.env.TRACE) {
  const [pid, pol, bpol, lid] = process.env.TRACE.split(',');
  runOne(PROFILES.find((p) => p.id === pid)!, pol as CropPolicy, bpol as BuildPolicy, LEVERS.find((l) => l.id === (lid ?? 'base'))!, 1);
  process.exit(0);
}

const POLS = Object.keys(CROP_POLICIES) as CropPolicy[];
type Cell = ReturnType<typeof cell> & { prof: Profile; pol: CropPolicy; b: BuildPolicy };
/** Every profile × crop policy × build policy, at one first-session length. */
function grid(lever: Lever, ses: number): Cell[] {
  SESSION = ses;
  const builds = lever.builds ?? (['cheapest', 'hiveFirst'] as BuildPolicy[]);
  return PROFILES.flatMap((prof) => POLS.flatMap((pol) => builds.map((b) => ({ ...cell(prof, pol, b, lever), prof, pol, b }))));
}
const allMed = (cs: Cell[], f: (r: Run) => number) => cs.map((c) => c.med(f));
const worst = (cs: Cell[], f: (r: Run) => number) => Math.max(...cs.flatMap((c) => c.runs.map(f)));
const yes = (ok: boolean) => (ok ? 'PASS' : 'fail');
const hourMix = (cs: Cell[]) => {
  const h1: Partial<Record<PlantId, number>> = {};
  let n = 0;
  cs.forEach((c) => c.runs.forEach((r) => Object.entries(r.hour1).forEach(([id, k]) => { h1[id as PlantId] = (h1[id as PlantId] ?? 0) + k!; n += k!; })));
  const top = Object.entries(h1).sort((a, b) => b[1]! - a[1]!);
  return { text: top.slice(0, 4).map(([id, k]) => `${PLANTS[id as PlantId].emoji}${Math.round((100 * k!) / n)}%`).join(' '), topShare: top.length ? top[0][1]! / n : 0 };
};
/** T7's reference: Water 1's median learned time per profile, as built. */
const baseW1 = new Map<string, number>();

function score(lever: Lever, detail: boolean) {
  const g30 = grid(lever, 30 * MIN), g60 = grid(lever, 60 * MIN);
  const t1 = [g30, g60].map((g) => ({ med: Math.max(...allMed(g, (r) => r.badS1)), worst: worst(g, (r) => r.badS1) }));
  const T1 = t1.every((x) => x.med === 0 && x.worst <= 2 * MIN);
  const T2nopromise = Math.max(...allMed(g30, (r) => r.endsNoPromise)), T2bad = worst(g30, (r) => r.endsBad);
  const T3 = Math.max(...allMed(g30, (r) => r.maxVisitBad));
  const t4 = [g30, g60].map((g) => allMed(g, (r) => r.s1Promise));
  const T4ok = t4.every((xs) => xs.filter((x) => x >= 20 * MIN).length > xs.length / 2);
  const t4med = t4.map((xs) => median(xs));
  const dryShare = allMed(g60, (r) => r.dryS1).filter((x) => x > 0).length / g60.length;
  const firstDry = median(allMed(g60, (r) => fin(r.firstDry)));
  const T5 = dryShare > 0.5 && firstDry >= 10 * MIN;
  const every = firstHourEveryMs(lever);
  const w1 = PROFILES.map((p) => median(g30.filter((c) => c.prof === p).map((c) => c.med((r) => fin(r.water1At)))));
  if (lever.id === 'base') PROFILES.forEach((p, i) => baseW1.set(p.id, w1[i]));
  const w1shift = PROFILES.map((p, i) => (Number.isFinite(w1[i]) && Number.isFinite(baseW1.get(p.id)!) ? (w1[i] - baseW1.get(p.id)!) / HOUR : w1[i] === baseW1.get(p.id) ? 0 : NaN));
  const T8 = median(allMed(g30, bloomWait));
  const mixPW = hourMix(g30.filter((c) => c.pol === 'perWater'));
  const mixAll = hourMix(g30);
  const pct = (x: number) => `${Math.round(x)}`;
  console.log(`\n=== ${lever.id}: ${lever.name}`);
  console.log(`  T1 dry+idle in session 1, worst pair median / worst seed (min): 30-min ${pct(t1[0].med / MIN)}/${pct(t1[0].worst / MIN)} · 60-min ${pct(t1[1].med / MIN)}/${pct(t1[1].worst / MIN)}  → ${yes(T1)}`);
  console.log(`  T2 day-1 visits ending with no promise (worst pair median) ${T2nopromise} · ending dry+idle (worst seed) ${T2bad}  → ${yes(T2nopromise === 0 && T2bad === 0)}`);
  console.log(`  T3 worst later visit dry+idle (worst pair median) ${pct(T3 / MIN)} min  → ${yes(T3 <= 2 * MIN)}`);
  console.log(`  T4 longest timer at session-1 end, median of pairs: 30-min ${pct(t4med[0] / MIN)} min, 60-min ${pct(t4med[1] / MIN)} min; pairs ≥ 20 min: ${t4.map((xs) => `${xs.filter((x) => x >= 20 * MIN).length}/${xs.length}`).join(', ')}  → ${yes(T4ok)}`);
  console.log(`  T5 60-min session: pairs that run dry ${Math.round(dryShare * 100)}%, first dry (median) ${mmss(orNull(firstDry))}  → ${yes(T5)}`);
  console.log(`  T6 shortest batch interval in hour 1: ${every / MIN} min  → ${yes(every >= 10 * MIN)}`);
  console.log(`  T7 Water 1 learned (median, active/regular/casual): ${w1.map((x) => clock(orNull(x))).join(' / ')}; shift vs today ${w1shift.map((x) => (Number.isNaN(x) ? '?' : `${x >= 0 ? '+' : ''}${x.toFixed(1)} h`)).join(' / ')}`);
  console.log(`  T8 bloom on its plot after the Hive is started (median) ${mmss(orNull(T8))}  → ${yes(T8 <= 2 * MIN)}`);
  console.log(`  W1 hour-1 plantings: per-water ${mixPW.text}${mixPW.topShare > 0.6 ? '  (FLAG > 60%)' : ''} · all policies ${mixAll.text}`);
  // The same T1–T4 without the stay-and-tap policy (it never plants anything long, so no water number gives it a promise).
  const nq = (g: Cell[]) => g.filter((c) => c.pol !== 'quick');
  const q1 = [nq(g30), nq(g60)].map((g) => ({ med: Math.max(...allMed(g, (r) => r.badS1)), worst: worst(g, (r) => r.badS1) }));
  const q4 = [nq(g30), nq(g60)].map((g) => allMed(g, (r) => r.s1Promise));
  console.log(`  without 'quick': T1 30-min ${pct(q1[0].med / MIN)}/${pct(q1[0].worst / MIN)} · 60-min ${pct(q1[1].med / MIN)}/${pct(q1[1].worst / MIN)} → ${yes(q1.every((x) => x.med === 0 && x.worst <= 2 * MIN))} · T2 ${Math.max(...allMed(nq(g30), (r) => r.endsNoPromise))}/${worst(nq(g30), (r) => r.endsBad)} → ${yes(Math.max(...allMed(nq(g30), (r) => r.endsNoPromise)) === 0 && worst(nq(g30), (r) => r.endsBad) === 0)} · T3 ${pct(Math.max(...allMed(nq(g30), (r) => r.maxVisitBad)) / MIN)} min · T4 ≥ 20 min ${q4.map((xs) => `${xs.filter((x) => x >= 20 * MIN).length}/${xs.length}`).join(', ')}`);
  const qq = (g: Cell[]) => g.filter((c) => c.pol === 'quick');
  console.log(`  'quick' only: T1 30/60-min ${pct(Math.max(...allMed(qq(g30), (r) => r.badS1)) / MIN)}/${pct(Math.max(...allMed(qq(g60), (r) => r.badS1)) / MIN)} min · active visits ending dry+idle ${median(qq(g30).filter((c) => c.prof.id === 'active').map((c) => c.med((r) => r.endsBad)))}/16`);
  if (detail) for (const [ses, g] of [[30, g30], [60, g60]] as const) {
    console.log(`  --- ${ses}-min first session, per pair (medians): S1 dry+idle · S1 dry · first dry+idle · later worst visit · visits ending no promise / dry+idle · S1-end timer · Hive start · bloom wait · Water 1 · Well 2 · income`);
    for (const c of g) console.log(`  ${c.prof.id.padEnd(7)} ${c.pol.padEnd(8)} ${c.b.padEnd(9)} | ${m(c.med((r) => r.badS1))} · ${m(c.med((r) => r.dryS1))} · ${mmss(orNull(c.med((r) => fin(r.firstBad))))} · ${m(c.med((r) => r.maxVisitBad))} · ${c.med((r) => r.endsNoPromise)}/${c.med((r) => r.endsBad)} of ${c.med((r) => r.visits)} · ${m(c.med((r) => r.s1Promise))} · ${mmss(orNull(c.med((r) => fin(r.hiveStart))))} · ${mmss(orNull(c.med(bloomWait)))} · ${clock(orNull(c.med((r) => fin(r.water1At))))} · ${clock(orNull(c.med((r) => fin(r.well2At))))} · ${c.med((r) => r.income)}`);
  }
}

/**
 * Option E's run (§1.7's restated targets): T1–T3 for the long-crop policies (the tapper reported), T4 at the natural end,
 * T5, T9, Water 1, and coins (the onion and the Hive in session 1).
 */
function scoreE(lever: Lever) {
  const g30 = grid(lever, 30 * MIN), g60 = grid(lever, 60 * MIN);
  const L = (g: Cell[]) => g.filter((c) => c.pol !== 'quick'), Q = (g: Cell[]) => g.filter((c) => c.pol === 'quick');
  const t1 = [L(g30), L(g60)].map((g) => [Math.max(...allMed(g, (r) => r.badS1)), worst(g, (r) => r.badS1)]);
  const T1 = t1.every(([a, b]) => a === 0 && b <= 2 * MIN);
  const t2 = [Math.max(...allMed(L(g30), (r) => r.endsNoPromise)), worst(L(g30), (r) => r.endsBad)];
  const t3 = Math.max(...allMed(L(g30), (r) => r.maxVisitBad));
  const nat = allMed(L(g30), (r) => r.natTimer ?? 0), natAt = median(allMed(L(g30), (r) => fin(r.natAt)));
  const natOk = nat.filter((x) => x >= 20 * MIN).length;
  const dryShare = allMed(g60, (r) => r.dryS1).filter((x) => x > 0).length / g60.length;
  const firstDry = median(allMed(g60, (r) => fin(r.firstDry)));
  const fitGift = g30.flatMap((c) => c.runs).filter((r) => r.fitGift).length, runs = g30.flatMap((c) => c.runs);
  const fitV = runs.reduce((n, r) => n + r.fitVisits, 0), allV = runs.reduce((n, r) => n + r.laterVisits, 0);
  const fitVByProf = PROFILES.map((p) => { const rs = g30.filter((c) => c.prof === p).flatMap((c) => c.runs); return `${p.id} ${rs.reduce((n, r) => n + r.fitVisits, 0)}/${rs.reduce((n, r) => n + r.laterVisits, 0)}`; });
  const w1 = PROFILES.map((p) => median(g30.filter((c) => c.prof === p).map((c) => c.med((r) => fin(r.water1At)))));
  const longS1 = L(g30).flatMap((c) => c.runs).filter((r) => r.longInS1).length, hiveS1 = L(g30).flatMap((c) => c.runs).filter((r) => r.hiveInS1).length;
  const both = L(g30).flatMap((c) => c.runs).filter((r) => r.longInS1 && r.hiveInS1).length, nL = L(g30).flatMap((c) => c.runs).length;
  const hiveFirstStart = median(g30.filter((c) => c.b === 'hiveFirst' && c.pol !== 'quick').map((c) => c.med((r) => fin(r.hiveStart))));
  const pct = (x: number) => Math.round(x / MIN);
  console.log(`\n=== ${lever.id}: ${lever.name}`);
  console.log(`  T1 long-crop: 30m ${pct(t1[0][0])}/${pct(t1[0][1])} · 60m ${pct(t1[1][0])}/${pct(t1[1][1])} → ${yes(T1)} · tapper 30/60m ${pct(Math.max(...allMed(Q(g30), (r) => r.badS1)))}/${pct(Math.max(...allMed(Q(g60), (r) => r.badS1)))} min, active visits ending dry+idle ${median(Q(g30).filter((c) => c.prof.id === 'active').map((c) => c.med((r) => r.endsBad)))}/16`);
  console.log(`  T2 long-crop: visits ending no promise (worst pair median) ${t2[0]}, dry+idle (worst seed) ${t2[1]} → ${yes(t2[0] === 0 && t2[1] === 0)} · T3 worst later visit ${pct(t3)} min → ${yes(t3 <= 2 * MIN)}`);
  console.log(`  T4 natural end (long-crop, median ${mmss(orNull(natAt))}): longest timer median ${pct(median(nat))} min; pairs ≥ 20 min ${natOk}/${nat.length} → ${yes(natOk > nat.length / 2)}`);
  console.log(`  T5 60m: pairs that run dry ${Math.round(dryShare * 100)}%, first dry ${mmss(orNull(firstDry))} → ${yes(dryShare > 0.5)} (the session still ends on water)`);
  console.log(`  T9 a ≥ 1 h crop fits: at the tutorial's end ${fitGift}/${runs.length} runs · at later visits ${fitV}/${allV} (${fitVByProf.join(', ')}) → ${yes(fitGift === runs.length && fitV === allV)}`);
  console.log(`  T7 Water 1 (median, active/regular/casual): ${w1.map((x) => clock(orNull(x))).join(' / ')}`);
  console.log(`  Coins (long-crop runs): 🪙 at the tutorial's end ${median(runs.map((r) => r.coinsAtGift ?? NaN))}; ≥ 1 h crop planted in session 1 ${longS1}/${nL}, Hive started in session 1 ${hiveS1}/${nL}, both ${both}/${nL}; Hive start (hiveFirst) ${mmss(orNull(hiveFirstStart))}`);
}

const t0 = Date.now();
const arg = process.argv[2];
if (arg === 'E') {
  for (const id of ['base', 'A-48', 'E-16/24', 'E-16/30', 'E-20/24', 'E-20/30', 'E-16/24+pick']) scoreE(LEVERS.find((l) => l.id === id)!);
  console.log(`\n(${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  process.exit(0);
}
if (arg === 'solved') {
  // Option B's solved-pick check: day-1 income per profile × crop policy for each builder.
  for (const id of ['B-8', 'B-10', 'B-8+48']) {
    const lever = LEVERS.find((l) => l.id === id)!;
    SESSION = 30 * MIN;
    console.log(`\n${id}: day-1 income (🪙 sales + 5 per 🍯), median of ${SEEDS} seeds: ${WELL_BUILDS.join(' / ')}  (best marked *)`);
    for (const prof of PROFILES) for (const pol of POLS) {
      const inc = WELL_BUILDS.map((b) => cell(prof, pol, b, lever).med((r) => r.income));
      const best = Math.max(...inc);
      console.log(`  ${prof.id.padEnd(7)} ${pol.padEnd(8)} ${inc.map((x) => `${x}${x === best ? '*' : ''}`).join(' / ')}`);
    }
  }
} else {
  if (arg && arg !== 'base') score(LEVERS[0], false); // today's Water 1 times, for T7
  for (const lever of arg ? LEVERS.filter((l) => l.id === arg) : LEVERS) score(lever, !!arg);
}
console.log(`\n(${((Date.now() - t0) / 1000).toFixed(1)} s)`);
