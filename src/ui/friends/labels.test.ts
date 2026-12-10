import { describe, expect, it } from 'vitest';
import type { WellMothers } from '../../game/wellMothers';
import { graduateSubline, nextStageRow, nextStepText } from './labels';

describe('a kept plant’s stage row (W1: Young → Grown → Rooted)', () => {
  it('says where they are and the next change, in one line', () => {
    expect(nextStageRow({ kind: 'friend', grownInMs: 5 })).toEqual({ label: '🌱 Young · full-grown in', ms: 5 });
    expect(nextStageRow({ kind: 'grown', readyInMs: 7 })).toEqual({ label: '🌿 Grown · to the meadow in', ms: 7 });
  });

  it('has no row once they’re ready (their Next step says it)', () => {
    expect(nextStageRow({ kind: 'ready' })).toBeNull();
  });
});

describe('putting down roots (W1)', () => {
  it('says "the meadow", never "friend"', () => {
    expect(graduateSubline(null)).toBe('to the meadow');
    expect(graduateSubline({ drinking: 5, total: 8 } as WellMothers)).toBe('to the meadow · 5 of 8 drinking');
    expect(nextStepText('Pip')).not.toMatch(/friend/i);
  });
});
