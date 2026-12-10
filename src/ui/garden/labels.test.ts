import { describe, expect, it } from 'vitest';
import { PLANTS } from '../../game/content';
import { emptyPlotLabel, emptyTagText } from './labels';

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
