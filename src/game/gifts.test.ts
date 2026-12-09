import { describe, expect, it } from 'vitest';
import { collectGift, letItStay } from './friends';
import { giftLabel, giftStatus, pickCurrency } from './gifts';
import { GIFT_MS, P, PACE, ok, seq, withFriend, withReady } from './testing';

describe('gifts', () => {
  it('ripen after the paced gift time, then wait', () => {
    const { s, at } = withFriend();
    const friend = s.plots[P]!.friend!;
    expect(giftStatus(s.plots[P]!, friend, at + GIFT_MS / 4)).toEqual({ kind: 'ripening', remainingMs: GIFT_MS * 0.75, progress: 0.25 });
    expect(giftStatus(s.plots[P]!, friend, at + GIFT_MS).kind).toBe('ripe');
    expect(giftStatus(s.plots[P]!, friend, at + 100 * GIFT_MS)).toEqual(giftStatus(s.plots[P]!, friend, at + GIFT_MS));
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

  it('are 6 portions of 0.1× her plot\'s crop earnings, converted at D27 rates (radish)', () => {
    // 1 min gift ÷ 10 s radish × 4 🪙 × 0.1 = 2.4 🪙 a portion; × 6 = 14.4.
    const contents = (personality: number, roll: number) => {
      const { s, at } = withFriend('radish', personality, roll);
      return giftStatus(s.plots[P]!, s.plots[P]!.friend!, at + GIFT_MS);
    };
    expect(contents(0, 0.1)).toEqual({ kind: 'ripe', currency: 'coins', amount: 14 });
    expect(contents(0, 0.6)).toEqual({ kind: 'ripe', currency: 'honey', amount: 3 }); // 14.4 ÷ 5
    expect(contents(0, 0.95)).toEqual({ kind: 'ripe', currency: 'notes', amount: 4 }); // 14.4 ÷ 4
    expect(contents(0.5, 0.95)).toEqual({ kind: 'ripe', currency: 'notes', amount: 4 });
  });

  it('size by her own kind (pumpkin: 1 min ÷ 5 min × 95 🪙 × 0.1 × 6 = 11.4)', () => {
    const { s, at } = withFriend('pumpkin', 0, 0.1);
    expect(giftStatus(s.plots[P]!, s.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'coins', amount: 11 });
  });

  it('are at least 1', () => {
    const { s, readyAt } = withReady();
    const fast = { ...PACE, gifts: 72_000 }; // a 600 ms gift: 0.144 🪙 of radish
    const after = ok(letItStay(s, P, readyAt, fast, seq(0, 0, 0.6)));
    expect(giftStatus(after.plots[P]!, after.plots[P]!.friend!, readyAt + 600)).toEqual({ kind: 'ripe', currency: 'honey', amount: 1 });
  });

  it('collect into your currencies and start the next gift', () => {
    const { s, at } = withFriend('radish', 0, 0.6); // honey
    const t = at + 5 * GIFT_MS; // she waited
    const after = ok(collectGift(s, P, t, PACE, seq(0.95)));
    expect(after.honey).toBe(s.honey + 3);
    expect(after.coins).toBe(s.coins);
    expect(after.plots[P]!.friend!.gift).toEqual({ startedAt: t, ms: GIFT_MS, roll: 0.95 });
    expect(after.plots[P]!.friend!.name).toBe(s.plots[P]!.friend!.name);
    // The next one is notes.
    const next = ok(collectGift(after, P, t + GIFT_MS, PACE));
    expect(next.notes).toBe(after.notes + 4);
  });

  it("can't be collected while ripening, or where there's no friend", () => {
    const { s, at } = withFriend();
    expect(collectGift(s, P, at + GIFT_MS - 1, PACE).ok).toBe(false);
    expect(collectGift(s, P + 1, at + GIFT_MS, PACE).ok).toBe(false);
  });

});

describe('gift label', () => {
  const label = (coins: number, honey: number, notes: number) => giftLabel({ coins, honey, notes });

  it('reads the personalities as the design does', () => {
    expect(label(50, 40, 10)).toBe('coins and honey'); // Eager
    expect(label(34, 33, 33)).toBe('a bit of everything'); // Generous
    expect(label(70, 20, 10)).toBe('mostly coins');
    expect(label(15, 70, 15)).toBe('mostly honey');
    expect(label(10, 10, 80)).toBe('mostly notes');
    expect(label(30, 30, 40)).toBe('a bit of everything');
  });

  it('takes the first rule that fits, at the thresholds', () => {
    expect(label(60, 30, 10)).toBe('mostly coins'); // 1. A ≥ 60 beats 2.
    expect(label(59, 26, 15)).toBe('coins and honey'); // 2. C ≤ 15
    expect(label(50, 34, 16)).toBe('a bit of everything, extra coins'); // 4.
    expect(label(40, 31, 29)).toBe('a bit of everything'); // 3. A − C ≤ 15 (11)
    expect(label(41, 34, 25)).toBe('a bit of everything, extra coins'); // A − C = 16, A − B = 7
    expect(label(41, 36, 23)).toBe('a bit of everything, extra coins and honey'); // A − B = 5
    expect(label(20, 44, 36)).toBe('a bit of everything, extra honey'); // A − B = 8
  });

  it('breaks ties in the order coins, honey, notes', () => {
    expect(label(45, 45, 10)).toBe('coins and honey');
    expect(label(10, 45, 45)).toBe('honey and notes');
    expect(label(42, 16, 42)).toBe('a bit of everything, extra coins and notes');
  });
});
