import { describe, expect, it } from 'vitest';
import { spotAt } from './nursery';
import { MEADOW_START, PLANTS } from './content';
import { canBeKept, friendStage, letItStay } from './friends';
import type { Seedling } from './hatch';
import { harvest } from './harvest';
import { startPairing } from './pairing';
import { removePlant, tileStatus } from './plots';
import { hasUnmetSeedling, meetSeedling, plantSeedling, seedlingTrayFull, takeSeedling } from './seedlings';
import { settle } from './settle';
import type { GameState } from './state';
import { P, PACE, PAIRING_MS, RADISH_READY_MS, T0, ok, seq, withPairs } from './testing';

const HATCHED = T0 + PAIRING_MS;
/** Pip (radish) and Moss (pumpkin) paired at T0; their hybrid seedling has hatched. */
const hatched = (): GameState => settle(ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5))), HATCHED);
const seedling = (extra: Partial<Seedling> = {}): Seedling =>
  ({ plant: 'radish', colour: { hue: 340, saturation: 70, brightness: 60 }, personality: 'eager', parents: [0, 2], ...extra });

describe('taking the seedling', () => {
  it('moves it from the clearing to your seeds, which frees the clearing', () => {
    const s = ok(takeSeedling(hatched(), HATCHED));
    expect(spotAt(s, 0).clearing).toBeNull();
    expect(s.seedlings).toEqual([spotAt(hatched(), 0).clearing!.seedling]);
  });

  it('with 3 in the tray it waits in the clearing, whole; nothing is lost', () => {
    const full = { ...hatched(), seedlings: [seedling(), seedling(), seedling()] };
    expect(seedlingTrayFull(full)).toBe(true);
    expect(takeSeedling(full, HATCHED)).toEqual({ ok: false, error: 'Your seeds are full' });
    expect(takeSeedling(withPairs(), T0)).toEqual({ ok: false, error: 'No seedling in the clearing' });
  });

  it('leaves nothing new behind once taken (#204): the spot is free and no seedling waits unmet', () => {
    const taken = ok(takeSeedling(meetSeedling(hatched()), HATCHED));
    expect(hasUnmetSeedling(taken)).toBe(false);
    expect(spotAt(taken, 0).clearing).toBeNull();
  });

  it('is new until the player meets it', () => {
    const met = meetSeedling(hatched());
    expect(spotAt(met, 0).clearing).toMatchObject({ stage: 'hatched', seen: true });
    expect(meetSeedling(met)).toBe(met);
  });
});

