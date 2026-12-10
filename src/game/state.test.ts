import { describe, expect, it } from 'vitest';
import { GARDEN, PLANTS, START, WELL_LEVELS } from './content';
import { buyAndPlant } from './plots';
import { newGame } from './state';
import { P, T0, ok } from './testing';
import { waterAt } from './well';

const L0 = WELL_LEVELS[0];

describe('starting state', () => {
  it('starts with one plot, the starting water and 1 Coin for a radish, no seed in hand (D35)', () => {
    const s = newGame(T0);
    expect(s.plots).toHaveLength(GARDEN.size);
    expect(s.owned.filter(Boolean)).toHaveLength(START.plots);
    expect(s.owned[P]).toBe(true);
    expect(waterAt(s, T0).amount).toBe(Math.min(START.water, L0.capacity));
    expect(s.coins).toBe(PLANTS.radish.seedPrice);
    expect(Object.values(s.seeds).every((n) => n === 0)).toBe(true);
  });

  it('the first tap buys and plants the radish', () => {
    const s = ok(buyAndPlant(newGame(T0), P, 'radish', T0));
    expect(s.plots[P]?.plant).toBe('radish');
    expect(s.coins).toBe(0);
    expect(s.seeds.radish).toBe(0);
  });
});
