import { describe, expect, it } from 'vitest';
import type { WellMothers } from '../../game/wellMothers';
import { plainText } from '../common/links';
import { mothersNoteText, nextToDrinkText, rootedRest, stateNote, upkeepEachText } from './labels';

const w = (extra: Partial<WellMothers>) => ({ nextToDrink: null, freeSeats: 0, upkeepAll: 6, upkeepEach: 4, ...extra }) as WellMothers;

describe('the meadow’s words (W1, no "friend" on screen)', () => {
  it('says who drinks next with "one" and "the next to put down roots"', () => {
    expect(nextToDrinkText(w({ freeSeats: 0 }))).toBe('All seats taken: the next to put down roots naps.');
    expect(nextToDrinkText(w({ freeSeats: 1 }))).toBe('1 free: the next one drinks.');
    expect(nextToDrinkText(w({ freeSeats: 2 }))).toBe('2 free: the next 2 drink.');
  });

  it('the panel note and the well row', () => {
    expect(mothersNoteText(w({}))).toBe('They drink 6 💧/hr. Tap one for their gift or to rest them.');
    expect(upkeepEachText(w({}))).toBe('Everyone in the meadow: 4 💧/hr each. Napping and resting cost nothing.');
  });

  it('a rooted plant’s subline after their kind', () => {
    expect(rootedRest('drinking')).toBe(' · Rooted · 💧 Drinking');
  });

  it('every state has a note, so the line never comes and goes (D73)', () => {
    expect(plainText(stateNote('drinking', 1))).toBe('Drinking: 1 💧/hr from your well. Their gift keeps growing.');
    expect(plainText(stateNote('resting', 1))).toMatch(/^Resting: /);
    expect(plainText(stateNote('napping', 1))).toMatch(/^Napping: /);
  });
});
