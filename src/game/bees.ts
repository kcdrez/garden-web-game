// The Meadow's bees (B4-1, D220; #100): a pairing needs a free bee, and each bee climbs its own pairing ladder. They
// work as the nursery spots did, mechanically the same: 2 bees at the start, a 3rd after the 3rd pairing, a 4th after
// the 10th, by themselves. A bee is out from the start of a pairing to its time-up; the ready seed then waits in the
// nursery (nursery.ts) and doesn't hold it. The normal game has one bee, which waits with its seed until it's taken.
// Pure rules: the build's bee arrivals come in as an argument; how many bees have come is read from the pairings so
// far, and never goes back (D213). A bee comes only when you can use them (D229): never more bees than your friends in
// the Meadow (every pairing needs one of yours, and each is in one pairing at a time), at least one; a bee already out
// is never taken away. A bee resting after a flight (beeRest.ts, the bloom core) or out on a treat errand (errand.ts) isn't home either.

import { restingBees } from './beeRest';
import { foragingBees } from './errand';
import { bloomedFriends } from './bloomedFriends';
import { yourRooted } from './family';
import type { NurseryRules } from './nursery';
import type { GameState } from './state';

/** When a bee comes: once this many pairings have started, or once this many of your friends are in the Meadow (D288). */
export type BeeArrival = number | { friends: number };

/** How many bees there are: `start`, and one more as each of `after` comes true, in order. */
export interface BeeArrivals {
  start: number;
  after: readonly BeeArrival[];
}

/** Your friends who count for the bees: bloomed by `now`, moved or waiting (D293); without `now`, those in the Garden. */
const friendsFor = (s: GameState, now?: number): number => (now === undefined ? yourRooted(s).length : bloomedFriends(s, now));

/** Has this arrival come? */
const arrived = (s: GameState, a: BeeArrival, now?: number): boolean =>
  typeof a === 'number' ? (s.pairings ?? 0) >= a : friendsFor(s, now) >= a.friends;

/** How many bees the schedule has brought: from the pairings so far, and never fewer than have come before (D213). */
const scheduledBees = (s: GameState, bees: BeeArrivals, now?: number): number =>
  Math.max(bees.start + bees.after.filter((a) => arrived(s, a, now)).length, s.bees?.length ?? 0);

/** How many bees you can use (D229): one per friend of yours in the Meadow, at least one (for the gardener's seed). */
const usableBees = (s: GameState, now?: number): number => Math.max(1, friendsFor(s, now));

/** How many bees there are: the fewer of the schedule and the usable ones (D229), but never fewer than are out. */
export function beeCount(s: GameState, rules: NurseryRules = {}, now?: number): number {
  if (!rules.bees) return 1;
  return Math.max(Math.min(scheduledBees(s, rules.bees, now), usableBees(s, now)), busyBees(s, rules).length);
}

/** How many more pairings until the next bee comes, or null when no more will. */
export function pairingsToNextBee(s: GameState, rules: NurseryRules = {}, now?: number): number | null {
  if (!rules.bees) return null;
  const next = rules.bees.after[scheduledBees(s, rules.bees, now) - rules.bees.start];
  return typeof next === 'number' ? next - (s.pairings ?? 0) : null;
}

/** What the next bee waits for (D229): more pairings (the schedule), or one more friend of yours blooming. Null: none. */
export type NextBee = { kind: 'pairings'; pairings: number } | { kind: 'friend' };

/** What the next bee waits for: a friend's bloom when the schedule has one ready, else the schedule's pairings. */
export function nextBee(s: GameState, rules: NurseryRules = {}, now?: number): NextBee | null {
  if (rules.bees && scheduledBees(s, rules.bees, now) > beeCount(s, rules, now)) return { kind: 'friend' };
  const pairings = pairingsToNextBee(s, rules, now);
  if (pairings !== null) return { kind: 'pairings', pairings };
  return rules.bees && rules.bees.after[scheduledBees(s, rules.bees, now) - rules.bees.start] !== undefined ? { kind: 'friend' } : null;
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
  const away = [...busyBees(s, rules), ...restingBees(s, now), ...foragingBees(s, now)];
  const count = beeCount(s, rules, now);
  const free = Array.from({ length: count + away.length }, (_, b) => b).filter((b) => !away.includes(b));
  return free.slice(0, Math.max(0, count - away.length));
}

/** Bee `bee`, if they're home at `now`, else the first bee home, or null when none is. */
export const chosenBee = (s: GameState, now: number, rules: NurseryRules = {}, bee?: number): number | null =>
  bee !== undefined && homeBees(s, now, rules).includes(bee) ? bee : freeBee(s, now, rules);

/** The first bee home at `now`, or null when every bee is out or resting. */
export const freeBee = (s: GameState, now: number, rules: NurseryRules = {}): number | null => homeBees(s, now, rules)[0] ?? null;
