import { describe, expect, it } from 'vitest';
import { PLANTS, WELL_BATCHES, WELL_LEVELS } from './content';
import { newGame, type GameState } from './state';
import { P, T0, ok, rich, tooBig, withSeed } from './testing';
import { upgradeWell, waterAt, wellStatus } from './well';
import { plant } from './plots';

const L0 = WELL_LEVELS[0];
const L1 = WELL_LEVELS[1];
const B = WELL_BATCHES[0];

describe('well batches', () => {
  it('adds a batch every interval, nothing in between, up to capacity', () => {
    const s: GameState = { ...newGame(T0), water: { amount: 0, updatedAt: T0 } };
    expect(waterAt(s, T0 + B.everyMs - 1)).toMatchObject({ amount: 0, nextInMs: 1 });
    expect(waterAt(s, T0 + B.everyMs).amount).toBe(B.amount);
    expect(waterAt(s, T0 + 2 * B.everyMs - 1).amount).toBe(B.amount);
    expect(waterAt(s, T0 + 2 * B.everyMs).amount).toBe(2 * B.amount);
    expect(waterAt(s, T0 + 1000 * B.everyMs)).toMatchObject({ amount: L0.capacity, nextInMs: null });
  });

  it('keeps its own rhythm when water is spent (batches count from the start)', () => {
    const s: GameState = { ...withSeed(newGame(T0)), water: { amount: 10, updatedAt: T0 } };
    const mid = T0 + B.everyMs / 2;
    const after = ok(plant(s, P, 'radish', mid));
    expect(waterAt(after, mid).amount).toBe(10 - PLANTS.radish.waterCost);
    // The next batch still comes at the original time, not a full interval after planting.
    expect(waterAt(after, T0 + B.everyMs).amount).toBe(10 - PLANTS.radish.waterCost + B.amount);
  });

  it('loses batches that arrive while the well is full', () => {
    const full: GameState = { ...withSeed(newGame(T0)), water: { amount: L0.capacity, updatedAt: T0 } };
    const now = T0 + 10 * B.everyMs + 1;
    const after = ok(plant(full, P, 'radish', now));
    expect(waterAt(after, now).amount).toBe(L0.capacity - PLANTS.radish.waterCost);
    expect(waterAt(after, T0 + 11 * B.everyMs).amount).toBe(L0.capacity);
  });
});

describe('well upgrade', () => {
  it('costs coins, takes build time, then raises capacity', () => {
    const s = ok(upgradeWell(rich(newGame(T0)), T0));
    expect(s.coins).toBe(1000 - L1.cost);
    expect(wellStatus(s, T0 + L1.buildMs - 1)).toMatchObject({ kind: 'upgrading', level: 0 });
    expect(waterAt(s, T0 + L1.buildMs - 1).capacity).toBe(L0.capacity);
    expect(wellStatus(s, T0 + L1.buildMs)).toMatchObject({ kind: 'idle', level: 1 });
    expect(waterAt(s, T0 + L1.buildMs).capacity).toBe(L1.capacity);
  });

  it('cannot run two upgrades at once or upgrade without coins', () => {
    const s = ok(upgradeWell(rich(newGame(T0)), T0));
    expect(upgradeWell(s, T0 + 1).ok).toBe(false);
    expect(upgradeWell(newGame(T0), T0).ok).toBe(false);
  });

  it('keeps the water you have and the batch rhythm when it finishes', () => {
    let s: GameState = { ...newGame(T0), water: { amount: 5, updatedAt: T0 } };
    s = ok(upgradeWell(rich(s), T0));
    const done = T0 + L1.buildMs;
    const before = 5 + Math.floor(L1.buildMs / B.everyMs) * B.amount;
    expect(waterAt(s, done).amount).toBe(before);
    const nextBatch = T0 + (Math.floor(L1.buildMs / B.everyMs) + 1) * B.everyMs;
    expect(waterAt(s, nextBatch).amount).toBe(before + B.amount);
  });

  it.skipIf(!tooBig)('lets a seed that needed a bigger well be planted after the upgrade', () => {
    const big = tooBig!;
    const lvl = WELL_LEVELS.findIndex((l) => l.capacity >= big.waterCost);
    let s: GameState = rich(newGame(T0));
    s = { ...s, well: { ...s.well, level: lvl }, seeds: { ...s.seeds, [big.id]: 1 } };
    s = { ...s, water: { amount: big.waterCost, updatedAt: T0 } };
    expect(plant(s, P, big.id, T0).ok).toBe(true);
  });
});
