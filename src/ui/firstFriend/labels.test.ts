import { describe, expect, it } from 'vitest';
import { FIRST_FRIEND } from '../../game/content';
import { meadowStart } from '../../game/meadowStart';
import type { Clearing } from '../../game/pairing';
import type { GameState } from '../../game/state';
import { seq, T0 } from '../../game/testing';
import { gardenerLine } from './labels';

/** The Meadow start past the first pick, with a spotted seed ready in spot 0, opened (`seen`) or still wrapped. */
function withSpottedSeed(seen: boolean): GameState {
  const s = meadowStart(T0, undefined, seq(0.5));
  const seedling = { plant: 'corn' as const, colour: s.mothers![0].colour!, personality: 'spicy' as const, parents: [0, 1] as [number, number], sport: true as const };
  const clearing: Clearing = { stage: 'hatched', hatchedAt: T0, seedling, ...(seen ? { seen: true as const } : {}) };
  return { ...s, gardener: { given: [0, 1, 2] }, nursery: [{ clearing, pairings: 4 }] };
}

describe("the gardener's line", () => {
  it('says the spots line once the spotted seed is opened, not while it waits wrapped (D214)', () => {
    expect(gardenerLine(withSpottedSeed(false))).not.toBe(FIRST_FRIEND.gardener.spots);
    expect(gardenerLine(withSpottedSeed(true))).toBe(FIRST_FRIEND.gardener.spots);
  });
});
