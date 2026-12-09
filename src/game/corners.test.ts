import { describe, expect, it } from 'vitest';
import { GARDEN } from './content';
import { CORNERS, cornerTiles } from './corners';

describe('corners', () => {
  // Corner 6 touches plots 0, 1, 4 and 5 (the starting plot).
  const C = 6;

  it('has corners that touch 4, 2 or 1 plots', () => {
    expect(cornerTiles(C).sort()).toEqual([0, 1, 4, 5]);
    expect(cornerTiles(0)).toEqual([0]);
    expect(cornerTiles(1)).toHaveLength(2);
    expect(Array.from({ length: CORNERS }, (_, c) => cornerTiles(c).length).reduce((a, b) => a + b)).toBe(GARDEN.size * 4);
  });
});
