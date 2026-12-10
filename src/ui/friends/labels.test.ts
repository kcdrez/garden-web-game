import { describe, expect, it } from 'vitest';
import type { WellMothers } from '../../game/wellMothers';
import { plainText } from '../common/links';
import { careEffectText, giftSizeText, graduateSubline, nextStageRow, nextStepText, waterButtonWords, WATERING_INFO } from './labels';

describe('the Care box (P2, D50)', () => {
  it('says what watering does, before and after', () => {
    expect(careEffectText(false)).toBe('Their next gift: bigger and sweeter (more 🍯).');
    expect(careEffectText(true)).toBe('Until their gift ripens: bigger, more 🍯.');
  });

  it('the Water button costs 6 💧 (D82) and is read with their name', () => {
    expect(waterButtonWords('Pip', null)).toEqual({ text: 'Water · 6 💧', label: 'Water Pip, costs 6 water' });
  });

  it('a blocked button says why, in words', () => {
    expect(waterButtonWords('Pip', 'Need 6 💧')).toEqual({ text: 'Need 6 💧', label: 'Water Pip: need 6 water' });
    expect(waterButtonWords('Pip', 'Collect their gift first').label).toBe('Water Pip: collect their gift first');
  });

  it('More info never shows "pay 2, get 1"', () => {
    expect(WATERING_INFO).toBe('Watering: +1½ portions to the gift, and better odds of 🍯.');
  });
});

describe('a kept plant’s stage row (W1: Young → Grown → Rooted)', () => {
  it('says where they are and the next change, in one line', () => {
    expect(nextStageRow({ kind: 'friend', grownInMs: 5 })).toEqual({ label: '🌱 Young · full-grown in', ms: 5 });
    expect(nextStageRow({ kind: 'grown', readyInMs: 7 })).toEqual({ label: '🌿 Grown · to the Meadow in', ms: 7 });
  });

  it('has no row once they’re ready (their Next step says it)', () => {
    expect(nextStageRow({ kind: 'ready' })).toBeNull();
  });
});

describe('putting down roots (W1)', () => {
  it('says "the meadow", never "friend"', () => {
    expect(graduateSubline(null)).toBe('To the Meadow');
    expect(graduateSubline({ drinking: 5, total: 8 } as WellMothers)).toBe('To the Meadow · 5 of 8 awake');
    expect(plainText(nextStepText('Pip'))).not.toMatch(/friend/i);
  });

  it('Next step links the Meadow (D56)', () => {
    const text = nextStepText('Pip');
    expect(text.link).toEqual({ to: 'place', place: 'mothers' });
    expect(plainText(text)).toBe("Pip can move to the 🌳 Meadow. They keep giving gifts there while they're awake, and this plot frees up.");
  });
});

describe('More info (D93)', () => {
  it('gives the gift size in coins, honey or notes, never portions', () => {
    expect(giftSizeText({ coins: 192, honey: 16, notes: 16 })).toBe('Gift size: 192 🪙, or 16 🍯, or 16 📖');
  });
});
