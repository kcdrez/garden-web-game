import { describe, expect, it } from 'vitest';
import { giftIcons, giftWhenText } from './labels';

describe("the ripening chip's icons (D113)", () => {
  it('Eager 🪙 🍯, Generous 🪙 🍯 📖', () => {
    expect(giftIcons({ coins: 50, honey: 40, notes: 10 })).toBe('🪙 🍯');
    expect(giftIcons({ coins: 34, honey: 33, notes: 33 })).toBe('🪙 🍯 📖');
  });
});

describe('the gift box beside a ripening chip', () => {
  const ripening = { kind: 'ripening' as const, remainingMs: 70 * 60_000, progress: 0.5 };

  it('says when it ripens', () => {
    expect(giftWhenText(ripening)).toBe('Ripe in 1h 10m');
  });

  it('says why it waits, in the state words (D89)', () => {
    expect(giftWhenText(ripening, 'napping')).toBe('Paused · Napping');
    expect(giftWhenText(ripening, 'resting')).toBe('Paused · Resting');
    expect(giftWhenText(ripening, 'pairing')).toBe('Paused · Pollinating');
  });
});
