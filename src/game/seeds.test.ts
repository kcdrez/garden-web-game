import { describe, expect, it } from 'vitest';
import { PLANTS, WELL_LEVELS } from './content';
import { buySeed, canGetSeed, returnableSeeds, seedCoinsShort, seedShortfall, sellSeed, takeSeed } from './seeds';
import { newGame } from './state';
import { T0, ok, pastTutorial, rich, withSeed } from './testing';

/** A plant too big for the starting well that the shop sells from the start (so the capacity check is what refuses it). */
const tooBigBuyable = Object.values(PLANTS).find((p) => p.waterCost > WELL_LEVELS[0].capacity && p.unlock === 'start');

describe('seeds', () => {
  it('sells radish seeds for 1 coin', () => {
    expect(PLANTS.radish.seedPrice).toBe(1);
    const bought = ok(buySeed(newGame(T0), 'radish', T0));
    expect(bought.seeds.radish).toBe(1);
    expect(bought.coins).toBe(0); // a new game's 1 🪙 buys the first radish (D35)
  });

  it('buys seeds with coins', () => {
    let s = ok(buySeed(rich(pastTutorial(newGame(T0))), 'sunflower', T0));
    expect(s.seeds.sunflower).toBe(1);
    expect(buySeed({ ...s, coins: 0 }, 'sunflower', T0).ok).toBe(false);
  });

  it('returns an unplanted seed at full price', () => {
    let s = ok(buySeed(rich(pastTutorial(newGame(T0))), 'sunflower', T0));
    s = ok(sellSeed(s, 'sunflower', T0));
    expect(s.coins).toBe(1000);
    expect(s.seeds.sunflower).toBe(0);
    expect(sellSeed(s, 'sunflower', T0).ok).toBe(false);
  });
});

describe('gift seeds (the tutorial gift, D62)', () => {
  const gifted = () => ({ ...withSeed(rich(pastTutorial(newGame(T0))), 'sunflower'), giftSeeds: ['sunflower' as const] });

  it("can't be returned: nobody bought it", () => {
    expect(returnableSeeds(gifted(), 'sunflower')).toBe(0);
    expect(sellSeed(gifted(), 'sunflower', T0).ok).toBe(false);
  });

  it('a bought one beside it can; planting uses the gift first', () => {
    const two = ok(buySeed(gifted(), 'sunflower', T0));
    expect(returnableSeeds(two, 'sunflower')).toBe(1);
    const planted = takeSeed(two, 'sunflower');
    expect(planted.giftSeeds).toEqual([]);
    expect(returnableSeeds(planted, 'sunflower')).toBe(1);
  });
});

describe('capacity gate at the shop', () => {
  it.skipIf(!tooBigBuyable)("won't sell a seed the well can't hold", () => {
    const r = buySeed(rich(newGame(T0)), tooBigBuyable!.id, T0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/only holds/);
  });

  it('can get a seed you own, or one you can afford that fits the well', () => {
    const s = { ...newGame(T0), coins: 0, seeds: { ...newGame(T0).seeds, sunflower: 0 } };
    const cap = WELL_LEVELS[0].capacity;
    expect(canGetSeed(s, 'sunflower', cap)).toBe(false);
    expect(canGetSeed({ ...s, seeds: { ...s.seeds, sunflower: 1 } }, 'sunflower', cap)).toBe(true);
    expect(canGetSeed(rich(s), 'sunflower', cap)).toBe(true);
    expect(canGetSeed(rich(s), 'sunflower', PLANTS.sunflower.waterCost - 1)).toBe(false);
  });
});

describe('saving for a seed', () => {
  it('counts the coins still missing, and nothing for a seed you own', () => {
    const s = { ...newGame(T0), coins: 3 };
    expect(seedCoinsShort(s, 'carrot')).toBe(PLANTS.carrot.seedPrice - 3);
    expect(seedCoinsShort(withSeed(s, 'carrot'), 'carrot')).toBe(0);
    expect(seedCoinsShort(rich(s), 'carrot')).toBe(0);
  });
});

describe('seed shortfall (what a tap on a packet is missing)', () => {
  it('is coins first, nothing for a seed you own', () => {
    const s = { ...newGame(T0), coins: 3 };
    expect(seedShortfall(s, 'carrot', T0)).toEqual({ kind: 'coins', missing: PLANTS.carrot.seedPrice - 3 });
    expect(seedShortfall(withSeed(s, 'carrot'), 'carrot', T0)).toBeNull();
    expect(seedShortfall(rich(s), 'carrot', T0)).toBeNull();
  });

  it.skipIf(!tooBigBuyable)('says when the well is too small', () => {
    expect(seedShortfall(rich(newGame(T0)), tooBigBuyable!.id, T0)).toMatchObject({ kind: 'well', needs: tooBigBuyable!.waterCost });
  });
});
