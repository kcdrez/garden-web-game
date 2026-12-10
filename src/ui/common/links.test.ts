import { describe, expect, it } from 'vitest';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { canLink, linkWords } from './links';

describe('links in plain text (D40)', () => {
  const fresh = newGame(T0);
  const withFlowers = { ...fresh, seedsSeen: [...fresh.seedsSeen, 'sunflower' as const] };

  it('name where they go, short on screen and in full for screen readers', () => {
    expect(linkWords({ to: 'place', place: 'well' })).toEqual({ text: '🪣 Well', label: 'Go to Well' });
    expect(linkWords({ to: 'seed', plant: 'pumpkin' })).toEqual({ text: '🎃 Pumpkin', label: 'Go to pumpkin seeds' });
    expect(linkWords({ to: 'kind', kind: 'flower' })).toEqual({ text: 'flowers', label: 'Go to flower seeds' });
    expect(linkWords({ to: 'research', id: 'soil2' })).toEqual({ text: 'Soil 2', label: 'Go to Soil 2 in the Almanac', mark: 'soil' });
  });

  it('a kind links only once its tab is there', () => {
    expect(canLink(fresh, { to: 'kind', kind: 'flower' })).toBe(false);
    expect(canLink(withFlowers, { to: 'kind', kind: 'flower' })).toBe(true);
  });

  it('a seed links only once it is in the tray', () => {
    expect(canLink(fresh, { to: 'seed', plant: 'giantPumpkin' })).toBe(false);
    expect(canLink(withFlowers, { to: 'seed', plant: 'sunflower' })).toBe(true);
  });
});
