// What a bee is doing now (bee batch 2: see the bees): flying a pairing, resting after one, or home. Read from the state
// at `now`, nothing stored. Pure rules. A bee is met at the first take of an elder's seed, which counts as a pairing.

import { errandEndsAt } from './errand';
import { restEndsAt } from './beeRest';
import { beeCount } from './bees';
import type { NurseryRules } from './nursery';
import type { GameState } from './state';

/** A bee's doing: flying (between these two parents, till `endsAt`), foraging on a treat errand or resting (till `endsAt`), or home. */
export type BeeStatus =
  | { kind: 'flying'; parents: [number, number]; endsAt: number }
  | { kind: 'foraging'; endsAt: number }
  | { kind: 'resting'; endsAt: number }
  | { kind: 'home' };

/** Has the gardener met the bees? From the first pairing, the first take of an elder's seed (bee 1's meeting). */
export const beesMet = (s: GameState): boolean => (s.pairings ?? 0) >= 1;

/** The bees there are, to draw: none before they're met. */
export const meetBees = (s: GameState, rules: NurseryRules = {}, now?: number): number[] =>
  rules.bees && beesMet(s) ? Array.from({ length: beeCount(s, rules, now) }, (_, b) => b) : [];

/** Bee `bee`'s doing at `now`. */
export function beeStatus(s: GameState, bee: number, now: number): BeeStatus {
  for (const { clearing } of s.nursery) {
    if (clearing?.stage === 'pairing' && clearing.bee === bee && now < clearing.startedAt + clearing.ms) {
      return { kind: 'flying', parents: clearing.seedling.parents, endsAt: clearing.startedAt + clearing.ms };
    }
  }
  const errandEnd = errandEndsAt(s, bee, now);
  if (errandEnd !== null) return { kind: 'foraging', endsAt: errandEnd };
  const restEnd = restEndsAt(s, bee, now);
  return restEnd === null ? { kind: 'home' } : { kind: 'resting', endsAt: restEnd };
}
