import { describe, expect, it } from 'vitest';
import type { WellMothers } from '../../game/wellMothers';
import { plainText } from '../common/links';
import { cancelWakeText, lineSeedsButtonText, mothersNoteText, nextToWakeText, plantingShareText, pouchLine, rootedStateNote, spotLabel, switchHalfClass, switchSublines, upkeepEachText, WELL_REST_LINE, whoRestsText } from './labels';
import { awakeCountText, shownState, spotWord, stateWord } from './stateWords';

const w = (extra: Partial<WellMothers>) => ({ nextToDrink: null, freeSeats: 0, upkeepAll: 6, upkeepEach: 4, ...extra }) as WellMothers;

describe('the meadow’s words (W1, no "friend" on screen)', () => {
  it('says who wakes next with "water for N awake" and "the next to move to the Meadow" (D106, D107)', () => {
    expect(nextToWakeText(w({ nextToDrink: 'Pip' }))).toBe("Next to wake when there's Water: Pip.");
    expect(nextToWakeText(w({ freeSeats: 0 }))).toBe('No Water for more awake: the next to move to the Meadow rests.');
    expect(nextToWakeText(w({ freeSeats: 1 }))).toBe('Water for 1 more awake: the next to move to the Meadow is awake.');
    expect(nextToWakeText(w({ freeSeats: 2 }))).toBe('Water for 2 more awake: the next 2 to move to the Meadow are awake.');
  });

  it('the panel note and the well row', () => {
    expect(mothersNoteText(w({}))).toBe('Awake plants use 6 💧/hr in all.');
    expect(upkeepEachText(w({}))).toBe('Everyone awake in the Meadow: 4 💧/hr each. Resting costs nothing.');
    expect(plantingShareText(w({ plantingShare: 0.5, flow: 20, seats: 3 }))).toBe('Planting always gets 50% of the flow (10 of 20 💧/hr), so 3 can be awake.');
  });

  it('a Meadow spot: the lower-case word under them, and what a screen reader hears (D81); one rest state (D148)', () => {
    expect([spotWord('drinking'), spotWord('napping'), spotWord('resting')]).toEqual(['awake', 'resting', 'resting']);
    expect(spotLabel('Pip', 'resting', '⏸ 9h')).toBe('Pip, resting, gift ⏸ 9h');
  });

  it('the state box shows only when the Well rested them (and pollinating); the switch says the rest (D114, #160, D148)', () => {
    expect(rootedStateNote('drinking', 5, null)).toBeNull();
    expect(rootedStateNote('resting', 5, null)).toBeNull();
    expect(plainText(rootedStateNote('napping', 5, null)!)).toBe(
      "Resting until the 🪣 Well has room: it has Water for 5 awake. They wake on their own when there's Water for them. Nothing is lost.");
    expect(WELL_REST_LINE).toBe('Resting until the Well has room');
  });

  it('Cancel on "Who rests instead?" says they go on resting, whatever rested them (D148)', () => {
    expect(cancelWakeText('Pip')).toBe('Pip goes on resting');
  });

  it('the switch halves carry fixed sublines, and say them to screen readers (#160 A)', () => {
    expect(switchSublines(1)).toEqual({
      drinking: { shown: '1 💧/hr · Gift grows', spoken: 'Awake, 1 Water an hour, gift grows' },
      resting: { shown: 'No Water · Gift waits', spoken: 'Resting, no Water, gift waits' },
    });
    expect([switchHalfClass('drinking', true), switchHalfClass('resting', true), switchHalfClass('resting', false)]).toEqual(['chosen', 'chosen rest', '']);
  });

  it('the seed button: a full take, a split gift (D79), or Pouch full', () => {
    expect(lineSeedsButtonText('🎃', { seeds: 3, kept: null })).toBe('Take 3 🎃 seeds');
    expect(lineSeedsButtonText('🎃', { seeds: 1, kept: { currency: 'coins', amount: 128 } })).toBe('Take 1 🎃 seed + 128 🪙');
    expect(lineSeedsButtonText('🎃', { seeds: 2, kept: { currency: 'honey', amount: 6 } })).toBe('Take 2 🎃 seeds + 6 🍯');
    expect(lineSeedsButtonText('🎃', { seeds: 0, kept: null })).toBe('Pouch full');
  });

  it('the pouch subline shows the change, and no arrow when nothing changes', () => {
    expect(pouchLine('Pip', 4, 1)).toEqual({ before: "Pip's pouch: 4 → ", after: 5, total: ' of 5' });
    expect(pouchLine('Pip', 5, 0)).toEqual({ before: "Pip's pouch: 5", after: null, total: ' of 5' });
  });

  it('the Well\'s case and resting by choice look the same: 🌙 Resting (D148, D153)', () => {
    expect([shownState('drinking'), shownState('napping'), shownState('resting')]).toEqual(['drinking', 'resting', 'resting']);
    expect([stateWord('drinking'), stateWord('napping')]).toEqual(['Awake', 'Resting']);
  });

  it('the awake count and "Who rests instead?" say awake and wake, never drink or cups (D78, D106)', () => {
    expect(awakeCountText(5, 8)).toBe('5 of 8 awake');
    expect(whoRestsText(5, 'Pip')).toBe('The Well has Water for 5 awake. Pick one to rest so Pip can wake. Your pick sticks.');
  });
});
