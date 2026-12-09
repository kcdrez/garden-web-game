// Pure game rules. No browser code, no clocks: every function takes `now` (ms) as an argument,
// so the same module can run on a server later and tests can control time.
// State stores timestamps; everything time-based is computed when read (no ticking).
// `settle` applies timers that have finished (builds, research, the hive) as of `now`.

import {
  HIVE,
  PLANTS,
  PLANT_IDS,
  GARDEN,
  POT,
  PLOT_UNLOCKS,
  RESEARCH,
  RESEARCH_IDS,
  START,
  WELL_BATCHES,
  BATCH_LEVELS,
  researchName,
  type WellBatch,
  WELL_LEVELS,
  type PersonalityId,
  type PetalId,
  type PlantId,
  type ResearchId,
} from './content';
import { rollColour, type PlantColour, type Rng } from './colour';
import { plantingBatch, syncPauses } from './drinking';

export interface Plot {
  plant: PlantId;
  /** When it was planted, or for a fruit plant, when it was last picked. */
  plantedAt: number;
  /** Fruit plants and herbs: times picked so far (after the first, the regrow time applies). */
  picks?: number;
  /** Basil's help banked so far: extra growing time, counted up to `boostAt` (see `growthAt`). */
  boostMs?: number;
  boostAt?: number;
  /** B+: the colour rolled at planting (radish and pumpkin only for now; see `rollColour`). */
  colour?: PlantColour;
  /** B+: set once the plant is asked to stay (see friends.ts). A friend can't be harvested out. */
  friend?: Friend;
}

/** A plant that stayed: named, with a personality, giving gifts that wait like ripe crops. */
export interface Friend {
  name: string;
  personality: PersonalityId;
  /** When she was asked to stay. */
  since: number;
  /** The gift on its way: start + paced duration (stored at start), and its roll (see friends.ts). */
  gift: Gift;
  /**
   * Paced time from `since` until she's Grown and until she's ready to graduate, stored when she
   * stays. Missing on friends from before step 4: read at the default pace (see `friendStages`).
   */
  stages?: { grownMs: number; readyMs: number };
}

/**
 * A friend who graduated (B+ step 4): she left her plot for the mother garden and keeps giving
 * gifts. No petals (her odds are her personality's). She drinks from the well, naps when there's
 * no seat, or rests when you switch her to 🌙 (step 5, see drinking.ts).
 */
export interface Mother {
  name: string;
  personality: PersonalityId;
  plant: PlantId;
  colour?: PlantColour;
  /** When she was asked to stay, and when she graduated. */
  since: number;
  graduatedAt: number;
  /** Her gift ripens on drinking time only: `startedAt` moves on by the time she spent not drinking. */
  gift: Gift;
  /** Water per real hour while she drinks (paced, stored at graduation). Missing: MOTHERS.upkeepPerHour. */
  upkeep?: number;
  /** 🌙 Switched to rest by the player: she doesn't drink or take a seat. */
  resting?: boolean;
  /** Her place in the seat line (lower drinks first). Missing: `graduatedAt` (oldest first). */
  seat?: number;
  /** Set while she isn't drinking (napping or resting): when her gift timer paused. */
  pausedAt?: number;
}

/** One gift. `roll` in [0, 1) is drawn when the timer starts and read against her odds once ripe. */
export interface Gift {
  startedAt: number;
  ms: number;
  roll: number;
  /** Petals filled for this gift (they steer and grow it, and clear when it ripens). */
  petals?: PetalId[];
}

/** A pot on a plot corner (KC, 2026-12-08). Any herb can grow in it. */
export interface Pot {
  herb: Plot | null;
}

export interface GameState {
  version: 16;
  coins: number;
  honey: number;
  /** 📖 Notes: harvests put into the Almanac (research currency with honey). */
  notes: number;
  /** Water as of `updatedAt`; the well adds more over time (see `waterAt`). */
  water: { amount: number; updatedAt: number };
  /** `level` is the well's size. `batchesFrom`: batches of water arrive every WELL_BATCH.everyMs from here. */
  well: { level: number; upgradeStartedAt: number | null; batchesFrom: number };
  /** The plot being built (which tile, since when), or null. */
  plotBuild: { index: number; startedAt: number } | null;
  seeds: Record<PlantId, number>;
  /** How many of each plant you've ever harvested (unlocks, later a collection book). */
  harvested: Record<PlantId, number>;
  /**
   * The beehive. `queue` holds flowers in order; the first one has been turning into honey since
   * `since`. Honey made is computed on read (see `settle`).
   */
  hive: { built: boolean; buildStartedAt: number | null; queue: PlantId[]; since: number; /** Mint's extra honey, per queued flower. */ extra?: number[] };
  /** Research has its own slot, separate from the builder (D20). */
  research: { done: ResearchId[]; current: { id: ResearchId; startedAt: number } | null };
  /** Every tile in the garden grid (GARDEN.size). Locked tiles are always null. */
  plots: (Plot | null)[];
  /** Which tiles you own. */
  owned: boolean[];
  /** One entry per plot corner (see `cornerTiles`): a pot, or null for none. */
  pots: (Pot | null)[];
  /** B+: mothers in the mother garden, in graduation order. Missing means none yet. */
  mothers?: Mother[];
}

