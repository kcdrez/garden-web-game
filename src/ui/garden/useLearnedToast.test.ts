import { describe, expect, it } from 'vitest';
import { newlyLearned } from './useLearnedToast';

describe('the learned toast', () => {
  it('names only kinds learned since last time, so it fires once, not per render', () => {
    expect(newlyLearned([], ['lavender'])).toEqual(['lavender']);
    expect(newlyLearned(['lavender'], ['lavender'])).toEqual([]);
    expect(newlyLearned(['lavender'], ['lavender', 'clover'])).toEqual(['clover']);
  });
});
