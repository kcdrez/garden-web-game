import { describe, expect, it } from 'vitest';
import { newGame } from './state';
import { isStuck } from './stuck';
import { P, T0, ok, withFriend, withSeed } from './testing';
import { plant } from './plots';

describe('stuck detection', () => {
  it('is not stuck at the start, or while anything grows', () => {
    expect(isStuck(newGame(T0), T0)).toBe(false);
    expect(isStuck(ok(plant(withSeed(newGame(T0)), P, 'radish', T0)), T0)).toBe(false);
  });

  it('is stuck with no coins, no seeds and an empty garden', () => {
    const base = newGame(T0);
    expect(isStuck({ ...base, coins: 0, seeds: { ...base.seeds, radish: 0 } }, T0)).toBe(true);
  });

  it("doesn't count a friend's plot as a growing crop", () => {
    // Befriending your last crop (or spending your last coins with only a friend left) leaves you stuck.
    const { s, at } = withFriend();
    const broke = { ...s, coins: 0, seeds: { ...s.seeds, radish: 0 } };
    expect(isStuck(broke, at)).toBe(true);
    expect(isStuck({ ...broke, coins: 1 }, at)).toBe(false);
  });
});
