import { describe, expect, it } from 'vitest';
import { HIVE, PLANTS, PLOT_UNLOCKS, START, WELL_LEVELS, type PlantDef } from './content';
import {
  buildHive,
  buySeed,
  feedBees,
  harvest,
  hiveStatus,
  sellFlowers,
  newGame,
  plotBuildStatus,
  plant,
  isStuck,
  plotStatus,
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
/** A plant too big for the starting well, if the current numbers have one (capacity gate tests). */
const tooBig: PlantDef | undefined = Object.values(PLANTS).find((p) => p.waterCost > WELL_LEVELS[0].capacity);

describe('starting state', () => {
  it('starts with one plot, the starting water and one radish seed', () => {
    const s = newGame(T0);
    expect(s.plots).toHaveLength(START.plots);
    expect(waterAt(s, T0).amount).toBe(Math.min(START.water, L0.capacity));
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
    expect(waterAt(s, T0).amount).toBe(waterAt(newGame(T0), T0).amount - PLANTS.radish.waterCost);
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

  it.skipIf(!tooBig)('explains when a seed needs more water than the well can hold', () => {
    const s: GameState = { ...newGame(T0), seeds: { ...newGame(T0).seeds, [tooBig!.id]: 1 } };
    const r = plant(s, 0, tooBig!.id, T0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/only holds/);
  });
});

describe('harvest and buy', () => {
  it('harvests only when ready, selling straight away', () => {
    const s = ok(plant(newGame(T0), 0, 'radish', T0));
    expect(harvest(s, 0, T0 + 1).ok).toBe(false);
    const h = ok(harvest(s, 0, T0 + PLANTS.radish.growMs));
    expect(h.plots[0]).toBeNull();
    expect(h.coins).toBe(START.coins + PLANTS.radish.yield * PLANTS.radish.sellPrice);
  });

  it('buys seeds with coins', () => {
    let s = ok(buySeed(rich(newGame(T0)), 'sunflower', T0));
    expect(s.seeds.sunflower).toBe(1);
    expect(buySeed({ ...s, coins: 0 }, 'sunflower', T0).ok).toBe(false);
  });
});

describe('well refill', () => {
  it('refills one unit per interval up to capacity', () => {
    const s: GameState = { ...newGame(T0), water: { amount: 0, updatedAt: T0 } };
    expect(waterAt(s, T0 + L0.msPerWater - 1).amount).toBe(0);
    expect(waterAt(s, T0 + L0.msPerWater).amount).toBe(1);
    expect(waterAt(s, T0 + (L0.capacity + 1) * L0.msPerWater)).toMatchObject({ amount: L0.capacity, nextInMs: null });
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
    const full: GameState = { ...newGame(T0), water: { amount: L0.capacity, updatedAt: T0 } };
    const after = ok(plant(full, 0, 'radish', now));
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

  it('keeps the water you have and your refill progress when it finishes', () => {
    let s: GameState = { ...newGame(T0), water: { amount: 5, updatedAt: T0 } };
    s = ok(upgradeWell(rich(s), T0));
    const done = T0 + L1.buildMs;
    const before = Math.floor(L1.buildMs / L0.msPerWater) + 5;
    expect(waterAt(s, done).amount).toBe(before);
    // Progress toward the next unit carries over (at the new level's rate from here on).
    const progress = L1.buildMs % L0.msPerWater;
    expect(waterAt(s, done + L1.msPerWater - progress).amount).toBe(before + 1);
  });

  it.skipIf(!tooBig)('lets a seed that needed a bigger well be planted after the upgrade', () => {
    const big = tooBig!;
    const lvl = WELL_LEVELS.findIndex((l) => l.capacity >= big.waterCost);
    let s: GameState = rich(newGame(T0));
    s = { ...s, well: { level: lvl, upgradeStartedAt: null }, seeds: { ...s.seeds, [big.id]: 1 } };
    s = { ...s, water: { amount: big.waterCost, updatedAt: T0 } };
    expect(plant(s, 0, big.id, T0).ok).toBe(true);
  });
});

describe('plots', () => {
  it('builds plots one at a time for coins, over build time', () => {
    const P0 = PLOT_UNLOCKS[0];
    const s = ok(unlockPlot(rich(newGame(T0)), T0));
    expect(s.coins).toBe(1000 - P0.cost);
    expect(unlockPlot(s, T0 + 1).ok).toBe(false);
    expect(plotBuildStatus(s, T0 + P0.buildMs - 1)).toMatchObject({ kind: 'building' });
    expect(plant(ok(buySeed(s, 'radish', T0)), 1, 'radish', T0 + P0.buildMs - 1).ok).toBe(false);
    expect(plotBuildStatus(s, T0 + P0.buildMs)).toMatchObject({ kind: 'idle', next: PLOT_UNLOCKS[1] });
    expect(plant(ok(buySeed(s, 'radish', T0)), 1, 'radish', T0 + P0.buildMs).ok).toBe(true);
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

  it('is stuck with no coins, no seeds and an empty garden', () => {
    const base = newGame(T0);
    expect(isStuck({ ...base, coins: 0, seeds: { ...base.seeds, radish: 0 } }, T0)).toBe(true);
  });
});

describe('capacity gate at the shop', () => {
  it.skipIf(!tooBig)("won't sell a seed the well can't hold", () => {
    const r = buySeed(rich(newGame(T0)), tooBig!.id, T0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/only holds/);
  });
});

describe('shared build slot', () => {
  it('builds one thing at a time: the well or a plot', () => {
    const s = ok(unlockPlot(rich(newGame(T0)), T0));
    expect(upgradeWell(s, T0 + 1).ok).toBe(false);
    const w = ok(upgradeWell(rich(newGame(T0)), T0));
    expect(unlockPlot(w, T0 + 1).ok).toBe(false);
    // Free again once the build finishes.
    expect(upgradeWell(s, T0 + PLOT_UNLOCKS[0].buildMs).ok).toBe(true);
  });
});

describe('build guard', () => {
  it('refuses a plot unlock that would spend the coins needed for any seed', () => {
    const base = newGame(T0);
    const s: GameState = { ...base, coins: PLOT_UNLOCKS[0].cost, seeds: { ...base.seeds, radish: 0 } };
    const r = unlockPlot(s, T0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/Keep enough coins/);
  });

  it('allows the same unlock when something is growing', () => {
    const base = ok(plant(newGame(T0), 0, 'radish', T0));
    expect(unlockPlot({ ...base, coins: PLOT_UNLOCKS[0].cost }, T0).ok).toBe(true);
  });

  it('always offers a seed that costs 1 coin and fits the starting well', () => {
    expect(Object.values(PLANTS).some((p) => p.seedPrice === 1 && p.waterCost <= L0.capacity)).toBe(true);
  });
});

describe('flowers and the basket', () => {
  it('puts harvested flowers in the basket; veggies sell straight away', () => {
    let s = ok(buySeed(rich(newGame(T0)), 'sunflower', T0));
    s = ok(plant(s, 0, 'sunflower', T0));
    s = ok(harvest(s, 0, T0 + PLANTS.sunflower.growMs));
    expect(s.basket.sunflower).toBe(PLANTS.sunflower.yield);
    expect(s.harvested.sunflower).toBe(PLANTS.sunflower.yield);
    const sold = ok(sellFlowers(s, 'sunflower', 1, T0));
    expect(sold.coins).toBe(s.coins + PLANTS.sunflower.sellPrice);
    expect(sold.basket.sunflower).toBe(PLANTS.sunflower.yield - 1);
  });
});

describe('beehive', () => {
  const withPumpkin = (s: GameState): GameState => ({ ...s, harvested: { ...s.harvested, pumpkin: 1 } });
  const built = (): GameState => {
    const s = ok(buildHive(withPumpkin(rich(newGame(T0))), T0));
    return { ...s, basket: { ...s.basket, sunflower: 10 } };
  };
  const ready = T0 + HIVE.buildMs;

  it('unlocks after the first pumpkin, then builds with the shared builder', () => {
    expect(hiveStatus(rich(newGame(T0)), T0).kind).toBe('locked');
    expect(buildHive(rich(newGame(T0)), T0).ok).toBe(false);
    const s = ok(buildHive(withPumpkin(rich(newGame(T0))), T0));
    expect(hiveStatus(s, T0 + 1).kind).toBe('building');
    expect(upgradeWell(s, T0 + 1).ok).toBe(false);
    expect(hiveStatus(s, ready).kind).toBe('built');
  });

  it('holds a few flowers and turns them into honey one at a time', () => {
    let s = ok(feedBees(built(), 'sunflower', HIVE.capacity, ready));
    expect(feedBees(s, 'sunflower', 1, ready).ok).toBe(false); // full
    expect(hiveStatus(s, ready + HIVE.msPerFlower - 1)).toMatchObject({ kind: 'built' });
    s = ok(sellFlowers(s, 'sunflower', 1, ready + 2 * HIVE.msPerFlower)); // settles
    expect(s.honey).toBe(2 * (PLANTS.sunflower.honey ?? 0));
    expect(s.hive.queue).toHaveLength(HIVE.capacity - 2);
    // Room again for two more.
    expect(feedBees(s, 'sunflower', 2, ready + 2 * HIVE.msPerFlower).ok).toBe(true);
  });

  it('keeps progress on the current flower when more are added', () => {
    let s = ok(feedBees(built(), 'sunflower', 1, ready));
    s = ok(feedBees(s, 'sunflower', 1, ready + HIVE.msPerFlower / 2));
    s = ok(sellFlowers(s, 'sunflower', 1, ready + HIVE.msPerFlower));
    expect(s.honey).toBe(PLANTS.sunflower.honey ?? 0);
    expect(s.hive.queue).toHaveLength(1);
  });

  it('only accepts flowers', () => {
    const s = { ...built(), basket: { ...built().basket, radish: 1 } };
    expect(feedBees(s, 'radish', 1, ready).ok).toBe(false);
  });
});
