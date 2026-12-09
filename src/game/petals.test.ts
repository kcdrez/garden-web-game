import { describe, expect, it } from 'vitest';
import { collectGift } from './friends';
import { giftDetails, giftLabel, giftOdds, giftStatus, oddsPercent } from './gifts';
import { fillPetal, fillPetalBlock, petalFilled } from './petals';
import { GIFT_MS, P, PACE, ok, seq, withFriend } from './testing';

describe('the 💧 petal', () => {
  /** A friend whose well holds `water`, `ms` into her first gift. */
  function friendWithWater(water: number, personality = 0, roll = 0) {
    const { s, at } = withFriend('radish', personality, roll);
    return { s: { ...s, water: { amount: water, updatedAt: at } }, at };
  }

  it('costs 💧 5 from the well and fills for the gift on its way', () => {
    const { s, at } = friendWithWater(12);
    const after = ok(fillPetal(s, P, 'water', at + 1000));
    expect(after.water).toEqual({ amount: 7, updatedAt: at + 1000 });
    expect(petalFilled(after.plots[P]!.friend!, 'water', at + 1000)).toBe(true);
  });

  it("is refused when the well is short, already filled, or there's no friend", () => {
    const { s, at } = friendWithWater(4);
    expect(fillPetalBlock(s, P, 'water', at)).toBe('Need 5 💧');
    expect(fillPetal(s, P, 'water', at).ok).toBe(false);
    const full = ok(fillPetal({ ...s, water: { amount: 10, updatedAt: at } }, P, 'water', at));
    expect(fillPetalBlock(full, P, 'water', at)).toBe('Already filled');
    expect(fillPetal(full, P, 'water', at).ok).toBe(false);
    expect(fillPetal(s, P + 1, 'water', at).ok).toBe(false);
  });

  it('tilts Eager to honey: 50/60/10 of 120 → 42/50/8, label flips, +1 portion', () => {
    const { s, at } = friendWithWater(10);
    const before = s.plots[P]!.friend!;
    expect(giftLabel(oddsPercent(giftOdds(before)))).toBe('coins and honey');
    const friend = ok(fillPetal(s, P, 'water', at)).plots[P]!.friend!;
    expect(giftOdds(friend)).toEqual({ coins: 50, honey: 60, notes: 10 });
    expect(oddsPercent(giftOdds(friend))).toEqual({ coins: 42, honey: 50, notes: 8 });
    expect(giftLabel(oddsPercent(giftOdds(friend)))).toBe('honey and coins');
    expect(giftDetails(friend)).toEqual({
      personality: 'eager',
      base: { coins: 50, honey: 40, notes: 10 },
      petals: [{ petal: 'water', currency: 'honey', weight: 20, portions: 1 }],
      percent: { coins: 42, honey: 50, notes: 8 },
      portions: { base: 6, total: 7 },
    });
    expect(giftDetails(before).portions).toEqual({ base: 6, total: 6 });
    expect(giftDetails(before).percent).toEqual({ coins: 50, honey: 40, notes: 10 });
  });

  it('steers the roll already drawn and grows the bundle (radish: 7 × 2.4 = 16.8 🪙)', () => {
    // Roll 0.45: coins on Eager (< 0.5), honey once the petal moves the line to 50/120 ≈ 0.417.
    const { s, at } = friendWithWater(10, 0, 0.45);
    const plain = giftStatus(s.plots[P]!, s.plots[P]!.friend!, at + GIFT_MS);
    expect(plain).toEqual({ kind: 'ripe', currency: 'coins', amount: 14 });
    const filled = ok(fillPetal(s, P, 'water', at + 1000));
    expect(giftStatus(filled.plots[P]!, filled.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'honey', amount: 3 }); // 16.8 ÷ 5
    const coinsRoll = ok(fillPetal(friendWithWater(10, 0, 0.1).s, P, 'water', at));
    expect(giftStatus(coinsRoll.plots[P]!, coinsRoll.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'coins', amount: 17 });
  });

  it('clears when the gift ripens: the ripe gift keeps it, the next one starts empty', () => {
    const { s, at } = friendWithWater(20, 0, 0.1);
    const filled = ok(fillPetal(s, P, 'water', at));
    const friend = filled.plots[P]!.friend!;
    expect(petalFilled(friend, 'water', at + GIFT_MS - 1)).toBe(true);
    expect(petalFilled(friend, 'water', at + GIFT_MS)).toBe(false);
    expect(fillPetalBlock(filled, P, 'water', at + GIFT_MS)).toBe('Collect her gift first');
    const collected = ok(collectGift(filled, P, at + GIFT_MS, PACE, seq(0.1)));
    expect(collected.coins).toBe(filled.coins + 17);
    const next = collected.plots[P]!.friend!;
    expect(petalFilled(next, 'water', at + GIFT_MS)).toBe(false);
    expect(giftDetails(next).portions.total).toBe(6);
    expect(fillPetalBlock(collected, P, 'water', at + GIFT_MS)).toBeNull();
  });
});
