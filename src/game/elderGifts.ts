// The elders' earned gifts (D243, E1; Meadow builds only): from your first pick, each elder you didn't pick waits with a
// bundle. The first time a child of theirs blooms, their own seed is yours: a wrapped place at the end of the row that
// opens straight to its sprout (D232). The trigger is a bloom, never a clock, so it works under any pairing or raise
// times. A player who keeps pairing without earning one hears the gardener point at each waiting elder once (the nudge,
// D243 PM addition 2); no gift is ever forced. Pure rules: `now` and the `rng` come in as arguments (a bloom's gift is
// rolled from a seed of its time).

import { FIRST_FRIEND, type PersonalityId } from './content';
import type { Rng } from './colour';
import { isElder } from './family';
import { rollPod } from './hatch';
import { addSpot } from './nursery';
import type { Clearing } from './pairing';
import { podSeed } from './pod';
import { seededRng, seedFrom } from './seededRng';
import type { GameState } from './state';

/** The nudges said so far: the elders pointed at, in order, and the pairings count when the latest was said. */
export interface Nudge {
  said: number[];
  at: number;
}

/** The elders whose gift is still to earn: every elder not given yet, once the first pick is made (else none). */
export function waitingElders(s: GameState): number[] {
  const given = s.gardener?.given ?? [];
  if (given.length === 0) return [];
  return (s.mothers ?? []).flatMap((m, i) => (isElder(m) && !given.includes(i) ? [i] : []));
}

/** The elder whose gift a pairing of `a` and `b` counts for (its child's bloom earns it), or null. */
export const giftCountedFor = (s: GameState, a: number, b: number): number | null =>
  waitingElders(s).find((i) => i === a || i === b) ?? null;

/** `elder`'s own seed as it arrives in the row: rolled now, opened and wrapped until tapped (an all-alike pod). */
export function giftSeed(s: GameState, elder: number, now: number, rng: Rng, voices?: readonly PersonalityId[]): Clearing {
  const { seedling } = podSeed(rollPod(s.mothers!, [elder, elder], rng, voices));
  return { stage: 'hatched', hatchedAt: now, seedling };
}

/** The game with `elder`'s gift earned: their seed in a new place at the end of the row, and given. */
export const earnGift = (s: GameState, elder: number, now: number, rng: Rng, voices?: readonly PersonalityId[]): GameState => {
  const placed = addSpot(s, giftSeed(s, elder, now, rng, voices));
  return { ...placed, gardener: { ...s.gardener!, given: [...s.gardener!.given, elder] } };
};

/**
 * After a friend of `parents` blooms at `now`: each parent whose gift is waiting gives it (the first child's bloom only),
 * its seed rolled from the bloom's time and the elder (so a bloom settled on read gives the same seed every time).
 */
export function giftsOnBloom(
  s: GameState, parents: readonly [number, number], now: number, voices?: readonly PersonalityId[],
): GameState {
  const earned = waitingElders(s).filter((i) => parents.includes(i));
  return earned.reduce((acc, elder) => earnGift(acc, elder, now, seededRng(seedFrom(now, elder)), voices), s);
}

/** Pairings you've made yourself: the count, less the first pick's seed (it counts as a pairing too). */
const yourPairings = (s: GameState): number => Math.max(0, (s.pairings ?? 0) - 1);

/** After a pairing: from the FIRST_FRIEND.nudgeAfterPairings-th on, the gardener points at one waiting elder not yet pointed at. */
export function nudgeAfterPairing(s: GameState): GameState {
  const g = s.gardener;
  if (!g || yourPairings(s) < FIRST_FRIEND.nudgeAfterPairings) return s;
  const said = g.nudge?.said ?? [];
  const next = waitingElders(s).find((i) => !said.includes(i));
  if (next === undefined) return s;
  return { ...s, gardener: { ...g, nudge: { said: [...said, next], at: s.pairings ?? 0 } } };
}

/** The elder the gardener points at now, or null: the latest nudge, until the next pairing or that gift is earned. */
export function nudgedElder(s: GameState): number | null {
  const nudge = s.gardener?.nudge;
  const elder = nudge?.said.at(-1);
  if (elder === undefined || nudge!.at !== s.pairings) return null;
  return waitingElders(s).includes(elder) ? elder : null;
}
