import { describe, expect, it } from 'vitest';
import { ancestorText, childOfText, lookWords, patternWords } from './lookLabels';

const PLUM = { hue: 296, saturation: 55, brightness: 45 };
const BUTTER = { hue: 54, saturation: 35, brightness: 98 };

describe('the look in words (Arthur\'s spec §2)', () => {
  it('colour and kind, then the pattern in its colour, lower case', () => {
    expect(lookWords('pumpkin', PLUM, { kind: 'spots', colour: BUTTER })).toBe('Plum pumpkin, butter spots');
    expect(lookWords('radish', BUTTER, { kind: 'rings', colour: PLUM })).toBe('Butter radish, plum rings');
    expect(lookWords('pumpkin', PLUM, { kind: 'dipped', colour: BUTTER })).toBe('Plum pumpkin, dipped in butter');
  });

  it('plain, and the hybrid, say colour and kind only', () => {
    expect(lookWords('pumpkin', PLUM, { kind: 'plain' })).toBe('Plum pumpkin');
    expect(lookWords('hybrid', { hue: 150, saturation: 40, brightness: 80 })).toBe('Mint hybrid');
    expect(patternWords({ kind: 'plain' })).toBeNull();
  });
});

describe('the lineage line', () => {
  it('whom they came from, and their nearest starter ancestor from two generations down', () => {
    expect(childOfText('Bramble', 'Moss')).toBe('Child of Bramble and Moss');
    expect([1, 2, 3, 4].map((g) => ancestorText('Moss', g))).toEqual([
      null, "Moss's grandchild", "Moss's great-grandchild", "Moss's great-great-grandchild",
    ]);
  });
});