export type Result = { ok: true; state: GameState } | { ok: false; error: string };

const counts = (n: number) =>
  Object.fromEntries(PLANT_IDS.map((id) => [id, n])) as Record<PlantId, number>;

export function newGame(now: number): GameState {
  return {
    version: 16,
    coins: START.coins,
    honey: 0,
    notes: 0,
    water: { amount: Math.min(START.water, WELL_LEVELS[0].capacity), updatedAt: now },
    well: { level: 0, upgradeStartedAt: null, batchesFrom: now },
    plotBuild: null,
    seeds: { ...counts(0), ...START.seeds },
    harvested: counts(0),
    hive: { built: false, buildStartedAt: null, queue: [], since: now },
    research: { done: [], current: null },
    plots: Array.from({ length: GARDEN.size }, () => null),
    owned: Array.from({ length: GARDEN.size }, (_, i) => i === GARDEN.startPlot),
    pots: Array.from({ length: CORNERS }, () => null),
  };
}

// ---------- Water (for a given, fixed well) ----------

export interface WaterInfo {
  amount: number;
  capacity: number;
  /** Time until the next unit, or null when the well is full. */
  nextInMs: number | null;
}

type Well = GameState['well'];

/** How many batch times have passed by `t`. */
const batchesBy = (well: Well, batch: WellBatch, t: number) => Math.floor((t - well.batchesFrom) / batch.everyMs);

function waterFor(water: GameState['water'], well: Well, now: number, batch: WellBatch): WaterInfo {
  const capacity = WELL_LEVELS[well.level].capacity;
  const arrived = Math.max(0, batchesBy(well, batch, now) - batchesBy(well, batch, water.updatedAt));
  const amount = water.amount >= capacity ? water.amount : Math.min(capacity, water.amount + arrived * batch.amount);
  if (amount >= capacity) return { amount, capacity, nextInMs: null };
  const nextInMs = batch.everyMs - ((now - well.batchesFrom) % batch.everyMs);
  return { amount, capacity, nextInMs };
}

/** Record the water as of `now`. Batches are counted from `batchesFrom`, so nothing to carry over. */
function rebaseWater(info: WaterInfo, now: number, amount = info.amount) {
  return { amount, updatedAt: now };
}

// ---------- Settling finished timers ----------

export function wellUpgradeDoneAt(state: GameState): number | null {
  const { level, upgradeStartedAt } = state.well;
  if (upgradeStartedAt === null) return null;
  return upgradeStartedAt + WELL_LEVELS[level + 1].buildMs;
}

/** How many plots you own (or have finished building). */
export const ownedPlots = (s: GameState) => s.owned.filter(Boolean).length;
/** The price and build time of your next plot, or undefined when you own them all. */
const nextPlot = (s: GameState) => PLOT_UNLOCKS[ownedPlots(s) - START.plots];
/** Tiles you own with nothing planted. */
export const freePlots = (s: GameState) => s.plots.flatMap((p, i) => (p === null && s.owned[i] ? [i] : []));

export function plotBuildDoneAt(state: GameState): number | null {
  const next = nextPlot(state);
  if (state.plotBuild === null || !next) return null;
  return state.plotBuild.startedAt + next.buildMs;
}

/** The hive turns queued flowers into honey, one at a time (each at its own speed), up to `upTo`. */
function runHive(s: GameState, upTo: number): GameState {
  if (!s.hive.built || s.hive.queue.length === 0) return s;
  let { since } = s.hive;
  let done = 0;
  let made = 0;
  for (const [k, id] of s.hive.queue.entries()) {
    const ms = hiveMsFor(s, id);
    if (since + ms > upTo) break;
    since += ms;
    made += (PLANTS[id].honey ?? 0) + (s.hive.extra?.[k] ?? 0);
    done++;
  }
  if (done === 0) return s;
  const queue = s.hive.queue.slice(done);
  const extra = s.hive.extra?.slice(done);
  return { ...s, honey: s.honey + made, hive: { ...s.hive, queue, extra, since: queue.length ? since : upTo } };
}

export const hasResearched = (s: GameState, id: ResearchId) => s.research.done.includes(id);
/** Can this seed be bought yet? */
export function seedUnlocked(s: GameState, id: PlantId): boolean {
  const u = PLANTS[id].unlock;
  return u === 'start' || (u !== 'almanac' && hasResearched(s, u));
}
export const hiveCapacity = (s: GameState) =>
  (hasResearched(s, 'bees2') ? HIVE.roomyCapacity : HIVE.capacity) + (hasResearched(s, 'bees5') ? 1 : 0);
/**
 * The Almanac opens when the beehive is built (KC, 2026-12-08): every level costs honey, so it
 * comes with the bees. Until then a harvest can't go to notes.
 */
