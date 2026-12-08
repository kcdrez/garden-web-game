// Pure game rules. No browser code, no clocks: every function takes `now` (ms) as an argument,
// so the same module can run on a server later and tests can control time.
// State stores timestamps; everything time-based is computed when read (no ticking).
// `settle` applies timers that have finished (builds, research, the hive) as of `now`.

import {
  HIVE,
  PLANTS,
  PLANT_IDS,
  PLOTS_BEFORE_BIGGER_GARDEN,
  PLOT_UNLOCKS,
  RESEARCH,
  RESEARCH_IDS,
  START,
  REFILL_LEVELS,
  WELL_LEVELS,
  type PlantId,
  type ResearchId,
} from './content';

export interface Plot {
  plant: PlantId;
  plantedAt: number;
}

export interface GameState {
  version: 8;
  coins: number;
  honey: number;
  /** Water as of `updatedAt`; the well adds more over time (see `waterAt`). */
  water: { amount: number; updatedAt: number };
  /**
   * Two upgrade paths (D21): `level` is capacity, `refillLevel` is refill speed. They share the
   * one build slot, so at most one of the two timers runs.
   */
  well: { level: number; upgradeStartedAt: number | null; refillLevel: number; refillStartedAt: number | null };
  /** When the next plot started building, or null if none is being built. */
  plotBuildStartedAt: number | null;
  seeds: Record<PlantId, number>;
  /** Harvested flowers waiting to be sold or given to the bees (veggies sell straight away). */
  basket: Record<PlantId, number>;
  /** How many of each plant you've ever harvested (unlocks, later a collection book). */
  harvested: Record<PlantId, number>;
  /**
   * The beehive. `queue` holds flowers in order; the first one has been turning into honey since
   * `since`. Honey made is computed on read (see `settle`).
   */
  hive: { built: boolean; buildStartedAt: number | null; queue: PlantId[]; since: number };
  /** Research has its own slot, separate from the builder (D20). */
  research: { done: ResearchId[]; current: { id: ResearchId; startedAt: number } | null };
  plots: (Plot | null)[];
}

export type Result = { ok: true; state: GameState } | { ok: false; error: string };

const counts = (n: number) =>
  Object.fromEntries(PLANT_IDS.map((id) => [id, n])) as Record<PlantId, number>;

