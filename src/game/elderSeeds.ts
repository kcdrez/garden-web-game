// The gardener's first choice (the first-friend slice, Meadow builds only): an elder's own seed, set on their own
// (selfing, the blend of their colour with itself). The first choice (F2, D204) offers every elder; you pick one and their
// seed is your first friend, and it opens at once: no bee flies for it (D263), so each bee's first flight is the first
// cross. The others' seeds are earned, not offered (D243, elderGifts.ts). Selfing happens only here and in those gifts
// (PM call 11). Pure rules: `now`, the `rng` and the build's pairing rules come in as arguments.

import type { Rng } from './colour';
import { earnGift, type Nudge } from './elderGifts';
import { isElder } from './family';
import { NO_PARTNER, pairBlock, type PairingRules } from './pairing';
import { settle } from './settle';
import type { GameState, Result } from './state';

/** What the gardener has given: the elders whose seed you've had (your pick, then the gifts earned), and the nudges said. */
export interface Gardener {
  given: number[];
  nudge?: Nudge;
}

/** The elders whose own seed is on offer now: every elder at the first choice, else none. */
export function offeredElders(s: GameState): number[] {
  if (!s.gardener || s.gardener.given.length > 0) return [];
  return (s.mothers ?? []).flatMap((m, i) => (isElder(m) ? [i] : []));
}

/** Has the first choice been made (an elder's seed given)? True outside the first-friend start. */
export const firstPickMade = (s: GameState): boolean => !s.gardener || s.gardener.given.length > 0;

/** Why `elder`'s seed can't be taken now, or null: not on offer, a bee already at them, or every nursery spot busy. */
export function elderSeedBlock(state: GameState, elder: number, now: number, rules: PairingRules = {}): string | null {
  const s = settle(state, now);
  if (!offeredElders(s).includes(elder)) return 'Not on offer';
  const block = pairBlock(s, elder, now, rules); // their own seed needs no partner
  return block === NO_PARTNER ? null : block;
}

/**
 * Take `elder`'s own seed (D263): it opens at once in a new place, with no bee's flight (a rule for this seed only), and
 * counts as a pairing; `settle` plants it there (cradle.ts).
 */
export function takeElderSeed(state: GameState, elder: number, now: number, rng: Rng = Math.random, rules: PairingRules = {}): Result {
  const s = settle(state, now);
  const block = elderSeedBlock(s, elder, now, rules);
  if (block) return { ok: false, error: block };
  const given = earnGift(s, elder, now, rng, rules.voices); // placed and given as an earned gift's is
  return { ok: true, state: settle({ ...given, pairings: (s.pairings ?? 0) + 1 }, now) };
}
