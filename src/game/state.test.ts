import { describe, expect, it } from 'vitest';
import { PLANTS, PLOT_UNLOCK_COSTS, START, WELL, WELL_LEVELS } from './content';
import {
  buySeed,
  harvest,
  newGame,
  nextPlotCost,
  plant,
  isStuck,
  plotStatus,
  sell,
  sellSeed,
  unlockPlot,
  upgradeWell,
  waterAt,
  wellStatus,
  type GameState,
  type Result,
} from './state';

const T0 = 1_000_000;
const L0 = WELL_LEVELS[0];
const L1 = WELL_LEVELS[1];
const ok = (r: Result): GameState => {
  if (!r.ok) throw new Error(r.error);
  return r.state;
};
const rich = (s: GameState): GameState => ({ ...s, coins: 1000 });

describe('starting state', () => {
  it('starts with one plot, a full well and one radish seed', () => {
    const s = newGame(T0);
    expect(s.plots).toHaveLength(START.plots);
    expect(waterAt(s, T0)).toMatchObject({ amount: L0.capacity, nextInMs: null });
    expect(s.seeds.radish).toBe(1);
  });

  it('sells radish seeds for 1 coin', () => {
    expect(PLANTS.radish.seedPrice).toBe(1);
    expect(ok(buySeed(rich(newGame(T0)), 'radish', T0)).seeds.radish).toBe(2);
  });
});

describe('planting and growing', () => {
  it('spends a seed and water, then grows over real time', () => {
    const s = ok(plant(newGame(T0), 0, 'radish', T0));
    expect(s.seeds.radish).toBe(0);
    expect(waterAt(s, T0).amount).toBe(L0.capacity - PLANTS.radish.waterCost);
    expect(plotStatus(s.plots[0], T0 + PLANTS.radish.growMs / 2)).toMatchObject({ kind: 'growing', progress: 0.5 });
    expect(plotStatus(s.plots[0], T0 + PLANTS.radish.growMs).kind).toBe('ready');
  });

  it('refuses occupied plots, missing seeds and missing water', () => {
    const s = ok(plant(newGame(T0), 0, 'radish', T0));
    expect(plant(s, 0, 'radish', T0).ok).toBe(false);
    const two = { ...s, plots: [null, null], seeds: { ...s.seeds, sunflower: 1 } };
    expect(plant(two, 1, 'carrot', T0).ok).toBe(false);
    expect(plant({ ...two, water: { amount: 0, updatedAt: T0 } }, 1, 'sunflower', T0).ok).toBe(false);
  });

  it('explains when a seed needs more water than the well can hold', () => {
    const s: GameState = { ...newGame(T0), seeds: { ...newGame(T0).seeds, carrot: 1 } };
    expect(PLANTS.carrot.waterCost).toBeGreaterThan(L0.capacity);
    const r = plant(s, 0, 'carrot', T0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/only holds/);
  });
});

describe('harvest, sell, buy', () => {
  it('harvests only when ready, into the basket', () => {
    const s = ok(plant(newGame(T0), 0, 'radish', T0));
    expect(harvest(s, 0, T0 + 1).ok).toBe(false);
    const h = ok(harvest(s, 0, T0 + PLANTS.radish.growMs));
    expect(h.plots[0]).toBeNull();
    expect(h.basket.radish).toBe(PLANTS.radish.yield);
  });

  it('sells from the basket for coins and buys seeds with coins', () => {
    let s = newGame(T0);
    s = { ...s, basket: { ...s.basket, carrot: 3 } };
    s = ok(sell(s, 'carrot', 2, T0));
    expect(s.coins).toBe(START.coins + 2 * PLANTS.carrot.sellPrice);
    expect(sell(s, 'carrot', 2, T0).ok).toBe(false);
    s = ok(buySeed(rich(s), 'sunflower', T0));
    expect(s.seeds.sunflower).toBe(1);
    expect(buySeed({ ...s, coins: 0 }, 'sunflower', T0).ok).toBe(false);
  });
});

describe('well refill', () => {
  it('refills one unit per interval up to capacity', () => {
    const s: GameState = { ...newGame(T0), water: { amount: 0, updatedAt: T0 } };
    expect(waterAt(s, T0 + L0.msPerWater - 1).amount).toBe(0);
    expect(waterAt(s, T0 + L0.msPerWater).amount).toBe(1);
    expect(waterAt(s, T0 + 100 * L0.msPerWater)).toMatchObject({ amount: L0.capacity, nextInMs: null });
  });

  it('keeps partial refill progress when water is spent', () => {
    // Start below capacity so the refill timer is running.
    const s: GameState = { ...newGame(T0), water: { amount: L0.capacity - 1, updatedAt: T0 } };
    const now = T0 + L0.msPerWater / 2;
    const after = ok(plant(s, 0, 'radish', now));
    expect(waterAt(after, now).amount).toBe(L0.capacity - 2);
    expect(waterAt(after, now + L0.msPerWater / 2).amount).toBe(L0.capacity - 1);
  });

  it('starts refilling from the moment a full well is used', () => {
    const now = T0 + 50 * L0.msPerWater;
    const after = ok(plant(newGame(T0), 0, 'radish', now));
    expect(waterAt(after, now + L0.msPerWater - 1).amount).toBe(L0.capacity - 1);
    expect(waterAt(after, now + L0.msPerWater).amount).toBe(L0.capacity);
  });
});

