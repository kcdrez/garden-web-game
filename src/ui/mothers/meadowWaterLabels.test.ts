import { describe, expect, it } from 'vitest';
import type { WellMothers } from '../../game/wellMothers';
import { flowLineText, meadowDrinks, mothersNoteText, nextToWakeText, plantingShareText, upkeepEachText } from './meadowWaterLabels';

const w = (extra: Partial<WellMothers>) => ({ nextToDrink: null, freeSeats: 0, upkeepAll: 6, upkeepEach: 4, ...extra }) as WellMothers;

describe('the Meadow’s water words (phase-3 words §1)', () => {
  it('says who wakes next with "room" (D106, D107)', () => {
    expect(nextToWakeText(w({ nextToDrink: 'Moss' }))).toBe('Moss wakes next, when the Well has room.');
    expect(nextToWakeText(w({ freeSeats: 0 }))).toBe('No room to spare: the next plant to move to the Meadow rests.');
    expect(nextToWakeText(w({ freeSeats: 1 }))).toBe('Room for 1 more: the next plant to move to the Meadow is awake.');
    expect(nextToWakeText(w({ freeSeats: 2 }))).toBe('Room for 2 more: the next 2 to move to the Meadow are awake.');
  });

  it('the panel note and the Well row: plants drink, no share math', () => {
    expect(flowLineText(w({}))).toBe('−6 💧/hr for awake plants');
    expect(mothersNoteText(w({}))).toBe('Awake plants drink 6 💧/hr in all.');
    expect(upkeepEachText(w({}))).toBe('All plants awake in the Meadow drink 4 💧/hr each. Resting plants drink nothing.');
    expect(plantingShareText(w({ seats: 5 }))).toBe('The Well keeps most of its Water for planting, so up to 5 can be awake.');
  });

  it('in the Meadow start plants drink nothing, so the water words don\'t show (D183 item 2)', () => {
    expect([meadowDrinks(w({})), meadowDrinks(w({ upkeepEach: 0, upkeepAll: 0 }))]).toEqual([true, false]);
  });
});
