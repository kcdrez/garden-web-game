// The Meadow's bees (B4-1, D220; #100): a pairing needs a free bee, and each bee climbs its own pairing ladder. They
// work as the nursery spots did, mechanically the same: 2 bees at the start, a 3rd after the 3rd pairing, a 4th after
// the 10th, by themselves. A bee is out from the start of a pairing to its time-up; the ready seed then waits in the
// nursery (nursery.ts) and doesn't hold it. The normal game has one bee, which waits with its seed until it's taken.
// Pure rules: the build's bee arrivals come in as an argument; how many bees have come is read from the pairings so
// far, and never goes back (D213).

import type { NurseryRules } from './nursery';
import type { GameState } from './state';

/** How many bees there are: `start`, and one more once the player has started each of `after` pairings. */
export interface BeeArrivals {
  start: number;
  after: readonly number[];
}

/** How many bees have come: from the pairings so far, and never fewer than have come before (`holdBees`, D213). */
export function beeCount(s: GameState, rules: NurseryRules = {}): number {
  if (!rules.bees) return 1;
  const done = s.pairings ?? 0;
  return Math.max(rules.bees.start + rules.bees.after.filter((n) => done >= n).length, s.bees?.length ?? 0);
}

/** How many more pairings until the next bee comes, or null when no more will. */
export function pairingsToNextBee(s: GameState, rules: NurseryRules = {}): number | null {
  if (!rules.bees) return null;
  const next = rules.bees.after[beeCount(s, rules) - rules.bees.start];
  return next === undefined ? null : next - (s.pairings ?? 0);
}

/** How many pairings bee `bee` has carried (its rung on the ladder). */
export const beePairings = (s: GameState, bee: number): number => s.bees?.[bee] ?? 0;

/** The same game with bee `bee`'s pairings changed by `change`, and every bee that has come kept (D213). */
export function changeBee(s: GameState, bee: number, change: (pairings: number) => number, rules: NurseryRules = {}): GameState {
  const length = Math.max(beeCount(s, rules), s.bees?.length ?? 0, bee + 1);
  const bees = Array.from({ length }, (_, b) => beePairings(s, b));
  bees[bee] = change(bees[bee]);
  return { ...s, bees };
}

/**
 * The bees out now: each pollinating seed's; without bee arrivals (the normal game's one clearing) a ready seed holds
 * the one bee too, until it's taken.
 */
function busyBees(s: GameState, rules: NurseryRules): number[] {
  return s.nursery.flatMap(({ clearing }) => {
    if (!clearing) return [];
    if (clearing.stage === 'pairing') return [clearing.bee];
    return rules.bees ? [] : [0];
  });
}

/** The bees at home, free to pollinate, in order. */
export function homeBees(s: GameState, rules: NurseryRules = {}): number[] {
  const busy = busyBees(s, rules);
  return Array.from({ length: beeCount(s, rules) }, (_, b) => b).filter((b) => !busy.includes(b));
}

/** The first bee home, or null when every bee is out. */
export const freeBee = (s: GameState, rules: NurseryRules = {}): number | null => homeBees(s, rules)[0] ?? null;
