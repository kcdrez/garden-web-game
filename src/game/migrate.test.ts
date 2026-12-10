import { describe, expect, it } from 'vitest';
import { migrateSave } from './migrate';
import { nextPot } from './potBuilds';
import { newGame, type GameState } from './state';
import { T0, herbal, pastTutorial, withPairs } from './testing';
import { tutorialDone } from './tutorial';

/** A v22 save: today's shape without test 2's clearing and seedlings, and no hybrid in the counts. */
function v22(s: GameState) {
  const { clearing: _c, seedlings: _s, seeds: { hybrid: _h, ...seeds }, harvested: { hybrid: _hh, ...harvested }, ...rest } = s;
  return { ...rest, seeds, harvested, version: 22 };
}

/** A v21 save: v22 without the tutorial's fields (gift seeds, the hive's `unlocked`). */
function v21(s: GameState) {
  const { giftSeeds: _g, hive: { unlocked: _u, ...hive }, ...rest } = v22(s);
  return { ...rest, hive, version: 21 };
}

/** A v20 save: v21 without the D52 pot fields. */
function v20(s: GameState) {
  const { loosePots: _l, potBuild: _b, ...rest } = v21(s);
  return { ...rest, version: 20 };
}

describe('save migration', () => {
  it('keeps a current save and drops one older than v20', () => {
    const s = newGame(T0);
    expect(migrateSave(s)).toBe(s);
    expect(migrateSave({ version: 19 })).toBeNull();
    expect(migrateSave({})).toBeNull();
  });

  it('v20: pots on the bed count as owned; no gift on top', () => {
    const pots = herbal().pots.slice();
    pots[6] = { herb: null };
    pots[7] = { herb: { plant: 'basil', plantedAt: T0 } };
    const s = migrateSave(v20({ ...herbal(), pots }))!;
    expect(s).toMatchObject({ version: 23, loosePots: 0, potBuild: null });
    expect(nextPot(s)).toEqual({ cost: 300, buildMs: 15 * 60_000 });
  });

  it('v20 with Herbs 1 and no pot gets the gift; without Herbs 1, nothing', () => {
    expect(migrateSave(v20(herbal()))!.loosePots).toBe(1);
    expect(migrateSave(v20(newGame(T0)))!.loosePots).toBe(0);
  });
});

describe('save migration v21 → v22 (the tutorial, D61–D65)', () => {
  it('a save past the first pumpkin is past the tutorial, with no gift, and its hive stays open', () => {
    const old = { ...pastTutorial(newGame(T0)), seedsSeen: ['radish', 'lettuce', 'sunflower', 'peas'] } as GameState;
    const s = migrateSave(v21(old))!;
    expect(s).toMatchObject({ version: 23, giftSeeds: [], hive: { unlocked: true } });
    expect(tutorialDone(s)).toBe(true);
    expect(s.seedsSeen).toEqual(['radish', 'sunflower', 'peas']); // lettuce left the starting seeds
  });

  it('a save that owns the Hive is past it too', () => {
    const built = { ...newGame(T0), hive: { ...newGame(T0).hive, built: true } };
    expect(tutorialDone(migrateSave(v21(built))!)).toBe(true);
  });

  it('a save mid-tutorial keeps only its seeds in the tray (and any seed in hand); the hive waits for a bloom', () => {
    const base = newGame(T0);
    const old = { ...base, seedsSeen: ['radish', 'lettuce', 'sunflower', 'carrot', 'peas'], seeds: { ...base.seeds, peas: 1 } } as GameState;
    const s = migrateSave(v21(old))!;
    expect(s.seedsSeen).toEqual(['radish', 'carrot', 'peas']);
    expect(s.hive.unlocked).toBe(false);
  });
});

describe('save migration v22 → v23 (test 2, D105: the Meadow carries over)', () => {
  it('keeps the Meadow and the garden, with an empty clearing, no seedlings and the hybrid counted at 0', () => {
    const meadow = withPairs(7);
    const s = migrateSave(v22(meadow))!;
    expect(s).toEqual(meadow);
    expect(s).toMatchObject({ version: 23, clearing: null, seedlings: [] });
    expect([s.seeds.hybrid, s.harvested.hybrid]).toEqual([0, 0]);
  });

  it('older saves come through v22 → v23 too', () => {
    expect(migrateSave(v21(newGame(T0)))).toMatchObject({ version: 23, clearing: null, seedlings: [] });
  });
});
