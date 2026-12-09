import { describe, expect, it } from 'vitest';
import { GARDEN, HIVE, PLANTS, POT, PLOT_UNLOCKS, START, WELL_LEVELS } from './content';
import {
  buildHive, buyAndPlant, placePot, plantHerb, removeHerb, notesValue, harvest, hiveStatus, settle, newGame,
  plotBuildStatus, plant, isStuck, removePlant, unlockPlot, type GameState,
} from './state';
import { P, T0, herbal, ok, rich, ripe, toBees, tooBig } from './testing';
import { plotStatus } from './growth';
import { upgradeWell, waterAt } from './well';
import { buySeed } from './seeds';

const SUN_MS = PLANTS.sunflower.hiveMs!;
const LAV_MS = PLANTS.lavender.hiveMs!;
const L0 = WELL_LEVELS[0];

describe('starting state', () => {
  it('starts with one plot, the starting water and one radish seed', () => {
    const s = newGame(T0);
    expect(s.plots).toHaveLength(GARDEN.size);
    expect(s.owned.filter(Boolean)).toHaveLength(START.plots);
    expect(s.owned[P]).toBe(true);
    expect(waterAt(s, T0).amount).toBe(Math.min(START.water, L0.capacity));
    expect(s.seeds.radish).toBe(1);
  });

});

describe('planting and growing', () => {
  it('spends a seed and water, then grows over real time', () => {
    const s = ok(plant(newGame(T0), P, 'radish', T0));
    expect(s.seeds.radish).toBe(0);
    expect(waterAt(s, T0).amount).toBe(waterAt(newGame(T0), T0).amount - PLANTS.radish.waterCost);
    expect(plotStatus(s.plots[P], T0 + PLANTS.radish.growMs / 2)).toMatchObject({ kind: 'growing', progress: 0.5 });
    expect(plotStatus(s.plots[P], T0 + PLANTS.radish.growMs).kind).toBe('ready');
  });

  it('refuses occupied plots, missing seeds and missing water', () => {
    const s = ok(plant(newGame(T0), P, 'radish', T0));
    expect(plant(s, P, 'radish', T0).ok).toBe(false);
    const two = { ...s, owned: s.owned.map((o, i) => o || i === 0), seeds: { ...s.seeds, sunflower: 1 } };
    expect(plant(two, 0, 'carrot', T0).ok).toBe(false);
    expect(plant({ ...two, water: { amount: 0, updatedAt: T0 } }, 0, 'sunflower', T0).ok).toBe(false);
  });

  it.skipIf(!tooBig)('explains when a seed needs more water than the well can hold', () => {
    const s: GameState = { ...newGame(T0), seeds: { ...newGame(T0).seeds, [tooBig!.id]: 1 } };
    const r = plant(s, P, tooBig!.id, T0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/only holds/);
  });
});

describe('harvest and buy', () => {
  it('harvests only when ready, selling straight away', () => {
    const s = ok(plant(newGame(T0), P, 'radish', T0));
    expect(harvest(s, P, T0 + 1).ok).toBe(false);
    const h = ok(harvest(s, P, T0 + PLANTS.radish.growMs));
    expect(h.plots[P]).toBeNull();
    expect(h.coins).toBe(START.coins + PLANTS.radish.sellPrice);
  });

});

describe('buy and plant', () => {
  it('uses a seed you own, else buys one, and buys nothing if it cannot plant', () => {
    const s0 = newGame(T0);
    const owned = ok(buyAndPlant(s0, P, 'radish', T0));
    expect(owned.seeds.radish).toBe(0);
    expect(owned.coins).toBe(s0.coins);
    const rich0 = { ...rich(s0), seeds: { ...s0.seeds, radish: 0 } };
    const bought = ok(buyAndPlant(rich0, P, 'carrot', T0));
    expect(bought.coins).toBe(1000 - PLANTS.carrot.seedPrice);
    expect(bought.plots[P]?.plant).toBe('carrot');
    const dry: GameState = { ...rich0, water: { amount: 0, updatedAt: T0 } };
    const r = buyAndPlant(dry, P, 'carrot', T0);
    expect(r.ok).toBe(false);
    expect(buyAndPlant({ ...s0, coins: 0, seeds: { ...s0.seeds, radish: 0 } }, P, 'carrot', T0).ok).toBe(false);
  });
});

