// The Meadow's nursery spots (Looks slice, D183 items 3–4): where a pair's seed waits and opens. The normal game has
// one; the Meadow start opens more as the player pairs (2, a 3rd after the 3rd pairing, a 4th after the 10th), free and
// by themselves. Each spot keeps its own pairing count, so each climbs its own ladder and a new one starts fast.
// Pure rules: the spot rules come in as arguments; how many spots are open is read from the pairings so far.

import type { Seedling } from './hatch';
import type { Clearing } from './pairing';
import type { PairingLadder } from './pairingLadder';
import type { GameState } from './state';

/** One nursery spot: what's in it (a seed, a seedling or nothing) and how many pairings it has held. */
export interface NurserySpot {
  clearing: Clearing | null;
  pairings: number;
}

/** How many spots are open: `start`, and one more once the player has started each of `after` pairings. */
export interface SpotOpenings {
  start: number;
  after: readonly number[];
}

/** A build's nursery: its pairing ladder (none: one gift's paced time) and how its spots open (none: one spot). */
export interface NurseryRules {
  ladder?: PairingLadder;
  spots?: SpotOpenings;
}

const EMPTY_SPOT: NurserySpot = { clearing: null, pairings: 0 };

/** Spot `i`: one never used reads as empty, with no pairings yet. */
export const spotAt = (s: GameState, i: number): NurserySpot => s.nursery[i] ?? EMPTY_SPOT;

/**
 * How many spots are open now: from the pairings so far, and never fewer than the spots the nursery has held open
 * (`holdOpenSpots`), so a spot stays open when a cancel takes the count back (D213).
 */
export function openSpotCount(s: GameState, rules: NurseryRules = {}): number {
  if (!rules.spots) return 1;
  const done = s.pairings ?? 0;
  return Math.max(rules.spots.start + rules.spots.after.filter((n) => done >= n).length, s.nursery.length);
}

/** How many more pairings until the next spot opens, or null when no more will. */
export function pairingsToNextSpot(s: GameState, rules: NurseryRules = {}): number | null {
  if (!rules.spots) return null;
  const next = rules.spots.after[openSpotCount(s, rules) - rules.spots.start];
  return next === undefined ? null : next - (s.pairings ?? 0);
}

/** The same game with every open spot kept in the nursery, so it stays open whatever the count does later (D213). */
export function holdOpenSpots(s: GameState, rules: NurseryRules = {}): GameState {
  const open = openSpotCount(s, rules);
  return open <= s.nursery.length ? s : changeSpot(s, open - 1, (spot) => spot);
}

/** Is spot `i` one that opened as the player paired (past the start's) and hasn't held a pairing yet? It wears `New`. */
export const isNewSpot = (s: GameState, i: number, rules: NurseryRules = {}): boolean =>
  !!rules.spots && i >= rules.spots.start && i < openSpotCount(s, rules) && spotAt(s, i).pairings === 0;

/** The first open spot with nothing in it, or null when every open spot is busy. */
export function freeSpot(s: GameState, rules: NurseryRules = {}): number | null {
  const open = openSpotCount(s, rules);
  for (let i = 0; i < open; i++) if (!spotAt(s, i).clearing) return i;
  return null;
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
