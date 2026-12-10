import { describe, expect, it, onTestFinished } from 'vitest';
import { PLANT_IDS, PLANTS } from '../../game/content';
import { newGame, type GameState } from '../../game/state';
import { pastTutorial, T0 } from '../../game/testing';
import { plainText } from '../common/links';
import { coinNextLine, howMoreText, nextLine, seedSourceText, seedSourceWords, signLabel, signTitle, signWords } from './signLabels';

const base = (extra: Partial<GameState> = {}): GameState => ({ ...newGame(T0), seedsSeen: ['radish', 'sunflower'], ...extra });
const soil2 = base({ research: { done: ['soil1', 'soil2'], current: null } });
const coinVeggies = PLANT_IDS.filter((id) => PLANTS[id].kind === 'veggie' && PLANTS[id].unlock === 'start');
const line = (pieces: ReturnType<typeof nextLine>) => pieces.map(plainText).join('');

describe('the row-marker sign and its card (D164, phase-3 words §8)', () => {
  it('its board words, title and label', () => {
    expect(signWords('veggie', false)).toEqual(['More', 'veggies']);
    expect(signWords('flower', true)).toEqual(['More']);
    expect(signTitle('flower')).toBe('More flowers');
    expect(signLabel(base(), 'flower')).toBe('More flowers, next: lavender');
    expect(signLabel(base({ seedsSeen: coinVeggies }), 'veggie')).toBe('More veggies');
  });

  it('how more come, per kind; veggies from the Almanac once every coin veggie is met (spec §5)', () => {
    expect(plainText(howMoreText(base(), 'veggie'))).toBe('🪙 New veggies show up as you earn coins.');
    expect(plainText(howMoreText(base({ seedsSeen: coinVeggies }), 'veggie'))).toBe('📖 New veggies come from studying in the 📖 Almanac.');
    expect(plainText(howMoreText(base(), 'flower'))).toBe('🐦 Birds bring new flowers when a plant goes to seed. Some come from the 📖 Almanac.');
    expect(plainText(howMoreText(base(), 'fruit'))).toBe('📖 New fruits come from studying in the 📖 Almanac.');
  });

  it('the next coin seed: its price as a goal, and the Well when it is too small (D173 item 1)', () => {
    const s = pastTutorial(base({ seedsSeen: ['radish', 'sunflower', 'carrot'] }));
    expect(signLabel(s, 'veggie')).toBe(`More veggies, next: peas, ${PLANTS.peas.seedPrice} Coins`);
    expect(line(coinNextLine(s, 'peas'))).toBe(`Next: 🫛 Peas · ${PLANTS.peas.seedPrice} 🪙`);
    const cost = PLANTS.peas.waterCost;
    PLANTS.peas.waterCost = 10_000;
    onTestFinished(() => { PLANTS.peas.waterCost = cost; });
    expect(signLabel(s, 'veggie')).toMatch(/Coins, well too small$/);
    expect(line(coinNextLine(s, 'peas'))).toBe(`Next: 🫛 Peas · ${PLANTS.peas.seedPrice} 🪙 · Needs a bigger 🪣 Well`);
    expect(coinNextLine(s, 'peas')[0].link).toEqual({ to: 'place', place: 'well' });
  });

  it('the Next line links the parent, and Soil 2 until it is learned', () => {
    const before = nextLine(base(), 'lavender');
    expect(line(before)).toBe('Next: 🪻 Lavender · Birds bring it when 🌻 Sunflower goes to seed · After Soil 2.'); // the link's chapter mark is drawn, not text
    expect(before.map((p) => p.link)).toEqual([{ to: 'seed', plant: 'sunflower' }, { to: 'research', id: 'soil2' }]);
    expect(line(nextLine(soil2, 'clover'))).toBe('Next: 🍀 Clover · Birds bring it when 🫛 Peas goes to seed.');
  });

  it('a seed card says where birds or the Almanac brought it; a priced seed says nothing', () => {
    const learned = base({ relatives: ['lavender'], seedsSeen: ['sunflower', 'lavender'] });
    expect(plainText(seedSourceText(learned, 'lavender')!)).toBe('🐦 Birds brought it from your 🌻 Sunflower');
    expect(seedSourceWords(learned, 'lavender')).toBe('Birds brought it from your sunflower');
    expect(plainText(seedSourceText(base(), 'corn')!)).toBe('📖 From Soil 1 in the Almanac');
    expect(seedSourceWords(base(), 'corn')).toBe('From Soil 1 in the Almanac');
    expect([seedSourceText(base(), 'lavender'), seedSourceText(learned, 'sunflower'), seedSourceText(base(), 'hybrid')]).toEqual([null, null, null]);
  });
});
