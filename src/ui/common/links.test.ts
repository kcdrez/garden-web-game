import { describe, expect, it } from 'vitest';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { hiveNoteText } from '../panels/labels';
import { canLink, linkWords, plainText } from './links';

describe('links in plain text (D40)', () => {
  const fresh = newGame(T0);
  const withFlowers = { ...fresh, seedsSeen: [...fresh.seedsSeen, 'sunflower' as const] };

  it('name where they go, short on screen and in full for screen readers', () => {
    expect(linkWords({ to: 'place', place: 'well' })).toEqual({ text: '🪣 Well', label: 'Go to Well' });
    expect(linkWords({ to: 'seed', plant: 'pumpkin' })).toEqual({ text: '🎃 Pumpkin', label: 'Go to pumpkin seeds' });
    expect(linkWords({ to: 'kind', kind: 'flower' })).toEqual({ text: 'flowers', label: 'Go to flower seeds' });
  });

  it('a kind links only once its tab is there', () => {
    expect(canLink(fresh, { to: 'kind', kind: 'flower' })).toBe(false);
    expect(canLink(withFlowers, { to: 'kind', kind: 'flower' })).toBe(true);
  });

  it('a seed links only once it is in the tray', () => {
    expect(canLink(fresh, { to: 'seed', plant: 'giantPumpkin' })).toBe(false);
    expect(canLink(withFlowers, { to: 'seed', plant: 'sunflower' })).toBe(true);
  });

  it('the Hive note links "flowers" when it can, and reads the same either way (#64)', () => {
    expect(hiveNoteText(fresh, 600_000).link).toBeUndefined();
    expect(hiveNoteText(withFlowers, 600_000).link).toEqual({ to: 'kind', kind: 'flower' });
    expect(plainText(hiveNoteText(fresh, 600_000))).toBe('Bees turn flowers into 🍯 Honey · 10m');
    expect(plainText(hiveNoteText(withFlowers, 600_000))).toBe('Bees turn flowers into 🍯 Honey · 10m');
  });
});