export const almanacOpen = (s: GameState) => s.hive.built;
/** How the well fills now: 💧 Water levels make batches bigger and less frequent. */
export const wellBatch = (s: GameState): WellBatch => WELL_BATCHES[BATCH_LEVELS.filter((id) => hasResearched(s, id)).length];
/** What each batch adds to the tank: the well's batch less the drinking mothers' upkeep (drinking.ts). */
export const tankBatch = (s: GameState): WellBatch => plantingBatch(wellBatch(s), s.mothers);
/** Pause or resume mothers' gifts to match who drinks as of `at`. Same object if nothing changed. */
function syncMothers(s: GameState, at: number): GameState {
  if (!s.mothers?.length) return s;
  const mothers = syncPauses(s.mothers, wellBatch(s), at);
  return mothers === s.mothers ? s : { ...s, mothers };
}

/**
 * Change the mothers as of `now` (graduate, rest, wake, collect): water is recorded first, so
 * batches so far count with the old drinkers; then gifts pause or resume for the new ones.
 */
export function changeMothers(s: GameState, now: number, mothers: Mother[]): GameState {
  const water = rebaseWater(waterFor(s.water, s.well, now, tankBatch(s)), now);
  return syncMothers({ ...s, water, mothers }, now);
}
/** Time the bees take on one of this flower, after research. */
export const hiveMsFor = (s: GameState, id: PlantId) =>
  Math.round((PLANTS[id].hiveMs ?? 0) * (hasResearched(s, 'bees3') ? HIVE.busyFactor : 1));
/** Is this tile's fenced area open to you? */
export const areaOpen = (s: GameState, i: number) => GARDEN.areaOf(i) === 0 || hasResearched(s, 'soil2');
/** The first locked tile you could unlock, or -1. */
const firstUnlockable = (s: GameState) => s.owned.findIndex((o, i) => !o && areaOpen(s, i));

export function researchDoneAt(state: GameState): number | null {
  const c = state.research.current;
  return c ? c.startedAt + RESEARCH[c.id].durationMs : null;
}

export type ResearchItemStatus = 'done' | 'researching' | 'available' | 'locked';

export interface ResearchView {
  current: { id: ResearchId; remainingMs: number; progress: number } | null;
  items: { id: ResearchId; status: ResearchItemStatus }[];
}

export function researchStatus(state: GameState, now: number): ResearchView {
  const s = settle(state, now);
  const c = s.research.current;
  const doneAt = researchDoneAt(s);
  return {
    current: c && doneAt !== null ? { id: c.id, remainingMs: doneAt - now, progress: 1 - (doneAt - now) / RESEARCH[c.id].durationMs } : null,
    items: RESEARCH_IDS.map((id) => ({
      id,
      status: hasResearched(s, id)
        ? 'done'
        : c?.id === id
          ? 'researching'
          : RESEARCH[id].after.every((a) => hasResearched(s, a))
            ? 'available'
            : 'locked',
    })),
  };
}

export function startResearch(state: GameState, id: ResearchId, now: number): Result {
  const s = settle(state, now);
  const def = RESEARCH[id];
  const item = researchStatus(s, now).items.find((i) => i.id === id)!;
  if (!almanacOpen(s)) return { ok: false, error: 'The Almanac opens when the beehive is built.' };
  if (item.status === 'done') return { ok: false, error: 'Already researched.' };
  if (s.research.current) return { ok: false, error: 'Already researching something.' };
  if (item.status === 'locked') {
    return { ok: false, error: `Study ${def.after.filter((a) => !hasResearched(s, a)).map(researchName).join(' and ')} first.` };
  }
  if (s.honey < def.cost) return { ok: false, error: 'Not enough honey.' };
  if (s.notes < def.notes) return { ok: false, error: 'Not enough notes.' };
  return { ok: true, state: { ...s, honey: s.honey - def.cost, notes: s.notes - def.notes, research: { ...s.research, current: { id, startedAt: now } } } };
}

export function hiveBuildDoneAt(state: GameState): number | null {
  return state.hive.buildStartedAt === null ? null : state.hive.buildStartedAt + HIVE.buildMs;
}

/** Apply every timer that has finished by `now`. Returns the same object if nothing changed. */
export function settle(state: GameState, now: number): GameState {
  let s = state;

  const plotDone = plotBuildDoneAt(s);
  if (plotDone !== null && now >= plotDone) {
    const owned = s.owned.slice();
    owned[s.plotBuild!.index] = true;
    s = { ...s, owned, plotBuild: null };
  }

  const hiveDone = hiveBuildDoneAt(s);
  if (hiveDone !== null && now >= hiveDone) {
    s = { ...s, hive: { ...s.hive, built: true, buildStartedAt: null } };
  }

  // Research can change how fast the hive works, so run the hive up to the moment research
  // finishes, apply it, then run the hive on to `now`.
  const researchDone = researchDoneAt(s);
  if (researchDone !== null && now >= researchDone) {
    s = runHive(s, researchDone);
    const id = s.research.current!.id;
    // Bigger batches start from the moment it's done: keep the water so far, then count anew.
    if (BATCH_LEVELS.includes(id)) {
      const before = waterFor(s.water, s.well, researchDone, tankBatch(s));
      s = { ...s, water: rebaseWater(before, researchDone), well: { ...s.well, batchesFrom: researchDone } };
    }
    s = { ...s, research: { done: [...s.research.done, id], current: null } };
    // A bigger flow opens seats: napping mothers wake (and their gifts resume) from that moment.
    s = syncMothers(s, researchDone);
  }
  s = runHive(s, now);

  const wellDone = wellUpgradeDoneAt(s);
  if (wellDone !== null && now >= wellDone) {
    // The upgrade keeps the water you have (KC, 2026-12-08).
    const before = waterFor(s.water, s.well, wellDone, tankBatch(s));
    s = { ...s, water: rebaseWater(before, wellDone), well: { ...s.well, level: s.well.level + 1, upgradeStartedAt: null } };
  }
  // Every change of drinkers already synced at its moment, so this is a no-op except for mothers
  // from before step 5 (they had no pauses): treated as drinking until now.
  return syncMothers(s, now);
}

