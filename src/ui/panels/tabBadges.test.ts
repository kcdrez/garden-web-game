import { describe, expect, it } from 'vitest';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { placeList, type PlaceInfo } from './places';
import { tabBadge, tabSays } from './tabBadges';
import { gardenTab } from './tabs';

const meadow = (extra: Partial<PlaceInfo>): PlaceInfo => ({ id: 'mothers', name: 'Meadow', emoji: '🌳', open: true, status: '', ...extra });
const hive: PlaceInfo = { id: 'bees', name: 'Hive', emoji: '🐝', open: true, status: '' };

describe('tab badges (D120): only for things ready for you', () => {
  it("the Garden counts the bed's ready pips while you're away", () => {
    expect(tabBadge(gardenTab(2), false, false)).toEqual({ text: '✓ 2', says: '2 ready' });
    expect(tabBadge(gardenTab(0), false, false)).toBe(null);
  });

  it('no tab shows a badge while it is open (what it counts is on screen)', () => {
    expect(tabBadge(gardenTab(2), true, false)).toBe(null);
    expect(tabBadge(meadow({ seedling: true, gifts: 3 }), true, false)).toBe(null);
    expect(tabBadge(hive, true, true)).toBe(null);
  });

  it('the Meadow: a new seedling wins over ripe gifts, else the gifts', () => {
    expect(tabBadge(meadow({ seedling: true, gifts: 3 }), false, false)).toEqual({ text: 'New', says: 'new seedling' });
    expect(tabBadge(meadow({ gifts: 1 }), false, false)).toEqual({ text: '✓ 1', says: '1 gift ready' });
    expect(tabBadge(meadow({ gifts: 0 }), false, false)).toBe(null);
  });

  it('a place that opened on screen says New until first visited', () => {
    expect(tabBadge(hive, false, true)).toEqual({ text: 'New', says: 'new' });
    expect(tabBadge(hive, false, false)).toBe(null);
  });

  it('a new game has no badges at all (no red dots, no "you could…")', () => {
    const tabs = [...placeList(newGame(T0), T0), gardenTab(0)];
    expect(tabs.map((p) => tabBadge(p, false, false))).toEqual(tabs.map(() => null));
  });
});

describe('what a tab says to a screen reader', () => {
  it('adds the badge after the name, or that a locked tab opens later', () => {
    expect(tabSays(meadow({ gifts: 1 }), tabBadge(meadow({ gifts: 1 }), false, false))).toBe(', 1 gift ready');
    expect(tabSays({ ...hive, open: false }, null)).toBe(', opens later');
    expect(tabSays(hive, null)).toBe('');
  });
});
