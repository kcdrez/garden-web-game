import { describe, expect, it } from 'vitest';
import { GARDEN, START, WELL_LEVELS } from './content';
import { newGame } from './state';
import { P, T0 } from './testing';
import { waterAt } from './well';

const L0 = WELL_LEVELS[0];

describe('starting state', () => {
  it('starts with one plot, the starting water and one radish seed', () => {
    const s = newGame(T0);
    expect(s.plots).toHaveLength(GARDEN.size);
    expect(s.owned.filter(Boolean)).toHaveLength(START.plots);
    expect(s.owned[P]).toBe(true);
    expect(waterAt(s, T0).amount).toBe(Math.min(START.water, L0.capacity));
    expect(s.seeds.radish).toBe(1);
  });
});
