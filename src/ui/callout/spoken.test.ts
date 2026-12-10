import { describe, expect, it } from 'vitest';
import { calloutSpoken } from './spoken';

describe('calloutSpoken', () => {
  it('ends the title with a full stop before the sub', () => {
    expect(calloutSpoken('Need 3 more Coins', 'Harvest to earn some')).toBe('Need 3 more Coins. Harvest to earn some');
  });

  it("doesn't double the stop when the title already ends a sentence", () => {
    expect(calloutSpoken('Opens when your first pumpkin comes in.', 'Grow one')).toBe('Opens when your first pumpkin comes in. Grow one');
    expect(calloutSpoken('Ready!', 'Tap to harvest')).toBe('Ready! Tap to harvest');
  });

  it('reads just the title when there is no sub', () => {
    expect(calloutSpoken('Kept plants stay')).toBe('Kept plants stay.');
  });
});
