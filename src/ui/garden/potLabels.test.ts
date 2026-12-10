import { describe, expect, it } from 'vitest';
import { pickUpMessage, SET_DOWN_MESSAGE } from '../actions/messages';
import {
  emptyPotLabel, fullPotLabel, growingPotLabel, HERB_POT, loosePotWords, makePotSpot, nextTapPlants, pickPausesHelp, pickUpSub, potDigUpSub,
  potHelpSub, potMakingTip, SET_DOWN_SPOT,
} from './potLabels';

describe('pot words (D52)', () => {
  it('the pots waiting chip', () => {
    expect(loosePotWords(1)).toEqual({ text: '1 pot waiting', label: '1 pot waiting by the bed. Set it on an empty corner.' });
    expect(loosePotWords(2).text).toBe('2 pots waiting');
  });

  it('the ＋ corners', () => {
    expect(SET_DOWN_SPOT).toEqual({ tip: 'Set down a pot', label: 'Set down a pot here' });
    expect(makePotSpot(150)).toEqual({ tip: 'Make a pot here · −150 🪙', label: 'Make a pot here, 150 Coins, uses the builder' });
  });

  it('a pot being made', () => {
    expect(potMakingTip(4 * 60_000)).toBe('Making a pot · 4m left');
  });

  it('pick up and set down', () => {
    expect(pickUpSub(null)).toBe('Waits by the bed');
    expect(pickUpSub('basil')).toBe('Digs up the basil first');
    expect(pickUpMessage(null)).toBe('🪴 The pot waits by the bed');
    expect(pickUpMessage('basil')).toBe('🪴 Basil dug up · the pot waits by the bed');
    expect(SET_DOWN_MESSAGE).toBe('🪴 Pot set down');
  });

  it("a ＋ corner's build details name the thing (#94)", () => {
    expect(HERB_POT).toEqual({ face: '🪴', title: 'Herb pot', sub: 'Helps the plots around it' });
  });
});

describe("a pot's details and its name (#101)", () => {
  it('an empty pot says what the next tap plants', () => {
    expect(nextTapPlants('basil')).toBe('Next tap plants 🌿 basil');
    expect(emptyPotLabel(null)).toBe('Empty pot');
    expect(emptyPotLabel('basil')).toBe('Empty pot, plant basil');
  });

  it('a growing pot says when it starts helping', () => {
    expect(growingPotLabel('basil', 39 * 60_000)).toBe('Basil pot, growing, helps in 39 minutes');
  });

  it('a full pot says how many plots it helps, and what picking costs', () => {
    expect(potHelpSub(4)).toBe('Helping 4 plots');
    expect(potHelpSub(1)).toBe('Helping 1 plot');
    expect(fullPotLabel('basil', 4)).toBe('Basil pot, fully grown, helping 4 plots');
    expect(pickPausesHelp(60 * 60_000)).toBe('Picking it pauses its help for 1h.');
  });

  it('dig up says what comes back', () => {
    expect(potDigUpSub(true)).toBe('The seed comes back, the Water does not');
    expect(potDigUpSub(false)).toBe('Frees the pot · nothing comes back');
  });
});