describe('plots', () => {
  it('builds plots one at a time for coins, over build time', () => {
    const P0 = PLOT_UNLOCKS[0];
    const s = ok(unlockPlot(rich(newGame(T0)), T0));
    expect(s.coins).toBe(1000 - P0.cost);
    expect(unlockPlot(s, T0 + 1).ok).toBe(false);
    expect(plotBuildStatus(s, T0 + P0.buildMs - 1)).toMatchObject({ kind: 'building' });
    expect(plant(ok(buySeed(s, 'radish', T0)), 0, 'radish', T0 + P0.buildMs - 1).ok).toBe(false);
    expect(plotBuildStatus(s, T0 + P0.buildMs)).toMatchObject({ kind: 'idle', next: PLOT_UNLOCKS[1] });
    expect(plant(ok(buySeed(s, 'radish', T0)), 0, 'radish', T0 + P0.buildMs).ok).toBe(true);
    expect(unlockPlot(newGame(T0), T0).ok).toBe(false);
  });

  it('unlocks any tile you pick, at the price for how many you own', () => {
    const s = ok(unlockPlot(rich(newGame(T0)), T0, 8));
    expect(s.coins).toBe(rich(newGame(T0)).coins - PLOT_UNLOCKS[0].cost);
    expect(plant(ok(buySeed(s, 'radish', T0)), 8, 'radish', T0 + PLOT_UNLOCKS[0].buildMs).ok).toBe(true);
    expect(unlockPlot(rich(newGame(T0)), T0, P).ok).toBe(false); // already yours
  });

  it('fences plots 7–12 until Soil 2', () => {
    const s0: GameState = { ...rich(newGame(T0)), owned: Array.from({ length: GARDEN.size }, (_, i) => GARDEN.areaOf(i) === 0) };
    expect(unlockPlot(s0, T0).ok).toBe(false);
    expect(unlockPlot(rich(newGame(T0)), T0, 3).ok).toBe(false); // fenced, even with plots left in the open area
    const s1: GameState = { ...s0, research: { done: ['bees1', 'bees2', 'soil2'], current: null } };
    expect(unlockPlot(s1, T0).ok).toBe(true);
  });
});

describe('seed returns and stuck detection', () => {
  it('is not stuck at the start, or while anything grows', () => {
    expect(isStuck(newGame(T0), T0)).toBe(false);
    expect(isStuck(ok(plant(newGame(T0), P, 'radish', T0)), T0)).toBe(false);
  });

  it('is stuck with no coins, no seeds and an empty garden', () => {
    const base = newGame(T0);
    expect(isStuck({ ...base, coins: 0, seeds: { ...base.seeds, radish: 0 } }, T0)).toBe(true);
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
    const base = ok(plant(newGame(T0), P, 'radish', T0));
    expect(unlockPlot({ ...base, coins: PLOT_UNLOCKS[0].cost }, T0).ok).toBe(true);
  });

  it('always offers a seed that costs 1 coin and fits the starting well', () => {
    expect(Object.values(PLANTS).some((p) => p.seedPrice === 1 && p.waterCost <= L0.capacity)).toBe(true);
  });
});

describe('harvest: sell or give to the bees', () => {
  it('sells anything for coins', () => {
    for (const id of ['sunflower', 'carrot'] as const) {
      const s = ok(harvest(ripe(newGame(T0), T0, id), P, T0));
      expect(s.coins).toBe(newGame(T0).coins + PLANTS[id].sellPrice);
      expect(s.harvested[id]).toBe(1);
      expect(s.plots[P]).toBeNull();
    }
  });

  it('needs a hive, and only flowers go to the bees', () => {
    expect(harvest(ripe(newGame(T0), T0), P, T0, 'bees').ok).toBe(false);
    const hived: GameState = { ...newGame(T0), hive: { built: true, buildStartedAt: null, queue: [], since: T0 } };
    expect(harvest(ripe(hived, T0, 'carrot'), P, T0, 'bees').ok).toBe(false);
    expect(harvest(ripe(hived, T0), P, T0, 'bees').ok).toBe(true);
  });
});

