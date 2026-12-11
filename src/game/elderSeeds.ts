// The gardener's offers (the first-friend slice, Meadow builds only): an elder's own seed, set on their own (selfing,
// the blend of their colour with itself). The first choice (F2, D204) offers every elder; you pick one and their seed is
// your first friend. After that, each elder you didn't pick offers theirs on a later return (G1, D205; PM call 5), one at
// a time, red → yellow → blue (field order), and an offer waits until it's taken. Selfing happens only here (PM call 11).
// Pure rules: `now`, the B+ `pace`, the `rng` and the build's pairing rules come in as arguments.

import type { BPlusPace } from './content';
import type { Rng } from './colour';
import { isElder } from './family';
import { NO_PARTNER, pairBlock, placeSeed, type PairingRules } from './pairing';
import { settle } from './settle';
import type { GameState, Result } from './state';

/** What the gardener has given and offers: the elders whose seed you've had, and the one offered now, if any. */
export interface Gardener {
  given: number[];
  offer?: number;
}

/** The elders whose own seed is on offer now: every elder at the first choice, then the one waiting, if any. */
export function offeredElders(s: GameState): number[] {
  if (!s.gardener) return [];
  if (s.gardener.given.length === 0) return (s.mothers ?? []).flatMap((m, i) => (isElder(m) ? [i] : []));
  return s.gardener.offer === undefined ? [] : [s.gardener.offer];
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
  return { ok: true, state: { ...placed, gardener: { given: [...s.gardener!.given, elder] } } };
}

/** On a return (G1): the next elder not given yet offers their seed, unless one is waiting or the first pick isn't made. */
export function offerOnReturn(s: GameState): GameState {
  const g = s.gardener;
  if (!g || g.given.length === 0 || g.offer !== undefined) return s;
  const next = (s.mothers ?? []).findIndex((m, i) => isElder(m) && !g.given.includes(i));
  return next < 0 ? s : { ...s, gardener: { ...g, offer: next } };
}
