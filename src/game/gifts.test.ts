import { describe, expect, it } from 'vitest';
import { collectGift, letItStay } from './friends';
import { giftLabel, giftLeaning, giftSizes, giftStatus, pickCurrency } from './gifts';
import { GIFT_MS, P, PACE, ok, seq, withFriend, withReady } from './testing';

describe('gifts', () => {
  it('ripen after the paced gift time, then wait', () => {
    const { s, at } = withFriend();
    const friend = s.plots[P]!.friend!;
    expect(giftStatus(s, friend, at + GIFT_MS / 4)).toEqual({ kind: 'ripening', remainingMs: GIFT_MS * 0.75, progress: 0.25 });
    expect(giftStatus(s, friend, at + GIFT_MS).kind).toBe('ripe');
    expect(giftStatus(s, friend, at + 100 * GIFT_MS)).toEqual(giftStatus(s, friend, at + GIFT_MS));
  });

  it('one roll on her odds picks the currency for the whole bundle', () => {
    const eager = { coins: 50, honey: 40, notes: 10 };
    expect(pickCurrency(eager, 0)).toBe('coins');
    expect(pickCurrency(eager, 0.49)).toBe('coins');
    expect(pickCurrency(eager, 0.5)).toBe('honey');
    expect(pickCurrency(eager, 0.89)).toBe('honey');
    expect(pickCurrency(eager, 0.9)).toBe('notes');
    expect(pickCurrency(eager, 0.999999)).toBe('notes');
    const generous = { coins: 34, honey: 33, notes: 33 };
    expect(pickCurrency(generous, 0.33)).toBe('coins');
    expect(pickCurrency(generous, 0.34)).toBe('honey');
    expect(pickCurrency(generous, 0.67)).toBe('notes');
  });

  it('are 0.8 h of the well\'s flow, paid at 1 💧 = 1 🍯 = 1 📖 = 12 🪙 (start well: 20/hr → 16 💧)', () => {
    const contents = (personality: number, roll: number) => {
      const { s, at } = withFriend('radish', personality, roll);
      return giftStatus(s, s.plots[P]!.friend!, at + GIFT_MS);
    };
    expect(contents(0, 0.1)).toEqual({ kind: 'ripe', currency: 'coins', amount: 192 });
    expect(contents(0, 0.6)).toEqual({ kind: 'ripe', currency: 'honey', amount: 16 });
    expect(contents(0, 0.95)).toEqual({ kind: 'ripe', currency: 'notes', amount: 16 });
    expect(contents(0.5, 0.95)).toEqual({ kind: 'ripe', currency: 'notes', amount: 16 });
  });

  it('show their size in each currency, as a gift would pay it (D93): 192 🪙, or 16 🍯, or 16 📖', () => {
    const { s } = withFriend('radish', 0, 0.6);
    expect(giftSizes(s, s.plots[P]!.friend!.gift)).toEqual({ coins: 192, honey: 16, notes: 16 });
    const watered = { ...s, research: { done: ['water1' as const], current: null } };
    expect(giftSizes(watered, s.plots[P]!.friend!.gift).honey).toBe(19);
  });

  it('are the same size for every kind', () => {
    const radish = withFriend('radish', 0, 0.6);
    const pumpkin = withFriend('pumpkin', 0, 0.6);
    expect(giftStatus(pumpkin.s, pumpkin.s.plots[P]!.friend!, pumpkin.at + GIFT_MS))
      .toEqual(giftStatus(radish.s, radish.s.plots[P]!.friend!, radish.at + GIFT_MS));
  });

  it('grow with the well: 💧 Water 1 (+12 every 30m = 24/hr) → 19 🍯', () => {
    const { s, at } = withFriend('radish', 0, 0.6);
    const watered = { ...s, research: { done: ['water1' as const], current: null } };
    expect(giftStatus(watered, s.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'honey', amount: 19 });
  });

  it("don't change with the dev pace (the size never reads the gift's time)", () => {
    const { s, readyAt } = withReady();
    const fast = { ...PACE, gifts: 72_000 }; // a 600 ms gift
    const after = ok(letItStay(s, P, readyAt, fast, seq(0, 0, 0.6)));
    expect(giftStatus(after, after.plots[P]!.friend!, readyAt + 600)).toEqual({ kind: 'ripe', currency: 'honey', amount: 16 });
  });

  it('collect into your currencies and start the next gift', () => {
    const { s, at } = withFriend('radish', 0, 0.6); // honey
    const t = at + 5 * GIFT_MS; // she waited
    const after = ok(collectGift(s, P, t, PACE, seq(0.95)));
    expect(after.honey).toBe(s.honey + 16);
    expect(after.coins).toBe(s.coins);
    expect(after.plots[P]!.friend!.gift).toEqual({ startedAt: t, ms: GIFT_MS, roll: 0.95 });
    expect(after.plots[P]!.friend!.name).toBe(s.plots[P]!.friend!.name);
    // The next one is notes.
    const next = ok(collectGift(after, P, t + GIFT_MS, PACE));
    expect(next.notes).toBe(after.notes + 16);
  });

  it("can't be collected while ripening, or where there's no friend", () => {
    const { s, at } = withFriend();
    expect(collectGift(s, P, at + GIFT_MS - 1, PACE).ok).toBe(false);
    expect(collectGift(s, P + 1, at + GIFT_MS, PACE).ok).toBe(false);
  });

});

