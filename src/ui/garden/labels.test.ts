import { describe, expect, it } from 'vitest';
import { PLANTS } from '../../game/content';
import { clearTagText, clearTileLabel, emptyPlotLabel, emptyTagText, lockedLandLabel, lockedLandSub } from './labels';

describe('empty plot tag (#43)', () => {
  it('says "Plant" (the ghost shows which); screen readers hear the name', () => {
    expect(emptyTagText(PLANTS.radish, null)).toBe('Plant');
    expect(emptyPlotLabel(PLANTS.radish, null)).toBe('Plant Radish');
  });

  it("adds chives' water", () => {
    expect(emptyTagText(PLANTS.carrot, 3)).toBe('Plant · 3 💧');
    expect(emptyPlotLabel(PLANTS.carrot, 3)).toBe('Plant Carrot, 3 water');
  });

  it('says nothing for an herb (herbs go in pots)', () => {
    expect(emptyTagText(PLANTS.basil, null)).toBe('');
    expect(emptyPlotLabel(PLANTS.basil, null)).toBeUndefined();
  });
});

describe('clear plot tag (F2)', () => {
  it('reads as words on desktop and as a cost on phone', () => {
    expect(clearTagText(40, false, false)).toBe('Clear · 40 🪙');
    expect(clearTagText(40, false, true)).toBe('−40 🪙');
  });

  it('adds 🔨 while the builder is busy', () => {
    expect(clearTagText(40, true, true)).toBe('🔨 −40 🪙');
  });

  it('is read out in full words', () => {
    expect(clearTileLabel(40, false)).toBe('Clear this plot, 40 coins');
    expect(clearTileLabel(40, true)).toBe('Clear this plot, 40 coins, builder busy');
  });
});

describe('locked land details (D41, #66)', () => {
  it('counts the plots the fenced land adds', () => {
    expect(lockedLandSub()).toBe('6 more plots for the bed');
  });

  it('reads its level without the emoji', () => {
    expect(lockedLandLabel('soil2')).toBe('More land, locked: opens with Soil 2. Show details.');
  });
});
