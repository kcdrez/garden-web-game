import { describe, expect, it } from 'vitest';
import type { Place } from '../uiState';
import { hashPlace, placeHash } from './placeHash';

const PLACES: Place[] = ['seeds', 'well', 'bees', 'research', 'mothers'];

describe('a hash URL per place (#29)', () => {
  it('names each place by its player-facing word', () => {
    expect(PLACES.map(placeHash)).toEqual(['#/garden', '#/well', '#/hive', '#/almanac', '#/meadow']);
  });

  it('reads back every place it writes', () => {
    for (const place of PLACES) expect(hashPlace(placeHash(place))).toBe(place);
  });

  it('takes `#/seeds`, a missing slash and any case', () => {
    expect(hashPlace('#/seeds')).toBe('seeds');
    expect(hashPlace('#well')).toBe('well');
    expect(hashPlace('#/Almanac')).toBe('research');
  });

  it('reads only the first segment, so later deep links and query words do not break it', () => {
    expect(hashPlace('#/meadow/pip')).toBe('mothers');
    expect(hashPlace('#/well?dev')).toBe('well');
  });

  it('no hash, or an unknown word, is no place', () => {
    for (const hash of ['', '#', '#/', '#/shop', '#/constructor', '#/research']) expect(hashPlace(hash)).toBeNull();
  });
});
