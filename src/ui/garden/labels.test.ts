import { describe, expect, it } from 'vitest';
import { PLANTS, PLOT_UNLOCKS } from '../../game/content';
import { clearTagText, clearTileLabel, emptyPlotLabel, emptyTagText, KEEP_SUBLINE, keepLabel, lockedLandLabel, lockedLandSub } from './labels';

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

describe('clear plot tag (F2, #69)', () => {
  it('has words and a cost form, never a 🔨', () => {
    expect(clearTagText(40)).toEqual({ long: 'Clear · 40 🪙', short: '−40 🪙' });
  });

  it('every cost fits the 126px switch: at most 4 digits (a 5-digit cost moves the number)', () => {
    expect(Math.max(...PLOT_UNLOCKS.map((u) => u.cost))).toBeLessThan(10_000);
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

describe('the keep button (W1, no "friend" on screen)', () => {
  it('names the plant in lower case, with a one-line subline', () => {
    expect(keepLabel(PLANTS.radish)).toBe('Keep this radish');
    expect(KEEP_SUBLINE).toBe('stays here · gets a name · brings gifts');
  });
});
