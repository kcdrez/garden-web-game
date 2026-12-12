import { describe, expect, it } from 'vitest';
import { canDrift, letDrift, openElderSeeds, opensStraight, plantedIn, plantInRow } from './cradle';
import { RAISE_STAGES } from './content';
import type { Seedling } from './hatch';
import { addSpot, seedPlace } from './nursery';
import type { Clearing } from './pairing';
import type { Pattern } from './patterns';
import { podSeed } from './pod';
import type { GameState } from './state';
import { T0, ok, withPairs } from './testing';

const PLAIN: Pattern = { kind: 'plain' };
const SPOTS: Pattern = { kind: 'spots', colour: { hue: 296, saturation: 55, brightness: 45 } };
const seed = (a: Pattern, b: Pattern, pattern: Pattern): Seedling =>
  ({ plant: 'corn', colour: { hue: 2, saturation: 75, brightness: 80 }, personality: 'eager', parents: [0, 1], pattern, copies: [a, b] });
const plain = seed(PLAIN, PLAIN, PLAIN);
const carrier = seed(PLAIN, SPOTS, PLAIN);
const spotted = seed(SPOTS, SPOTS, SPOTS);

/** An opened seed in its place, after a bee's seed still out. */
const hatched = (seeds: Seedling[], extras?: Seedling[]): Clearing =>
  ({ stage: 'hatched', hatchedAt: T0, seen: true, ...podSeed(seeds), ...(extras ? { extras } : {}) });
const flying: Clearing = { stage: 'pairing', startedAt: T0, ms: 60_000, bee: 1, seedling: plain };
const row = (...cells: Clearing[]): GameState => cells.reduce(addSpot, { ...withPairs(), nursery: [] });

describe('the cradle row (D225)', () => {
  it('the pick is the planting: the seed picked grows right in its place, the others drift off', () => {
    const s = ok(plantInRow(row(hatched([plain, carrier, carrier, spotted]), flying), 0, T0, 1));
    expect(plantedIn(s, 0)).toMatchObject({ stage: 'planted', seedling: carrier, plantedAt: T0 });
    expect(s.nursery[1].clearing).toBe(flying); // nothing else moves
    expect(s.seedlings).toEqual([]);
  });

  it('an all-same pod plants its one seed with no pick (it opens straight to its sprout)', () => {
    expect(plantedIn(ok(plantInRow(row(hatched([plain, plain])), 0, T0)), 0)!.seedling).toEqual(plain);
  });

  it('only a ready pod can be planted', () => {
    expect(plantInRow(row(flying), 0, T0).ok).toBe(false);
    const planted = ok(plantInRow(row(hatched([plain])), 0, T0));
    expect(plantInRow(planted, 0, T0).ok).toBe(false);
  });

  it('places keep arrival order: a new seed goes at the end, a closed place closes up', () => {
    const s = row(hatched([plain, carrier]), flying);
    expect(seedPlace(s)).toBe(2);
    expect(ok(letDrift(s, 0, T0)).nursery.map((n) => n.clearing)).toEqual([flying]);
  });

  it('the stowaway is planted with the pick, in a new place at the end (#206)', () => {
    const s = ok(plantInRow(row(hatched([plain], [spotted]), flying), 0, T0));
    expect(s.nursery.map((n) => n.clearing!.stage)).toEqual(['planted', 'pairing', 'planted']);
    expect(plantedIn(s, 2)!.seedling).toEqual(spotted);
  });
});

describe('a seed planted takes its friend number\'s rung of the stage ladder (D263)', () => {
  /** The row's game with `yours` of its rooted plants your friends, the rest elders. */
  const withFriends = (s: GameState, yours = 0): GameState =>
    ({ ...s, mothers: s.mothers!.map((m, i) => (i < yours ? m : { ...m, elder: true as const })) });
  const [first, second, third] = RAISE_STAGES;

  it('the first friend: a 3 s sprout, no leaves or bud, blooming 6 s after the name', () => {
    const s = ok(plantInRow(withFriends(row(hatched([plain]))), 0, T0));
    expect(plantedIn(s, 0)).toMatchObject({ growMs: 3_000, stages: { stagesMs: [], afterNameMs: 6_000 } });
    expect(first.sproutMs).toBe(3_000);
  });

  it('friends in the Meadow and seeds planted before count; a stowaway is the next friend after its pick', () => {
    const s = ok(plantInRow(withFriends(row(hatched([plain], [spotted]))), 0, T0));
    expect(plantedIn(s, 1)).toMatchObject({ growMs: second.sproutMs, stages: { stagesMs: second.stagesMs } });
    const withTwoFriends = ok(plantInRow(withFriends(row(hatched([plain])), 2), 0, T0));
    expect(plantedIn(withTwoFriends, 0)).toMatchObject({ growMs: third.sproutMs, stages: { stagesMs: third.stagesMs } });
  });
});

describe('a mixed pod can raise none: let them all drift (D228, D251)', () => {
  it('a ready mixed pod, wrapped or open, can drift whole; an all-alike one and a bee still out can\'t', () => {
    const s = row(hatched([plain, carrier]), flying, hatched([plain, plain]));
    expect([0, 1, 2].map((i) => canDrift(s, i))).toEqual([true, false, false]);
    expect(ok(letDrift(s, 0, T0)).nursery).toHaveLength(2);
    expect(letDrift(s, 1, T0).ok).toBe(false);
  });

  it('once planted, a seed is raised: no drift', () => {
    const planted = ok(plantInRow(row(hatched([plain])), 0, T0));
    expect(canDrift(planted, 0)).toBe(false);
    expect(letDrift(planted, 0, T0).ok).toBe(false);
  });

  it('an elder\'s own seed and an all-alike pod open straight to their sprout, with no drift; a mixed pod opens to its card', () => {
    const elders = withPairs().mothers!.map((m) => ({ ...m, elder: true as const }));
    const gift = { ...row(hatched([{ ...plain, parents: [1, 1] }])), mothers: elders };
    expect([opensStraight(gift, 0), canDrift(gift, 0)]).toEqual([true, false]);
    const alike = row(hatched([plain, plain]));
    expect([opensStraight(alike, 0), canDrift(alike, 0)]).toEqual([true, false]);
    const mixed = row(hatched([plain, carrier]));
    expect([opensStraight(mixed, 0), canDrift(mixed, 0)]).toEqual([false, true]);
  });
});

describe('the open tap only where it reveals something (#108)', () => {
  const elders = withPairs().mothers!.map((m) => ({ ...m, elder: true as const }));
  const own = (extras?: Seedling[]) => ({ ...row(hatched([{ ...plain, parents: [1, 1] }], extras)), mothers: elders });

  it('an elder\'s own seed opens on its own: planted at the time it opened', () => {
    const opened = openElderSeeds(own());
    expect(plantedIn(opened, 0)).toMatchObject({ plantedAt: T0, seedling: { parents: [1, 1] } });
  });

  it('a cross, or an elder\'s seed with a stowaway, keeps its tap', () => {
    const cross = row(hatched([plain, plain]));
    expect(openElderSeeds(cross)).toBe(cross);
    const stowaway = own([spotted]);
    expect(openElderSeeds(stowaway)).toBe(stowaway);
  });
});
