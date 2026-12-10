import { describe, expect, it } from 'vitest';
import { PLANTS, PLANT_IDS } from './content';
import { drinkCost, drinkShortfall, giveDrink } from './fruitDrink';
import { plotStatus } from './growth';
import { harvest } from './harvest';
import { buyAndPlant } from './plots';
import { newGame, type GameState } from './state';
import { P, T0, ok, pastTutorial, rich } from './testing';
import { waterAt } from './well';

const F = PLANTS.strawberry;
const PICKED = T0 + F.growMs;
/** A strawberry picked once at PICKED from a dry well (so it waits for its drink), then `water` in the well. */
const picked = (water = 100): GameState => {
  const s = ok(buyAndPlant({ ...rich(pastTutorial(newGame(T0))), water: { amount: 100, updatedAt: T0 } }, P, 'strawberry', T0));
  const after = ok(harvest({ ...s, water: { amount: 0, updatedAt: PICKED } }, P, PICKED));
  return { ...after, water: { amount: water, updatedAt: PICKED } };
};

describe('fruit drinks (S1)', () => {
  it('after a pick, a fruit plant waits for its drink however long you are away', () => {
    const s = picked();
    expect(plotStatus(s.plots[P], PICKED + 1).kind).toBe('waiting');
    expect(plotStatus(s.plots[P], PICKED + 100 * F.regrowMs!)).toEqual({ kind: 'waiting', plant: 'strawberry' });
    expect(harvest(s, P, PICKED + 100 * F.regrowMs!).ok).toBe(false);
  });

  it('a drink costs its water and starts the next fruit', () => {
    const at = PICKED + 1000;
    const s = ok(giveDrink(picked(), P, at));
    expect(waterAt(s, at).amount).toBe(100 - drinkCost(s, P));
    expect(s.plots[P]).toEqual({ plant: 'strawberry', plantedAt: at, picks: 1 });
    expect(plotStatus(s.plots[P], at + F.regrowMs! - 1).kind).toBe('growing');
    expect(plotStatus(s.plots[P], at + F.regrowMs!).kind).toBe('ready');
  });

  it('only a waiting fruit takes a drink', () => {
    const drank = ok(giveDrink(picked(), P, PICKED + 1));
    expect(giveDrink(drank, P, PICKED + 2).ok).toBe(false);
    expect(giveDrink(drank, P - 1, PICKED + 2).ok).toBe(false); // empty plot
  });

  it('says what a drink is short of, and refuses it without the water', () => {
    const dry = picked(F.drinkWater! - 1);
    expect(drinkShortfall(dry, P, PICKED)).toMatchObject({ kind: 'water', missing: 1 });
    expect(giveDrink(dry, P, PICKED).ok).toBe(false);
    expect(drinkShortfall(picked(), P, PICKED)).toBeNull();
  });
});

describe('fruit numbers (S1, D54)', () => {
  it('strawberry: drink 5, regrow 15 min, pick 47, seed 34', () => {
    expect(F).toMatchObject({ drinkWater: 5, regrowMs: 15 * 60_000, sellPrice: 47, seedPrice: 34 });
  });

  it('every fruit drinks; nothing else does', () => {
    for (const id of PLANT_IDS) {
      const def = PLANTS[id];
      expect(def.drinkWater !== undefined, id).toBe(def.kind === 'fruit');
      if (def.drinkWater !== undefined) expect(def.drinkWater, id).toBeGreaterThan(0);
    }
  });
});

describe('one tap picks and pours (D83)', () => {
  /** A ripe strawberry at PICKED with `water` in the well. */
  const ready = (water: number): GameState => {
    const s = ok(buyAndPlant({ ...rich(pastTutorial(newGame(T0))), water: { amount: 100, updatedAt: T0 } }, P, 'strawberry', T0));
    return { ...s, water: { amount: water, updatedAt: PICKED } };
  };

  it('with enough water, the pick pours the drink and the next fruit starts', () => {
    const s = ok(harvest(ready(20), P, PICKED));
    expect(s.plots[P]).toEqual({ plant: 'strawberry', plantedAt: PICKED, picks: 1 });
    expect(waterAt(s, PICKED).amount).toBe(20 - F.drinkWater!);
  });

  it('short of water, the plant waits as before and its own tap pours later', () => {
    const s = ok(harvest(ready(F.drinkWater! - 1), P, PICKED));
    expect(s.plots[P]).toMatchObject({ awaitingDrink: true });
    expect(waterAt(s, PICKED).amount).toBe(F.drinkWater! - 1);
    const later = { ...s, water: { amount: F.drinkWater!, updatedAt: PICKED + 1 } };
    expect(ok(giveDrink(later, P, PICKED + 1)).plots[P]).toEqual({ plant: 'strawberry', plantedAt: PICKED + 1, picks: 1 });
  });
});
