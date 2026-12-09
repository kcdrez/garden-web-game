// The well: water fills the tank in batches (computed on read from `batchesFrom`), and the well's
// size upgrade. Pure rules: `now` comes in as an argument.

import { BATCH_LEVELS, WELL_BATCHES, WELL_LEVELS, type ResearchId, type WellBatch } from './content';
import { plantingBatch } from './drinking';
import type { GameState, Result } from './state';
import { hasResearched } from './research';
import { guardBuild, isBuilding, SLOT_BUSY } from './buildSlot';
import { settle } from './settle';

/** Water as of `updatedAt`; the well adds more over time (see `waterAt`). */
export interface WaterState {
  amount: number;
  updatedAt: number;
}

/** `level` is the well's size. `batchesFrom`: batches of water arrive every WELL_BATCH.everyMs from here. */
export interface WellState {
  level: number;
  upgradeStartedAt: number | null;
  batchesFrom: number;
}

export interface WaterInfo {
  amount: number;
  capacity: number;
  /** Time until the next unit, or null when the well is full. */
  nextInMs: number | null;
}

/** How many batch times have passed by `t`. */
const batchesBy = (well: WellState, batch: WellBatch, t: number) => Math.floor((t - well.batchesFrom) / batch.everyMs);

export function waterFor(water: WaterState, well: WellState, now: number, batch: WellBatch): WaterInfo {
  const capacity = WELL_LEVELS[well.level].capacity;
  const arrived = Math.max(0, batchesBy(well, batch, now) - batchesBy(well, batch, water.updatedAt));
  const amount = water.amount >= capacity ? water.amount : Math.min(capacity, water.amount + arrived * batch.amount);
  if (amount >= capacity) return { amount, capacity, nextInMs: null };
  const nextInMs = batch.everyMs - ((now - well.batchesFrom) % batch.everyMs);
  return { amount, capacity, nextInMs };
}

/** Record the water as of `now`. Batches are counted from `batchesFrom`, so nothing to carry over. */
export function rebaseWater(info: WaterInfo, now: number, amount = info.amount) {
  return { amount, updatedAt: now };
}

/** How the well fills now: 💧 Water levels make batches bigger and less frequent. */
export const wellBatch = (s: GameState): WellBatch => WELL_BATCHES[BATCH_LEVELS.filter((id) => hasResearched(s, id)).length];

/** What each batch adds to the tank: the well's batch less the drinking mothers' upkeep (drinking.ts). */
export const tankBatch = (s: GameState): WellBatch => plantingBatch(wellBatch(s), s.mothers);

export function waterAt(state: GameState, now: number): WaterInfo {
  const s = settle(state, now);
  return waterFor(s.water, s.well, now, tankBatch(s));
}

export function wellUpgradeDoneAt(state: GameState): number | null {
  const { level, upgradeStartedAt } = state.well;
  if (upgradeStartedAt === null) return null;
  return upgradeStartedAt + WELL_LEVELS[level + 1].buildMs;
}

/** Settle step: the well grows a level once its upgrade is done. It keeps the water you have (KC, 2026-12-08). */
export function finishWellUpgrade(s: GameState, now: number): GameState {
  const doneAt = wellUpgradeDoneAt(s);
  if (doneAt === null || now < doneAt) return s;
  const before = waterFor(s.water, s.well, doneAt, tankBatch(s));
  const well = { ...s.well, level: s.well.level + 1, upgradeStartedAt: null };
  return { ...s, water: rebaseWater(before, doneAt), well };
}

/**
 * When a 💧 Water level finishes at `at`, bigger batches start from that moment: keep the water
 * so far, then count anew. Other research changes nothing here.
 */
export function startBatchesFor(s: GameState, id: ResearchId, at: number): GameState {
  if (!BATCH_LEVELS.includes(id)) return s;
  const before = waterFor(s.water, s.well, at, tankBatch(s));
  return { ...s, water: rebaseWater(before, at), well: { ...s.well, batchesFrom: at } };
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

export function upgradeWell(state: GameState, now: number): Result {
  const s = settle(state, now);
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  const next = WELL_LEVELS[s.well.level + 1];
  if (!next) return { ok: false, error: 'The well is fully upgraded.' };
  if (s.coins < next.cost) return { ok: false, error: 'Not enough coins.' };
  return guardBuild({ ...s, coins: s.coins - next.cost, well: { ...s.well, upgradeStartedAt: now } }, now);
}
