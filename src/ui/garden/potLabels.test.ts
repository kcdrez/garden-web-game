import { describe, expect, it } from 'vitest';
import { pickUpMessage, SET_DOWN_MESSAGE } from '../actions/messages';
import {
  emptyPotLabel, fullPotLabel, growingPotLabel, HERB_POT, loosePotWords, MAKE_HERB_POT, makePotLabel, nextTapPlants, herbHelpLine, snipNote,
  pickUpSub, PLACING_TEXT, potHelpSub, SET_DOWN_LABEL,
} from './potLabels';

describe('pot words (D52)', () => {
  it('the pots waiting chip', () => {
    expect(loosePotWords(1)).toEqual({ text: '1 🪴 pot waiting · Place', label: '1 pot waiting by the bed. Place it' });
    expect(loosePotWords(2).text).toBe('2 🪴 pots waiting · Place');
  });

  it('the ＋ corners and the placing mode (D147 items 6 and 8): no hover tips', () => {
    expect(SET_DOWN_LABEL).toBe('Set down a pot here');
    expect(makePotLabel(150)).toBe('Make an herb pot here, 150 Coins, uses the builder');
    expect(MAKE_HERB_POT).toBe('Make herb pot');
    expect(PLACING_TEXT).toBe('🪴 Place a pot · Tap a ＋');
  });

  it('pick up and set down', () => {
    expect(pickUpSub(null)).toBe('Waits by the bed');
    expect(pickUpSub('basil')).toBe('Digs up the basil first');
    expect(pickUpMessage(null)).toBe('🪴 The pot waits by the bed');
    expect(pickUpMessage('basil')).toBe('🪴 Basil dug up · The pot waits by the bed');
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

  it('a full pot says how many plots it helps, how, and what a snip costs (D147 item 6, D150)', () => {
    expect(potHelpSub(4)).toBe('Helping 4 plots');
    expect(potHelpSub(1)).toBe('Helping 1 plot');
    expect(fullPotLabel('basil', 4)).toBe('Basil pot, fully grown, helping 4 plots');
    expect(snipNote(60 * 60_000)).toBe('Snip it and its help stops for 1h while it regrows.');
    expect(herbHelpLine('basil')).toBe('🌿 Nearby plots grow 1.5× faster');
    expect(herbHelpLine('chives')).toBe('🌾 Planting nearby takes half the Water');
  });

});
