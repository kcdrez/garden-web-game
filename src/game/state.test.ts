import { describe, expect, it } from 'vitest';
import { GARDEN, HIVE, PLANTS, PLANT_IDS, POT, PLOT_UNLOCKS, RESEARCH, WELL_BATCHES, START, WELL_LEVELS, type PlantDef } from './content';
import {
  buildHive,
  buyAndPlant,
  CORNERS,
  cornerTiles,
  pickHerb,
  placePot,
  plantHerb,
  removeHerb,
  waterCostAt,
  honeyAt,
  hiveMsFor,
  notesValue,
  tileStatus,
  buySeed,
  harvest,
  hiveStatus,
  settle,
  startResearch,
  researchStatus,
  newGame,
  plotBuildStatus,
  plant,
  isStuck,
  plotStatus,
  removePlant,
  sellSeed,
  unlockPlot,
  upgradeWell,
  waterAt,
  wellStatus,
  type GameState,
  type Result,
} from './state';

/** The starting plot. */
const P = GARDEN.startPlot;
const T0 = 1_000_000;
const SUN_MS = PLANTS.sunflower.hiveMs!;
const LAV_MS = PLANTS.lavender.hiveMs!;
const L0 = WELL_LEVELS[0];
const L1 = WELL_LEVELS[1];
const B = WELL_BATCHES[0];
const ok = (r: Result): GameState => {
  if (!r.ok) throw new Error(r.error);
  return r.state;
};
const rich = (s: GameState): GameState => ({ ...s, coins: 1000 });
/** A plant too big for the starting well, if the current numbers have one (capacity gate tests). */
const tooBig: PlantDef | undefined = Object.values(PLANTS).find((p) => p.waterCost > WELL_LEVELS[0].capacity);
/** Same, but one the shop sells from the start (so the capacity check is what refuses it). */
const tooBigBuyable = Object.values(PLANTS).find((p) => p.waterCost > WELL_LEVELS[0].capacity && p.unlock === 'start');

