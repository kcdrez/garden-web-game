import { describe, expect, it } from 'vitest';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { startingUi } from '../uiState';
import { seedsEntry, startPlace } from './seedsPlace';

describe('Seeds as a place (D47) and the Garden tab (D120)', () => {
  it('desktop opens on Seeds, whatever was remembered', () => {
    expect(startPlace(true, null, 'bees')).toBe('seeds');
    expect(startPlace(true, null, null)).toBe('seeds');
  });

  it('below 1200px opens on the remembered tab, or the Garden (Seeds)', () => {
    expect(startPlace(false, null, 'bees')).toBe('bees');
    expect(startPlace(false, null, 'seeds')).toBe('seeds');
    expect(startPlace(false, null, null)).toBe('seeds');
  });

  it('a place in the URL wins over both (#29)', () => {
    expect(startPlace(true, 'research', null)).toBe('research');
    expect(startPlace(false, 'well', 'bees')).toBe('well');
  });

  it('the rail entry is always open, named Seeds, with the pick as its status', () => {
    const s = { ...newGame(T0), coins: 5 };
    const entry = seedsEntry(s, startingUi('seeds'), T0);
    expect(entry).toMatchObject({ id: 'seeds', name: 'Seeds', emoji: '🌱', open: true });
    expect(entry.pick?.plant).toBe('🫜 Radish');
  });
});
