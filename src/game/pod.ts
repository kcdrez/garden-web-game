// The pod (D221, option C: the pod is the Punnett square): a pairing's seed opens into four seeds, one per cell of the
// square (patterns.ts), all in the pair's one blended colour and voice. The player raises one; the others drift off and
// nothing is kept of them (D222). A pod whose four seeds are alike opens straight to that seed. Until the pod's card is
// built (part 2), the seed shown and taken by default is the one wearing the newest pattern on the ring (the first on a
// tie): the "something new" seed, else a spotted one, matching what the picker says today. Pure rules.

import { PATTERN_RING } from './content';
import type { Seedling } from './hatch';
import { copiesKey } from './patterns';

/** A rolled pod as a nursery seed holds it: the seed shown (and taken by default), and the four when they differ. */
export interface PodSeed {
  seedling: Seedling;
  pod?: Seedling[];
}

/** Are all the pod's seeds alike (their copies the same, in either order)? */
const allAlike = (seeds: Seedling[]): boolean =>
  new Set(seeds.map((s) => (s.copies ? copiesKey(s.copies) : ''))).size === 1;

/** How new a seed's look is on the ring (plain the oldest). */
const newness = (s: Seedling): number => PATTERN_RING.indexOf(s.pattern?.kind ?? 'plain');

/** The pod's default seed: the one wearing the newest pattern, the first on a tie. */
export const defaultPick = (seeds: Seedling[]): number =>
  seeds.reduce((best, s, i) => (newness(s) > newness(seeds[best]) ? i : best), 0);

/** A rolled pod as stored: one seed when they're all alike (it opens straight to it), else the default and all four. */
export function podSeed(seeds: Seedling[]): PodSeed {
  if (allAlike(seeds)) return { seedling: seeds[0] };
  return { seedling: seeds[defaultPick(seeds)], pod: seeds };
}

/** The seed the player raises from a pod: seed `pick` of the four, or the default without one. Null for no such seed. */
export const pickFromPod = ({ seedling, pod }: PodSeed, pick?: number): Seedling | null =>
  (pick === undefined ? seedling : ((pod ?? [seedling])[pick] ?? null));
