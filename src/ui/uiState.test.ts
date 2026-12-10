import { describe, expect, it, onTestFinished } from 'vitest';
import { cornerTiles } from '../game/corners';
import { revealSeeds } from '../game/seedReveal';
import { herbal, withHerbs } from '../game/testing';
import { herbToPick, patched, pickedHerb, placePatch, previewIcon, previewTiles, seedPicked, startingUi } from './uiState';

describe('plots a pot would help, previewed (D151 item 6)', () => {
  const s = { ...herbal(), owned: herbal().owned.map(() => true) };
  it("a pot's or a ＋ corner's plots while its details are open (D52, D48)", () => {
    expect(previewTiles(s, { selected: { at: 'pot', index: 6 }, placing: null })).toEqual(cornerTiles(6));
    expect(previewTiles(s, { selected: { at: 'corner', index: 7 }, placing: null })).toEqual(cornerTiles(7));
    expect(previewTiles(s, { selected: { at: 'plot', index: 7 }, placing: null })).toEqual([]);
    expect(previewTiles(s, { selected: null, placing: null })).toEqual([]);
  });

  it('the ＋ tapped once while placing a pot, only on open plots', () => {
    expect(previewTiles(s, { selected: null, placing: { preview: 6 } })).toEqual(cornerTiles(6));
    expect(previewTiles(s, { selected: null, placing: { preview: null } })).toEqual([]);
    const someOwned = herbal();
    expect(previewTiles(someOwned, { selected: null, placing: { preview: 6 } })).toEqual(cornerTiles(6).filter((t) => someOwned.owned[t]));
  });

  it("wears the herb's icon: the pot's herb, else the one an empty pot would take, else 🪴", () => {
    const ui = { ...startingUi('seeds'), placing: { preview: 6 } };
    expect(previewIcon(herbal(), ui)).toBe('🪴');
    expect(previewIcon(herbal(), { ...ui, lastHerb: 'basil' })).toBe('🌿');
  });
});

describe('the herb an empty pot plants (#101)', () => {
  it('is the picked seed when it is an herb and no line is picked', () => {
    const s = herbal();
    expect(pickedHerb(s, { selectedSeed: 'basil', picked: null })).toBe('basil');
    expect(pickedHerb(s, { selectedSeed: 'radish', picked: null })).toBe(null);
  });

  it('with none picked, an empty pot picks the last one planted, else the first shown', () => {
    onTestFinished(withHerbs());
    const s = revealSeeds(herbal());
    expect(herbToPick(s, { lastHerb: 'chives' })).toBe('chives');
    expect(herbToPick(s, { lastHerb: null })).toBe('basil');
    expect(herbToPick({ ...s, seedsSeen: ['radish'] }, { lastHerb: null })).toBe(null);
  });

  it("picking a seed shows its kind's tab and drops a picked line", () => {
    expect(seedPicked('basil')).toEqual({ kind: 'herb', selectedSeed: 'basil', picked: null });
  });

  it('picking a hybrid shows the Hybrids tab, not Veggies (D165)', () => {
    expect(seedPicked('hybrid').kind).toBe('hybrids');
  });
});

describe('going to a place', () => {
  it("drops a requirement link's glow (KC #34)", () => {
    expect(placePatch(true, 'seeds', 'well')).toEqual({ place: 'well', glow: null });
  });

  it('below 1200px a new room closes the tile details that were on the one you left (D120)', () => {
    expect(placePatch(false, 'seeds', 'mothers')).toEqual({ place: 'mothers', glow: null, selected: null, placing: null });
    expect(placePatch(false, 'seeds', 'seeds')).toEqual({ place: 'seeds', glow: null });
  });

  it("desktop keeps a tile's details open (the bed stays on screen, D47)", () => {
    expect(placePatch(true, 'mothers', 'well')).not.toHaveProperty('selected');
  });
});

describe('the row-marker sign (D164)', () => {
  it('stays on until a packet is picked or the tab changes; the picked seed never changes', () => {
    const on = patched(startingUi('seeds'), { signOn: true });
    expect([on.signOn, on.selectedSeed]).toEqual([true, 'radish']);
    expect(patched(on, { selected: null }).signOn).toBe(true);
    expect(patched(on, { selectedSeed: 'radish', picked: null }).signOn).toBe(false);
    expect(patched(on, { picked: { from: 'line', index: 0 } }).signOn).toBe(false);
    expect(patched(on, { kind: 'flower' }).signOn).toBe(false);
    expect(patched(on, { signOn: false }).signOn).toBe(false);
  });
});