describe('fruit plants', () => {
  const F = PLANTS.strawberry;
  const planted = (): GameState => ok(buyAndPlant({ ...rich(newGame(T0)), water: { amount: 100, updatedAt: T0 } }, P, 'strawberry', T0));

  it('fruits after its first wait, stays after picking, and fruits again with no seed or water', () => {
    let s = planted();
    expect(plotStatus(s.plots[P], T0 + F.growMs - 1).kind).toBe('growing');
    s = ok(harvest(s, P, T0 + F.growMs));
    expect(s.coins).toBe(1000 - F.seedPrice + F.sellPrice);
    expect(s.plots[P]).toMatchObject({ plant: 'strawberry', picks: 1 });
    const water = waterAt(s, T0 + F.growMs).amount;
    const t2 = T0 + F.growMs + F.regrowMs!;
    expect(plotStatus(s.plots[P], t2 - 1).kind).toBe('growing');
    s = ok(harvest(s, P, t2));
    expect(s.coins).toBe(1000 - F.seedPrice + 2 * F.sellPrice);
    expect(waterAt(s, t2).amount).toBeGreaterThanOrEqual(water); // picking costs no water
  });

  it('waits with one fruit ready (no pile-up while you are away)', () => {
    const s = planted();
    const late = T0 + F.growMs + 10 * F.regrowMs!;
    const after = ok(harvest(s, P, late));
    expect(after.coins).toBe(1000 - F.seedPrice + F.sellPrice);
    expect(plotStatus(after.plots[P], late + 1).kind).toBe('growing');
  });

  it('can be dug up to free the plot, but not if that leaves you stuck', () => {
    const picked = ok(harvest(planted(), P, T0 + F.growMs));
    const freed = ok(removePlant(picked, P, T0 + F.growMs + 1));
    expect(freed.plots[P]).toBeNull();
    expect(freed.seeds[F.id]).toBe(picked.seeds[F.id]); // picked already: nothing back
    const broke: GameState = { ...picked, coins: 0, seeds: { ...picked.seeds, radish: 0 } };
    expect(removePlant(broke, P, T0 + F.growMs + 1).ok).toBe(false);
  });
});

describe('digging up a growing plant (cancel)', () => {
  it('gives the seed back but not the water', () => {
    const s = ok(plant(newGame(T0), P, 'radish', T0));
    const after = ok(removePlant(s, P, T0 + 1));
    expect(after.plots[P]).toBeNull();
    expect(after.seeds.radish).toBe(s.seeds.radish + 1);
    expect(waterAt(after, T0 + 1)).toEqual(waterAt(s, T0 + 1));
  });

  it("won't dig up a ready crop (harvest it instead)", () => {
    const s = ok(plant(newGame(T0), P, 'radish', T0));
    expect(removePlant(s, P, T0 + PLANTS.radish.growMs).ok).toBe(false);
  });
});

