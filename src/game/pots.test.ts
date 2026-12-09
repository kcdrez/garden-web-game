import { describe, expect, it } from 'vitest';
import { PLANTS, POT } from './content';
import { buyAndPlant } from './plots';
import { placePot, plantHerb, removeHerb } from './pots';
import { newGame } from './state';
import { P, T0, herbal, ok, rich } from './testing';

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
