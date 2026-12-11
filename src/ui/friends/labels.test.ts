import { describe, expect, it } from 'vitest';
import type { WellMothers } from '../../game/wellMothers';
import { plainText } from '../common/links';
import { careEffectText, perkText, personalityNote, SEEDS_LATER, seedlingPerkText, linePerkText, giftSizeText, graduateSubline, nextStageRow, nextStepText, waterBlocked, waterButtonWords, WATERING_INFO } from './labels';

describe('the Care box (P2, D50)', () => {
  it('says what watering does, before and after', () => {
    expect(careEffectText(false)).toBe('Their next gift: bigger and sweeter (more 🍯).');
    expect(careEffectText(true)).toBe('Until their gift is ripe: bigger, more 🍯.');
  });

  it('the Water button costs 6 💧 (D82) and is read with their name', () => {
    expect(waterButtonWords('Pip', null)).toEqual({ text: 'Water · 6 💧', label: 'Water Pip, costs 6 Water' });
  });

  it('a blocked button says why, in words', () => {
    expect(waterButtonWords('Pip', 'Need 6 💧')).toEqual({ text: 'Need 6 💧', label: 'Water Pip: need 6 Water' });
    expect(waterButtonWords('Pip', 'Collect their gift first').label).toBe('Water Pip: collect their gift first');
  });

  it('a blocked Water button pulses the water only when water is what it lacks (audit item 1 B)', () => {
    expect(waterBlocked(null)).toBeNull();
    expect(waterBlocked('Need 6 💧')).toEqual({ short: 'water' });
    expect(waterBlocked('Collect their gift first')).toEqual({});
  });

  it('More info never shows "pay 2, get 1"', () => {
    expect(WATERING_INFO).toBe('Watering: +1½ portions to the gift, and better odds of 🍯.');
  });
});

describe('a kept plant’s stage row (W1: Young → Grown → Rooted)', () => {
  it('says where they are and the next change, in one line', () => {
    expect(nextStageRow({ kind: 'friend', grownInMs: 5 })).toEqual({ label: '🌱 Young · Full-grown in:', ms: 5 });
    expect(nextStageRow({ kind: 'grown', readyInMs: 7 })).toEqual({ label: '🌿 Grown · To the Meadow in:', ms: 7 });
  });

  it('has no row once they’re ready (their Next step says it)', () => {
    expect(nextStageRow({ kind: 'ready' })).toBeNull();
  });
});

describe('moving to the Meadow (W1, D107, D147 item 5)', () => {
  it('says how many are awake there, or what it frees, or that they\'ll rest with no room; never "friend"', () => {
    expect(graduateSubline({ drinking: 0, total: 0, freeSeats: 3 } as WellMothers)).toBe('This plot frees up');
    expect(graduateSubline({ drinking: 5, total: 8, freeSeats: 1 } as WellMothers)).toBe('5 of 8 awake there');
    expect(graduateSubline({ drinking: 5, total: 8, freeSeats: 0 } as WellMothers)).toBe("No room to wake · They'll rest");
    expect(plainText(nextStepText('Pip'))).not.toMatch(/friend/i);
  });

  it('Next step links the Meadow (D56)', () => {
    const text = nextStepText('Pip');
    expect(text.link).toEqual({ to: 'place', place: 'mothers' });
    expect(plainText(text)).toBe('Pip can move to the 🌳 Meadow. Their gift comes with them, and this plot frees up.');
  });
});

describe('More info: the perk, where it acts (D147 item 1)', () => {
  it('says the number and that it\'s for plants from their seeds', () => {
    expect(perkText('eager')).toBe('Eager: plants from their seeds grow in 15% less time.');
    expect(perkText('generous')).toBe('Generous: plants from their seeds sell for 15% more 🪙.');
    expect(perkText('generous', false)).toBeNull(); // coins hidden (D211)
    expect(perkText('spicy')).toBeNull();
    expect(SEEDS_LATER).toBe("Their seeds come once they're in the Meadow.");
  });

  it("a seedling's perk line says what it does to its own crop (D155 item 2)", () => {
    expect(seedlingPerkText('generous')).toBe('Generous: sells for 15% more 🪙');
    expect(seedlingPerkText('eager')).toBe('Eager: grows in 15% less time');
    expect(seedlingPerkText('generous', 'Coins')).toBe('Generous: sells for 15% more Coins');
    expect(linePerkText('generous', 'Pip')).toBe('Generous, like Pip: sells for 15% more 🪙');
    expect(linePerkText('eager', 'Pip')).toBe('Eager, like Pip: grows in 15% less time');
  });
});

describe('More info (D93)', () => {
  it('gives the gift size in coins, honey or notes, never portions', () => {
    expect(giftSizeText({ coins: 192, honey: 16, notes: 16 })).toBe('Gift size: 192 🪙 or 16 🍯 or 16 📖');
  });
});

describe('personalityNote', () => {
  it('is the temper and the gifts, or the temper alone where gifts are hidden', () => {
    expect(personalityNote('generous')).toBe('Loves to share · Gifts a bit of everything');
    expect(personalityNote('generous', false)).toBe('Loves to share');
  });
});
