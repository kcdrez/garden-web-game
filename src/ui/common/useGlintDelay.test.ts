import { describe, expect, it } from 'vitest';
import { glintDelay } from './useGlintDelay';

describe('progress glints in step (D151 item 7)', () => {
  it('starts each bar part-way through the beat, at the page clock\'s phase', () => {
    expect(glintDelay(5000, 2400)).toBe('-200ms');
    expect(glintDelay(7400, 2400)).toBe('-200ms');
    expect(glintDelay(2400, 2400)).toBe('0ms');
  });

  it('falls back to no delay when the beat token is missing', () => {
    expect(glintDelay(5000, Infinity)).toBe('0ms');
  });
});
