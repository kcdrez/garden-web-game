// Pure game rules. No browser code, no clocks: every function takes `now` (ms) as an argument,
// so the same module can run on a server later and tests can control time.
// State stores timestamps; everything time-based is computed when read (no ticking).

import { PLANTS, PLANT_IDS, START, WELL, type PlantId } from './content';

export interface Plot {
  plant: PlantId;
  plantedAt: number;
}

export interface GameState {
  version: 1;
  coins: number;
  /** Water as of `updatedAt`; the well adds more over time (see `waterAt`). */
  water: { amount: number; updatedAt: number };
  seeds: Record<PlantId, number>;
  basket: Record<PlantId, number>;
  plots: (Plot | null)[];
}

export type Result = { ok: true; state: GameState } | { ok: false; error: string };

const counts = (n: number) =>
  Object.fromEntries(PLANT_IDS.map((id) => [id, n])) as Record<PlantId, number>;

export function newGame(now: number): GameState {
  return {
    version: 1,
    coins: START.coins,
    water: { amount: START.water, updatedAt: now },
    seeds: { ...counts(0), ...START.seeds },
    basket: counts(0),
    plots: Array.from({ length: START.plots }, () => null),
  };
}

// ---------- Reading state ----------

export interface WaterInfo {
  amount: number;
  capacity: number;
  /** Time until the next unit, or null when the well is full. */
  nextInMs: number | null;
}

export function waterAt(state: GameState, now: number): WaterInfo {
  const { amount, updatedAt } = state.water;
  if (amount >= WELL.capacity) return { amount, capacity: WELL.capacity, nextInMs: null };
  const elapsed = Math.max(0, now - updatedAt);
  const gained = Math.floor(elapsed / WELL.msPerWater);
  const current = Math.min(WELL.capacity, amount + gained);
  const nextInMs = current >= WELL.capacity ? null : WELL.msPerWater - (elapsed % WELL.msPerWater);
  return { amount: current, capacity: WELL.capacity, nextInMs };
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

/** Spend water, keeping partial refill progress so the well's timer isn't reset. */
function spendWater(state: GameState, cost: number, now: number): GameState['water'] | null {
  const info = waterAt(state, now);
  if (info.amount < cost) return null;
  const wasFull = info.nextInMs === null;
  // Progress toward the next unit carries over; a full well starts refilling from now.
  const progress = wasFull ? 0 : WELL.msPerWater - info.nextInMs!;
  return { amount: info.amount - cost, updatedAt: now - progress };
}

export function plant(state: GameState, plotIndex: number, plantId: PlantId, now: number): Result {
  const def = PLANTS[plantId];
  if (plotIndex < 0 || plotIndex >= state.plots.length) return { ok: false, error: 'No such plot.' };
  if (state.plots[plotIndex]) return { ok: false, error: 'That plot is already planted.' };
  if (state.seeds[plantId] < 1) return { ok: false, error: `No ${def.name} seeds.` };
  const water = spendWater(state, def.waterCost, now);
  if (!water) return { ok: false, error: `Not enough water (needs ${def.waterCost}).` };

  const plots = state.plots.slice();
  plots[plotIndex] = { plant: plantId, plantedAt: now };
  return {
    ok: true,
    state: {
      ...state,
      water,
      seeds: { ...state.seeds, [plantId]: state.seeds[plantId] - 1 },
      plots,
    },
  };
}

export function harvest(state: GameState, plotIndex: number, now: number): Result {
  const plot = state.plots[plotIndex];
  const status = plotStatus(plot ?? null, now);
  if (status.kind !== 'ready') return { ok: false, error: 'Nothing ready to harvest there.' };

  const def = PLANTS[status.plant];
  const plots = state.plots.slice();
  plots[plotIndex] = null;
  return {
    ok: true,
    state: {
      ...state,
      plots,
      basket: { ...state.basket, [def.id]: state.basket[def.id] + def.yield },
    },
  };
}

export function sell(state: GameState, plantId: PlantId, qty: number): Result {
  if (qty < 1 || state.basket[plantId] < qty) return { ok: false, error: 'Not enough in the basket.' };
  return {
    ok: true,
    state: {
      ...state,
      coins: state.coins + qty * PLANTS[plantId].sellPrice,
      basket: { ...state.basket, [plantId]: state.basket[plantId] - qty },
    },
  };
}

export function buySeed(state: GameState, plantId: PlantId): Result {
  const price = PLANTS[plantId].seedPrice;
  if (state.coins < price) return { ok: false, error: 'Not enough coins.' };
  return {
    ok: true,
    state: {
      ...state,
      coins: state.coins - price,
      seeds: { ...state.seeds, [plantId]: state.seeds[plantId] + 1 },
    },
  };
}
