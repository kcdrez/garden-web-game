import { describe, expect, it } from 'vitest';
import { PLANTS, START } from './content';
import { plotStatus } from './growth';
import { giveDrink } from './fruitDrink';
import { harvest, notesValue } from './harvest';
import { buyAndPlant, plant, removePlant } from './plots';
import { newGame, type GameState } from './state';
import { P, T0, ok, pastTutorial, rich, ripe, withSeed } from './testing';
import { waterAt } from './well';

describe('harvest', () => {
  it('harvests only when ready, selling straight away', () => {
    const s = ok(plant(withSeed(newGame(T0)), P, 'radish', T0));
    expect(harvest(s, P, T0 + 1).ok).toBe(false);
    const h = ok(harvest(s, P, T0 + PLANTS.radish.growMs));
    expect(h.plots[P]).toBeNull();
    expect(h.coins).toBe(START.coins + PLANTS.radish.sellPrice);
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
    const hived: GameState = { ...newGame(T0), hive: { unlocked: true, built: true, buildStartedAt: null, queue: [], since: T0 } };
    expect(harvest(ripe(hived, T0, 'carrot'), P, T0, 'bees').ok).toBe(false);
    expect(harvest(ripe(hived, T0), P, T0, 'bees').ok).toBe(true);
  });
});

describe('fruit plants', () => {
  const F = PLANTS.strawberry;
  const planted = (): GameState => ok(buyAndPlant({ ...rich(pastTutorial(newGame(T0))), water: { amount: 100, updatedAt: T0 } }, P, 'strawberry', T0));

  /** The same state with `amount` water in the well at `at`. */
  const withWater = (s: GameState, amount: number, at: number): GameState => ({ ...s, water: { amount, updatedAt: at } });

  it('fruits after its first wait, stays after picking, and fruits again after a drink, with no seed', () => {
    let s = planted();
    expect(plotStatus(s.plots[P], T0 + F.growMs - 1).kind).toBe('growing');
    s = ok(harvest(withWater(s, 0, T0 + F.growMs), P, T0 + F.growMs));
    expect(s.coins).toBe(1000 - F.seedPrice + F.sellPrice);
    expect(s.plots[P]).toMatchObject({ plant: 'strawberry', picks: 1, awaitingDrink: true });
    const drank = T0 + F.growMs + 1;
    s = ok(giveDrink(withWater(s, 100, drank), P, drank));
    const t2 = drank + F.regrowMs!;
    expect(plotStatus(s.plots[P], t2 - 1).kind).toBe('growing');
    s = ok(harvest(s, P, t2));
    expect(s.coins).toBe(1000 - F.seedPrice + 2 * F.sellPrice);
  });

  it('a pick pours its drink in the same tap when the well has it (D83)', () => {
    const at = T0 + F.growMs;
    const water = waterAt(planted(), at).amount;
    const s = ok(harvest(planted(), P, at));
    expect(s.coins).toBe(1000 - F.seedPrice + F.sellPrice);
    expect(s.plots[P]).toEqual({ plant: 'strawberry', plantedAt: at, picks: 1 });
    expect(waterAt(s, at).amount).toBe(water - F.drinkWater!);
  });

  it('a pick with the well short of the drink waits for it, and costs no water (D83)', () => {
    const at = T0 + F.growMs;
    const s = ok(harvest(withWater(planted(), F.drinkWater! - 1, at), P, at));
    expect(s.plots[P]).toMatchObject({ awaitingDrink: true });
    expect(waterAt(s, at).amount).toBe(F.drinkWater! - 1);
  });

  it('waits with one fruit ready (no pile-up while you are away)', () => {
    const late = T0 + F.growMs + 10 * F.regrowMs!;
    const after = ok(harvest(withWater(planted(), 0, late), P, late));
    expect(after.coins).toBe(1000 - F.seedPrice + F.sellPrice);
    expect(plotStatus(after.plots[P], late + 1).kind).toBe('waiting');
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

describe('📖 notes', () => {
  it('a harvest can go to the Almanac: notes worth the water it drank (fruit picks: a third)', () => {
    const fresh = ok(plant(withSeed(rich(newGame(T0))), P, 'radish', T0));
    expect(harvest(fresh, P, T0 + PLANTS.radish.growMs, 'notes').ok).toBe(false); // no beehive yet: Almanac closed
    const hive: GameState = { ...fresh, hive: { ...fresh.hive, built: true } };
    expect(harvest(hive, P, T0 + PLANTS.radish.growMs, 'notes').ok).toBe(false); // hive but no Soil/Water level: notes closed (R16 N1)
    const s: GameState = { ...hive, research: { done: ['water1'], current: null } };
    const r = ok(harvest(s, P, T0 + PLANTS.radish.growMs, 'notes'));
    expect(r.notes).toBe(PLANTS.radish.waterCost);
    expect(r.coins).toBe(s.coins);
    expect(notesValue('strawberry')).toBe(Math.max(1, Math.round(PLANTS.strawberry.waterCost / 3)));
  });

  it("won't take your last way to buy seeds", () => {
    const planted = ok(plant(withSeed(newGame(T0)), P, 'radish', T0));
    const broke: GameState = { ...planted, coins: 0, hive: { ...planted.hive, built: true } };
    expect(harvest(broke, P, T0 + PLANTS.radish.growMs, 'notes').ok).toBe(false);
  });
});
