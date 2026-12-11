import { describe, expect, it } from 'vitest';
import { harvestChoices, markChoicesSeen, newChoices, oneTapUse } from './harvestChoices';
import { newGame, type GameState } from './state';
import { P, T0, ripe, withFriend, withReady } from './testing';

/** A built hive (and so the Almanac): flowers can go to the bees, anything to notes. */
/** The hive built and Soil 1 learned, so bees, notes and Let it stay are all open (R16). */
const withHive = (s: GameState): GameState => ({ ...s, hive: { ...s.hive, built: true }, research: { done: ['soil1'], current: null } });

describe('harvest choices', () => {
  it('before the hive, a ready crop can only be sold: one tap sells a veggie', () => {
    const s = ripe(newGame(T0), T0, 'carrot');
    expect(harvestChoices(s, P, T0)).toEqual(['sell']);
    expect(oneTapUse(s, P, T0)).toBe('sell');
  });

  it('a ready flower asks until the hive is started (D65); from its build the bees can take it (D174)', () => {
    const s = ripe(newGame(T0), T0, 'sunflower');
    expect(harvestChoices(s, P, T0)).toEqual(['sell']);
    expect(oneTapUse(s, P, T0)).toBeNull();
    const building = { ...s, hive: { ...s.hive, buildStartedAt: T0 } };
    expect(harvestChoices(building, P, T0)).toEqual(['sell', 'bees']);
    expect(oneTapUse(building, P, T0)).toBeNull();
    const built = { ...s, hive: { ...s.hive, built: true } };
    expect(harvestChoices(built, P, T0)).toEqual(['sell', 'bees']);
  });

  it('with the hive: a flower has bees and notes, a radish notes and Let it stay', () => {
    expect(harvestChoices(withHive(ripe(newGame(T0), T0, 'sunflower')), P, T0)).toEqual(['sell', 'bees', 'notes']);
    const { s, readyAt } = withReady('radish');
    expect(harvestChoices(s, P, readyAt)).toEqual(['sell', 'notes', 'stay']);
    expect(harvestChoices(withHive(ripe(newGame(T0), T0, 'carrot')), P, T0)).toEqual(['sell', 'notes']);
  });

  it('hidden places drop out (the Meadow start hides bees and notes): a flower stops waiting for the hive', () => {
    const hidden = ['bees', 'notes'] as const;
    const flower = withHive(ripe(newGame(T0), T0, 'sunflower'));
    expect(harvestChoices(flower, P, T0, [...hidden])).toEqual(['sell']);
    expect(oneTapUse(ripe(newGame(T0), T0, 'sunflower'), P, T0, [...hidden])).toBe('sell');
    const { s, readyAt } = withReady('radish');
    expect(harvestChoices(s, P, readyAt, [...hidden])).toEqual(['sell', 'stay']);
  });

  it('nothing to choose on a growing plot, an empty one or a friend', () => {
    const { s, readyAt } = withReady('radish');
    expect(harvestChoices(s, P, readyAt - 1)).toEqual([]);
    expect(harvestChoices(s, P + 1, readyAt)).toEqual([]);
    const friend = withFriend();
    expect(harvestChoices(friend.s, P, friend.at)).toEqual([]);
  });
});

describe('one tap', () => {
  it('asks when there is more than one place to go', () => {
    expect(oneTapUse(withHive(ripe(newGame(T0), T0, 'sunflower')), P, T0)).toBeNull();
    expect(oneTapUse(withHive(ripe(newGame(T0), T0, 'carrot')), P, T0)).toBeNull();
  });

  it('a plant that could stay always asks (KC #37)', () => {
    const { s, readyAt } = withReady('radish');
    expect(oneTapUse(s, P, readyAt)).toBeNull();
  });

  it('nothing to tap on a plot that is not ready', () => {
    const { s, readyAt } = withReady('radish');
    expect(oneTapUse(s, P, readyAt - 1)).toBeNull();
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