// ---------- Reading state ----------

export function waterAt(state: GameState, now: number): WaterInfo {
  const s = settle(state, now);
  return waterFor(s.water, s.well, now, tankBatch(s));
}

export type WellStatus =
  | { kind: 'idle'; level: number; next: { level: number; cost: number; buildMs: number } | null }
  | { kind: 'upgrading'; level: number; remainingMs: number; progress: number };

export function wellStatus(state: GameState, now: number): WellStatus {
  const s = settle(state, now);
  const doneAt = wellUpgradeDoneAt(s);
  if (doneAt !== null) {
    const buildMs = WELL_LEVELS[s.well.level + 1].buildMs;
    return { kind: 'upgrading', level: s.well.level, remainingMs: doneAt - now, progress: 1 - (doneAt - now) / buildMs };
  }
  const nextDef = WELL_LEVELS[s.well.level + 1];
  return {
    kind: 'idle',
    level: s.well.level,
    next: nextDef ? { level: s.well.level + 1, cost: nextDef.cost, buildMs: nextDef.buildMs } : null,
  };
}

export type PlotBuildStatus =
  | { kind: 'idle'; next: { cost: number; buildMs: number } | null; needsResearch?: ResearchId }
  | { kind: 'building'; index: number; remainingMs: number; progress: number };

/** The next plot: being built, available to buy, or null when every plot is unlocked. */
export function plotBuildStatus(state: GameState, now: number): PlotBuildStatus {
  const s = settle(state, now);
  const doneAt = plotBuildDoneAt(s);
  const next = nextPlot(s) ?? null;
  if (doneAt !== null && next) {
    return { kind: 'building', index: s.plotBuild!.index, remainingMs: doneAt - now, progress: 1 - (doneAt - now) / next.buildMs };
  }
  if (next && firstUnlockable(s) < 0) return { kind: 'idle', next: null, needsResearch: 'soil2' };
  return { kind: 'idle', next };
}

// ---------- Corners and herb pots ----------

const ROWS = GARDEN.size / GARDEN.columns;
/** Corners are numbered row by row on a (columns + 1) × (rows + 1) lattice. */
export const CORNER_COLUMNS = GARDEN.columns + 1;
export const CORNERS = CORNER_COLUMNS * (ROWS + 1);

/** The plots a corner touches: 4 in the middle, 2 on an edge, 1 at an outer corner. */
export function cornerTiles(corner: number): number[] {
  const r = Math.floor(corner / CORNER_COLUMNS);
  const c = corner % CORNER_COLUMNS;
  const tiles: number[] = [];
  for (const [tr, tc] of [[r - 1, c - 1], [r - 1, c], [r, c - 1], [r, c]]) {
    if (tr >= 0 && tr < ROWS && tc >= 0 && tc < GARDEN.columns) tiles.push(tr * GARDEN.columns + tc);
  }
  return tiles;
}

/** The 4 corners of a plot. */
export function tileCorners(tile: number): number[] {
  const r = Math.floor(tile / GARDEN.columns);
  const c = tile % GARDEN.columns;
  return [r * CORNER_COLUMNS + c, r * CORNER_COLUMNS + c + 1, (r + 1) * CORNER_COLUMNS + c, (r + 1) * CORNER_COLUMNS + c + 1];
}

/** How long this plant takes from its last planting or pick. */
const growTime = (plot: Plot) => {
  const def = PLANTS[plot.plant];
  return plot.picks && def.regrowMs ? def.regrowMs : def.growMs;
};

/** An herb helps from this time on (when it's fully grown), until it's picked or dug up. */
export const herbFullAt = (herb: Plot) => herb.plantedAt + growTime(herb);

/** Basil's help on a plot: from `from` on, it grows `factor` times as fast. */
export type Boost = { from: number; factor: number } | null;

/** The faster-growing help a plot gets from the pots on its corners (the same herb doesn't stack). */
export function plotBoost(s: GameState, tile: number): Boost {
  let best: Boost = null;
  for (const corner of tileCorners(tile)) {
    const herb = s.pots[corner]?.herb;
    const factor = herb && PLANTS[herb.plant].helps?.faster;
    if (!herb || !factor) continue;
    const from = herbFullAt(herb);
    if (!best || from < best.from || (from === best.from && factor > best.factor)) best = { from, factor };
  }
  return best;
}

