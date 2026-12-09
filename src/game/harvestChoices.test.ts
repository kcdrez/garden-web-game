import { describe, expect, it } from 'vitest';
import { harvestChoices, harvestUses, markChoicesSeen, newChoices, oneTapUse } from './harvestChoices';
import { newGame, type GameState } from './state';
import { P, T0, ripe, withFriend, withReady } from './testing';

/** A built hive (and so the Almanac): flowers can go to the bees, anything to notes. */
const withHive = (s: GameState): GameState => ({ ...s, hive: { ...s.hive, built: true } });

describe('harvest choices', () => {
  it('before the hive, a ready crop can only be sold: one tap sells it', () => {
    const s = ripe(newGame(T0), T0, 'sunflower');
    expect(harvestChoices(s, P, T0)).toEqual(['sell']);
    expect(oneTapUse(s, P, T0, null)).toBe('sell');
  });

  it('with the hive: a flower has bees and notes, a radish notes and Let it stay', () => {
    expect(harvestChoices(withHive(ripe(newGame(T0), T0, 'sunflower')), P, T0)).toEqual(['sell', 'bees', 'notes']);
    const { s, readyAt } = withReady('radish');
    expect(harvestChoices(s, P, readyAt)).toEqual(['sell', 'notes', 'stay']);
    expect(harvestChoices(withHive(ripe(newGame(T0), T0, 'carrot')), P, T0)).toEqual(['sell', 'notes']);
  });

  it('nothing to choose on a growing plot, an empty one or a friend', () => {
    const { s, readyAt } = withReady('radish');
    expect(harvestChoices(s, P, readyAt - 1)).toEqual([]);
    expect(harvestChoices(s, P + 1, readyAt)).toEqual([]);
    const friend = withFriend();
    expect(harvestChoices(friend.s, P, friend.at)).toEqual([]);
  });

  it('"Harvest to" options appear as they unlock', () => {
    expect(harvestUses(newGame(T0))).toEqual(['sell']);
    expect(harvestUses(withHive(newGame(T0)))).toEqual(['sell', 'bees', 'notes']);
  });
});

describe('one tap', () => {
  const flower = withHive(ripe(newGame(T0), T0, 'sunflower'));
  const carrot = withHive(ripe(newGame(T0), T0, 'carrot'));

  it('asks when there is more than one choice and nothing is picked', () => {
    expect(oneTapUse(flower, P, T0, null)).toBeNull();
  });

  it('goes to the picked place when the plant can go there', () => {
    expect(oneTapUse(flower, P, T0, 'bees')).toBe('bees');
    expect(oneTapUse(carrot, P, T0, 'notes')).toBe('notes');
  });

  it("never re-routes: a carrot with Bees picked, or a full hive, asks instead", () => {
    expect(oneTapUse(carrot, P, T0, 'bees')).toBeNull();
    const full = { ...flower, hive: { ...flower.hive, queue: Array(5).fill('sunflower') } };
    expect(oneTapUse(full, P, T0, 'bees')).toBeNull();
  });

  it('a plant that could stay always asks, even with a pick it can take (KC #37)', () => {
    const { s, readyAt } = withReady('radish');
    expect(oneTapUse(s, P, readyAt, 'sell')).toBeNull();
    expect(oneTapUse(s, P, readyAt, 'notes')).toBeNull();
    expect(oneTapUse(s, P, readyAt, null)).toBeNull();
  });
});

describe('new choices', () => {
  it('sell is known from the start; others are new until marked', () => {
    const s = newGame(T0);
    expect(newChoices(s, ['sell', 'notes', 'stay'])).toEqual(['notes', 'stay']);
    const seen = markChoicesSeen(s, ['sell', 'notes', 'stay']);
    expect(newChoices(seen, ['sell', 'bees', 'notes', 'stay'])).toEqual(['bees']);
    expect(markChoicesSeen(seen, ['notes'])).toBe(seen);
  });
});
