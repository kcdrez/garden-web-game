import { describe, expect, it } from 'vitest';
import type { Plot } from '../../game/growth';
import { headTile, newlyLearned } from './useLearnedToast';

describe('the learned toast', () => {
  it('names only kinds learned since last time, so it fires once, not per render', () => {
    expect(newlyLearned([], ['lavender'])).toEqual(['lavender']);
    expect(newlyLearned(['lavender'], ['lavender'])).toEqual([]);
    expect(newlyLearned(['lavender'], ['lavender', 'clover'])).toEqual(['clover']);
  });

  it('anchors at the plot whose head gives the learned kind, or nowhere if none does', () => {
    const head: Plot = { plant: 'sunflower', plantedAt: 0, seeding: { startedAt: 10, gives: 'lavender' } };
    const plots: (Plot | null)[] = [null, { plant: 'sunflower', plantedAt: 0 }, head];
    expect(headTile(plots, 'lavender')).toBe(2);
    expect(headTile(plots, 'clover')).toBeNull();
    expect(headTile([null, null], 'lavender')).toBeNull();
  });
});
