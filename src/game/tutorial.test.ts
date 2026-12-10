import { describe, expect, it } from 'vitest';
import { PLANTS, TUTORIAL } from './content';
import { harvest } from './harvest';
import { buyAndPlant } from './plots';
import { buySeed, returnableSeeds } from './seeds';
import { newGame, type GameState } from './state';
import { P, T0, ok, pastTutorial, rich, ripe } from './testing';
import { harvestEndsTutorial, tutorialDone, tutorialHoldsSeed } from './tutorial';
import { waterAt } from './well';

const pumpkinReady = (s: GameState = newGame(T0)) => ripe(s, T0, 'pumpkin');

describe('the three-crop tutorial (D62)', () => {
  it('a new game is in it; the first pumpkin harvested ends it (or, for an older save, a Hive)', () => {
    const s = newGame(T0);
    expect(tutorialDone(s)).toBe(false);
    expect(tutorialDone(pastTutorial(s))).toBe(true);
    expect(tutorialDone({ ...s, hive: { ...s.hive, buildStartedAt: T0 } })).toBe(true);
  });

  it('only radish, carrot and pumpkin are open during it', () => {
    const s = rich(newGame(T0));
    expect(TUTORIAL.seeds.map((id) => tutorialHoldsSeed(s, id))).toEqual([false, false, false]);
    for (const id of ['sunflower', 'peas', 'strawberry', 'onion', 'melon', 'potato'] as const) {
      expect(tutorialHoldsSeed(s, id)).toBe(true);
      expect(buySeed(s, id, T0).ok).toBe(false);
    }
    expect(buySeed(pastTutorial(s), 'peas', T0).ok).toBe(true);
  });

  it('peas are on the 2-minute row (D63): 2 min, 3 💧, sells 28, seed 7', () => {
    expect(PLANTS.peas).toMatchObject({ growMs: 2 * 60_000, waterCost: 3, sellPrice: 28, seedPrice: 7 });
  });

  it('lettuce is out of the starting seeds (D61)', () => {
    expect(buySeed(rich(pastTutorial(newGame(T0))), 'lettuce', T0).ok).toBe(false);
  });

  it("the first pumpkin's harvest ends it, with the gift in the same change: a sunflower seed and 1 💧", () => {
    const s = pumpkinReady();
    expect(harvestEndsTutorial(s, P)).toBe(true);
    const water = waterAt(s, T0).amount;
    const after = ok(harvest(s, P, T0));
    expect(tutorialDone(after)).toBe(true);
    expect(after.coins).toBe(s.coins + PLANTS.pumpkin.sellPrice);
    expect(after.seeds.sunflower).toBe(1);
    expect(after.giftSeeds).toEqual(['sunflower']);
    expect(returnableSeeds(after, 'sunflower')).toBe(0); // nobody bought it: no Return
    expect(waterAt(after, T0).amount).toBe(water + TUTORIAL.gift.water);
  });

  it('the gift can be planted at once, and then it is used up', () => {
    const after = ok(harvest(pumpkinReady({ ...newGame(T0), water: { amount: 0, updatedAt: T0 } }), P, T0));
    const planted = ok(buyAndPlant(after, P, 'sunflower', T0));
    expect(planted.seeds.sunflower).toBe(0);
    expect(planted.giftSeeds).toEqual([]);
  });

  it('only the first pumpkin gives a gift, and a save already past the tutorial gets none', () => {
    const once = ok(harvest(pumpkinReady(), P, T0));
    expect(harvestEndsTutorial(ripe(once, T0, 'pumpkin'), P)).toBe(false);
    const twice = ok(harvest(ripe(once, T0, 'pumpkin'), P, T0));
    expect(twice.seeds.sunflower).toBe(1);
    const hiveOwner = pumpkinReady({ ...newGame(T0), hive: { ...newGame(T0).hive, built: true } });
    expect(ok(harvest(hiveOwner, P, T0)).giftSeeds).toEqual([]);
  });

  it('other harvests during it are not the end', () => {
    expect(harvestEndsTutorial(ripe(newGame(T0), T0, 'carrot'), P)).toBe(false);
    expect(ok(harvest(ripe(newGame(T0), T0, 'carrot'), P, T0)).giftSeeds).toEqual([]);
  });
});
