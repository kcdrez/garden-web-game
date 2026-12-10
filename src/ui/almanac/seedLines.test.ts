import { describe, expect, it } from 'vitest';
import { PLANTS } from '../../game/content';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { levelSeedLines } from './seedLines';

const s = newGame(T0);
const learned = { ...s, research: { done: ['soil1' as const], current: null } };

describe('a level that opens a seed shows its seed card lines (j2)', () => {
  it('Soil 1: corn, named as the level says it, with the card’s numbers (costs number first, gains icon first)', () => {
    const corn = PLANTS.corn;
    expect(levelSeedLines(s, 'soil1')).toEqual([{
      key: 'corn', name: '🌽 Corn', plant: [`−${corn.seedPrice} 🪙`, `−${corn.waterCost} 💧`], get: [`🪙 ${corn.sellPrice}`, 'in 2h'], regrow: undefined,
      spoken: `Corn. Plant: costs ${corn.seedPrice} Coins and ${corn.waterCost} Water. Get ${corn.sellPrice} Coins in 2 hours.`,
    }]);
  });

  it('a flower gets its honey, a fruit its regrow; once notes are open, Get offers them', () => {
    expect(levelSeedLines(s, 'water2')[0].get.join(' ')).toMatch(/^🪙 \d+ or 🍯 \d+ in /);
    expect(levelSeedLines(s, 'soil3')[0].regrow?.join(' ')).toMatch(/^−\d+ 💧 → 🪙 \d+ in 30m$/);
    expect(levelSeedLines(learned, 'water2')[0].get.join(' ')).toMatch(/ or 📖 \d+ in /);
  });

  it('each tag is its own piece, so a number never splits from its icon (J1)', () => {
    expect(levelSeedLines(s, 'soil3')[0].regrow).toEqual([expect.stringMatching(/^−\d+ 💧$/), '→', expect.stringMatching(/^🪙 \d+$/), 'in 30m']);
  });

  it('two seeds: a block each, by name, the cherry first; a level with no seed has none', () => {
    expect(levelSeedLines(s, 'soil5').map((seed) => seed.name)).toEqual(['🍒 Cherry tree', '🍎 Apple tree']);
    expect(levelSeedLines(s, 'water1')).toEqual([]);
  });
});
