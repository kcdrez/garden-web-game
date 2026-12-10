import { describe, expect, it } from 'vitest';
import { CORNER_COLUMNS } from '../../game/corners';
import { tipSide } from './potPos';

describe('corner tips', () => {
  it('the left column of corners starts its tip at its left edge (stays on screen)', () => {
    expect(tipSide(0)).toBe('start');
    expect(tipSide(CORNER_COLUMNS)).toBe('start');
    expect(tipSide(1)).toBeUndefined();
    expect(tipSide(CORNER_COLUMNS - 1)).toBeUndefined();
  });
});