describe('beehive', () => {
  const withPumpkin = (s: GameState): GameState => ({ ...s, harvested: { ...s.harvested, pumpkin: 1 } });
  const built = (): GameState => ok(buildHive(withPumpkin(rich(newGame(T0))), T0));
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
    let s = ok(toBees(built(), HIVE.capacity, ready));
    expect(toBees(s, 1, ready).ok).toBe(false); // full
    s = settle(s, ready + 2 * SUN_MS);
    expect(s.honey).toBe(2 * (PLANTS.sunflower.honey ?? 0));
    expect(s.hive.queue).toHaveLength(HIVE.capacity - 2);
    // Room again for two more.
    expect(toBees(s, 2, ready + 2 * SUN_MS).ok).toBe(true);
  });

  it('keeps progress on the current flower when more are added', () => {
    let s = ok(toBees(built(), 1, ready));
    s = ok(toBees(s, 1, ready + SUN_MS / 2));
    s = settle(s, ready + SUN_MS);
    expect(s.honey).toBe(PLANTS.sunflower.honey ?? 0);
    expect(s.hive.queue).toHaveLength(1);
  });

  it('works each flower at its own speed, in order', () => {
    let s: GameState = { ...built(), research: { done: ['bees1'], current: null } };
    s = ok(toBees(s, 1, ready, 'lavender'));
    s = ok(toBees(s, 1, ready, 'sunflower'));
    expect(settle(s, ready + LAV_MS - 1).honey).toBe(0);
    expect(settle(s, ready + LAV_MS).honey).toBe(PLANTS.lavender.honey);
    expect(settle(s, ready + LAV_MS + SUN_MS - 1).honey).toBe(PLANTS.lavender.honey);
    expect(settle(s, ready + LAV_MS + SUN_MS).honey).toBe(PLANTS.lavender.honey! + PLANTS.sunflower.honey!);
  });

  it("won't take your last flower if you'd be left unable to plant", () => {
    const base = built();
    const broke: GameState = { ...base, coins: 0, seeds: { ...base.seeds, radish: 0 }, plots: base.plots.map(() => null) };
    const r = toBees(broke, 1, ready);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/Sell this one/);
    expect(harvest(ripe(broke, ready), P, ready).ok).toBe(true);
  });
});

describe('herb pots (basil)', () => {
  // Corner 6 touches plots 0, 1, 4 and 5 (the starting plot).
  const C = 6;
  const B = PLANTS.basil;

  it('needs Herb lore and coins for a pot; herbs only grow in pots', () => {
    expect(placePot(rich(newGame(T0)), C, T0).ok).toBe(false);
    expect(placePot({ ...herbal(), coins: 0 }, C, T0).ok).toBe(false);
    const s = ok(placePot(herbal(), C, T0));
    expect(s.coins).toBe(1000 - POT.cost);
    expect(buyAndPlant(s, P, 'basil', T0).ok).toBe(false);
    const planted = ok(plantHerb(s, C, 'basil', T0));
    expect(planted.water.amount).toBe(150 - B.waterCost);
    expect(plantHerb(herbal(), C, 'basil', T0).ok).toBe(false); // no pot
  });

  it('dig up: the pot stays; seed back if it has not given anything yet', () => {
    const s = ok(plantHerb(ok(placePot(herbal(), C, T0)), C, 'basil', T0));
    const dug = ok(removeHerb(s, C, T0 + 1));
    expect(dug.pots[C]).toEqual({ herb: null });
    expect(dug.seeds.basil).toBe(s.seeds.basil + 1);
  });

});

describe('📖 notes', () => {
  it('a harvest can go to the Almanac: notes worth the water it drank (fruit picks: a third)', () => {
    const fresh = ok(plant(rich(newGame(T0)), P, 'radish', T0));
    expect(harvest(fresh, P, T0 + PLANTS.radish.growMs, 'notes').ok).toBe(false); // no beehive yet: Almanac closed
    const s: GameState = { ...fresh, hive: { ...fresh.hive, built: true } };
    const r = ok(harvest(s, P, T0 + PLANTS.radish.growMs, 'notes'));
    expect(r.notes).toBe(PLANTS.radish.waterCost);
    expect(r.coins).toBe(s.coins);
    expect(notesValue('strawberry')).toBe(Math.max(1, Math.round(PLANTS.strawberry.waterCost / 3)));
  });

  it("won't take your last way to buy seeds", () => {
    const planted = ok(plant(newGame(T0), P, 'radish', T0));
    const broke: GameState = { ...planted, coins: 0, hive: { ...planted.hive, built: true } };
    expect(harvest(broke, P, T0 + PLANTS.radish.growMs, 'notes').ok).toBe(false);
  });
});
