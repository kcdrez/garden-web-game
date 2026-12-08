// Pure game rules. No browser code, no clocks: every function takes `now` (ms) as an argument,
// so the same module can run on a server later and tests can control time.
// State stores timestamps; everything time-based is computed when read (no ticking).
// `settle` applies timers that have finished (builds, research, the hive) as of `now`.

import {
  HIVE,
  PLANTS,
  PLANT_IDS,
  GARDEN,
  PLOT_UNLOCKS,
  RESEARCH,
  RESEARCH_IDS,
  START,
  WELL_BATCH,
  WELL_LEVELS,
  type PlantId,
  type ResearchId,
} from './content';

export interface Plot {
  plant: PlantId;
  /** When it was planted, or for a fruit plant, when it was last picked. */
  plantedAt: number;
  /** Fruit plants: times picked so far (after the first, the regrow time applies). */
  picks?: number;
}

export interface GameState {
  version: 13;
  coins: number;
  honey: number;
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
  hive: { built: boolean; buildStartedAt: number | null; queue: PlantId[]; since: number };
  /** Research has its own slot, separate from the builder (D20). */
  research: { done: ResearchId[]; current: { id: ResearchId; startedAt: number } | null };
  /** Every tile in the garden grid (GARDEN.size). Locked tiles are always null. */
  plots: (Plot | null)[];
  /** Which tiles you own. */
  owned: boolean[];
}

export type Result = { ok: true; state: GameState } | { ok: false; error: string };

const counts = (n: number) =>
  Object.fromEntries(PLANT_IDS.map((id) => [id, n])) as Record<PlantId, number>;

export function newGame(now: number): GameState {
  return {
    version: 13,
    coins: START.coins,
    honey: 0,
    water: { amount: Math.min(START.water, WELL_LEVELS[0].capacity), updatedAt: now },
    well: { level: 0, upgradeStartedAt: null, batchesFrom: now },
    plotBuild: null,
    seeds: { ...counts(0), ...START.seeds },
    harvested: counts(0),
    hive: { built: false, buildStartedAt: null, queue: [], since: now },
    research: { done: [], current: null },
    plots: Array.from({ length: GARDEN.size }, () => null),
    owned: Array.from({ length: GARDEN.size }, (_, i) => i === GARDEN.startPlot),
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
const batchesBy = (well: Well, t: number) => Math.floor((t - well.batchesFrom) / WELL_BATCH.everyMs);

function waterFor(water: GameState['water'], well: Well, now: number): WaterInfo {
  const capacity = WELL_LEVELS[well.level].capacity;
  const arrived = Math.max(0, batchesBy(well, now) - batchesBy(well, water.updatedAt));
  const amount = water.amount >= capacity ? water.amount : Math.min(capacity, water.amount + arrived * WELL_BATCH.amount);
  if (amount >= capacity) return { amount, capacity, nextInMs: null };
  const nextInMs = WELL_BATCH.everyMs - ((now - well.batchesFrom) % WELL_BATCH.everyMs);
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
  for (const id of s.hive.queue) {
    const ms = hiveMsFor(s, id);
    if (since + ms > upTo) break;
    since += ms;
    made += PLANTS[id].honey ?? 0;
    done++;
  }
  if (done === 0) return s;
  const queue = s.hive.queue.slice(done);
  return { ...s, honey: s.honey + made, hive: { ...s.hive, queue, since: queue.length ? since : upTo } };
}

export const hasResearched = (s: GameState, id: ResearchId) => s.research.done.includes(id);
/** Can this seed be bought yet? */
export function seedUnlocked(s: GameState, id: PlantId): boolean {
  const u = PLANTS[id].unlock;
  return u === 'start' || (u !== 'almanac' && hasResearched(s, u));
}
export const hiveCapacity = (s: GameState) => (hasResearched(s, 'hiveRoom') ? HIVE.roomyCapacity : HIVE.capacity);
/** Time the bees take on one of this flower, after research. */
export const hiveMsFor = (s: GameState, id: PlantId) =>
  Math.round((PLANTS[id].hiveMs ?? 0) * (hasResearched(s, 'hiveSpeed') ? HIVE.busyFactor : 1));
/** Is this tile's fenced area open to you? */
export const areaOpen = (s: GameState, i: number) => GARDEN.areaOf(i) === 0 || hasResearched(s, 'biggerGarden');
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
          : RESEARCH[id].after.length === 0 || RESEARCH[id].after.some((a) => hasResearched(s, a))
            ? 'available'
            : 'locked',
    })),
  };
}

export function startResearch(state: GameState, id: ResearchId, now: number): Result {
  const s = settle(state, now);
  const def = RESEARCH[id];
  const item = researchStatus(s, now).items.find((i) => i.id === id)!;
  if (item.status === 'done') return { ok: false, error: 'Already researched.' };
  if (s.research.current) return { ok: false, error: 'Already researching something.' };
  if (item.status === 'locked') return { ok: false, error: `Research ${def.after.map((a) => RESEARCH[a].name).join(' or ')} first.` };
  if (s.honey < def.cost) return { ok: false, error: 'Not enough honey.' };
  return { ok: true, state: { ...s, honey: s.honey - def.cost, research: { ...s.research, current: { id, startedAt: now } } } };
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
    s = { ...s, research: { done: [...s.research.done, s.research.current!.id], current: null } };
  }
  s = runHive(s, now);

  const wellDone = wellUpgradeDoneAt(s);
  if (wellDone !== null && now >= wellDone) {
    // The upgrade keeps the water you have (KC, 2026-12-08).
    const before = waterFor(s.water, s.well, wellDone);
    s = { ...s, water: rebaseWater(before, wellDone), well: { ...s.well, level: s.well.level + 1, upgradeStartedAt: null } };
  }
  return s;
}

