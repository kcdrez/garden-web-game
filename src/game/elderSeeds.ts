// The gardener's first choice (the first-friend slice, Meadow builds only): an elder's own seed, set on their own
// (selfing, the blend of their colour with itself). The first choice (F2, D204) offers every elder; you pick one and their
// seed is your first friend. The others' seeds are earned, not offered (D243, elderGifts.ts). Selfing happens only here
// and in those gifts (PM call 11). Pure rules: `now`, the B+ `pace`, the `rng` and the build's pairing rules come in as
// arguments.

import type { BPlusPace } from './content';
import type { Rng } from './colour';
import type { Nudge } from './elderGifts';
import { isElder } from './family';
import { NO_PARTNER, pairBlock, placeSeed, type PairingRules } from './pairing';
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

/** Take `elder`'s own seed: the bee visits that one flower, and the seed waits in a nursery spot like any pairing's. */
export function takeElderSeed(
  state: GameState, elder: number, now: number, pace: BPlusPace, rng: Rng = Math.random, rules: PairingRules = {},
): Result {
  const s = settle(state, now);
  const block = elderSeedBlock(s, elder, now, rules);
  if (block) return { ok: false, error: block };
  const placed = placeSeed(s, [elder, elder], now, pace, rng, rules);
  return { ok: true, state: { ...placed, gardener: { ...s.gardener!, given: [...s.gardener!.given, elder] } } };
}
