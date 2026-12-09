import { describe, expect, it } from 'vitest';
import { PLANTS } from './content';
import { seedComesBack, type Plot } from './growth';
import { T0 } from './testing';

const MS = PLANTS.radish.growMs;
const radish: Plot = { plant: 'radish', plantedAt: T0 };

describe('seedComesBack', () => {
  it('gives the seed back while it is still growing and never picked', () => {
    expect(seedComesBack(radish, T0 + MS - 1)).toBe(true);
  });

  it('keeps the seed once it is ready or has been picked', () => {
    expect(seedComesBack(radish, T0 + MS)).toBe(false);
    expect(seedComesBack({ ...radish, picks: 1 }, T0 + 1)).toBe(false);
  });

  it('counts basil help towards ready', () => {
    expect(seedComesBack(radish, T0 + MS / 2, { from: T0, factor: 2 })).toBe(false);
  });
});
