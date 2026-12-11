// The cradle row (D225, option A; Meadow builds only): the nursery and the bed are one row. A pod's pick plants the seed
// right in its place (no beds, no tray), and a present's stowaway (D216) is planted with it in the next place (#206).
// The seed sprouts there, is named, and is raised until it blooms into the Meadow (raising.ts). A pod can raise none:
// its seeds drift off whole (D228), until a planted seed sprouts and speaks. Places keep arrival order (nursery.ts).
// Pure rules: `now` comes in as an argument.

import type { Friend } from './friends';
import type { Seedling } from './hatch';
import { lineGrowMs } from './lineBonus';
import { addSpot, changeSpot, closeSpot, spotAt } from './nursery';
import type { Clearing } from './pairing';
import { pickFromPod } from './pod';
import { settle } from './settle';
import type { GameState, Result } from './state';

/** A seed planted in its place: when, how long it takes to sprout, and once named, the friend being raised. */
export interface Planted {
  stage: 'planted';
  plantedAt: number;
  growMs: number;
  friend?: Friend;
}

/** A planted place as stored (its seedling is the one planted). */
export type PlantedCell = Extract<Clearing, { stage: 'planted' }>;

/** The planted seed in place `spot`, or null. */
export function plantedIn(s: GameState, spot: number): PlantedCell | null {
  const clearing = spotAt(s, spot).clearing;
  return clearing?.stage === 'planted' ? clearing : null;
}

/** Has the planted seed sprouted by `now` (it speaks, and waits for a name)? */
export const hasSprouted = (cell: PlantedCell, now: number): boolean => now >= cell.plantedAt + cell.growMs;

/** A seedling planted at `now`: its kind's time capped at `growCapMs` (the Meadow start's), its personality's bonus on. */
const plantedSeed = (seedling: Seedling, now: number, growCapMs?: number): PlantedCell => ({
  stage: 'planted', seedling, plantedAt: now, growMs: lineGrowMs(seedling.plant, seedling.personality, growCapMs),
});

/** The same game with each of a present's stowaways in a new place at the end: planted now (#206), or still waiting. */
function placeStowaways(s: GameState, clearing: Clearing, now: number, plant: boolean, growCapMs?: number): GameState {
  const hatchedAt = clearing.stage === 'hatched' ? clearing.hatchedAt : now;
  const waiting = (seedling: Seedling): Clearing => ({ stage: 'hatched', hatchedAt, seen: true, seedling });
  return (clearing.extras ?? []).reduce((acc, extra) => addSpot(acc, plant ? plantedSeed(extra, now, growCapMs) : waiting(extra)), s);
}

/**
 * Plant seed `pick` of the opened pod in place `spot` (the one shown without a pick, as an all-same pod opens): it's
 * planted right there at `now`, the others drift off (D222), and a stowaway is planted in the next place (#206).
 */
export function plantInRow(state: GameState, spot: number, now: number, growCapMs?: number, pick?: number): Result {
  const s = settle(state, now);
  const clearing = spotAt(s, spot).clearing;
  if (clearing?.stage !== 'hatched') return { ok: false, error: 'No seed to plant there' };
  const seedling = pickFromPod(clearing, pick);
  if (!seedling) return { ok: false, error: 'No such seed in the pod' };
  const planted = changeSpot(s, spot, () => ({ clearing: plantedSeed(seedling, now, growCapMs) }));
  return { ok: true, state: placeStowaways(planted, clearing, now, true, growCapMs) };
}

/** Can place `spot`'s seeds drift off at `now` (D228): a ready pod, or a planted seed that hasn't sprouted yet? */
export function canDrift(s: GameState, spot: number, now: number): boolean {
  const clearing = spotAt(s, spot).clearing;
  if (clearing?.stage === 'hatched') return true;
  return clearing?.stage === 'planted' && !clearing.friend && !hasSprouted(clearing, now);
}

/** Let them all drift (D228): the place closes and nothing is kept of its seeds; a present's stowaway waits at the end. */
export function letDrift(state: GameState, spot: number, now: number): Result {
  const s = settle(state, now);
  if (!canDrift(s, spot, now)) return { ok: false, error: 'Nothing to let drift there' };
  return { ok: true, state: placeStowaways(closeSpot(s, spot), spotAt(s, spot).clearing!, now, false) };
}
