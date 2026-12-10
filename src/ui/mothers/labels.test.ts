import { describe, expect, it } from 'vitest';
import type { WellMothers } from '../../game/wellMothers';
import { plainText } from '../common/links';
import { cupsText, lineSeedsButtonText, mothersNoteText, nextToWakeText, plantingShareText, pouchLine, spotLabel, stateNote, upkeepEachText, whoRestsText } from './labels';
import { spotWord } from './stateWords';

const w = (extra: Partial<WellMothers>) => ({ nextToDrink: null, freeSeats: 0, upkeepAll: 6, upkeepEach: 4, ...extra }) as WellMothers;

describe('the meadow’s words (W1, no "friend" on screen)', () => {
  it('says who wakes next with "one" and "the next to put down roots"', () => {
    expect(nextToWakeText(w({ nextToDrink: 'Pip' }))).toBe('Next to wake when a cup frees: Pip.');
    expect(nextToWakeText(w({ freeSeats: 0 }))).toBe('All cups taken: the next to put down roots naps.');
    expect(nextToWakeText(w({ freeSeats: 1 }))).toBe('1 cup free: the next to put down roots is awake.');
    expect(nextToWakeText(w({ freeSeats: 2 }))).toBe('2 cups free: the next 2 to put down roots are awake.');
  });

  it('the panel note and the well row', () => {
    expect(mothersNoteText(w({}))).toBe('Awake plants use 6 💧/hr in all. Tap one for their gift or to rest them.');
    expect(upkeepEachText(w({}))).toBe('Everyone awake in the meadow: 4 💧/hr each. Napping and resting cost nothing.');
    expect(plantingShareText(w({ plantingShare: 0.5, flow: 20, seats: 3 }))).toBe('Planting always keeps 50% of the flow (10 of 20 💧/hr), so 3 can be awake.');
  });

  it('a Meadow spot: the lower-case word under them, and what a screen reader hears (D81)', () => {
    expect([spotWord('drinking'), spotWord('napping'), spotWord('resting')]).toEqual(['awake', 'napping', 'resting']);
    expect(spotLabel('Pip', 'resting', '⏸ 9h')).toBe('Pip, resting, gift ⏸ 9h');
  });

  it('every state has a note, so the line never comes and goes (D73)', () => {
    expect(plainText(stateNote('drinking', 1))).toBe('Awake: 1 💧/hr from your well. Their gift keeps growing.');
    expect(plainText(stateNote('resting', 1))).toMatch(/^Resting: /);
    expect(plainText(stateNote('napping', 1))).toMatch(/^Napping: /);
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

  it('the cups and "Who rests instead?" say awake and wake, never drink (D78)', () => {
    expect(cupsText(w({ drinking: 5, total: 8 }))).toBe('☀️ 5 of 8 awake');
    expect(whoRestsText(5, 'Pip')).toBe('All 5 cups are taken. Pick one to rest so Pip can wake. Your pick sticks.');
  });
});
