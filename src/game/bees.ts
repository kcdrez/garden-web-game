// The Meadow's bees (B4-1, D220; #100): a pairing needs a free bee, and each bee climbs its own pairing ladder. They
// work as the nursery spots did, mechanically the same: 2 bees at the start, a 3rd after the 3rd pairing, a 4th after
// the 10th, by themselves. A bee is out from the start of a pairing to its time-up; the ready seed then waits in the
// nursery (nursery.ts) and doesn't hold it. The normal game has one bee, which waits with its seed until it's taken.
// Pure rules: the build's bee arrivals come in as an argument; how many bees have come is read from the pairings so
// far, and never goes back (D213). A bee comes only when you can use them (D229): never more bees than your friends in
// the Meadow (every pairing needs one of yours, and each is in one pairing at a time), at least one; a bee already out
// is never taken away. A bee resting after a flight (beeRest.ts, the bloom core) isn't home either.

import { restingBees } from './beeRest';
import { yourRooted } from './family';
import type { NurseryRules } from './nursery';
import type { GameState } from './state';

/** How many bees there are: `start`, and one more once the player has started each of `after` pairings. */
export interface BeeArrivals {
  start: number;
  after: readonly number[];
}

/** How many bees the schedule has brought: from the pairings so far, and never fewer than have come before (D213). */
const scheduledBees = (s: GameState, bees: BeeArrivals): number =>
  Math.max(bees.start + bees.after.filter((n) => (s.pairings ?? 0) >= n).length, s.bees?.length ?? 0);

/** How many bees you can use (D229): one per friend of yours in the Meadow, at least one (for the gardener's seed). */
const usableBees = (s: GameState): number => Math.max(1, yourRooted(s).length);

/** How many bees there are: the fewer of the schedule and the usable ones (D229), but never fewer than are out. */
export function beeCount(s: GameState, rules: NurseryRules = {}): number {
  if (!rules.bees) return 1;
  return Math.max(Math.min(scheduledBees(s, rules.bees), usableBees(s)), busyBees(s, rules).length);
}

/** How many more pairings until the next bee comes, or null when no more will. */
export function pairingsToNextBee(s: GameState, rules: NurseryRules = {}): number | null {
  if (!rules.bees) return null;
  const next = rules.bees.after[scheduledBees(s, rules.bees) - rules.bees.start];
  return next === undefined ? null : next - (s.pairings ?? 0);
}

/** What the next bee waits for (D229): more pairings (the schedule), or one more friend of yours blooming. Null: none. */
export type NextBee = { kind: 'pairings'; pairings: number } | { kind: 'friend' };

/** What the next bee waits for: a friend's bloom when the schedule has one ready, else the schedule's pairings. */
export function nextBee(s: GameState, rules: NurseryRules = {}): NextBee | null {
  if (rules.bees && scheduledBees(s, rules.bees) > beeCount(s, rules)) return { kind: 'friend' };
  const pairings = pairingsToNextBee(s, rules);
  return pairings === null ? null : { kind: 'pairings', pairings };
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

/** The bees home at `now`, free to pollinate, in order: as many as aren't out or resting, the lowest free ones. */
export function homeBees(s: GameState, now: number, rules: NurseryRules = {}): number[] {
  const away = [...busyBees(s, rules), ...restingBees(s, now)];
  const count = beeCount(s, rules);
  const free = Array.from({ length: count + away.length }, (_, b) => b).filter((b) => !away.includes(b));
  return free.slice(0, Math.max(0, count - away.length));
}

/** The first bee home at `now`, or null when every bee is out or resting. */
export const freeBee = (s: GameState, now: number, rules: NurseryRules = {}): number | null => homeBees(s, now, rules)[0] ?? null;
