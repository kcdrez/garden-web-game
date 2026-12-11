// The lineage line (D180, D181 item 7; the Looks slice): whom a rooted plant came from, and their nearest starter
// ancestor by the shortest path; a tie goes to the first-listed parent. A starter is a rooted plant with no parents, or
// in the first-friend slice one whose parents are all the gardener's elders: the line skips the elders (PM call 8). Pure.

import type { Mother } from './mothers';

/** A starter ancestor and how many generations up they are (1: a parent, 2: a grandparent, …). */
export type Ancestor = { index: number; generations: number };

/** Is the rooted plant at `i` where a family starts: no parents, or only elders for parents (and not an elder)? */
const isStarter = (mothers: Mother[], i: number): boolean =>
  !!mothers[i] && !mothers[i].elder && (mothers[i].parents ?? []).every((p) => mothers[p]?.elder);

/** These parents without the elders (the line never counts from them). */
const notElders = (mothers: Mother[], parents: readonly number[]): number[] => parents.filter((i) => !mothers[i]?.elder);

/** The nearest starter ancestor of a plant with these `parents` (indexes in the Meadow), or null with none. */
export function nearestStarterFrom(mothers: Mother[], parents: readonly number[]): Ancestor | null {
  let level = notElders(mothers, parents);
  const seen = new Set<number>();
  for (let generations = 1; level.length; generations++) {
    const starter = level.find((i) => isStarter(mothers, i));
    if (starter !== undefined) return { index: starter, generations };
    level.forEach((i) => seen.add(i));
    level = notElders(mothers, level.flatMap((i) => mothers[i]?.parents ?? [])).filter((i) => !seen.has(i));
  }
  return null;
}

/** The nearest starter ancestor of the rooted plant at `index`, or null when they are a starter themselves. */
export const nearestStarter = (mothers: Mother[], index: number): Ancestor | null => nearestStarterFrom(mothers, mothers[index]?.parents ?? []);
