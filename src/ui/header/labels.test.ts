import { describe, expect, it } from 'vitest';
import { shortfallCallout } from '../actions/nudges';
import { WELL_BATCHES } from '../../game/content';
import { currencyCallout, nextBatchText, waterCallout } from './labels';

const go = () => {};

describe('callout shortcuts to a place (#51)', () => {
  it('Honey goes to the Hive, Notes to the Almanac, once open; Coins never (D109)', () => {
    expect(currencyCallout('honey', 3, go).go?.label).toBe('Hive ›');
    expect(currencyCallout('notes', 3, go).go?.label).toBe('Almanac ›');
    expect(currencyCallout('coins', 3, go).go).toBeUndefined();
    expect(currencyCallout('honey', 3).go).toBeUndefined();
  });

  it('water and a well too small go to the Well', () => {
    expect(waterCallout(24, 160, 60_000, 5, go).go?.label).toBe('Well ›');
    expect(shortfallCallout({ kind: 'well', needs: 200, capacity: 160 }, 5, go).info.go?.label).toBe('Well ›');
    expect(shortfallCallout({ kind: 'coins', missing: 3 }, 5, go).info.go).toBeUndefined();
  });
});

describe("the water's word fits its fixed width (#72)", () => {
  it('never passes 14 characters at any well level (a 3-digit batch moves --res-water-word-w)', () => {
    for (const b of WELL_BATCHES) {
      for (let ms = 1000; ms <= b.everyMs; ms += 1000) expect(nextBatchText(ms, b.amount).length).toBeLessThanOrEqual(14);
    }
  });
});