describe('well upgrade', () => {
  it('costs coins, takes build time, then raises capacity', () => {
    const s = ok(upgradeWell(rich(newGame(T0)), T0));
    expect(s.coins).toBe(1000 - L1.cost);
    expect(wellStatus(s, T0 + L1.buildMs - 1)).toMatchObject({ kind: 'upgrading', level: 0 });
    expect(waterAt(s, T0 + L1.buildMs - 1).capacity).toBe(L0.capacity);
    expect(wellStatus(s, T0 + L1.buildMs)).toMatchObject({ kind: 'idle', level: 1 });
    expect(waterAt(s, T0 + L1.buildMs).capacity).toBe(L1.capacity);
  });

  it('cannot run two upgrades at once or upgrade without coins', () => {
    const s = ok(upgradeWell(rich(newGame(T0)), T0));
    expect(upgradeWell(s, T0 + 1).ok).toBe(false);
    expect(upgradeWell(newGame(T0), T0).ok).toBe(false);
  });

  it(`${WELL.fillOnUpgrade ? 'fills' : 'does not fill'} the well when the upgrade finishes`, () => {
    let s = ok(plant(newGame(T0), 0, 'radish', T0));
    s = ok(upgradeWell(rich(s), T0));
    const done = waterAt(s, T0 + L1.buildMs).amount;
    expect(done).toBe(WELL.fillOnUpgrade ? L1.capacity : L0.capacity);
  });

  it('lets a seed that needed a bigger well be planted after the upgrade', () => {
    let s = rich(newGame(T0));
    s = { ...s, seeds: { ...s.seeds, carrot: 1 }, water: { amount: L1.capacity, updatedAt: T0 } };
    s = ok(upgradeWell(s, T0));
    expect(plant(s, 0, 'carrot', T0 + L1.buildMs).ok).toBe(true);
  });
});

describe('plots', () => {
  it('unlocks plots one at a time for coins', () => {
    const s = ok(unlockPlot(rich(newGame(T0)), T0));
    expect(s.plots).toHaveLength(START.plots + 1);
    expect(s.coins).toBe(1000 - PLOT_UNLOCK_COSTS[0]);
    expect(nextPlotCost(s)).toBe(PLOT_UNLOCK_COSTS[1]);
    expect(unlockPlot(newGame(T0), T0).ok).toBe(false);
  });
});

describe('seed returns and stuck detection', () => {
  it('returns an unplanted seed at full price', () => {
    let s = ok(buySeed(rich(newGame(T0)), 'sunflower', T0));
    s = ok(sellSeed(s, 'sunflower', T0));
    expect(s.coins).toBe(1000);
    expect(s.seeds.sunflower).toBe(0);
    expect(sellSeed(s, 'sunflower', T0).ok).toBe(false);
  });

  it('is not stuck at the start, or while anything grows', () => {
    expect(isStuck(newGame(T0), T0)).toBe(false);
    expect(isStuck(ok(plant(newGame(T0), 0, 'radish', T0)), T0)).toBe(false);
  });

  it('is stuck with no coins, an empty garden and only an unplantable seed', () => {
    const base = newGame(T0);
    const s: GameState = { ...base, coins: 0, seeds: { ...base.seeds, radish: 0, carrot: 1 } };
    // Returning the carrot seed must not be enough for anything plantable for this to be stuck.
    const cheapestPlantable = Math.min(
      ...Object.values(PLANTS).filter((p) => p.waterCost <= L0.capacity).map((p) => p.seedPrice),
    );
    expect(isStuck(s, T0)).toBe(PLANTS.carrot.seedPrice < cheapestPlantable && PLANTS.carrot.seedPrice < L1.cost);
  });
});

describe('capacity gate at the shop', () => {
  it("won't sell a seed the well can't hold", () => {
    const r = buySeed(rich(newGame(T0)), 'carrot', T0);
    expect(PLANTS.carrot.waterCost).toBeGreaterThan(L0.capacity);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/only holds/);
  });
});

describe('build guard', () => {
  it('refuses a plot unlock that would spend the coins needed for any seed', () => {
    const base = newGame(T0);
    const s: GameState = { ...base, coins: PLOT_UNLOCK_COSTS[0], seeds: { ...base.seeds, radish: 0 } };
    const r = unlockPlot(s, T0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/Keep enough coins/);
  });

  it('allows the same unlock when something is growing', () => {
    const base = ok(plant(newGame(T0), 0, 'radish', T0));
    expect(unlockPlot({ ...base, coins: PLOT_UNLOCK_COSTS[0] }, T0).ok).toBe(true);
  });

  it('always offers a seed that costs 1 coin and fits the starting well', () => {
    expect(Object.values(PLANTS).some((p) => p.seedPrice === 1 && p.waterCost <= L0.capacity)).toBe(true);
  });
});
