// Pure game rules. No browser code, no clocks: every function takes `now` (ms) as an argument,
// so the same module can run on a server later and tests can control time.
// State stores timestamps; everything time-based is computed when read (no ticking).
// `settle` applies timers that have finished (well upgrade, plot build) as of `now`.

import { PLANTS, PLANT_IDS, PLOT_UNLOCKS, START, WELL_LEVELS, type PlantId } from './content';

export interface Plot {
  plant: PlantId;
  plantedAt: number;
}

export interface GameState {
  version: 5;
  coins: number;
  /** Water as of `updatedAt`; the well adds more over time (see `waterAt`). */
  water: { amount: number; updatedAt: number };
  well: { level: number; upgradeStartedAt: number | null };
  /** When the next plot started building, or null if none is being built. */
  plotBuildStartedAt: number | null;
  seeds: Record<PlantId, number>;
  plots: (Plot | null)[];
}

export type Result = { ok: true; state: GameState } | { ok: false; error: string };

const counts = (n: number) =>
  Object.fromEntries(PLANT_IDS.map((id) => [id, n])) as Record<PlantId, number>;

export function newGame(now: number): GameState {
  return {
    version: 5,
    coins: START.coins,
    water: { amount: Math.min(START.water, WELL_LEVELS[0].capacity), updatedAt: now },
    well: { level: 0, upgradeStartedAt: null },
    plotBuildStartedAt: null,
    seeds: { ...counts(0), ...START.seeds },
    plots: Array.from({ length: START.plots }, () => null),
  };
}

// ---------- Water (for a given, fixed well level) ----------

export interface WaterInfo {
  amount: number;
  capacity: number;
  /** Time until the next unit, or null when the well is full. */
  nextInMs: number | null;
}

function waterForLevel(water: GameState['water'], level: number, now: number): WaterInfo {
  const { capacity, msPerWater } = WELL_LEVELS[level];
  const { amount, updatedAt } = water;
  if (amount >= capacity) return { amount, capacity, nextInMs: null };
  const elapsed = Math.max(0, now - updatedAt);
  const current = Math.min(capacity, amount + Math.floor(elapsed / msPerWater));
  const nextInMs = current >= capacity ? null : msPerWater - (elapsed % msPerWater);
  return { amount: current, capacity, nextInMs };
}

/** Rebase water to `now`, keeping partial refill progress (a full well restarts from `now`). */
function rebaseWater(info: WaterInfo, level: number, now: number, amount = info.amount) {
  const progress = info.nextInMs === null ? 0 : WELL_LEVELS[level].msPerWater - info.nextInMs;
  return { amount, updatedAt: now - progress };
}

// ---------- Settling finished timers ----------

export function wellUpgradeDoneAt(state: GameState): number | null {
  const { level, upgradeStartedAt } = state.well;
  if (upgradeStartedAt === null) return null;
  return upgradeStartedAt + WELL_LEVELS[level + 1].buildMs;
}

export function plotBuildDoneAt(state: GameState): number | null {
  const next = PLOT_UNLOCKS[state.plots.length - START.plots];
  if (state.plotBuildStartedAt === null || !next) return null;
  return state.plotBuildStartedAt + next.buildMs;
}

/** Apply every timer that has finished by `now`. Returns the same object if nothing changed. */
export function settle(state: GameState, now: number): GameState {
  let s = state;

  const plotDone = plotBuildDoneAt(s);
  if (plotDone !== null && now >= plotDone) {
    s = { ...s, plots: [...s.plots, null], plotBuildStartedAt: null };
  }

  const wellDone = wellUpgradeDoneAt(s);
  if (wellDone !== null && now >= wellDone) {
    // The upgrade keeps the water you have and your refill progress (KC, 2026-12-08).
    const oldLevel = s.well.level;
    const before = waterForLevel(s.water, oldLevel, wellDone);
    s = { ...s, water: rebaseWater(before, oldLevel, wellDone), well: { level: oldLevel + 1, upgradeStartedAt: null } };
  }
  return s;
}

// ---------- Reading state ----------

export function waterAt(state: GameState, now: number): WaterInfo {
  const s = settle(state, now);
  return waterForLevel(s.water, s.well.level, now);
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
  | { kind: 'idle'; next: { cost: number; buildMs: number } | null }
  | { kind: 'building'; remainingMs: number; progress: number };

/** The next plot: being built, available to buy, or null when every plot is unlocked. */
export function plotBuildStatus(state: GameState, now: number): PlotBuildStatus {
  const s = settle(state, now);
  const doneAt = plotBuildDoneAt(s);
  const next = PLOT_UNLOCKS[s.plots.length - START.plots] ?? null;
  if (doneAt !== null && next) {
    return { kind: 'building', remainingMs: doneAt - now, progress: 1 - (doneAt - now) / next.buildMs };
  }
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
  const info = waterForLevel(s.water, s.well.level, now);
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
      water: rebaseWater(info, s.well.level, now, info.amount - def.waterCost),
      seeds: { ...s.seeds, [plantId]: s.seeds[plantId] - 1 },
      plots,
    },
  };
}

export function harvest(state: GameState, plotIndex: number, now: number): Result {
  const s = settle(state, now);
  const status = plotStatus(s.plots[plotIndex] ?? null, now);
  if (status.kind !== 'ready') return { ok: false, error: 'Nothing ready to harvest there.' };

  const def = PLANTS[status.plant];
  const plots = s.plots.slice();
  plots[plotIndex] = null;
  return {
    ok: true,
    // Harvest sells straight away: the basket returns once harvest has a second use (#17).
    state: { ...s, plots, coins: s.coins + harvestValue(def.id) },
  };
}

/** Coins one harvest of this plant is worth. */
export function harvestValue(plantId: PlantId): number {
  return PLANTS[plantId].yield * PLANTS[plantId].sellPrice;
}

export function buySeed(state: GameState, plantId: PlantId, now: number): Result {
  const s = settle(state, now);
  const def = PLANTS[plantId];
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
  const liquid = s.coins + PLANT_IDS.reduce((sum, id) => sum + s.seeds[id] * PLANTS[id].seedPrice, 0);
  const next = WELL_LEVELS[s.well.level + 1];
  const upgrading = s.well.upgradeStartedAt !== null;
  const canPlantWith = (capacity: number, money: number) =>
    PLANT_IDS.some((id) => {
      const def = PLANTS[id];
      const haveSeed = s.seeds[id] > 0 || money >= def.seedPrice;
      return haveSeed && def.waterCost <= capacity;
    });
  const cap = WELL_LEVELS[s.well.level].capacity;
  if (canPlantWith(cap, liquid)) return false;
  if (next && upgrading && canPlantWith(next.capacity, liquid)) return false;
  if (next && !upgrading && liquid >= next.cost && canPlantWith(next.capacity, liquid - next.cost)) return false;
  return true;
}

/** One shared build slot (KC, 2026-12-08): the well and plots can't build at the same time. */
export function isBuilding(state: GameState): boolean {
  return state.well.upgradeStartedAt !== null || state.plotBuildStartedAt !== null;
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

export function unlockPlot(state: GameState, now: number): Result {
  const s = settle(state, now);
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  const next = PLOT_UNLOCKS[s.plots.length - START.plots];
  if (!next) return { ok: false, error: 'Every plot is already unlocked.' };
  if (s.coins < next.cost) return { ok: false, error: 'Not enough coins.' };
  return guardBuild({ ...s, coins: s.coins - next.cost, plotBuildStartedAt: now }, now);
}