/** The help a fully grown herb next to this plot gives right now (`water` or `honey`), or null. */
export function herbHelp(s: GameState, tile: number, now: number, kind: 'water' | 'honey'): { factor: number; herb: PlantId } | null {
  for (const corner of tileCorners(tile)) {
    const herb = s.pots[corner]?.herb;
    const factor = herb && PLANTS[herb.plant].helps?.[kind];
    if (herb && factor && now >= herbFullAt(herb)) return { factor, herb: herb.plant };
  }
  return null;
}

/** Water to plant this here now (chives next to it: less). */
export function waterCostAt(s: GameState, tile: number, plantId: PlantId, now: number): number {
  const cost = PLANTS[plantId].waterCost;
  const help = herbHelp(s, tile, now, 'water');
  return help ? Math.max(1, Math.ceil(cost * help.factor)) : cost;
}

/** Honey a flower in this plot gives the bees if harvested now (mint next to it: more). */
export function honeyAt(s: GameState, tile: number, plantId: PlantId, now: number): number {
  const honey = PLANTS[plantId].honey ?? 0;
  const help = herbHelp(s, tile, now, 'honey');
  return help ? Math.ceil(honey * help.factor) : honey;
}

/** How much growing a plot has done by `t`, counting basil's help (in ms of normal growing). */
function growthAt(plot: Plot, boost: Boost, t: number): number {
  let g = Math.max(0, t - plot.plantedAt) + (plot.boostMs ?? 0);
  if (boost) g += (boost.factor - 1) * Math.max(0, t - Math.max(plot.boostAt ?? plot.plantedAt, boost.from));
  return g;
}

export type PlotStatus =
  | { kind: 'empty' }
  | { kind: 'growing'; plant: PlantId; progress: number; remainingMs: number; boosted: boolean }
  | { kind: 'ready'; plant: PlantId };

/** A plot's (or a pot's) state. Pass the boost from `plotBoost` for a plot next to basil. */
export function plotStatus(plot: Plot | null, now: number, boost: Boost = null): PlotStatus {
  if (!plot) return { kind: 'empty' };
  const growMs = growTime(plot);
  const grown = growthAt(plot, boost, now);
  if (grown >= growMs) return { kind: 'ready', plant: plot.plant };
  const left = growMs - grown;
  let remainingMs = left;
  if (boost) {
    const until = Math.max(0, boost.from - now); // normal speed until the basil is fully grown
    remainingMs = left <= until ? left : until + (left - until) / boost.factor;
  }
  return { kind: 'growing', plant: plot.plant, progress: grown / growMs, remainingMs: Math.ceil(remainingMs), boosted: !!boost && now >= boost.from };
}

/** A plot's state, with any help from herbs around it. */
export const tileStatus = (s: GameState, tile: number, now: number) => plotStatus(s.plots[tile] ?? null, now, plotBoost(s, tile));

/** Before a pot changes, write down the help its plots got so far, so it isn't lost or changed. */
function bankBoosts(s: GameState, corner: number, now: number): GameState {
  const plots = s.plots.slice();
  for (const tile of cornerTiles(corner)) {
    const plot = plots[tile];
    if (!plot) continue;
    const grown = growthAt(plot, plotBoost(s, tile), now);
    plots[tile] = { ...plot, boostMs: grown - Math.max(0, now - plot.plantedAt), boostAt: now };
  }
  return { ...s, plots };
}

export function placePot(state: GameState, corner: number, now: number): Result {
  const s = settle(state, now);
  if (!hasResearched(s, 'herbs1')) return { ok: false, error: `Study ${researchName('herbs1')} first.` };
  if (corner < 0 || corner >= CORNERS) return { ok: false, error: 'No such corner.' };
  if (s.pots[corner]) return { ok: false, error: 'There is already a pot there.' };
  if (s.coins < POT.cost) return { ok: false, error: 'Not enough coins.' };
  const pots = s.pots.slice();
  pots[corner] = { herb: null };
  return { ok: true, state: { ...s, coins: s.coins - POT.cost, pots } };
}

/** Plant an herb in a pot: uses a seed you own, or buys one (like the seed bar on plots). */
export function plantHerb(state: GameState, corner: number, plantId: PlantId, now: number): Result {
  let s = settle(state, now);
  const def = PLANTS[plantId];
  const pot = s.pots[corner];
  if (def.kind !== 'herb') return { ok: false, error: 'Only herbs grow in pots.' };
  if (!pot) return { ok: false, error: 'Place a pot there first.' };
  if (pot.herb) return { ok: false, error: 'That pot already has an herb.' };
  const info = waterFor(s.water, s.well, now, tankBatch(s));
  if (info.amount < def.waterCost) return { ok: false, error: `Not enough water (needs ${def.waterCost}).` };
  if (s.seeds[plantId] < 1) {
    const bought = buySeed(s, plantId, now);
    if (!bought.ok) return bought;
    s = bought.state;
  }
  s = bankBoosts(s, corner, now);
  const pots = s.pots.slice();
  pots[corner] = { herb: { plant: plantId, plantedAt: now } };
  return {
    ok: true,
    state: { ...s, pots, water: rebaseWater(info, now, info.amount - def.waterCost), seeds: { ...s.seeds, [plantId]: s.seeds[plantId] - 1 } },
  };
}