describe('starting state', () => {
  it('starts with one plot, the starting water and one radish seed', () => {
    const s = newGame(T0);
    expect(s.plots).toHaveLength(GARDEN.size);
    expect(s.owned.filter(Boolean)).toHaveLength(START.plots);
    expect(s.owned[P]).toBe(true);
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

  it('buys seeds with coins', () => {
    let s = ok(buySeed(rich(newGame(T0)), 'sunflower', T0));
    expect(s.seeds.sunflower).toBe(1);
    expect(buySeed({ ...s, coins: 0 }, 'sunflower', T0).ok).toBe(false);
  });
});

describe('well batches', () => {
  it('adds a batch every interval, nothing in between, up to capacity', () => {
    const s: GameState = { ...newGame(T0), water: { amount: 0, updatedAt: T0 } };
    expect(waterAt(s, T0 + B.everyMs - 1)).toMatchObject({ amount: 0, nextInMs: 1 });
    expect(waterAt(s, T0 + B.everyMs).amount).toBe(B.amount);
    expect(waterAt(s, T0 + 2 * B.everyMs - 1).amount).toBe(B.amount);
    expect(waterAt(s, T0 + 2 * B.everyMs).amount).toBe(2 * B.amount);
    expect(waterAt(s, T0 + 1000 * B.everyMs)).toMatchObject({ amount: L0.capacity, nextInMs: null });
  });

  it('keeps its own rhythm when water is spent (batches count from the start)', () => {
    const s: GameState = { ...newGame(T0), water: { amount: 10, updatedAt: T0 } };
    const mid = T0 + B.everyMs / 2;
    const after = ok(plant(s, P, 'radish', mid));
    expect(waterAt(after, mid).amount).toBe(10 - PLANTS.radish.waterCost);
    // The next batch still comes at the original time, not a full interval after planting.
    expect(waterAt(after, T0 + B.everyMs).amount).toBe(10 - PLANTS.radish.waterCost + B.amount);
  });

  it('loses batches that arrive while the well is full', () => {
    const full: GameState = { ...newGame(T0), water: { amount: L0.capacity, updatedAt: T0 } };
    const now = T0 + 10 * B.everyMs + 1;
    const after = ok(plant(full, P, 'radish', now));
    expect(waterAt(after, now).amount).toBe(L0.capacity - PLANTS.radish.waterCost);
    expect(waterAt(after, T0 + 11 * B.everyMs).amount).toBe(L0.capacity);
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

  it('keeps the water you have and the batch rhythm when it finishes', () => {
    let s: GameState = { ...newGame(T0), water: { amount: 5, updatedAt: T0 } };
    s = ok(upgradeWell(rich(s), T0));
    const done = T0 + L1.buildMs;
    const before = 5 + Math.floor(L1.buildMs / B.everyMs) * B.amount;
    expect(waterAt(s, done).amount).toBe(before);
    const nextBatch = T0 + (Math.floor(L1.buildMs / B.everyMs) + 1) * B.everyMs;
    expect(waterAt(s, nextBatch).amount).toBe(before + B.amount);
  });

  it.skipIf(!tooBig)('lets a seed that needed a bigger well be planted after the upgrade', () => {
    const big = tooBig!;
    const lvl = WELL_LEVELS.findIndex((l) => l.capacity >= big.waterCost);
    let s: GameState = rich(newGame(T0));
    s = { ...s, well: { ...s.well, level: lvl }, seeds: { ...s.seeds, [big.id]: 1 } };
    s = { ...s, water: { amount: big.waterCost, updatedAt: T0 } };
    expect(plant(s, P, big.id, T0).ok).toBe(true);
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
    expect(isStuck(ok(plant(newGame(T0), P, 'radish', T0)), T0)).toBe(false);
  });

  it('is stuck with no coins, no seeds and an empty garden', () => {
    const base = newGame(T0);
    expect(isStuck({ ...base, coins: 0, seeds: { ...base.seeds, radish: 0 } }, T0)).toBe(true);
  });
});

describe('capacity gate at the shop', () => {
  it.skipIf(!tooBigBuyable)("won't sell a seed the well can't hold", () => {
    const r = buySeed(rich(newGame(T0)), tooBigBuyable!.id, T0);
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
    const base = ok(plant(newGame(T0), P, 'radish', T0));
    expect(unlockPlot({ ...base, coins: PLOT_UNLOCKS[0].cost }, T0).ok).toBe(true);
  });

  it('always offers a seed that costs 1 coin and fits the starting well', () => {
    expect(Object.values(PLANTS).some((p) => p.seedPrice === 1 && p.waterCost <= L0.capacity)).toBe(true);
  });
});

/** Put a ready flower (or veggie) in plot 0 at time `at`. */
const ripe = (s: GameState, at: number, id: keyof typeof PLANTS = 'sunflower'): GameState => {
  const plots = s.plots.slice();
  plots[P] = { plant: id, plantedAt: at - PLANTS[id].growMs };
  return { ...s, plots };
};
/** Harvest `n` ready flowers into the hive, one after another, at time `at`. */
const toBees = (s: GameState, n: number, at: number, id: keyof typeof PLANTS = 'sunflower'): Result => {
  let r: Result = { ok: true, state: s };
  for (let i = 0; i < n && r.ok; i++) r = harvest(ripe(r.state, at, id), P, at, 'bees');
  return r;
};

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

describe('research', () => {
  const honeyed = (s: GameState): GameState => ({ ...s, honey: 1000, hive: { ...s.hive, built: true } });
  const after = (s: GameState, id: keyof typeof RESEARCH, at: number) => {
    const r = ok(startResearch(honeyed(s), id, at));
    return { s: r, at: at + RESEARCH[id].durationMs };
  };

  it('costs honey (and notes), takes time, one at a time, and goes level by level', () => {
    const s0 = honeyed(newGame(T0));
    expect(startResearch({ ...s0, hive: newGame(T0).hive }, 'bees1', T0).ok).toBe(false); // no beehive: Almanac closed
    expect(startResearch(s0, 'bees2', T0).ok).toBe(false); // needs Bees 1
    const s1 = ok(startResearch(s0, 'bees1', T0));
    expect(s1.honey).toBe(1000 - RESEARCH.bees1.cost);
    expect(startResearch(s1, 'bees1', T0 + 1).ok).toBe(false);
    const done = T0 + RESEARCH.bees1.durationMs;
    const st = researchStatus(s1, done).items;
    expect(st.find((i) => i.id === 'bees1')!.status).toBe('done');
    expect(st.find((i) => i.id === 'bees2')!.status).toBe('available');
    expect(st.find((i) => i.id === 'bees3')!.status).toBe('locked');
    expect(st.find((i) => i.id === 'soil1')!.status).toBe('available'); // every chapter starts open
    // Soil 2 costs notes too; Herbs 1 also needs Soil 2.
    const soil1: GameState = { ...honeyed(newGame(T0)), research: { done: ['soil1'], current: null } };
    expect(startResearch(soil1, 'soil2', T0).ok).toBe(false); // no notes
    const r = ok(startResearch({ ...soil1, notes: RESEARCH.soil2.notes }, 'soil2', T0));
    expect(r.notes).toBe(0);
    expect(researchStatus(soil1, T0).items.find((i) => i.id === 'herbs1')!.status).toBe('locked');
  });

  it('Water levels make batches bigger and less frequent, from when they finish', () => {
    const s0: GameState = { ...honeyed(newGame(T0)), water: { amount: 0, updatedAt: T0 } };
    const { s, at } = after(s0, 'water1', T0);
    const [b0, b1] = [WELL_BATCHES[0], WELL_BATCHES[1]];
    const before = waterAt(s, at).amount; // old batches up to the finish
    expect(before).toBe(Math.floor(RESEARCH.water1.durationMs / b0.everyMs) * b0.amount);
    expect(waterAt(s, at + b1.everyMs - 1).amount).toBe(before);
    expect(waterAt(s, at + b1.everyMs).amount).toBe(before + b1.amount);
  });

  it('gates seeds: lavender seeds only after Bees 1', () => {
    const s0 = rich(newGame(T0));
    expect(buySeed(s0, 'lavender', T0).ok).toBe(false);
    const { s, at } = after(s0, 'bees1', T0);
    expect(buySeed(s, 'lavender', at).ok).toBe(true);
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

  it('Busy bees speeds up the hive from the moment it finishes', () => {
    const queue = Array(Math.ceil(RESEARCH.bees3.durationMs / SUN_MS) + 10).fill('sunflower'); // more than the research takes to finish
    const withHive: GameState = {
      ...honeyed(newGame(T0)),
      hive: { built: true, buildStartedAt: null, queue, since: T0 },
      research: { done: ['bees1', 'bees2'], current: null },
    };
    const s = ok(startResearch(withHive, 'bees3', T0));
    const done = T0 + RESEARCH.bees3.durationMs;
    const oldRate = Math.floor(RESEARCH.bees3.durationMs / SUN_MS); // made before it finishes
    const honeyAt = (t: number) => settle(s, t).honey;
    const base = 1000 - RESEARCH.bees3.cost;
    expect(honeyAt(done)).toBe(base + oldRate);
    // The next flower uses the new, faster rate (partial progress from before carries over).
    const carried = RESEARCH.bees3.durationMs % SUN_MS;
    const busyMs = Math.round(SUN_MS * HIVE.busyFactor);
    expect(honeyAt(done + busyMs - carried)).toBe(base + oldRate + 1);
    expect(honeyAt(done + busyMs - carried - 1)).toBe(base + oldRate);
  });

  it('Roomy hive raises how many flowers the hive holds', () => {
    const base: GameState = {
      ...newGame(T0),
      hive: { built: true, buildStartedAt: null, queue: [], since: T0 },
      research: { done: ['bees1', 'bees2'], current: null },
    };
    const full = ok(toBees(base, HIVE.roomyCapacity, T0));
    expect(toBees(full, 1, T0).ok).toBe(false);
  });
});

describe('herb pots (basil)', () => {
  // Corner 6 touches plots 0, 1, 4 and 5 (the starting plot).
  const C = 6;
  const herbal = (): GameState => ({
    ...rich(newGame(T0)),
    water: { amount: 150, updatedAt: T0 },
    owned: newGame(T0).owned.map((o, i) => o || [0, 1, 4].includes(i)),
    research: { done: ['bees1', 'bees2', 'soil2', 'herbs1'], current: null },
  });
  const B = PLANTS.basil;
  // A crop that grows within basil's regrow time, so picking the basil pauses help for the rest.
  const crop = PLANT_IDS.map((id) => PLANTS[id]).find((d) => d.kind === 'veggie' && d.unlock === 'start' && d.growMs >= 20 * 60_000 && d.growMs <= 60 * 60_000)!;

  it('has corners that touch 4, 2 or 1 plots', () => {
    expect(cornerTiles(C).sort()).toEqual([0, 1, 4, 5]);
    expect(cornerTiles(0)).toEqual([0]);
    expect(cornerTiles(1)).toHaveLength(2);
    expect(Array.from({ length: CORNERS }, (_, c) => cornerTiles(c).length).reduce((a, b) => a + b)).toBe(GARDEN.size * 4);
  });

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

  it('speeds up the plots it touches once fully grown, and not before', () => {
    const s = ok(plantHerb(ok(placePot(herbal(), C, T0)), C, 'basil', T0));
    const full = T0 + B.growMs;
    // Planted next to a growing basil: normal speed until the basil is full, then faster.
    const early = ok(buyAndPlant(s, 0, crop.id, T0));
    const half = Math.min(crop.growMs, B.growMs);
    expect(tileStatus(early, 0, T0 + 1)).toMatchObject({ kind: 'growing', boosted: false });
    expect(tileStatus(early, 0, T0 + half - 1).kind).toBe('growing');
    // Planted next to a full basil: grows faster the whole way.
    const late = ok(buyAndPlant(s, P, crop.id, full));
    const fast = Math.ceil(crop.growMs / B.helps!.faster!);
    expect(tileStatus(late, P, full + fast - 1000)).toMatchObject({ kind: 'growing', boosted: true });
    expect(tileStatus(late, P, full + fast).kind).toBe('ready');
    // A plot it doesn't touch grows normally.
    const far = ok(buyAndPlant({ ...late, owned: late.owned.map((o, i) => o || i === 9) }, 9, crop.id, full));
    expect(tileStatus(far, 9, full + fast).kind).toBe('growing');
  });

  it('picking pays a little and pauses the help until it grows back (help so far is kept)', () => {
    const s = ok(plantHerb(ok(placePot(herbal(), C, T0)), C, 'basil', T0));
    const full = T0 + B.growMs;
    const planted = ok(buyAndPlant(s, P, crop.id, full));
    const x = Math.round(crop.growMs / 6); // grows 1.5 × x by the time we pick
    const picked = ok(pickHerb(planted, C, full + x));
    expect(picked.coins).toBe(planted.coins + B.sellPrice);
    expect(pickHerb(picked, C, full + x + 1).ok).toBe(false); // not grown back yet
    const readyAt = full + x + (crop.growMs - 1.5 * x);
    expect(tileStatus(picked, P, readyAt - 1000)).toMatchObject({ kind: 'growing', boosted: false });
    expect(tileStatus(picked, P, readyAt).kind).toBe('ready');
  });

  it('dig up: the pot stays; seed back if it has not given anything yet', () => {
    const s = ok(plantHerb(ok(placePot(herbal(), C, T0)), C, 'basil', T0));
    const dug = ok(removeHerb(s, C, T0 + 1));
    expect(dug.pots[C]).toEqual({ herb: null });
    expect(dug.seeds.basil).toBe(s.seeds.basil + 1);
  });

  const withHerb = (herb: 'chives' | 'mint') => {
    const base = { ...herbal(), research: { done: ['bees1', 'bees2', 'soil2', 'herbs1', 'herbs2', 'herbs3'] as GameState['research']['done'], current: null } };
    return ok(plantHerb(ok(placePot(base, C, T0)), C, herb, T0));
  };

  it('chives: planting next to them, once fully grown, takes half the water', () => {
    const s = withHerb('chives');
    const full = T0 + PLANTS.chives.growMs;
    const d = PLANTS[crop.id];
    const before = ok(buyAndPlant(s, P, crop.id, full - 1));
    expect(waterAt(s, full - 1).amount - waterAt(before, full - 1).amount).toBe(d.waterCost); // not grown yet: full price
    const after = ok(buyAndPlant(s, P, crop.id, full));
    expect(waterAt(s, full).amount - waterAt(after, full).amount).toBe(Math.ceil(d.waterCost / 2));
    expect(waterCostAt(s, 9, crop.id, full)).toBe(d.waterCost); // a plot it doesn't touch
  });

  it('mint: a flower next to it, once fully grown, gives the bees half again as much honey', () => {
    const flower = PLANT_IDS.map((id) => PLANTS[id]).find((d) => d.kind === 'flower' && d.unlock === 'start')!;
    const s0 = withHerb('mint');
    const s: GameState = { ...s0, hive: { built: true, buildStartedAt: null, queue: [], since: T0 } };
    const full = T0 + PLANTS.mint.growMs;
    const grown = ok(buyAndPlant(s, P, flower.id, full));
    const ready = full + flower.growMs;
    const given = ok(harvest(grown, P, ready, 'bees'));
    const done = settle(given, ready + hiveMsFor(given, flower.id));
    expect(done.honey).toBe(s.honey + Math.ceil(flower.honey! * 1.5));
    expect(honeyAt(s, 9, flower.id, full)).toBe(flower.honey); // a plot it doesn't touch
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
