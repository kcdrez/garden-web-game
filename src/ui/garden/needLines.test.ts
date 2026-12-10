import { describe, expect, it } from 'vitest';
import { PLANTS } from '../../game/content';
import { plainText } from '../common/links';
import { needLine, needWords } from './needLines';
import { packetClass, packetLabel } from './labels';

describe('seed card need lines (D36)', () => {
  it('coins: how many more and how to get them', () => {
    expect(plainText(needLine({ kind: 'coins', missing: 3 }, 5))).toBe('Need 3 more 🪙 · sell a harvest');
    expect(needWords({ kind: 'coins', missing: 3 })).toBe('Short: need 3 more coins; sell a harvest.');
    expect(needWords({ kind: 'coins', missing: 1 })).toBe('Short: need 1 more coin; sell a harvest.');
  });

  it('water now: the next batch and its time, which screen readers never hear', () => {
    expect(plainText(needLine({ kind: 'water', missing: 2, nextInMs: 60_000 }, 5))).toBe('Need 2 more 💧 · next +5 in 1m');
    expect(plainText(needLine({ kind: 'water', missing: 2, nextInMs: null }, 5))).toBe('Need 2 more 💧 · the well is filling');
    expect(needWords({ kind: 'water', missing: 2, nextInMs: 60_000 })).toBe('Short: need 2 more water; the well is filling.');
  });

  it('a well too small: what it holds and where to grow it', () => {
    const well = { kind: 'well', needs: 200, capacity: 160 } as const;
    expect(plainText(needLine(well, 5))).toBe('Well holds 160 · make it bigger at the 🪣 Well');
    expect(needLine(well, 5).link).toEqual({ to: 'place', place: 'well' });
    expect(needWords(well)).toBe('Short: your well holds 160; make it bigger at the Well.');
  });
});

describe('short packets stay selectable (D36)', () => {
  it('are dashed "short", selected or not', () => {
    expect(packetClass(false, { kind: 'coins', missing: 3 })).toBe('packet short');
    expect(packetClass(true, { kind: 'well', needs: 200, capacity: 160 })).toBe('packet selected short');
    expect(packetClass(true, null)).toBe('packet selected');
  });

  it('name the shortfall for screen readers', () => {
    const def = PLANTS.carrot;
    expect(packetLabel(def, null)).toBe(`Carrot, ${def.seedPrice} coins`);
    expect(packetLabel(def, { kind: 'coins', missing: 3 })).toBe(`Carrot, ${def.seedPrice} coins, need 3 more coins`);
    expect(packetLabel(def, { kind: 'well', needs: 200, capacity: 160 })).toBe(`Carrot, ${def.seedPrice} coins, well too small`);
  });
});
