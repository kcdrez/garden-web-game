// The Meadow's nursery (Looks slice, D183; B4-1, D220): where a pair's seed lies while the bee works, then waits until
// its seedling is taken. Any number of seeds can lie there; what limits pairings is the bees (bees.ts). Pure rules.

import type { BeeArrivals } from './bees';
import type { Seedling } from './hatch';
import type { Clearing } from './pairing';
import type { PairingLadder } from './pairingLadder';
import type { GameState } from './state';

/** One place in the nursery: what's in it (a seed, a seedling or nothing). */
export interface NurserySpot {
  clearing: Clearing | null;
}

/** A build's nursery: its pairing ladder (none: one gift's paced time) and how its bees arrive (none: one bee). */
export interface NurseryRules {
  ladder?: PairingLadder;
  bees?: BeeArrivals;
}

const EMPTY_SPOT: NurserySpot = { clearing: null };

/** Place `i`: one never used reads as empty. */
export const spotAt = (s: GameState, i: number): NurserySpot => s.nursery[i] ?? EMPTY_SPOT;

/** Where the next seed lies: the first empty place, else a new one at the end. */
export function seedPlace(s: GameState): number {
  const empty = s.nursery.findIndex((n) => !n.clearing);
  return empty < 0 ? s.nursery.length : empty;
}

/** The same game with spot `i` changed by `change` (spots before it are filled in empty). */
export function changeSpot(s: GameState, i: number, change: (spot: NurserySpot) => NurserySpot): GameState {
  const nursery = Array.from({ length: Math.max(s.nursery.length, i + 1) }, (_, j) => spotAt(s, j));
  nursery[i] = change(nursery[i]);
  return { ...s, nursery };
}

/** Every spot holding something, with its index. */
export const busySpots = (s: GameState): { spot: number; clearing: Clearing }[] =>
  s.nursery.flatMap((n, spot) => (n.clearing ? [{ spot, clearing: n.clearing }] : []));

/** The spot where a bee is pollinating `index` (a rooted plant), or null. */
export function pairingSpotOf(s: GameState, index: number): number | null {
  const found = busySpots(s).find(({ clearing }) => clearing.stage === 'pairing' && clearing.seedling.parents.includes(index));
  return found ? found.spot : null;
}

/** Every seedling a spot's present holds, the planned one first (D216: a stowaway can wait behind it). */
export const seedlingsIn = (clearing: Clearing): Seedling[] => [clearing.seedling, ...(clearing.extras ?? [])];
