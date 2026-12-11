import { describe, expect, it } from 'vitest';
import { canDrift, letDrift, plantedIn, plantInRow } from './cradle';
import { MEADOW_START, PLAY_PACE } from './content';
import type { Seedling } from './hatch';
import { addSpot, seedPlace } from './nursery';
import type { Clearing } from './pairing';
import type { Pattern } from './patterns';
import { podSeed } from './pod';
import { nameInRow } from './raising';
import type { GameState } from './state';
import { T0, ok, withPairs } from './testing';

const PLAIN: Pattern = { kind: 'plain' };
const SPOTS: Pattern = { kind: 'spots', colour: { hue: 296, saturation: 55, brightness: 45 } };
const seed = (a: Pattern, b: Pattern, pattern: Pattern): Seedling =>
  ({ plant: 'corn', colour: { hue: 2, saturation: 75, brightness: 80 }, personality: 'eager', parents: [0, 1], pattern, copies: [a, b] });
const plain = seed(PLAIN, PLAIN, PLAIN);
const carrier = seed(PLAIN, SPOTS, PLAIN);
const spotted = seed(SPOTS, SPOTS, SPOTS);
const GROW = MEADOW_START.childGrowMs;
const pace = { ...PLAY_PACE, ...MEADOW_START.pace };

/** An opened seed in its place, after a bee's seed still out. */
const hatched = (seeds: Seedling[], extras?: Seedling[]): Clearing =>
  ({ stage: 'hatched', hatchedAt: T0, seen: true, ...podSeed(seeds), ...(extras ? { extras } : {}) });
const flying: Clearing = { stage: 'pairing', startedAt: T0, ms: 60_000, bee: 1, seedling: plain };
const row = (...cells: Clearing[]): GameState => cells.reduce(addSpot, { ...withPairs(), nursery: [] });

describe('the cradle row (D225)', () => {
  it('the pick is the planting: the seed picked grows right in its place, the others drift off', () => {
    const s = ok(plantInRow(row(hatched([plain, carrier, carrier, spotted]), flying), 0, T0, GROW, 1));
    expect(plantedIn(s, 0)).toEqual({ stage: 'planted', seedling: carrier, plantedAt: T0, growMs: plantedIn(s, 0)!.growMs });
    expect(plantedIn(s, 0)!.growMs).toBeLessThanOrEqual(GROW);
    expect(s.nursery[1].clearing).toBe(flying); // nothing else moves
    expect(s.seedlings).toEqual([]);
  });

  it('an all-same pod plants its one seed with no pick (it opens straight to its sprout)', () => {
    expect(plantedIn(ok(plantInRow(row(hatched([plain, plain])), 0, T0, GROW)), 0)!.seedling).toEqual(plain);
  });

  it('only a ready pod can be planted', () => {
    expect(plantInRow(row(flying), 0, T0, GROW).ok).toBe(false);
    const planted = ok(plantInRow(row(hatched([plain])), 0, T0, GROW));
    expect(plantInRow(planted, 0, T0, GROW).ok).toBe(false);
  });

  it('places keep arrival order: a new seed goes at the end, a closed place closes up', () => {
    const s = row(hatched([plain]), flying);
    expect(seedPlace(s)).toBe(2);
    expect(ok(letDrift(s, 0, T0)).nursery.map((n) => n.clearing)).toEqual([flying]);
  });

  it('the stowaway is planted with the pick, in a new place at the end (#206)', () => {
    const s = ok(plantInRow(row(hatched([plain], [spotted]), flying), 0, T0, GROW));
    expect(s.nursery.map((n) => n.clearing!.stage)).toEqual(['planted', 'pairing', 'planted']);
    expect(plantedIn(s, 2)!.seedling).toEqual(spotted);
  });
});

describe('a pod can raise none: let them all drift (D228)', () => {
  it('a ready pod, wrapped or open, can drift whole; a bee still out can\'t', () => {
    const s = row(hatched([plain, carrier]), flying);
    expect([canDrift(s, 0, T0), canDrift(s, 1, T0)]).toEqual([true, false]);
    expect(ok(letDrift(s, 0, T0)).nursery).toHaveLength(1);
    expect(letDrift(s, 1, T0).ok).toBe(false);
  });

  it('a planted seed can drift until it sprouts and speaks; a sprout or a named friend can\'t', () => {
    const planted = ok(plantInRow(row(hatched([plain])), 0, T0, GROW));
    const sproutAt = T0 + plantedIn(planted, 0)!.growMs;
    expect(canDrift(planted, 0, sproutAt - 1)).toBe(true);
    expect(canDrift(planted, 0, sproutAt)).toBe(false);
    expect(canDrift(ok(nameInRow(planted, 0, sproutAt, pace, 'Fern')), 0, sproutAt)).toBe(false);
  });
});