/** Pick a fully grown herb: sells cheap (or a few notes), and it stops helping until it grows back. */
export function pickHerb(state: GameState, corner: number, now: number, use: 'sell' | 'notes' = 'sell'): Result {
  const s0 = settle(state, now);
  const herb = s0.pots[corner]?.herb;
  if (!herb || plotStatus(herb, now).kind !== 'ready') return { ok: false, error: 'Nothing ready to pick there.' };
  if (use === 'notes' && !almanacOpen(s0)) return { ok: false, error: 'The Almanac opens when the beehive is built.' };
  const s = bankBoosts(s0, corner, now);
  const pots = s.pots.slice();
  pots[corner] = { herb: { plant: herb.plant, plantedAt: now, picks: (herb.picks ?? 0) + 1 } };
  const harvested = { ...s.harvested, [herb.plant]: s.harvested[herb.plant] + 1 };
  if (use === 'notes') return { ok: true, state: { ...s, pots, harvested, notes: s.notes + notesValue(herb.plant) } };
  return { ok: true, state: { ...s, pots, harvested, coins: s.coins + harvestValue(herb.plant) } };
}

/** Dig an herb out of its pot (the pot stays). Same rule as plots: the seed back if it hasn't given anything yet. */
export function removeHerb(state: GameState, corner: number, now: number): Result {
  const s0 = settle(state, now);
  const herb = s0.pots[corner]?.herb;
  if (!herb) return { ok: false, error: 'That pot is empty.' };
  const seedBack = !herb.picks && plotStatus(herb, now).kind !== 'ready';
  const s = bankBoosts(s0, corner, now);
  const pots = s.pots.slice();
  pots[corner] = { herb: null };
  const seeds = seedBack ? { ...s.seeds, [herb.plant]: s.seeds[herb.plant] + 1 } : s.seeds;
  return { ok: true, state: { ...s, pots, seeds } };
}

// ---------- Actions ----------

/** `rng` rolls the plant's colour (see `rollColour`); tests pass a fixed one. */
export function plant(state: GameState, plotIndex: number, plantId: PlantId, now: number, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (def.kind === 'herb') return { ok: false, error: 'Herbs grow in pots on the corners.' };
  if (!s.owned[plotIndex]) return { ok: false, error: 'No such plot.' };
  if (s.plots[plotIndex]) return { ok: false, error: 'That plot is already planted.' };
  if (s.seeds[plantId] < 1) return { ok: false, error: `No ${def.name} seeds.` };
  const info = waterFor(s.water, s.well, now, tankBatch(s));
  const water = waterCostAt(s, plotIndex, plantId, now);
  if (water > info.capacity) {
    return { ok: false, error: `${def.name} needs ${water} water; your well only holds ${info.capacity}.` };
  }
  if (info.amount < water) return { ok: false, error: `Not enough water (needs ${water}).` };

  const plots = s.plots.slice();
  const colour = rollColour(plantId, rng);
  plots[plotIndex] = colour ? { plant: plantId, plantedAt: now, colour } : { plant: plantId, plantedAt: now };
  return {
    ok: true,
    state: {
      ...s,
      water: rebaseWater(info, now, info.amount - water),
      seeds: { ...s.seeds, [plantId]: s.seeds[plantId] - 1 },
      plots,
    },
  };
}

/**
 * Plant from the seed bar: use a seed you own, or buy one and plant it in the same click (UI
 * decision, 2026-12-08). Nothing is bought if it can't be planted.
 */
export function buyAndPlant(state: GameState, plotIndex: number, plantId: PlantId, now: number, rng: Rng = Math.random): Result {
  const s = settle(state, now);
  if (PLANTS[plantId].kind === 'herb') return { ok: false, error: 'Herbs grow in pots on the corners.' };
  if (s.seeds[plantId] > 0) return plant(s, plotIndex, plantId, now, rng);
  const bought = buySeed(s, plantId, now);
  if (!bought.ok) return bought;
  return plant(bought.state, plotIndex, plantId, now, rng);
}

export type HarvestUse = 'sell' | 'bees' | 'notes';

/**
 * Harvest a ready plot. Everything can be sold; a flower can go to the bees instead, if the hive
 * has room (choose on the plot, KC 2026-12-08; replaces the basket).
 */
