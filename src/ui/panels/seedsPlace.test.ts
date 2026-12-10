import { describe, expect, it } from 'vitest';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { startingUi } from '../uiState';
import { isRemembered, placeAfterResize, seedsEntry, startPlace } from './seedsPlace';

describe('Seeds as a place (D47)', () => {
  it('desktop opens on Seeds, whatever was remembered', () => {
    expect(startPlace(true, 'bees')).toBe('seeds');
    expect(startPlace(true, null)).toBe('seeds');
  });

  it('below 1200px opens on the remembered place, or the Well', () => {
    expect(startPlace(false, 'bees')).toBe('bees');
    expect(startPlace(false, null)).toBe('well');
    expect(startPlace(false, 'seeds')).toBe('well');
  });

  it('going below 1200px with Seeds open shows the remembered place', () => {
    expect(placeAfterResize(false, 'seeds', 'research')).toBe('research');
    expect(placeAfterResize(false, 'seeds', null)).toBe('well');
    expect(placeAfterResize(false, 'bees', 'research')).toBe('bees');
  });

  it('going up to desktop keeps the open place (no jump to Seeds mid-visit)', () => {
    expect(placeAfterResize(true, 'well', 'well')).toBe('well');
    expect(placeAfterResize(true, 'seeds', 'well')).toBe('seeds');
  });

  it('Seeds is never remembered', () => {
    expect(isRemembered('seeds')).toBe(false);
    expect(isRemembered('well')).toBe(true);
  });

  it('the rail entry is always open, named Seeds, with the pick as its status', () => {
    const s = { ...newGame(T0), coins: 5 };
    const entry = seedsEntry(s, startingUi('seeds'), T0);
    expect(entry).toMatchObject({ id: 'seeds', name: 'Seeds', emoji: '🌱', open: true });
    expect(entry.pick?.plant).toBe('🫜 Radish');
  });
});
