import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CARE } from './content';
import { collectGift } from './friends';
import { giftDetails, giftLabel, giftOdds, giftStatus, oddsPercent } from './gifts';
import { collectMotherGift } from './mothers';
import { fillPetal, fillPetalBlock, petalFilled, wateringNew, wateringOpen } from './petals';
import { GIFT_MS, P, PACE, T0, ok, seq, withFriend, withMothers } from './testing';

/** Care is off for test 2 (D95); these describe it as it plays when it's on. */
beforeEach(() => { CARE.enabled = true; });
afterEach(() => { CARE.enabled = false; });

describe('watering opens with the first gift (P2, D50)', () => {
  it('is closed for the first kept plant until a gift is collected', () => {
    const { s, at } = withFriend();
    const wet = { ...s, water: { amount: 50, updatedAt: at } };
    expect(wateringOpen(wet)).toBe(false);
    expect(fillPetalBlock(wet, P, 'water', at)).toBe('Collect a gift first');
    expect(fillPetal(wet, P, 'water', at).ok).toBe(false);
  });

  it('opens (with New) when a kept plant’s gift is collected, and stays open for every later one', () => {
    const { s, at } = withFriend();
    const collected = ok(collectGift({ ...s, water: { amount: 50, updatedAt: at } }, P, at + GIFT_MS, PACE, seq(0.1)));
    expect(collected.watering).toBe('open');
    expect(wateringNew(collected)).toBe(true);
    expect(fillPetalBlock(collected, P, 'water', at + GIFT_MS)).toBeNull();
  });

  it('a rooted plant’s gift opens it too', () => {
    const s = withMothers(1);
    expect(ok(collectMotherGift(s, 0, T0 + GIFT_MS, PACE, seq(0.1))).watering).toBe('open');
  });

  it('the first watering clears the New pill; a later gift leaves it used', () => {
    const { s, at } = withFriend();
    const open = ok(collectGift({ ...s, water: { amount: 50, updatedAt: at } }, P, at + GIFT_MS, PACE, seq(0.1)));
    const watered = ok(fillPetal(open, P, 'water', at + GIFT_MS));
    expect(watered.watering).toBe('used');
    expect(wateringNew(watered)).toBe(false);
    expect(ok(collectGift(watered, P, at + 2 * GIFT_MS, PACE, seq(0.1))).watering).toBe('used');
  });
});