export function harvest(state: GameState, plotIndex: number, now: number, use: HarvestUse = 'sell'): Result {
  const s = settle(state, now);
  const status = tileStatus(s, plotIndex, now);
  if (status.kind !== 'ready') return { ok: false, error: 'Nothing ready to harvest there.' };
  if (s.plots[plotIndex]!.friend) return { ok: false, error: 'She is staying as a friend.' };

  const def = PLANTS[status.plant];
  const plots = s.plots.slice();
  // A fruit plant stays and starts its next fruit; anything else leaves the plot empty.
  plots[plotIndex] = def.kind === 'fruit' ? { plant: def.id, plantedAt: now, picks: (s.plots[plotIndex]!.picks ?? 0) + 1 } : null;
  const harvested = { ...s.harvested, [def.id]: s.harvested[def.id] + 1 };
  if (use === 'sell') return { ok: true, state: { ...s, plots, harvested, coins: s.coins + harvestValue(def.id) } };
  if (use === 'notes') {
    if (!almanacOpen(s)) return { ok: false, error: 'The Almanac opens when the beehive is built.' };
    // To the Almanac: notes worth the water it drank (KC). Coins buy seeds, so not the last ones.
    const after: GameState = { ...s, plots, harvested, notes: s.notes + notesValue(def.id) };
    if (isStuck(after, now)) return { ok: false, error: 'Sell this one, so you can buy seeds!' };
    return { ok: true, state: after };
  }

  if (def.honey === undefined) return { ok: false, error: 'Bees only want flowers.' };
  if (!s.hive.built) return { ok: false, error: 'Build a beehive first.' };
  if (hiveCapacity(s) - s.hive.queue.length < 1) return { ok: false, error: 'The hive is full.' };
  const after: GameState = {
    ...s,
    plots,
    harvested,
    hive: {
      ...s.hive,
      queue: [...s.hive.queue, def.id],
      extra: [...(s.hive.extra ?? s.hive.queue.map(() => 0)), honeyAt(s, plotIndex, def.id, now) - (def.honey ?? 0)],
      since: s.hive.queue.length ? s.hive.since : now,
    },
  };
  // Honey can't buy seeds, so don't let the last coins' worth go if that would leave you stuck.
  if (isStuck(after, now)) return { ok: false, error: 'Sell this one, so you can buy seeds!' };
  return { ok: true, state: after };
}

export type HiveStatus =
  | { kind: 'locked'; unlockAfter: PlantId }
  | { kind: 'available'; cost: number; buildMs: number }
  | { kind: 'building'; remainingMs: number; progress: number }
  | { kind: 'built'; queue: PlantId[]; capacity: number; nextHoneyInMs: number | null };

export function hiveStatus(state: GameState, now: number): HiveStatus {
  const s = settle(state, now);
  if (s.hive.built) {
    const next = s.hive.queue.length ? hiveMsFor(s, s.hive.queue[0]) - (now - s.hive.since) : null;
    return { kind: 'built', queue: s.hive.queue, capacity: hiveCapacity(s), nextHoneyInMs: next };
  }
  const doneAt = hiveBuildDoneAt(s);
  if (doneAt !== null) return { kind: 'building', remainingMs: doneAt - now, progress: 1 - (doneAt - now) / HIVE.buildMs };
  if (s.harvested[HIVE.unlockAfterHarvesting] < 1) return { kind: 'locked', unlockAfter: HIVE.unlockAfterHarvesting };
  return { kind: 'available', cost: HIVE.cost, buildMs: HIVE.buildMs };
}

export function buildHive(state: GameState, now: number): Result {
  const s = settle(state, now);
  const st = hiveStatus(s, now);
  if (st.kind === 'locked') return { ok: false, error: `Harvest a ${PLANTS[st.unlockAfter].name} first.` };
  if (st.kind !== 'available') return { ok: false, error: 'The hive is already built.' };
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  if (s.coins < HIVE.cost) return { ok: false, error: 'Not enough coins.' };
  return guardBuild({ ...s, coins: s.coins - HIVE.cost, hive: { ...s.hive, buildStartedAt: now } }, now);
}

/**
 * 📖 Notes one harvest is worth in the Almanac: the water the plant drank (KC, 2026-12-08). Fruit
 * and herb picks: a third of it, since one planting gives many picks. [PLACEHOLDER]
 */
export function notesValue(plantId: PlantId): number {
  const def = PLANTS[plantId];
  return def.regrowMs ? Math.max(1, Math.round(def.waterCost / 3)) : def.waterCost;
}

/** Coins one harvest of this plant is worth. */
export function harvestValue(plantId: PlantId): number {
  return PLANTS[plantId].sellPrice;
}

export function buySeed(state: GameState, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (!seedUnlocked(s, plantId)) {
    return { ok: false, error: def.unlock === 'almanac' ? 'Coming in a later Almanac chapter.' : `Study ${researchName(def.unlock as ResearchId)} first.` };
  }
  const capacity = WELL_LEVELS[s.well.level].capacity;
  if (def.waterCost > capacity) {
    return { ok: false, error: `${def.name} needs ${def.waterCost} water; your well only holds ${capacity}.` };
  }
  if (s.coins < def.seedPrice) return { ok: false, error: 'Not enough coins.' };
  return {
    ok: true,
    state: { ...s, coins: s.coins - def.seedPrice, seeds: { ...s.seeds, [plantId]: s.seeds[plantId] + 1 } },
  };
}

