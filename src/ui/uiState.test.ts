import { describe, expect, it, onTestFinished } from 'vitest';
import { cornerTiles } from '../game/corners';
import { revealSeeds } from '../game/seedReveal';
import { herbal, T0, withHerbs } from '../game/testing';
import { newGame } from '../game/state';
import { PLANT_IDS, PLANTS } from '../game/content';
import { herbToPick, patched, pickedHerb, placePatch, plantingId, previewIcon, previewTiles, seedPicked, signShowing, startingUi } from './uiState';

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

  it('shows (one green, an empty plot only turns it off, D173 item 2) only while the open tab still has a sign', () => {
    const on = patched(startingUi('seeds'), { signOn: true });
    const s = newGame(T0);
    expect(signShowing(s, on)).toBe(true);
    expect(signShowing(s, startingUi('seeds'))).toBe(false);
    const everyVeggie = PLANT_IDS.filter((id) => PLANTS[id].kind === 'veggie');
    expect(signShowing({ ...s, seedsSeen: everyVeggie }, on)).toBe(false); // every veggie met: the sign is gone
  });
});

describe('what an empty plot would plant', () => {
  it('the picked seedling, else the picked seed; with the shop hidden (D211), nothing', () => {
    const s = { ...newGame(T0), seedlings: [{ plant: 'corn' as const, colour: { hue: 2, saturation: 75, brightness: 80 }, personality: 'eager' as const, parents: [0, 0] as [number, number] }] };
    const ui = startingUi('seeds');
    expect(plantingId(s, ui)).toBe('radish');
    expect(plantingId(s, ui, false)).toBeNull();
    expect(plantingId(s, patched(ui, { picked: { from: 'seedling', index: 0 } }), false)).toBe('corn');
  });
});
