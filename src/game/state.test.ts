import { describe, expect, it } from 'vitest';
import { PLANTS, START, WELL } from './content';
import { buySeed, harvest, newGame, plant, plotStatus, sell, waterAt, type GameState, type Result } from './state';

const T0 = 1_000_000;
const ok = (r: Result): GameState => {
  if (!r.ok) throw new Error(r.error);
  return r.state;
};

describe('planting and growing', () => {
  it('spends a seed and water, then grows over real time', () => {
    const s = ok(plant(newGame(T0), 0, 'sunflower', T0));
    expect(s.seeds.sunflower).toBe(START.seeds.sunflower - 1);
    expect(waterAt(s, T0).amount).toBe(START.water - PLANTS.sunflower.waterCost);

    const half = plotStatus(s.plots[0], T0 + PLANTS.sunflower.growMs / 2);
    expect(half).toMatchObject({ kind: 'growing', progress: 0.5 });
    expect(plotStatus(s.plots[0], T0 + PLANTS.sunflower.growMs).kind).toBe('ready');
  });

  it('refuses occupied plots, missing seeds and missing water', () => {
    const s = ok(plant(newGame(T0), 0, 'sunflower', T0));
    expect(plant(s, 0, 'sunflower', T0).ok).toBe(false);
    expect(plant(s, 1, 'carrot', T0).ok).toBe(false);
    const dry = { ...s, water: { amount: 0, updatedAt: T0 } };
    expect(plant(dry, 1, 'sunflower', T0).ok).toBe(false);
  });
});

describe('harvest, sell, buy', () => {
  it('harvests only when ready, into the basket', () => {
    const s = ok(plant(newGame(T0), 0, 'sunflower', T0));
    expect(harvest(s, 0, T0 + 1).ok).toBe(false);
    const h = ok(harvest(s, 0, T0 + PLANTS.sunflower.growMs));
    expect(h.plots[0]).toBeNull();
    expect(h.basket.sunflower).toBe(PLANTS.sunflower.yield);
  });

  it('sells from the basket for coins and buys seeds with coins', () => {
    let s = newGame(T0);
    s = { ...s, basket: { ...s.basket, carrot: 3 } };
    s = ok(sell(s, 'carrot', 2));
    expect(s.coins).toBe(START.coins + 2 * PLANTS.carrot.sellPrice);
    expect(s.basket.carrot).toBe(1);
    expect(sell(s, 'carrot', 2).ok).toBe(false);

    s = ok(buySeed(s, 'carrot'));
    expect(s.seeds.carrot).toBe(1);
    expect(buySeed({ ...s, coins: 0 }, 'carrot').ok).toBe(false);
  });
});

describe('well', () => {
  it('refills one unit per interval up to capacity', () => {
    const s: GameState = { ...newGame(T0), water: { amount: 0, updatedAt: T0 } };
    expect(waterAt(s, T0 + WELL.msPerWater - 1).amount).toBe(0);
    expect(waterAt(s, T0 + WELL.msPerWater).amount).toBe(1);
    expect(waterAt(s, T0 + 100 * WELL.msPerWater)).toMatchObject({ amount: WELL.capacity, nextInMs: null });
  });

  it('keeps partial refill progress when water is spent', () => {
    const s: GameState = { ...newGame(T0), water: { amount: 2, updatedAt: T0 } };
    const now = T0 + WELL.msPerWater / 2;
    const after = ok(plant(s, 0, 'sunflower', now));
    expect(waterAt(after, now).amount).toBe(1);
    // Half an interval was already banked, so the next unit arrives half an interval later.
    expect(waterAt(after, now + WELL.msPerWater / 2).amount).toBe(2);
  });

  it('starts refilling from the moment a full well is used', () => {
    const now = T0 + 50 * WELL.msPerWater;
    const after = ok(plant(newGame(T0), 0, 'sunflower', now));
    expect(waterAt(after, now + WELL.msPerWater - 1).amount).toBe(WELL.capacity - 1);
    expect(waterAt(after, now + WELL.msPerWater).amount).toBe(WELL.capacity);
  });
});
