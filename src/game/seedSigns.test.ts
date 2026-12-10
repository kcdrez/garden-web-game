import { describe, expect, it } from 'vitest';
import { hasSign, nextRelative } from './seedSigns';
import { newGame, type GameState } from './state';
import { T0 } from './testing';

const seen = (...ids: GameState['seedsSeen']): GameState => ({ ...newGame(T0), seedsSeen: ids });

describe('the More … sign (D164)', () => {
  it('ends the Veggies, Flowers and Fruits tabs, not Herbs', () => {
    expect(['veggie', 'flower', 'fruit', 'herb'].map((k) => hasSign(k as never))).toEqual([true, true, true, false]);
  });

  it('names lavender once a sunflower is in your seeds, even before Soil 2 (D163)', () => {
    expect(nextRelative(seen('radish'), 'flower')).toBeNull();
    expect(nextRelative(seen('radish', 'sunflower'), 'flower')).toBe('lavender');
    expect(nextRelative(seen('sunflower'), 'veggie')).toBeNull();
  });

  it('one at a time: lavender before clover; clover once lavender is learned and you have peas; then none', () => {
    expect(nextRelative(seen('sunflower', 'peas'), 'flower')).toBe('lavender');
    const lavender = { ...seen('sunflower', 'peas', 'lavender'), relatives: ['lavender'] } as GameState;
    expect(nextRelative(lavender, 'flower')).toBe('clover');
    expect(nextRelative({ ...lavender, seedsSeen: ['sunflower', 'lavender'] }, 'flower')).toBeNull();
    const both = { ...seen('sunflower', 'peas', 'lavender', 'clover'), relatives: ['lavender', 'clover'] } as GameState;
    expect(nextRelative(both, 'flower')).toBeNull();
  });

  it('a kind learned another way (an old save, D131) is never named', () => {
    expect(nextRelative(seen('sunflower', 'lavender'), 'flower')).toBeNull();
  });
});
