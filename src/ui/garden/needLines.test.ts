import { describe, expect, it } from 'vitest';
import { PLANTS } from '../../game/content';
import { plainText } from '../common/links';
import { coinCount, needLine, needWords } from './needLines';
import { linePacketLabel, packetClass, packetLabel } from './labels';

describe('seed card need lines (D36)', () => {
  it('coins: how many more and how to get them', () => {
    expect(plainText(needLine({ kind: 'coins', missing: 3 }, 5))).toBe('Need 3 more 🪙');
    expect(needWords({ kind: 'coins', missing: 3 })).toBe('Short: need 3 more Coins.');
    expect(needWords({ kind: 'coins', missing: 1 })).toBe('Short: need 1 more Coin.');
  });

  it('counts coins with the right word: 1 Coin, 12 Coins', () => {
    expect(coinCount(1)).toBe('1 Coin');
    expect(coinCount(12)).toBe('12 Coins');
  });

  it('water now: the next batch and its time, which screen readers never hear', () => {
    expect(plainText(needLine({ kind: 'water', missing: 2, nextInMs: 60_000 }, 5))).toBe('Need 2 more 💧 · next +5 in 1m');
    expect(plainText(needLine({ kind: 'water', missing: 2, nextInMs: null }, 5))).toBe('Need 2 more 💧 · the Well is filling');
    expect(needWords({ kind: 'water', missing: 2, nextInMs: 60_000 })).toBe('Short: need 2 more Water; the Well is filling.');
  });

  it('a well too small: what it holds and where to grow it', () => {
    const well = { kind: 'well', needs: 200, capacity: 160 } as const;
    expect(plainText(needLine(well, 5))).toBe('Well holds 160 · make it bigger at the 🪣 Well');
    expect(needLine(well, 5).link).toEqual({ to: 'place', place: 'well' });
    expect(needWords(well)).toBe('Short: your Well holds 160; make it bigger at the Well.');
  });
});

describe('short packets stay selectable (D36)', () => {
  it('are dashed "short", selected or not', () => {
    expect(packetClass(false, { kind: 'coins', missing: 3 })).toBe('packet short short-coins');
    expect(packetClass(true, { kind: 'well', needs: 200, capacity: 160 })).toBe('packet selected short short-well');
    expect(packetClass(true, null)).toBe('packet selected');
  });

  it('name the shortfall for screen readers', () => {
    const def = PLANTS.carrot;
    expect(packetLabel(def, null, false)).toBe(`Carrot, ${def.seedPrice} Coins`);
    expect(packetLabel(def, { kind: 'coins', missing: 3 }, false)).toBe(`Carrot, ${def.seedPrice} Coins, need 3 more Coins`);
    expect(packetLabel(def, { kind: 'well', needs: 200, capacity: 160 }, false)).toBe(`Carrot, ${def.seedPrice} Coins, Well too small`);
  });

  it('say a kind can be kept, as its keep heart shows (#137)', () => {
    expect(packetLabel(PLANTS.radish, null, true)).toBe(`Radish, ${coinCount(PLANTS.radish.seedPrice)}, can be kept`);
    expect(packetLabel(PLANTS.radish, null, false)).toBe(`Radish, ${coinCount(PLANTS.radish.seedPrice)}`);
    expect(linePacketLabel('Pip', 'Pumpkin', 3, 'generous')).toBe("Pip's pumpkin seeds, 3 left, Generous, like Pip, can be kept");
  });
});
