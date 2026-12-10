import { describe, expect, it } from 'vitest';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { placeList } from './places';
import { gardenTab, HOME, roomParts, tabSlots } from './tabs';

describe('the tab bar (D120)', () => {
  const slots = () => tabSlots(placeList(newGame(T0), T0), gardenTab(0));

  it('reads Well · Hive · Garden · Almanac · Meadow: unlock order with home in the centre', () => {
    expect(slots().map((p) => p.name)).toEqual(['Well', 'Hive', 'Garden', 'Almanac', 'Meadow']);
  });

  it('the Garden tab is the Seeds place, always open, with the 🌼', () => {
    expect(slots()[2]).toMatchObject({ id: HOME, emoji: '🌼', open: true });
    expect(HOME).toBe('seeds');
  });

  it('every tab is a place of its own (the bar maps one to one onto places)', () => {
    const ids = slots().map((p) => p.id);
    expect(new Set(ids).size).toBe(5);
  });
});

describe("what's on screen", () => {
  it('desktop: the scene and the place panel, whatever is open (D47)', () => {
    expect(roomParts(true, 'seeds')).toEqual({ scene: true, panel: true });
    expect(roomParts(true, 'well')).toEqual({ scene: true, panel: true });
  });

  it('below 1200px: the Garden tab is the scene alone; any other tab is its room alone', () => {
    expect(roomParts(false, 'seeds')).toEqual({ scene: true, panel: false });
    expect(roomParts(false, 'mothers')).toEqual({ scene: false, panel: true });
  });
});
