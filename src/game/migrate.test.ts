import { describe, expect, it } from 'vitest';
import { migrateSave } from './migrate';
import { nextPot } from './potBuilds';
import { newGame, type GameState } from './state';
import { T0, herbal } from './testing';

/** A v20 save: today's shape without the D52 pot fields. */
function v20(s: GameState) {
  const { loosePots: _l, potBuild: _b, ...rest } = s;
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
    expect(s).toMatchObject({ version: 21, loosePots: 0, potBuild: null });
    expect(nextPot(s)).toEqual({ cost: 300, buildMs: 15 * 60_000 });
  });

  it('v20 with Herbs 1 and no pot gets the gift; without Herbs 1, nothing', () => {
    expect(migrateSave(v20(herbal()))!.loosePots).toBe(1);
    expect(migrateSave(v20(newGame(T0)))!.loosePots).toBe(0);
  });
});