/** Undo a seed purchase: return an unplanted seed to the shop at full price. */
/** Dig up a fruit plant to free its plot. Nothing comes back (it can't be undone). */
export function removePlant(state: GameState, plotIndex: number, now: number): Result {
  const s = settle(state, now);
  const plot = s.plots[plotIndex];
  if (!plot) return { ok: false, error: 'Nothing planted there.' };
  if (plot.friend) return { ok: false, error: 'She is staying as a friend.' };
  const ready = tileStatus(s, plotIndex, now).kind === 'ready';
  const fruit = PLANTS[plot.plant].kind === 'fruit';
  if (ready && !fruit) return { ok: false, error: "It's ready: harvest it instead!" };
  // Cancel (KC, 2026-12-08, option B): a plant that hasn't given anything yet goes back in
  // the bag as a seed; the water is used up. A fruit plant that's been picked gives nothing back.
  const seedBack = !ready && !plot.picks;
  const plots = s.plots.slice();
  plots[plotIndex] = null;
  const seeds = seedBack ? { ...s.seeds, [plot.plant]: s.seeds[plot.plant] + 1 } : s.seeds;
  const after = { ...s, plots, seeds };
  if (isStuck(after, now)) return { ok: false, error: "Keep it: it's how you'll earn coins for seeds!" };
  return { ok: true, state: after };
}

export function sellSeed(state: GameState, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (s.seeds[plantId] < 1) return { ok: false, error: `No ${def.name} seeds to return.` };
  return {
    ok: true,
    state: { ...s, coins: s.coins + def.seedPrice, seeds: { ...s.seeds, [plantId]: s.seeds[plantId] - 1 } },
  };
}

/**
 * True when the player can never plant again: nothing growing or ready, and no
 * seed they own or could afford (counting full-price seed returns) fits in the well, even
 * after an upgrade that's running or affordable. Waiting for water doesn't count as stuck.
 */
export function isStuck(state: GameState, now: number): boolean {
  const s = settle(state, now);
  if (s.plots.some((p) => p !== null)) return false;
  if (s.pots.some((p) => p?.herb)) return false; // an herb can still be picked for coins
  // Coins plus what you could get back by returning seeds.
  const liquid = s.coins + PLANT_IDS.reduce((sum, id) => sum + s.seeds[id] * PLANTS[id].seedPrice, 0);
  const next = WELL_LEVELS[s.well.level + 1];
  const upgrading = s.well.upgradeStartedAt !== null;
  const canPlantWith = (capacity: number, money: number) =>
    PLANT_IDS.some((id) => {
      const def = PLANTS[id];
      if (def.kind === 'herb') return false; // herbs only go in pots
      const buyable = seedUnlocked(s, id);
      const haveSeed = s.seeds[id] > 0 || (buyable && money >= def.seedPrice);
      return haveSeed && def.waterCost <= capacity;
    });
  const cap = WELL_LEVELS[s.well.level].capacity;
  if (canPlantWith(cap, liquid)) return false;
  if (next && upgrading && canPlantWith(next.capacity, liquid)) return false;
  if (next && !upgrading && liquid >= next.cost && canPlantWith(next.capacity, liquid - next.cost)) return false;
  return true;
}

/** One shared build slot (KC, 2026-12-08): only one well upgrade, plot or hive builds at a time. */
export function isBuilding(state: GameState): boolean {
  return (
    state.well.upgradeStartedAt !== null ||
    state.plotBuild !== null ||
    state.hive.buildStartedAt !== null
  );
}

const SLOT_BUSY = 'Something is already being built.';

/** Builds can't be undone, so refuse one that would leave the player unable to ever plant. */
function guardBuild(after: GameState, now: number): Result {
  if (isStuck(after, now)) return { ok: false, error: 'Keep enough coins for a seed first!' };
  return { ok: true, state: after };
}

export function upgradeWell(state: GameState, now: number): Result {
  const s = settle(state, now);
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  const next = WELL_LEVELS[s.well.level + 1];
  if (!next) return { ok: false, error: 'The well is fully upgraded.' };
  if (s.coins < next.cost) return { ok: false, error: 'Not enough coins.' };
  return guardBuild({ ...s, coins: s.coins - next.cost, well: { ...s.well, upgradeStartedAt: now } }, now);
}

/** Unlock any locked tile (default: the first one). The price depends on how many you own. */
export function unlockPlot(state: GameState, now: number, index = firstUnlockable(state)): Result {
  const s = settle(state, now);
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  const next = nextPlot(s);
  if (!next || index < 0) return { ok: false, error: 'Every plot is already unlocked.' };
  if (index >= GARDEN.size || s.owned[index]) return { ok: false, error: 'That plot is already yours.' };
  if (!areaOpen(s, index)) return { ok: false, error: `Study ${researchName('soil2')} to open this part of the garden.` };
  if (s.coins < next.cost) return { ok: false, error: 'Not enough coins.' };
  return guardBuild({ ...s, coins: s.coins - next.cost, plotBuild: { index, startedAt: now } }, now);
}
