import { describe, expect, it } from 'vitest';
import { BPLUS_PACE, HOUR } from './content';
import { collectMotherGift, changeMothers } from './mothers';
import { canWake, restMother, wakeEveryone, wakeMother, wakeNeedsChoice } from './restSwitch';
import { newGame } from './state';
import { GIFT_MS, T0, mother, ok, states, withMothers } from './testing';

describe('rest switch and "Who rests instead?"', () => {
  it('resting a drinker lets the oldest napping mother drink', () => {
    const s = withMothers(7);
    expect(states(s, T0)).toBe('drinking drinking drinking drinking drinking napping napping');
    const r = ok(restMother(s, 2, T0 + 5));
    expect(states(r, T0 + 5)).toBe('drinking drinking resting drinking drinking drinking napping');
    expect(restMother(r, 2, T0 + 6)).toEqual({ ok: false, error: 'M2 is already resting' });
    expect(restMother(r, 9, T0 + 6).ok).toBe(false);
  });

  it('waking with a free seat needs no choice', () => {
    const s = ok(restMother(withMothers(3), 1, T0 + 5));
    expect(wakeNeedsChoice(s, 1, T0 + 6)).toBe(false);
    const w = ok(wakeMother(s, 1, T0 + 6));
    expect(states(w, T0 + 6)).toBe('drinking drinking drinking');
    expect(wakeMother(w, 1, T0 + 7)).toEqual({ ok: false, error: 'M1 is already awake' });
  });

  it('waking with every seat taken needs a drinking mother to rest instead', () => {
    const s = ok(restMother(withMothers(7), 1, T0 + 5)); // M5 takes the seat; M6 naps
    expect(wakeNeedsChoice(s, 1, T0 + 6)).toBe(true);
    expect(wakeNeedsChoice(s, 0, T0 + 6)).toBe(false); // not resting
    expect(wakeMother(s, 1, T0 + 6)).toEqual({ ok: false, error: 'Choose who rests instead' });
    expect(wakeMother(s, 1, T0 + 6, 6)).toEqual({ ok: false, error: "Only someone awake can rest" });
    expect(wakeMother(s, 1, T0 + 6, 1).ok).toBe(false);
    const w = ok(wakeMother(s, 1, T0 + 6, 3));
    expect(states(w, T0 + 6)).toBe('drinking drinking drinking resting drinking drinking napping');
  });

  it('the choice sticks: she keeps the seat through time, collecting and new graduates', () => {
    // Wake the newest (M6, resting) in place of the oldest (M0).
    let s = ok(restMother(withMothers(7), 6, T0 + 5));
    s = ok(wakeMother(s, 6, T0 + 6, 0));
    expect(states(s, T0 + 6)).toBe('resting drinking drinking drinking drinking napping drinking');
    s = ok(collectMotherGift(s, 1, T0 + GIFT_MS, BPLUS_PACE, () => 0));
    s = changeMothers(s, T0 + GIFT_MS, [...s.mothers!, mother(7, { graduatedAt: T0 + GIFT_MS })]);
    expect(states(s, T0 + 10 * HOUR)).toBe('resting drinking drinking drinking drinking napping drinking napping');
  });

  it('with no seats at all, waking just makes her wait awake (napping)', () => {
    const s = ok(restMother(changeMothers(newGame(T0), T0, [mother(0, { upkeep: 60 })]), 0, T0 + 1));
    expect(wakeNeedsChoice(s, 0, T0 + 2)).toBe(false);
    expect(states(ok(wakeMother(s, 0, T0 + 2)), T0 + 2)).toBe('napping');
  });

  it('a napping mother can be woken: a drinking mother rests in her place', () => {
    const s = withMothers(7); // M5 and M6 nap
    expect(canWake(s, 5, T0 + 1)).toBe(true);
    expect(canWake(s, 0, T0 + 1)).toBe(false); // drinking
    expect(wakeNeedsChoice(s, 5, T0 + 1)).toBe(true);
    expect(wakeMother(s, 5, T0 + 1)).toEqual({ ok: false, error: 'Choose who rests instead' });
    expect(wakeMother(s, 5, T0 + 1, 6)).toEqual({ ok: false, error: "Only someone awake can rest" });
    const w = ok(wakeMother(s, 5, T0 + 1, 2));
    expect(states(w, T0 + 1)).toBe('drinking drinking resting drinking drinking drinking napping');
    // Her choice sticks: later the same.
    expect(states(w, T0 + 10 * HOUR)).toBe('drinking drinking resting drinking drinking drinking napping');
  });

  it("a napping mother with nobody drinking can't be woken (there's no cup to swap)", () => {
    const s = changeMothers(newGame(T0), T0, [mother(0, { upkeep: 60 })]);
    expect(states(s, T0)).toBe('napping');
    expect(canWake(s, 0, T0 + 1)).toBe(false);
    expect(wakeMother(s, 0, T0 + 1).ok).toBe(false);
  });
});

describe('wakeEveryone (the Meadow start hides the switch)', () => {
  it('wakes everyone resting, and leaves a save with no one resting as it is', () => {
    const s = withMothers(3);
    expect(wakeEveryone(s, T0 + 5)).toBe(s);
    const rested = ok(restMother(ok(restMother(s, 0, T0 + 5)), 2, T0 + 6));
    expect(states(rested, T0 + 6)).toBe('resting drinking resting');
    expect(states(wakeEveryone(rested, T0 + 7), T0 + 7)).toBe('drinking drinking drinking');
  });
});
