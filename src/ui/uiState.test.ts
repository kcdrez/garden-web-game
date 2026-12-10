import { describe, expect, it } from 'vitest';
import { cornerTiles } from '../game/corners';
import { setDownPot } from '../game/loosePots';
import { herbal, ok, T0 } from '../game/testing';
import { touchedTiles } from './uiState';

describe('plots that light up', () => {
  it("a selected pot's plots, or a ＋ corner's while Make a pot here is open (D52)", () => {
    const s = ok(setDownPot(herbal(), 6, T0));
    expect(touchedTiles(s, { selectedPot: 6, selected: null })).toEqual(cornerTiles(6));
    expect(touchedTiles(herbal(), { selectedPot: null, selected: { at: 'corner', index: 7 } })).toEqual(cornerTiles(7));
    expect(touchedTiles(herbal(), { selectedPot: null, selected: { at: 'plot', index: 7 } })).toEqual([]);
  });
});
