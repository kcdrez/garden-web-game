import { describe, expect, it, onTestFinished } from 'vitest';
import { PLANTS } from './content';
import { plotStatus } from './growth';
import { buyAndPlant, plant, plantShortfall, plotSeedComesBack, removePlant } from './plots';
import { setDownPot } from './loosePots';
import { plantHerb } from './pots';
import { newGame, type GameState } from './state';
import { P, T0, herbal, ok, pastTutorial, rich, tooBig, withSeed, withHerbs } from './testing';
import { returnableSeeds } from './seeds';
import { giveTutorialGift } from './tutorial';
import { waterAt } from './well';

describe('planting and growing', () => {
  it('spends a seed and water, then grows over real time', () => {
    const s = ok(plant(withSeed(newGame(T0)), P, 'radish', T0));
    expect(s.seeds.radish).toBe(0);
    expect(waterAt(s, T0).amount).toBe(waterAt(newGame(T0), T0).amount - PLANTS.radish.waterCost);
    expect(plotStatus(s.plots[P], T0 + PLANTS.radish.growMs / 2)).toMatchObject({ kind: 'growing', progress: 0.5 });
    expect(plotStatus(s.plots[P], T0 + PLANTS.radish.growMs).kind).toBe('ready');
  });

  it('refuses occupied plots, missing seeds and missing water', () => {
    const s = ok(plant(withSeed(newGame(T0)), P, 'radish', T0));
    expect(plant(s, P, 'radish', T0).ok).toBe(false);
    const two = { ...s, owned: s.owned.map((o, i) => o || i === 0), seeds: { ...s.seeds, sunflower: 1 } };
    expect(plant(two, 0, 'carrot', T0).ok).toBe(false);
    expect(plant({ ...two, water: { amount: 0, updatedAt: T0 } }, 0, 'sunflower', T0).ok).toBe(false);
  });

  it.skipIf(!tooBig)('explains when a seed needs more water than the Well can hold', () => {
    const s: GameState = { ...newGame(T0), seeds: { ...newGame(T0).seeds, [tooBig!.id]: 1 } };
    const r = plant(s, P, tooBig!.id, T0);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toMatch(/💧; your Well holds/);
  });
});

describe('buy and plant', () => {
  it('uses a seed you own, else buys one, and buys nothing if it cannot plant', () => {
    const s0 = withSeed(newGame(T0));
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

describe('digging up a growing plant (cancel)', () => {
  it('gives the seed back but not the water', () => {
    const s = ok(plant(withSeed(newGame(T0)), P, 'radish', T0));
    const after = ok(removePlant(s, P, T0 + 1));
    expect(after.plots[P]).toBeNull();
    expect(after.seeds.radish).toBe(s.seeds.radish + 1);
    expect(waterAt(after, T0 + 1)).toEqual(waterAt(s, T0 + 1));
  });

  it("won't dig up a ready crop (harvest it instead)", () => {
    const s = ok(plant(withSeed(newGame(T0)), P, 'radish', T0));
    expect(removePlant(s, P, T0 + PLANTS.radish.growMs).ok).toBe(false);
  });
});

describe('digging up the gift seed (tutorial, D62)', () => {
  const gifted = () => giveTutorialGift(rich(pastTutorial(newGame(T0))), T0);

  it('goes back as a gift: still no Return', () => {
    const planted = ok(plant(gifted(), P, 'sunflower', T0));
    expect(planted.plots[P]?.gift).toBe(true);
    const after = ok(removePlant(planted, P, T0 + 1));
    expect(after.seeds.sunflower).toBe(1);
    expect(after.giftSeeds).toEqual(['sunflower']);
    expect(returnableSeeds(after, 'sunflower')).toBe(0);
  });

  it('a bought one of the same kind comes back returnable', () => {
    const bought = ok(plant(withSeed(rich(pastTutorial(newGame(T0))), 'sunflower'), P, 'sunflower', T0));
    expect(bought.plots[P]?.gift).toBeUndefined();
    const after = ok(removePlant(bought, P, T0 + 1));
    expect(returnableSeeds(after, 'sunflower')).toBe(1);
  });
});

describe('does digging up give the seed back?', () => {
  it("counts basil's help: a boosted crop that's ready gives nothing back", () => {
    onTestFinished(withHerbs());
    // Corner 6 touches the starting plot; the basil is full from T0 + its grow time.
    const basilFull = T0 + PLANTS.basil.growMs;
    const s = ok(plantHerb(ok(setDownPot(herbal(), 6, T0)), 6, 'basil', T0));
    const id = 'carrot';
    const planted = ok(buyAndPlant(s, P, id, basilFull));
    // Past its boosted time but before its normal time: ready only because of the basil.
    const at = basilFull + Math.ceil(PLANTS[id].growMs / PLANTS.basil.helps!.faster!);
    expect(at).toBeLessThan(basilFull + PLANTS[id].growMs);
    expect(plotSeedComesBack(planted, P, at)).toBe(false);
    expect(plotSeedComesBack(planted, P, basilFull + 1)).toBe(true);
    expect(plotSeedComesBack(planted, 0, at)).toBe(false); // nothing planted there
  });
});

describe('plant shortfall (what a tap on a plot is missing)', () => {
  it('is nothing when the seed is yours and the water is there', () => {
    expect(plantShortfall(newGame(T0), P, 'radish', T0)).toBeNull();
  });

  it('counts the coins missing to buy the seed', () => {
    const s: GameState = { ...newGame(T0), coins: 3 };
    expect(plantShortfall(s, P, 'carrot', T0)).toEqual({ kind: 'coins', missing: PLANTS.carrot.seedPrice - 3 });
  });

  it('counts the water missing, and when the next batch comes', () => {
    const s: GameState = { ...rich(newGame(T0)), water: { amount: 0, updatedAt: T0 } };
    const r = plantShortfall(s, P, 'carrot', T0);
    expect(r).toMatchObject({ kind: 'water', missing: PLANTS.carrot.waterCost });
    expect(r?.kind === 'water' && r.nextInMs).toBeGreaterThan(0);
  });

  it.skipIf(!tooBig)('says when the well is too small for it', () => {
    const s: GameState = { ...rich(newGame(T0)), seeds: { ...newGame(T0).seeds, [tooBig!.id]: 1 } };
    expect(plantShortfall(s, P, tooBig!.id, T0)).toMatchObject({ kind: 'well', needs: tooBig!.waterCost });
  });
});
