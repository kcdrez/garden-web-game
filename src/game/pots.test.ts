import { describe, expect, it } from 'vitest';
import { PLANTS, POT } from './content';
import { cornerTiles } from './corners';
import { buyAndPlant } from './plots';
import { cornerHasOpenPlot, placePot, plantHerb, removeHerb } from './pots';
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

  it('a corner whose plots are all locked takes no pot (KC #38)', () => {
    const s = herbal();
    const shut = { ...s, owned: s.owned.map((o, t) => o && !cornerTiles(C).includes(t)) };
    expect(cornerHasOpenPlot(shut, C)).toBe(false);
    expect(placePot(shut, C, T0)).toEqual({ ok: false, error: 'A pot needs an open plot beside it.' });
    const one = { ...shut, owned: shut.owned.map((o, t) => o || t === cornerTiles(C)[0]) };
    expect(cornerHasOpenPlot(one, C)).toBe(true);
    expect(placePot(one, C, T0).ok).toBe(true);
  });

});
