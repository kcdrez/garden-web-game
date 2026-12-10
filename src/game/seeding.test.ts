import { describe, expect, it, onTestFinished } from 'vitest';
import { PLANTS, PLOT_UNLOCKS, type PlantId } from './content';
import { plotStatus } from './growth';
import { harvest } from './harvest';
import { harvestChoices, oneTapUse } from './harvestChoices';
import { plotSeedComesBack, removePlant, tileStatus } from './plots';
import { canGoToSeed, goToSeed, untriedRelative } from './seeding';
import { unlockPlot } from './plotUnlocks';
import { seedUnlocked } from './seeds';
import { settle } from './settle';
import { isStuck } from './stuck';
import { newGame, type GameState } from './state';
import { P, T0, ok, pastTutorial, rich, ripe, withClover } from './testing';

/**
 * Past the tutorial, rich, with the Hive built, its first honey made and 🌱 Soil 2 learned (going to seed is open, D160).
 * Soil 1 is left out so a harvest has no 📖 choice (notes open with it).
 */
const honeyed = (s: GameState = rich(pastTutorial(newGame(T0)))): GameState =>
  ({ ...s, hive: { ...s.hive, unlocked: true, built: true, madeHoney: true }, research: { done: ['soil2'], current: null } });

/** The same garden before 🌱 Soil 2 (the first honey made: D76's old gate). */
const beforeSoil2 = (s: GameState = honeyed()): GameState => ({ ...s, research: { done: [], current: null } });

/** No coins and no seeds of any kind (only the plots can help). */
const broke = (s: GameState): GameState => ({ ...s, coins: 0, seeds: Object.fromEntries(Object.keys(s.seeds).map((id) => [id, 0])) as GameState['seeds'] });

/** A ready `id` on plot `tile` (owned) at T0. */
const readyAt = (s: GameState, tile: number, id: PlantId): GameState => {
  const plots = s.plots.slice();
  plots[tile] = { plant: id, plantedAt: T0 - PLANTS[id].growMs };
  return { ...s, plots, owned: s.owned.map((o, i) => o || i === tile) };
};

const MINUTE = 60_000;
const HEAD = { sunflower: 4 * MINUTE, peas: 2 * MINUTE };

describe('going to seed: the offer', () => {
  it('opens with 🌱 Soil 2 (D160): not with the first honey, not on the gift sunflower before the Hive', () => {
    const gift = ripe(newGame(T0), T0, 'sunflower');
    expect(canGoToSeed(gift, P, T0)).toBe(false);
    expect(canGoToSeed(ripe(beforeSoil2(), T0), P, T0)).toBe(false);
    expect(harvestChoices(ripe(beforeSoil2(), T0), P, T0)).toEqual(['sell', 'bees']);
    expect(goToSeed(ripe(beforeSoil2(), T0), P, T0).ok).toBe(false);
    expect(canGoToSeed(ripe(honeyed(), T0), P, T0)).toBe(true);
    expect(harvestChoices(ripe(honeyed(), T0), P, T0)).toEqual(['sell', 'bees', 'seed']);
  });

  it('a ready peas keeps its one-tap sell until Soil 2', () => {
    expect(oneTapUse(ripe(beforeSoil2(), T0, 'peas'), P, T0)).toBe('sell');
  });

  it("an old save opened by the first honey keeps its growing head and its learned kinds (D160)", () => {
    const seeding = ok(goToSeed(ripe({ ...honeyed(), relatives: ['clover'] }, T0), P, T0));
    const old = beforeSoil2(seeding);
    const back = settle(old, T0 + HEAD.sunflower);
    expect([back.relatives, back.plots[P]]).toEqual([['clover', 'lavender'], null]);
  });

  it('only on a ready parent: not growing, not a kind without a Relative', () => {
    expect(canGoToSeed(ripe(honeyed(), T0), P, T0 - 1)).toBe(false);
    expect(canGoToSeed(ripe(honeyed(), T0, 'carrot'), P, T0)).toBe(false);
  });

  it('goes once the child is learned, and on a second sunflower while one seeds', () => {
    expect(canGoToSeed(ripe({ ...honeyed(), relatives: ['lavender'] }, T0), P, T0)).toBe(false);
    const two = readyAt(ripe(honeyed(), T0), 0, 'sunflower');
    const seeding = ok(goToSeed(two, P, T0));
    expect(canGoToSeed(seeding, 0, T0)).toBe(false);
    expect(goToSeed(seeding, 0, T0).ok).toBe(false);
  });

  it('a ready peas loses its one-tap sell until clover is learned', () => {
    onTestFinished(withClover());
    const peas = ripe(honeyed(), T0, 'peas');
    expect(harvestChoices(peas, P, T0)).toEqual(['sell', 'seed']);
    expect(oneTapUse(peas, P, T0)).toBeNull();
    expect(oneTapUse({ ...peas, relatives: ['clover'] }, P, T0)).toBe('sell');
  });
});

describe('going to seed: lavender only (D167)', () => {
  it('a ready peas never goes to seed: clover is off, so its one-tap sell stays', () => {
    const peas = ripe(honeyed(), T0, 'peas');
    expect(canGoToSeed(peas, P, T0)).toBe(false);
    expect(harvestChoices(peas, P, T0)).toEqual(['sell']);
    expect(oneTapUse(peas, P, T0)).toBe('sell');
  });

  it('an old save keeps clover: its seeds can still be bought', () => {
    expect(seedUnlocked({ ...honeyed(), relatives: ['clover'] }, 'clover')).toBe(true);
    expect(seedUnlocked(honeyed(), 'clover')).toBe(false);
  });

  it("#191 with one head kind: broke, a ready 🌻 goes to seed while the ready 🫛 is a crop to sell", () => {
    const both = readyAt(ripe(broke(honeyed()), T0), 0, 'peas');
    const one = ok(goToSeed(both, P, T0));
    expect(canGoToSeed(one, 0, T0)).toBe(false);
    expect(isStuck(one, T0)).toBe(false);
  });
});

