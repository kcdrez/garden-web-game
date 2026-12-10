import { describe, expect, it } from 'vitest';
import { newGame, type GameState } from '../../game/state';
import { T0 } from '../../game/testing';
import { plainText } from '../common/links';
import { howMoreText, nextLine, seedSourceText, seedSourceWords, signLabel, signTitle, signWords } from './signLabels';

const base = (extra: Partial<GameState> = {}): GameState => ({ ...newGame(T0), seedsSeen: ['radish', 'sunflower'], ...extra });
const soil2 = base({ research: { done: ['soil1', 'soil2'], current: null } });
const line = (pieces: ReturnType<typeof nextLine>) => pieces.map(plainText).join('');

describe('the row-marker sign and its card (D164, phase-3 words §8)', () => {
  it('its board words, title and label', () => {
    expect(signWords('veggie', false)).toEqual(['More', 'veggies']);
    expect(signWords('flower', true)).toEqual(['More']);
    expect(signTitle('flower')).toBe('More flowers');
    expect(signLabel('flower', 'lavender')).toBe('More flowers, next: lavender');
    expect(signLabel('veggie', null)).toBe('More veggies');
  });

  it('how more come, per kind', () => {
    expect(plainText(howMoreText('veggie'))).toBe('🪙 New veggies show up as you earn coins.');
    expect(plainText(howMoreText('flower'))).toBe('🐦 Birds bring new flowers when a plant goes to seed. Some come from the 📖 Almanac.');
    expect(plainText(howMoreText('fruit'))).toBe('📖 New fruits come from studying in the 📖 Almanac.');
  });

  it('the Next line links the parent, and Soil 2 until it is learned', () => {
    const before = nextLine(base(), 'lavender');
    expect(line(before)).toBe('Next: 🪻 Lavender · Birds bring it when 🌻 Sunflower goes to seed · After 🌱 Soil 2.');
    expect(before.map((p) => p.link)).toEqual([{ to: 'seed', plant: 'sunflower' }, { to: 'research', id: 'soil2' }]);
    expect(line(nextLine(soil2, 'clover'))).toBe('Next: 🍀 Clover · Birds bring it when 🫛 Peas goes to seed.');
  });

  it('a seed card says where birds or the Almanac brought it; a priced seed says nothing', () => {
    const learned = base({ relatives: ['lavender'], seedsSeen: ['sunflower', 'lavender'] });
    expect(plainText(seedSourceText(learned, 'lavender')!)).toBe('🐦 Birds brought it from your 🌻 Sunflower');
    expect(seedSourceWords(learned, 'lavender')).toBe('Birds brought it from your sunflower');
    expect(plainText(seedSourceText(base(), 'corn')!)).toBe('📖 From 🌱 Soil 1 in the Almanac');
    expect(seedSourceWords(base(), 'corn')).toBe('From Soil 1 in the Almanac');
    expect([seedSourceText(base(), 'lavender'), seedSourceText(learned, 'sunflower'), seedSourceText(base(), 'hybrid')]).toEqual([null, null, null]);
  });
});
