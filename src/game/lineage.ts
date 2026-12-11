// The lineage line (D180, D181 item 7; the Looks slice): whom a rooted plant came from, and their nearest starter
// ancestor (a rooted plant with no parents) by the shortest path; a tie goes to the first-listed parent. Pure.

import type { Mother } from './mothers';

/** A starter ancestor and how many generations up they are (1: a parent, 2: a grandparent, …). */
export type Ancestor = { index: number; generations: number };

/** The nearest starter ancestor of a plant with these `parents` (indexes in the Meadow), or null with none. */
export function nearestStarterFrom(mothers: Mother[], parents: readonly number[]): Ancestor | null {
  let level = [...parents];
  const seen = new Set<number>();
  for (let generations = 1; level.length; generations++) {
    const starter = level.find((i) => mothers[i] && !mothers[i].parents);
    if (starter !== undefined) return { index: starter, generations };
    level.forEach((i) => seen.add(i));
    level = level.flatMap((i) => mothers[i]?.parents ?? []).filter((i) => !seen.has(i));
  }
  return null;
}

/** The nearest starter ancestor of the rooted plant at `index`, or null when they are a starter themselves. */
export const nearestStarter = (mothers: Mother[], index: number): Ancestor | null => nearestStarterFrom(mothers, mothers[index]?.parents ?? []);
