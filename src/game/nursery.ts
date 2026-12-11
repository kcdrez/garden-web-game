// The Meadow's nursery (Looks slice, D183; B4-1, D220): where a pair's seed lies while the bee works, then waits until
// its seedling is taken (or, in the cradle row, planted there and raised, cradle.ts). Any number of seeds can lie there;
// what limits pairings is the bees (bees.ts). Places keep arrival order (D225): a new seed goes at the end and a place
// that empties closes up. Pure rules.

import type { BeeArrivals } from './bees';
import type { Seedling } from './hatch';
import type { Clearing } from './pairing';
import type { PairingLadder } from './pairingLadder';
import type { GameState } from './state';

/** One place in the nursery: what's in it (a seed, a seedling or nothing). */
export interface NurserySpot {
  clearing: Clearing | null;
}

/**
 * A build's nursery: its pairing ladder (none: one gift's paced time), how its bees arrive (none: one bee) and each
 * bee's rest after a flight (none: no rest; beeRest.ts).
 */
export interface NurseryRules {
  ladder?: PairingLadder;
  bees?: BeeArrivals;
  beeRestMs?: PairingLadder;
}

const EMPTY_SPOT: NurserySpot = { clearing: null };

/** Place `i`: one never used reads as empty. */
export const spotAt = (s: GameState, i: number): NurserySpot => s.nursery[i] ?? EMPTY_SPOT;

/** Where the next seed lies: a new place at the end (arrival order, D225). */
export const seedPlace = (s: GameState): number => s.nursery.length;

/** The same game with place `i` gone: the places after it close up (D225: nothing else moves). */
export const closeSpot = (s: GameState, i: number): GameState => ({ ...s, nursery: s.nursery.filter((_, j) => j !== i) });

/** The same game with `clearing` in a new place at the end. */
export const addSpot = (s: GameState, clearing: Clearing): GameState => ({ ...s, nursery: [...s.nursery, { clearing }] });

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
