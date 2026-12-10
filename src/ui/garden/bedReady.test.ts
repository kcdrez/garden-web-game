import { describe, expect, it } from 'vitest';
import { newGame } from '../../game/state';
import { GIFT_MS, T0, withFriend, withReady } from '../../game/testing';
import { bedReadyCount } from './bedReady';

describe("the bed's ready count (the Garden tab's badge, D120)", () => {
  it('is 0 on a new bed', () => {
    expect(bedReadyCount(newGame(T0), T0)).toBe(0);
  });

  it('counts a plant once it is ready to harvest, not while it grows', () => {
    const { s, readyAt } = withReady();
    expect(bedReadyCount(s, readyAt - 1)).toBe(0);
    expect(bedReadyCount(s, readyAt)).toBe(1);
  });

  it('counts a kept plant only once their gift is ripe (the ✓ Gift pip)', () => {
    const { s, at } = withFriend();
    expect(bedReadyCount(s, at)).toBe(0);
    expect(bedReadyCount(s, at + GIFT_MS)).toBe(1);
  });
});
