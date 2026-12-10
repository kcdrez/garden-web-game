import { describe, expect, it } from 'vitest';
import { pickUpMessage, SET_DOWN_MESSAGE } from '../actions/messages';
import { loosePotWords, makePotSpot, pickUpSub, potMakingTip, SET_DOWN_SPOT } from './potLabels';

describe('pot words (D52)', () => {
  it('the pots waiting chip', () => {
    expect(loosePotWords(1)).toEqual({ text: '1 pot waiting', label: '1 pot waiting by the bed. Set it on an empty corner.' });
    expect(loosePotWords(2).text).toBe('2 pots waiting');
  });

  it('the ＋ corners', () => {
    expect(SET_DOWN_SPOT).toEqual({ tip: 'Set down a pot', label: 'Set down a pot here' });
    expect(makePotSpot(150)).toEqual({ tip: 'Make a pot here · −150 🪙', label: 'Make a pot here, 150 coins, uses the builder' });
  });

  it('a pot being made', () => {
    expect(potMakingTip(4 * 60_000)).toBe('Making a pot · 4m left');
  });

  it('pick up and set down', () => {
    expect(pickUpSub(null)).toBe('waits by the bed');
    expect(pickUpSub('basil')).toBe('digs up the basil first');
    expect(pickUpMessage(null)).toBe('🪴 The pot waits by the bed');
    expect(pickUpMessage('basil')).toBe('🪴 Basil dug up · the pot waits by the bed');
    expect(SET_DOWN_MESSAGE).toBe('🪴 Pot set down');
  });
});