describe('gift leaning (D113, the chip icons)', () => {
  const lean = (coins: number, honey: number, notes: number) => giftLeaning({ coins, honey, notes });

  it('one at 60% or more, two when the third is 15% or less, else three; high to low, ties 🪙 🍯 📖', () => {
    expect(lean(50, 40, 10)).toEqual(['coins', 'honey']); // Eager
    expect(lean(34, 33, 33)).toEqual(['coins', 'honey', 'notes']); // Generous
    expect(lean(28, 44, 28)).toEqual(['honey', 'coins', 'notes']);
    expect(lean(15, 70, 15)).toEqual(['honey']);
    expect(lean(60, 25, 15)).toEqual(['coins']);
    expect(lean(45, 40, 15)).toEqual(['coins', 'honey']);
    expect(lean(40, 40, 20)).toEqual(['coins', 'honey', 'notes']);
  });
});

describe('gift label', () => {
  const label = (coins: number, honey: number, notes: number) => giftLabel({ coins, honey, notes });

  it('reads the personalities as the design does (short forms, D50 mocks)', () => {
    expect(label(50, 40, 10)).toBe('Coins and Honey'); // Eager
    expect(label(42, 50, 8)).toBe('Honey and Coins'); // Eager, watered
    expect(label(34, 33, 33)).toBe('Mixed'); // Generous
    expect(label(28, 44, 28)).toBe('Mixed, more Honey'); // Generous, watered
    expect(label(70, 20, 10)).toBe('Mostly Coins');
    expect(label(15, 70, 15)).toBe('Mostly Honey');
    expect(label(10, 10, 80)).toBe('Mostly Notes');
    expect(label(30, 30, 40)).toBe('Mixed');
  });

  it('takes the first rule that fits, at the thresholds', () => {
    expect(label(60, 30, 10)).toBe('Mostly Coins'); // 1. A ≥ 60 beats 2.
    expect(label(59, 26, 15)).toBe('Coins and Honey'); // 2. C ≤ 15
    expect(label(50, 34, 16)).toBe('Mixed, more Coins'); // 4.
    expect(label(40, 31, 29)).toBe('Mixed'); // 3. A − C ≤ 12 (11)
    expect(label(38, 33, 26)).toBe('Mixed'); // A − C = 12, at the threshold
    expect(label(39, 33, 26)).toBe('Mixed, more Coins'); // A − C = 13, A − B = 6
    expect(label(41, 34, 25)).toBe('Mixed, more Coins'); // A − C = 16, A − B = 7
    expect(label(41, 36, 23)).toBe('Mixed'); // A − B = 5: the top two are even, so plain Mixed
    expect(label(20, 44, 36)).toBe('Mixed, more Honey'); // A − B = 8
  });

  it('breaks ties in the order coins, honey, notes', () => {
    expect(label(45, 45, 10)).toBe('Coins and Honey');
    expect(label(10, 45, 45)).toBe('Honey and Notes');
    expect(label(42, 16, 42)).toBe('Mixed');
  });
});
