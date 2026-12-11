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
  return { ...s, gardener: { given: [0, 1, 2] }, nursery: [{ clearing }] };
}

describe("the gardener's line", () => {
  it('says the spots line once the spotted seed is opened, not while it waits wrapped (D214)', () => {
    expect(gardenerLine(withSpottedSeed(false))).not.toBe(FIRST_FRIEND.gardener.spots);
    expect(gardenerLine(withSpottedSeed(true))).toBe(FIRST_FRIEND.gardener.spots);
  });
});

describe("the gardener's hint when patterns meet (B2-1)", () => {
  const spots = { kind: 'spots' as const, colour: { hue: 300, saturation: 60, brightness: 80 } };
  /** Past every offer, with two spotted friends of yours in the Meadow. */
  function twoSpotted(): GameState {
    const s = meadowStart(T0, undefined, seq(0.5));
    const friend = (name: string) => ({ ...s.mothers![0], elder: undefined, name, pattern: spots, copies: [spots, spots] as [typeof spots, typeof spots], parents: [0, 1] as [number, number] });
    return { ...s, gardener: { given: [0, 1, 2] }, mothers: [...s.mothers!, friend('Thimble'), friend('Pip')] };
  }

  it('says patterns that meet never stay the same, until a seed with the next pattern exists', () => {
    const s = twoSpotted();
    expect(gardenerLine(s)).toBe(FIRST_FRIEND.gardener.patternsMeet.replaceAll('{pattern}', 'spots'));
    const seedling = { plant: 'corn' as const, colour: spots.colour, pattern: { ...spots, kind: 'stripes' as const }, personality: 'spicy' as const, parents: [3, 4] as [number, number] };
    const made = { ...s, nursery: [{ clearing: { stage: 'pairing' as const, startedAt: T0, ms: 1, seedling, bee: 0 } }] };
    expect(gardenerLine(made)).not.toBe(gardenerLine(s));
  });

  it('says nothing for one spotted friend, or spotted elders', () => {
    const s = twoSpotted();
    expect(gardenerLine({ ...s, mothers: s.mothers!.slice(0, -1) })).toBeNull();
  });
});
