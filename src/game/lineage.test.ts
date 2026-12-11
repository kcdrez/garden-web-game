import { describe, expect, it } from 'vitest';
import { nearestStarter } from './lineage';
import { mother } from './testing';

// 0 1 2 starters; 3 = 0 × 1; 4 = 3 × 2; 5 = 4 × 3; 6 = 5 × 2
const mothers = [
  mother(0), mother(1), mother(2),
  mother(3, { parents: [0, 1] }), mother(4, { parents: [3, 2] }), mother(5, { parents: [4, 3] }), mother(6, { parents: [5, 4] }),
];

describe('the lineage line', () => {
  it('a starter has no starter ancestor', () => {
    expect(nearestStarter(mothers, 0)).toBeNull();
  });

  it('a child: the first-listed parent, one generation up', () => {
    expect(nearestStarter(mothers, 3)).toEqual({ index: 0, generations: 1 });
  });

  it('the shortest path wins: 4\'s second parent is a starter', () => {
    expect(nearestStarter(mothers, 4)).toEqual({ index: 2, generations: 1 });
  });

  it('three generations down: the nearest starter by the shortest path, ties to the first-listed side', () => {
    expect(nearestStarter(mothers, 5)).toEqual({ index: 2, generations: 2 }); // via 4 (listed first) → 2
    expect(nearestStarter(mothers, 6)).toEqual({ index: 2, generations: 2 }); // via 4 → 2, nearer than via 5
  });
});