describe('the 💧 petal', () => {
  /** A friend whose well holds `water`, `ms` into her first gift, with watering open. */
  function friendWithWater(water: number, personality = 0, roll = 0) {
    const { s, at } = withFriend('radish', personality, roll);
    return { s: { ...s, water: { amount: water, updatedAt: at }, watering: 'open' as const }, at };
  }

  it('costs a flat 💧 6 from the well (D82) and fills for the gift on its way', () => {
    const { s, at } = friendWithWater(12);
    const after = ok(fillPetal(s, P, 'water', at + 1000));
    expect(after.water).toEqual({ amount: 6, updatedAt: at + 1000 });
    expect(petalFilled(after.plots[P]!.friend!, 'water', at + 1000)).toBe(true);
  });

  it("is refused when the well is short, already filled, or there's no friend", () => {
    const { s, at } = friendWithWater(1);
    expect(fillPetalBlock(s, P, 'water', at)).toBe('Need 6 💧');
    expect(fillPetal(s, P, 'water', at).ok).toBe(false);
    const full = ok(fillPetal({ ...s, water: { amount: 10, updatedAt: at } }, P, 'water', at));
    expect(fillPetalBlock(full, P, 'water', at)).toBe('Already filled');
    expect(fillPetal(full, P, 'water', at).ok).toBe(false);
    expect(fillPetal(s, P + 1, 'water', at).ok).toBe(false);
  });

  it('tilts Eager to honey: 50/60/10 of 120 → 42/50/8, label flips, +1½ portions (D82)', () => {
    const { s, at } = friendWithWater(10);
    const before = s.plots[P]!.friend!;
    expect(giftLabel(oddsPercent(giftOdds(before)))).toBe('Coins and honey');
    const friend = ok(fillPetal(s, P, 'water', at)).plots[P]!.friend!;
    expect(giftOdds(friend)).toEqual({ coins: 50, honey: 60, notes: 10 });
    expect(oddsPercent(giftOdds(friend))).toEqual({ coins: 42, honey: 50, notes: 8 });
    expect(giftLabel(oddsPercent(giftOdds(friend)))).toBe('Honey and coins');
    expect(giftDetails(s, friend)).toEqual({
      personality: 'eager',
      base: { coins: 50, honey: 40, notes: 10 },
      petals: [{ petal: 'water', currency: 'honey', weight: 20 }],
      percent: { coins: 42, honey: 50, notes: 8 },
      sizes: { coins: 233, honey: 19, notes: 19 },
    });
    expect(giftDetails(s, before).sizes).toEqual({ coins: 192, honey: 16, notes: 16 });
    expect(giftDetails(s, before).percent).toEqual({ coins: 50, honey: 40, notes: 10 });
  });

  it('steers the roll already drawn and grows the bundle (8.5 of 7 portions: 16 → 19.4 🍯)', () => {
    // Roll 0.45: coins on Eager (< 0.5), honey once the petal moves the line to 50/120 ≈ 0.417.
    const { s, at } = friendWithWater(10, 0, 0.45);
    const plain = giftStatus(s, s.plots[P]!.friend!, at + GIFT_MS);
    expect(plain).toEqual({ kind: 'ripe', currency: 'coins', amount: 192 });
    const filled = ok(fillPetal(s, P, 'water', at + 1000));
    expect(giftStatus(filled, filled.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'honey', amount: 19 });
    const coinsRoll = ok(fillPetal(friendWithWater(10, 0, 0.1).s, P, 'water', at));
    expect(giftStatus(coinsRoll, coinsRoll.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'coins', amount: 233 }); // 192 × 8.5 / 7
  });

  it('clears when the gift ripens: the ripe gift keeps it, the next one starts empty', () => {
    const { s, at } = friendWithWater(20, 0, 0.1);
    const filled = ok(fillPetal(s, P, 'water', at));
    const friend = filled.plots[P]!.friend!;
    expect(petalFilled(friend, 'water', at + GIFT_MS - 1)).toBe(true);
    expect(petalFilled(friend, 'water', at + GIFT_MS)).toBe(false);
    expect(fillPetalBlock(filled, P, 'water', at + GIFT_MS)).toBe('Collect their gift first');
    const collected = ok(collectGift(filled, P, at + GIFT_MS, PACE, seq(0.1)));
    expect(collected.coins).toBe(filled.coins + 233);
    const next = collected.plots[P]!.friend!;
    expect(petalFilled(next, 'water', at + GIFT_MS)).toBe(false);
    expect(giftDetails(collected, next).sizes).toEqual(giftDetails(s, s.plots[P]!.friend!).sizes);
    expect(fillPetalBlock(collected, P, 'water', at + GIFT_MS)).toBeNull();
  });
});

describe('care turned off (D95)', () => {
  /** A friend `GIFT_MS / 2` into a gift, watered while care was on; then care is turned off. */
  function wateredThenOff() {
    const { s, at } = withFriend('radish', 0, 0.1);
    const open = { ...s, water: { amount: 50, updatedAt: at }, watering: 'used' as const };
    const watered = ok(fillPetal(open, P, 'water', at + 1000));
    CARE.enabled = false;
    return { s: watered, at };
  }

  it('hides care and refuses a watering, even once a gift has opened it', () => {
    CARE.enabled = false;
    const { s, at } = withFriend();
    const open = { ...s, water: { amount: 50, updatedAt: at }, watering: 'open' as const };
    expect(wateringOpen(open)).toBe(false);
    expect(wateringNew(open)).toBe(false);
    expect(fillPetalBlock(open, P, 'water', at)).toBe('Care is off');
    expect(fillPetal(open, P, 'water', at)).toEqual({ ok: false, error: 'Care is off.' });
  });

  it('still opens watering in the save, so turning care on later finds it open', () => {
    CARE.enabled = false;
    const { s, at } = withFriend();
    expect(ok(collectGift(s, P, at + GIFT_MS, PACE, seq(0.1))).watering).toBe('open');
  });

  it('leaves the gift at its base size: 192 coins, not 233', () => {
    CARE.enabled = false;
    const { s, at } = withFriend('radish', 0, 0.1);
    expect(giftStatus(s, s.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'coins', amount: 192 });
  });

  it('a gift watered before keeps the size it earned, but can’t be watered again', () => {
    const { s, at } = wateredThenOff();
    expect(giftStatus(s, s.plots[P]!.friend!, at + GIFT_MS)).toEqual({ kind: 'ripe', currency: 'coins', amount: 233 });
    expect(fillPetal(s, P, 'water', at + 2000).ok).toBe(false);
    const next = ok(collectGift(s, P, at + GIFT_MS, PACE, seq(0.1)));
    expect(fillPetal(next, P, 'water', at + GIFT_MS).ok).toBe(false);
  });
});