describe('going to seed: the head', () => {
  it('gives up the harvest and pays nothing; the head is 4m for a sunflower, 2m for peas', () => {
    onTestFinished(withClover());
    const s0 = ripe(honeyed(), T0);
    const s = ok(goToSeed(s0, P, T0));
    expect([s.coins, s.honey, s.harvested.sunflower]).toEqual([s0.coins, s0.honey, s0.harvested.sunflower]);
    expect(tileStatus(s, P, T0 + MINUTE)).toEqual({ kind: 'seeding', plant: 'sunflower', gives: 'lavender', progress: 0.25, remainingMs: 3 * MINUTE });
    const peas = ok(goToSeed(ripe(honeyed(), T0, 'peas'), P, T0));
    expect(tileStatus(peas, P, T0 + MINUTE)).toMatchObject({ kind: 'seeding', gives: 'clover', progress: 0.5, remainingMs: MINUTE });
  });

  it("can't be harvested while seeding", () => {
    const s = ok(goToSeed(ripe(honeyed(), T0), P, T0));
    expect(harvest(s, P, T0 + MINUTE).ok).toBe(false);
    expect(harvestChoices(s, P, T0 + MINUTE)).toEqual([]);
  });

  it("basil doesn't speed a head (O5)", () => {
    const plot = ok(goToSeed(ripe(honeyed(), T0), P, T0)).plots[P]!;
    expect(plotStatus(plot, T0 + MINUTE, { from: T0, factor: 2 })).toMatchObject({ remainingMs: 3 * MINUTE });
  });

  it('teaches the child exactly when the head is done, not before; the plot frees and the packet shows', () => {
    const s = ok(goToSeed(ripe(honeyed(), T0), P, T0));
    const before = settle(s, T0 + HEAD.sunflower - 1);
    expect([before.relatives, before.plots[P]?.seeding?.gives]).toEqual([[], 'lavender']);
    const after = settle(s, T0 + HEAD.sunflower);
    expect([after.relatives, after.plots[P]]).toEqual([['lavender'], null]);
    expect(after.seedsSeen).toContain('lavender');
  });

  it('settles across a long absence, both heads in the order they finished', () => {
    onTestFinished(withClover());
    const peasFirst = ok(goToSeed(readyAt(ripe(honeyed(), T0), 0, 'peas'), P, T0));
    const both = ok(goToSeed(peasFirst, 0, T0));
    const back = settle(both, T0 + 10 * 24 * 60 * MINUTE);
    expect(back.relatives).toEqual(['clover', 'lavender']);
    expect([back.plots[P], back.plots[0]]).toEqual([null, null]);
    expect(canGoToSeed(readyAt(back, P, 'sunflower'), P, T0 + 10 * 24 * 60 * MINUTE)).toBe(false);
  });

  it('dug up: the plot frees and nothing comes back (O4)', () => {
    const s = ok(goToSeed(ripe(honeyed(), T0), P, T0));
    expect(plotSeedComesBack(s, P, T0 + MINUTE)).toBe(false);
    const dug = ok(removePlant(s, P, T0 + MINUTE));
    expect([dug.plots[P], dug.seeds.sunflower, dug.relatives]).toEqual([null, 0, []]);
    expect(settle(dug, T0 + HEAD.sunflower).relatives).toEqual([]);
  });

  it("is refused when the garden would be stuck once the head is done", () => {
    const last = ripe(broke(honeyed()), T0);
    expect(goToSeed(last, P, T0)).toEqual({ ok: false, error: 'Sell this one so you can buy seeds' });
  });

  it("#191: another head isn't a crop: with 0 🪙 and no seeds, a ready 🌻 and 🫛 can't both go to seed", () => {
    onTestFinished(withClover());
    const both = readyAt(ripe(broke(honeyed()), T0), 0, 'peas');
    const one = ok(goToSeed(both, P, T0));
    expect(goToSeed(one, 0, T0)).toEqual({ ok: false, error: 'Sell this one so you can buy seeds' });
    expect(isStuck(one, T0)).toBe(false);
  });

  it("#191: a garden with only a seed head and no way to buy a seed is stuck, so spending the last coins is refused", () => {
    const head = { ...broke(honeyed()), plots: ok(goToSeed(ripe(honeyed(), T0), P, T0)).plots };
    expect(isStuck(head, T0 + 1)).toBe(true);
    const lastCoins = ok(goToSeed(ripe({ ...broke(honeyed()), coins: PLOT_UNLOCKS[0].cost }, T0), P, T0));
    expect(unlockPlot(lastCoins, T0)).toEqual({ ok: false, error: 'Save enough Coins for a seed first' });
  });
});

describe('a new kind from a seed head', () => {
  it('its packet is New until you buy, plant or harvest one', () => {
    const s = settle(ok(goToSeed(ripe(honeyed(), T0), P, T0)), T0 + HEAD.sunflower);
    expect(untriedRelative(s, 'lavender')).toBe(true);
    expect(untriedRelative(s, 'clover')).toBe(false);
    expect(untriedRelative({ ...s, seeds: { ...s.seeds, lavender: 1 } }, 'lavender')).toBe(false);
    expect(untriedRelative(readyAt(s, P, 'lavender'), 'lavender')).toBe(false);
  });
});
