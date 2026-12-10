import { describe, expect, it } from 'vitest';
import { PLANTS, WELL_BATCHES } from './content';
import { seedNeeds } from './seedNeeds';
import { newGame, type GameState } from './state';
import { T0, rich, tooBig, withSeed } from './testing';

const B = WELL_BATCHES[0];
const dry = (s: GameState): GameState => ({ ...s, water: { amount: 0, updatedAt: T0 } });

describe('what a seed is short of (D36 seed card)', () => {
  it('is nothing when you can plant it', () => {
    expect(seedNeeds(newGame(T0), 'radish', T0)).toEqual([]);
  });

  it('counts the coins missing, but never for a seed you own or one in hand', () => {
    const broke = { ...newGame(T0), coins: 0 };
    expect(seedNeeds(broke, 'carrot', T0)).toEqual([{ kind: 'coins', missing: PLANTS.carrot.seedPrice }]);
    expect(seedNeeds(withSeed(broke, 'carrot'), 'carrot', T0)).toEqual([]);
    expect(seedNeeds(broke, 'carrot', T0, true)).toEqual([]);
  });

  it('says the water missing right now and when the next batch comes', () => {
    expect(seedNeeds(dry(rich(newGame(T0))), 'carrot', T0)).toEqual([
      { kind: 'water', missing: PLANTS.carrot.waterCost, nextInMs: B.everyMs },
    ]);
  });

  it('lists coins first, then water', () => {
    const needs = seedNeeds(dry({ ...newGame(T0), coins: 0 }), 'carrot', T0);
    expect(needs.map((n) => n.kind)).toEqual(['coins', 'water']);
  });

  it.skipIf(!tooBig)('says when the well is too small, even for a seed in hand', () => {
    expect(seedNeeds(rich(newGame(T0)), tooBig!.id, T0, true)).toEqual([
      { kind: 'well', needs: tooBig!.waterCost, capacity: expect.any(Number) },
    ]);
  });
});