describe('planting a seedling', () => {
  const inTray = (): GameState => ok(takeSeedling(hatched(), HATCHED));

  it('plants like a line seed: its kind, its colour (no new shift), personality and parents; water spent', () => {
    const s = inTray();
    const { colour, personality } = s.seedlings[0];
    const after = ok(plantSeedling(s, P, 0, HATCHED));
    expect(after.plots[P]).toEqual({ plant: 'hybrid', plantedAt: HATCHED, colour, hatch: { parents: [0, 1], personality } });
    expect(after.seedlings).toEqual([]);
    expect(Math.round(after.water.amount)).toBe(Math.round(settle(s, HATCHED).water.amount) - PLANTS.hybrid.waterCost);
  });

  it('carries its personality\'s bonus (an Eager seedling grows faster, a Generous one sells for more)', () => {
    const eager = ok(plantSeedling({ ...inTray(), seedlings: [seedling({ plant: 'hybrid', personality: 'eager' })] }, P, 0, HATCHED));
    const growMs = Math.round(PLANTS.hybrid.growMs * 0.85);
    expect(tileStatus(eager, P, HATCHED + growMs - 1).kind).toBe('growing');
    expect(tileStatus(eager, P, HATCHED + growMs).kind).toBe('ready');
    const generous = ok(plantSeedling({ ...inTray(), seedlings: [seedling({ plant: 'hybrid', personality: 'generous' })] }, P, 0, HATCHED));
    const sold = ok(harvest(generous, P, HATCHED + PLANTS.hybrid.growMs));
    expect(sold.coins - generous.coins).toBe(Math.round(PLANTS.hybrid.sellPrice * 1.15));
  });

  it('the Meadow start\'s fixed grow time: a hybrid ready in 2 min, not its kind\'s hour, and kept on the plot', () => {
    const grow = MEADOW_START.childGrowMs;
    const s = { ...inTray(), seedlings: [seedling({ plant: 'hybrid', personality: 'generous' })] };
    const planted = ok(plantSeedling(s, P, 0, HATCHED, { baseGrowMs: grow }));
    expect(planted.plots[P]?.baseGrowMs).toBe(grow);
    expect(tileStatus(planted, P, HATCHED + grow - 1).kind).toBe('growing');
    expect(tileStatus(planted, P, HATCHED + grow).kind).toBe('ready');
  });

  it('with a fixed grow time an Eager child still grows 15% faster', () => {
    const grow = MEADOW_START.childGrowMs;
    const eager = ok(plantSeedling({ ...inTray(), seedlings: [seedling({ plant: 'hybrid', personality: 'eager' })] }, P, 0, HATCHED, { baseGrowMs: grow }));
    expect(tileStatus(eager, P, HATCHED + Math.round(grow * 0.85)).kind).toBe('ready');
  });

  it('without one (the normal game, and children planted before) it grows in its kind\'s time', () => {
    const plain = ok(plantSeedling({ ...inTray(), seedlings: [seedling({ plant: 'hybrid', personality: 'generous' })] }, P, 0, HATCHED));
    expect(plain.plots[P]).not.toHaveProperty('baseGrowMs');
    expect(tileStatus(plain, P, HATCHED + PLANTS.hybrid.growMs - 1).kind).toBe('growing');
  });

  it('free (the Meadow builds, D211): no water spent, and planted with an empty well', () => {
    const s = inTray();
    const dry = { ...s, water: { amount: 0, updatedAt: HATCHED } };
    expect(plantSeedling(dry, P, 0, HATCHED).ok).toBe(false);
    const planted = ok(plantSeedling(dry, P, 0, HATCHED, { free: true }));
    expect(planted.plots[P]?.plant).toBe('hybrid');
    expect(Math.round(planted.water.amount)).toBe(Math.round(settle(dry, HATCHED).water.amount));
  });

  it('a dug-up seedling goes back to the tray, even past the cap', () => {
    const s = { ...inTray(), seedlings: [seedling(), seedling(), seedling(), seedling({ plant: 'hybrid' })] };
    const planted = ok(plantSeedling(s, P, 3, HATCHED));
    const dug = ok(removePlant(planted, P, HATCHED + 1));
    expect(dug.seedlings).toHaveLength(4);
    expect(dug.seedlings[3]).toEqual(s.seedlings[3]);
  });

  it('refuses a seedling that isn\'t there, and a plot in use', () => {
    expect(plantSeedling(inTray(), P, 5, HATCHED)).toEqual({ ok: false, error: 'No seedling there' });
    const planted = ok(plantSeedling({ ...inTray(), seedlings: [seedling(), seedling()] }, P, 0, HATCHED));
    expect(plantSeedling(planted, P, 0, HATCHED).ok).toBe(false);
  });
});

describe('a hatched plant can be kept (D105)', () => {
  it('a ready hybrid stays with its seedling\'s personality and a radish\'s stage times', () => {
    expect(canBeKept('hybrid')).toBe(true);
    const research = { done: ['soil1' as const], current: null };
    const s = ok(plantSeedling({ ...hatched(), research, seedlings: [seedling({ plant: 'hybrid', personality: 'generous' })] }, P, 0, HATCHED));
    const ready = HATCHED + PLANTS.hybrid.growMs;
    const kept = ok(letItStay(s, P, ready, PACE, seq(0, 0, 0.5), 'Sprig'));
    const plot = kept.plots[P]!;
    expect(plot.friend).toMatchObject({ name: 'Sprig', personality: 'generous' });
    expect(friendStage(plot, plot.friend!, ready + RADISH_READY_MS).kind).toBe('ready');
    expect(friendStage(plot, plot.friend!, ready + RADISH_READY_MS - 1).kind).toBe('grown');
  });
});
