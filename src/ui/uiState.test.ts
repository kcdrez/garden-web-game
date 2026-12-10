import { describe, expect, it } from 'vitest';
import { cornerTiles } from '../game/corners';
import { revealSeeds } from '../game/seedReveal';
import { herbal } from '../game/testing';
import { herbToPick, pickedHerb, placePatch, seedPicked, touchedTiles } from './uiState';

describe('plots that light up', () => {
  it("a pot's or a ＋ corner's plots while its details are open (D52, D48)", () => {
    expect(touchedTiles({ selected: { at: 'pot', index: 6 } })).toEqual(cornerTiles(6));
    expect(touchedTiles({ selected: { at: 'corner', index: 7 } })).toEqual(cornerTiles(7));
    expect(touchedTiles({ selected: { at: 'plot', index: 7 } })).toEqual([]);
    expect(touchedTiles({ selected: null })).toEqual([]);
  });
});

describe('the herb an empty pot plants (#101)', () => {
  it('is the picked seed when it is an herb and no line is picked', () => {
    const s = herbal();
    expect(pickedHerb(s, { selectedSeed: 'basil', picked: null })).toBe('basil');
    expect(pickedHerb(s, { selectedSeed: 'radish', picked: null })).toBe(null);
  });

  it('with none picked, an empty pot picks the last one planted, else the first shown', () => {
    const s = revealSeeds(herbal());
    expect(herbToPick(s, { lastHerb: 'chives' })).toBe('chives');
    expect(herbToPick(s, { lastHerb: null })).toBe('basil');
    expect(herbToPick({ ...s, seedsSeen: ['radish'] }, { lastHerb: null })).toBe(null);
  });

  it("picking a seed shows its kind's tab and drops a picked line", () => {
    expect(seedPicked('basil')).toEqual({ kind: 'herb', selectedSeed: 'basil', picked: null });
  });
});

describe('going to a place', () => {
  it("drops a requirement link's glow (KC #34)", () => {
    expect(placePatch(true, 'seeds', 'well')).toEqual({ place: 'well', glow: null });
  });

  it('below 1200px a new room closes the tile details that were on the one you left (D120)', () => {
    expect(placePatch(false, 'seeds', 'mothers')).toEqual({ place: 'mothers', glow: null, selected: null });
    expect(placePatch(false, 'seeds', 'seeds')).toEqual({ place: 'seeds', glow: null });
  });

  it("desktop keeps a tile's details open (the bed stays on screen, D47)", () => {
    expect(placePatch(true, 'mothers', 'well')).not.toHaveProperty('selected');
  });
});
