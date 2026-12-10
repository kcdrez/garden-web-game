import { beforeEach, describe, expect, it } from 'vitest';
import { PLANTS } from './content';
import { cornerTiles } from './corners';
import { setDownPot } from './loosePots';
import { buyAndPlant } from './plots';
import { cornerHasOpenPlot, hasEmptyPot, openPlotsAround, plantHerb, removeHerb } from './pots';
import { newGame } from './state';
import { P, T0, herbal, ok, withHerbs } from './testing';

// Herbs are off for B (D167); these tests cover them, so turn them on.
beforeEach(withHerbs);

describe('herb pots (basil)', () => {
  // Corner 6 touches plots 0, 1, 4 and 5 (the starting plot).
  const C = 6;
  const B = PLANTS.basil;

  it('herbs only grow in pots, and need one placed', () => {
    const s = ok(setDownPot(herbal(), C, T0));
    expect(buyAndPlant(s, P, 'basil', T0).ok).toBe(false);
    const planted = ok(plantHerb(s, C, 'basil', T0));
    expect(planted.water.amount).toBe(150 - B.waterCost);
    expect(plantHerb(herbal(), C, 'basil', T0).ok).toBe(false); // no pot
  });

  it('dig up: the pot stays; seed back if it has not given anything yet', () => {
    const s = ok(plantHerb(ok(setDownPot(herbal(), C, T0)), C, 'basil', T0));
    const dug = ok(removeHerb(s, C, T0 + 1));
    expect(dug.pots[C]).toEqual({ herb: null });
    expect(dug.seeds.basil).toBe(s.seeds.basil + 1);
  });

  it('a corner whose plots are all locked takes no pot (KC #38)', () => {
    const s = herbal();
    const shut = { ...s, owned: s.owned.map((o, t) => o && !cornerTiles(C).includes(t)) };
    expect(cornerHasOpenPlot(shut, C)).toBe(false);
    expect(setDownPot(shut, C, T0)).toEqual({ ok: false, error: 'A pot needs an open plot beside it' });
    const one = { ...shut, owned: shut.owned.map((o, t) => o || t === cornerTiles(C)[0]) };
    expect(cornerHasOpenPlot(one, C)).toBe(true);
    expect(openPlotsAround(one, C)).toBe(1);
    expect(openPlotsAround(shut, C)).toBe(0);
    expect(setDownPot(one, C, T0).ok).toBe(true);
    expect(newGame(T0).loosePots).toBe(0);
  });
});

describe('an empty pot for an herb (D49)', () => {
  it('counts only pots on the bed with nothing in them', () => {
    expect(hasEmptyPot(herbal())).toBe(false); // the gift pot is waiting, not on the bed
    const placed = ok(setDownPot(herbal(), 6, T0));
    expect(hasEmptyPot(placed)).toBe(true);
    expect(hasEmptyPot(ok(plantHerb(placed, 6, 'basil', T0)))).toBe(false);
  });
});