// ---------- Reading state ----------

export function waterAt(state: GameState, now: number): WaterInfo {
  const s = settle(state, now);
  return waterFor(s.water, s.well, now);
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
  if (next && firstUnlockable(s) < 0) return { kind: 'idle', next: null, needsResearch: 'biggerGarden' };
  return { kind: 'idle', next };
}

export type PlotStatus =
  | { kind: 'empty' }
  | { kind: 'growing'; plant: PlantId; progress: number; remainingMs: number }
  | { kind: 'ready'; plant: PlantId };

export function plotStatus(plot: Plot | null, now: number): PlotStatus {
  if (!plot) return { kind: 'empty' };
  const def = PLANTS[plot.plant];
  const growMs = plot.picks && def.regrowMs ? def.regrowMs : def.growMs;
  const elapsed = Math.max(0, now - plot.plantedAt);
  if (elapsed >= growMs) return { kind: 'ready', plant: plot.plant };
  return { kind: 'growing', plant: plot.plant, progress: elapsed / growMs, remainingMs: growMs - elapsed };
}

// ---------- Actions ----------

export function plant(state: GameState, plotIndex: number, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (!s.owned[plotIndex]) return { ok: false, error: 'No such plot.' };
  if (s.plots[plotIndex]) return { ok: false, error: 'That plot is already planted.' };
  if (s.seeds[plantId] < 1) return { ok: false, error: `No ${def.name} seeds.` };
  const info = waterFor(s.water, s.well, now);
  if (def.waterCost > info.capacity) {
    return { ok: false, error: `${def.name} needs ${def.waterCost} water; your well only holds ${info.capacity}.` };
  }
  if (info.amount < def.waterCost) return { ok: false, error: `Not enough water (needs ${def.waterCost}).` };

  const plots = s.plots.slice();
  plots[plotIndex] = { plant: plantId, plantedAt: now };
  return {
    ok: true,
    state: {
      ...s,
      water: rebaseWater(info, now, info.amount - def.waterCost),
      seeds: { ...s.seeds, [plantId]: s.seeds[plantId] - 1 },
      plots,
    },
  };
}

/**
 * Plant from the seed bar: use a seed you own, or buy one and plant it in the same click (UI
 * decision, 2026-12-08). Nothing is bought if it can't be planted.
 */
export function buyAndPlant(state: GameState, plotIndex: number, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  if (s.seeds[plantId] > 0) return plant(s, plotIndex, plantId, now);
  const bought = buySeed(s, plantId, now);
  if (!bought.ok) return bought;
  return plant(bought.state, plotIndex, plantId, now);
}

export type HarvestUse = 'sell' | 'bees';

/**
 * Harvest a ready plot. Everything can be sold; a flower can go to the bees instead, if the hive
 * has room (choose on the plot, KC 2026-12-08; replaces the basket).
 */
export function harvest(state: GameState, plotIndex: number, now: number, use: HarvestUse = 'sell'): Result {
  const s = settle(state, now);
  const status = plotStatus(s.plots[plotIndex] ?? null, now);
  if (status.kind !== 'ready') return { ok: false, error: 'Nothing ready to harvest there.' };

  const def = PLANTS[status.plant];
  const plots = s.plots.slice();
  // A fruit plant stays and starts its next fruit; anything else leaves the plot empty.
  plots[plotIndex] = def.kind === 'fruit' ? { plant: def.id, plantedAt: now, picks: (s.plots[plotIndex]!.picks ?? 0) + 1 } : null;
  const harvested = { ...s.harvested, [def.id]: s.harvested[def.id] + 1 };
  if (use === 'sell') return { ok: true, state: { ...s, plots, harvested, coins: s.coins + harvestValue(def.id) } };

  if (def.honey === undefined) return { ok: false, error: 'Bees only want flowers.' };
  if (!s.hive.built) return { ok: false, error: 'Build a beehive first.' };
  if (hiveCapacity(s) - s.hive.queue.length < 1) return { ok: false, error: 'The hive is full.' };
  const after: GameState = {
    ...s,
    plots,
    harvested,
    hive: { ...s.hive, queue: [...s.hive.queue, def.id], since: s.hive.queue.length ? s.hive.since : now },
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

/** Coins one harvest of this plant is worth. */
export function harvestValue(plantId: PlantId): number {
  return PLANTS[plantId].sellPrice;
}

export function buySeed(state: GameState, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (!seedUnlocked(s, plantId)) {
    return { ok: false, error: def.unlock === 'almanac' ? 'Coming with the Almanac.' : `Research ${RESEARCH[def.unlock as ResearchId].name} first.` };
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
  const ready = plotStatus(plot, now).kind === 'ready';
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
  // Coins plus what you could get back by returning seeds.
  const liquid = s.coins + PLANT_IDS.reduce((sum, id) => sum + s.seeds[id] * PLANTS[id].seedPrice, 0);
  const next = WELL_LEVELS[s.well.level + 1];
  const upgrading = s.well.upgradeStartedAt !== null;
  const canPlantWith = (capacity: number, money: number) =>
    PLANT_IDS.some((id) => {
      const def = PLANTS[id];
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
  if (!areaOpen(s, index)) return { ok: false, error: `Research ${RESEARCH.biggerGarden.name} to open this part of the garden.` };
  if (s.coins < next.cost) return { ok: false, error: 'Not enough coins.' };
  return guardBuild({ ...s, coins: s.coins - next.cost, plotBuild: { index, startedAt: now } }, now);
}