export function newGame(now: number): GameState {
  return {
    version: 8,
    coins: START.coins,
    honey: 0,
    water: { amount: Math.min(START.water, WELL_LEVELS[0].capacity), updatedAt: now },
    well: { level: 0, upgradeStartedAt: null, refillLevel: 0, refillStartedAt: null },
    plotBuildStartedAt: null,
    seeds: { ...counts(0), ...START.seeds },
    basket: counts(0),
    harvested: counts(0),
    hive: { built: false, buildStartedAt: null, queue: [], since: now },
    research: { done: [], current: null },
    plots: Array.from({ length: START.plots }, () => null),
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
const msPerWater = (well: Well) => REFILL_LEVELS[well.refillLevel].msPerWater;

function waterFor(water: GameState['water'], well: Well, now: number): WaterInfo {
  const capacity = WELL_LEVELS[well.level].capacity;
  const ms = msPerWater(well);
  const { amount, updatedAt } = water;
  if (amount >= capacity) return { amount, capacity, nextInMs: null };
  const elapsed = Math.max(0, now - updatedAt);
  const current = Math.min(capacity, amount + Math.floor(elapsed / ms));
  const nextInMs = current >= capacity ? null : ms - (elapsed % ms);
  return { amount: current, capacity, nextInMs };
}

/** Rebase water to `now`, keeping partial refill progress (a full well restarts from `now`). */
function rebaseWater(info: WaterInfo, well: Well, now: number, amount = info.amount) {
  const progress = info.nextInMs === null ? 0 : msPerWater(well) - info.nextInMs;
  return { amount, updatedAt: now - progress };
}

// ---------- Settling finished timers ----------

export function wellUpgradeDoneAt(state: GameState): number | null {
  const { level, upgradeStartedAt } = state.well;
  if (upgradeStartedAt === null) return null;
  return upgradeStartedAt + WELL_LEVELS[level + 1].buildMs;
}

export function refillUpgradeDoneAt(state: GameState): number | null {
  const { refillLevel, refillStartedAt } = state.well;
  if (refillStartedAt === null) return null;
  return refillStartedAt + REFILL_LEVELS[refillLevel + 1].buildMs;
}

export function plotBuildDoneAt(state: GameState): number | null {
  const next = PLOT_UNLOCKS[state.plots.length - START.plots];
  if (state.plotBuildStartedAt === null || !next) return null;
  return state.plotBuildStartedAt + next.buildMs;
}

/** The hive turns queued flowers into honey, one at a time, up to `upTo`. */
function runHive(s: GameState, upTo: number): GameState {
  if (!s.hive.built || s.hive.queue.length === 0) return s;
  const ms = hiveMsPerFlower(s);
  const done = Math.min(s.hive.queue.length, Math.floor((upTo - s.hive.since) / ms));
  if (done <= 0) return s;
  const made = s.hive.queue.slice(0, done).reduce((sum, id) => sum + (PLANTS[id].honey ?? 0), 0);
  const queue = s.hive.queue.slice(done);
  return {
    ...s,
    honey: s.honey + made,
    hive: { ...s.hive, queue, since: queue.length ? s.hive.since + done * ms : upTo },
  };
}

export const hasResearched = (s: GameState, id: ResearchId) => s.research.done.includes(id);
export const hiveCapacity = (s: GameState) => (hasResearched(s, 'hiveRoom') ? HIVE.roomyCapacity : HIVE.capacity);
export const hiveMsPerFlower = (s: GameState) => (hasResearched(s, 'hiveSpeed') ? HIVE.busyMsPerFlower : HIVE.msPerFlower);
export const maxPlots = (s: GameState) =>
  hasResearched(s, 'biggerGarden') ? START.plots + PLOT_UNLOCKS.length : PLOTS_BEFORE_BIGGER_GARDEN;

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
    s = { ...s, plots: [...s.plots, null], plotBuildStartedAt: null };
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
    // The upgrade keeps the water you have and your refill progress (KC, 2026-12-08).
    const before = waterFor(s.water, s.well, wellDone);
    s = { ...s, water: rebaseWater(before, s.well, wellDone), well: { ...s.well, level: s.well.level + 1, upgradeStartedAt: null } };
  }

  const refillDone = refillUpgradeDoneAt(s);
  if (refillDone !== null && now >= refillDone) {
    // Water made at the old speed stays; the new speed applies from the moment it finishes.
    const before = waterFor(s.water, s.well, refillDone);
    const well = { ...s.well, refillLevel: s.well.refillLevel + 1, refillStartedAt: null };
    s = { ...s, water: rebaseWater(before, s.well, refillDone), well };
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

export type RefillStatus =
  | { kind: 'idle'; level: number; msPerWater: number; next: { msPerWater: number; cost: number; honey: number; buildMs: number } | null }
  | { kind: 'upgrading'; level: number; msPerWater: number; remainingMs: number; progress: number };

export function refillStatus(state: GameState, now: number): RefillStatus {
  const s = settle(state, now);
  const level = s.well.refillLevel;
  const ms = msPerWater(s.well);
  const doneAt = refillUpgradeDoneAt(s);
  if (doneAt !== null) {
    const buildMs = REFILL_LEVELS[level + 1].buildMs;
    return { kind: 'upgrading', level, msPerWater: ms, remainingMs: doneAt - now, progress: 1 - (doneAt - now) / buildMs };
  }
  return { kind: 'idle', level, msPerWater: ms, next: REFILL_LEVELS[level + 1] ?? null };
}

export type PlotBuildStatus =
  | { kind: 'idle'; next: { cost: number; buildMs: number } | null; needsResearch?: ResearchId }
  | { kind: 'building'; remainingMs: number; progress: number };

/** The next plot: being built, available to buy, or null when every plot is unlocked. */
export function plotBuildStatus(state: GameState, now: number): PlotBuildStatus {
  const s = settle(state, now);
  const doneAt = plotBuildDoneAt(s);
  const next = PLOT_UNLOCKS[s.plots.length - START.plots] ?? null;
  if (doneAt !== null && next) {
    return { kind: 'building', remainingMs: doneAt - now, progress: 1 - (doneAt - now) / next.buildMs };
  }
  if (next && s.plots.length >= maxPlots(s)) return { kind: 'idle', next: null, needsResearch: 'biggerGarden' };
  return { kind: 'idle', next };
}

export type PlotStatus =
  | { kind: 'empty' }
  | { kind: 'growing'; plant: PlantId; progress: number; remainingMs: number }
  | { kind: 'ready'; plant: PlantId };

export function plotStatus(plot: Plot | null, now: number): PlotStatus {
  if (!plot) return { kind: 'empty' };
  const growMs = PLANTS[plot.plant].growMs;
  const elapsed = Math.max(0, now - plot.plantedAt);
  if (elapsed >= growMs) return { kind: 'ready', plant: plot.plant };
  return { kind: 'growing', plant: plot.plant, progress: elapsed / growMs, remainingMs: growMs - elapsed };
}

// ---------- Actions ----------

export function plant(state: GameState, plotIndex: number, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (plotIndex < 0 || plotIndex >= s.plots.length) return { ok: false, error: 'No such plot.' };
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
      water: rebaseWater(info, s.well, now, info.amount - def.waterCost),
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

export function harvest(state: GameState, plotIndex: number, now: number): Result {
  const s = settle(state, now);
  const status = plotStatus(s.plots[plotIndex] ?? null, now);
  if (status.kind !== 'ready') return { ok: false, error: 'Nothing ready to harvest there.' };

  const def = PLANTS[status.plant];
  const plots = s.plots.slice();
  plots[plotIndex] = null;
  const harvested = { ...s.harvested, [def.id]: s.harvested[def.id] + def.yield };
  if (def.honey !== undefined) {
    // Flowers go to the basket: sell them or give them to the bees (D20).
    return { ok: true, state: { ...s, plots, harvested, basket: { ...s.basket, [def.id]: s.basket[def.id] + def.yield } } };
  }
  // Veggies sell straight away (D17).
  return { ok: true, state: { ...s, plots, harvested, coins: s.coins + harvestValue(def.id) } };
}

export function sellFlowers(state: GameState, plantId: PlantId, qty: number, now: number): Result {
  const s = settle(state, now);
  if (qty < 1 || s.basket[plantId] < qty) return { ok: false, error: 'Not enough in the basket.' };
  return {
    ok: true,
    state: {
      ...s,
      coins: s.coins + qty * PLANTS[plantId].sellPrice,
      basket: { ...s.basket, [plantId]: s.basket[plantId] - qty },
    },
  };
}

export type HiveStatus =
  | { kind: 'locked'; unlockAfter: PlantId }
  | { kind: 'available'; cost: number; buildMs: number }
  | { kind: 'building'; remainingMs: number; progress: number }
  | { kind: 'built'; queue: PlantId[]; capacity: number; nextHoneyInMs: number | null };

export function hiveStatus(state: GameState, now: number): HiveStatus {
  const s = settle(state, now);
  if (s.hive.built) {
    const next = s.hive.queue.length ? hiveMsPerFlower(s) - (now - s.hive.since) : null;
    return { kind: 'built', queue: s.hive.queue, capacity: hiveCapacity(s), nextHoneyInMs: next };
  }
  const doneAt = hiveBuildDoneAt(s);
  if (doneAt !== null) return { kind: 'building', remainingMs: doneAt - now, progress: 1 - (doneAt - now) / HIVE.buildMs };
  if (s.harvested[HIVE.unlockAfterHarvesting] < 1) return { kind: 'locked', unlockAfter: HIVE.unlockAfterHarvesting };
  return { kind: 'available', cost: HIVE.cost, buildMs: HIVE.buildMs };
}

/** Give flowers from the basket to the bees; they join the hive's queue if there's room. */
export function feedBees(state: GameState, plantId: PlantId, qty: number, now: number): Result {
  const s = settle(state, now);
  if (!s.hive.built) return { ok: false, error: 'Build a beehive first.' };
  if (PLANTS[plantId].honey === undefined) return { ok: false, error: 'Bees only want flowers.' };
  if (qty < 1 || s.basket[plantId] < qty) return { ok: false, error: 'Not enough in the basket.' };
  const room = hiveCapacity(s) - s.hive.queue.length;
  if (room < qty) return { ok: false, error: room ? `The hive only has room for ${room}.` : 'The hive is full.' };
  const after: GameState = {
      ...s,
      basket: { ...s.basket, [plantId]: s.basket[plantId] - qty },
      hive: {
        ...s.hive,
        queue: [...s.hive.queue, ...Array(qty).fill(plantId)],
        since: s.hive.queue.length ? s.hive.since : now,
      },
  };
  // Honey can't buy seeds, so don't let the last sellable flowers go if that would leave you stuck.
  if (isStuck(after, now)) return { ok: false, error: 'Keep a flower to sell, so you can buy seeds!' };
  return { ok: true, state: after };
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
  return PLANTS[plantId].yield * PLANTS[plantId].sellPrice;
}

export function buySeed(state: GameState, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
  if (def.research && !hasResearched(s, def.research)) return { ok: false, error: `Research ${RESEARCH[def.research].name} first.` };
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
  // Coins plus what you could get back: returned seeds and sold flowers.
  const liquid =
    s.coins + PLANT_IDS.reduce((sum, id) => sum + s.seeds[id] * PLANTS[id].seedPrice + s.basket[id] * PLANTS[id].sellPrice, 0);
  const next = WELL_LEVELS[s.well.level + 1];
  const upgrading = s.well.upgradeStartedAt !== null;
  const canPlantWith = (capacity: number, money: number) =>
    PLANT_IDS.some((id) => {
      const def = PLANTS[id];
      const buyable = !def.research || hasResearched(s, def.research);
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
    state.well.refillStartedAt !== null ||
    state.plotBuildStartedAt !== null ||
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

/** The well's second path: refill faster. Costs coins and honey (D21). */
export function upgradeRefill(state: GameState, now: number): Result {
  const s = settle(state, now);
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  const next = REFILL_LEVELS[s.well.refillLevel + 1];
  if (!next) return { ok: false, error: 'The well already refills as fast as it can.' };
  if (s.coins < next.cost) return { ok: false, error: 'Not enough coins.' };
  if (s.honey < next.honey) return { ok: false, error: 'Not enough honey.' };
  const after = { ...s, coins: s.coins - next.cost, honey: s.honey - next.honey, well: { ...s.well, refillStartedAt: now } };
  return guardBuild(after, now);
}

export function unlockPlot(state: GameState, now: number): Result {
  const s = settle(state, now);
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  const next = PLOT_UNLOCKS[s.plots.length - START.plots];
  if (!next) return { ok: false, error: 'Every plot is already unlocked.' };
  if (s.plots.length >= maxPlots(s)) return { ok: false, error: `Research ${RESEARCH.biggerGarden.name} for more plots.` };
  if (s.coins < next.cost) return { ok: false, error: 'Not enough coins.' };
  return guardBuild({ ...s, coins: s.coins - next.cost, plotBuildStartedAt: now }, now);
}
