import { describe, expect, it } from 'vitest';
import { HIVE, HOUR } from '../../game/content';
import { motherGiftStatus } from '../../game/mothers';
import { newGame } from '../../game/state';
import { T0, withMothers } from '../../game/testing';
import { plainText } from '../common/links';
import { giftsReadyLabel, lockedPlaceHint, placeList } from './places';

describe('the Meadow on the place rail (KC #39)', () => {
  const meadow = (n: number, at: number) => placeList(withMothers(n), at).find((p) => p.id === 'mothers')!;

  it('counts no gifts before any ripen', () => {
    expect(meadow(3, T0).gifts).toBe(0);
  });

  it('counts each mother whose gift is ripe', () => {
    const s = withMothers(3);
    const at = T0 + 30 * 24 * HOUR;
    const ripe = s.mothers!.filter((m) => motherGiftStatus(s, m, at).kind === 'ripe').length;
    expect(ripe).toBeGreaterThan(0);
    expect(meadow(3, at).gifts).toBe(ripe);
  });

  it('reads "gifts" to a screen reader', () => {
    expect(giftsReadyLabel(1)).toBe('1 gift ready');
    expect(giftsReadyLabel(12)).toBe('12 gifts ready');
  });
});

describe('the Meadow from the start (D56)', () => {
  const rail = (s: ReturnType<typeof newGame>) => placeList(s, T0).map((p) => p.id);

  const meadowOf = (s: ReturnType<typeof newGame>) => placeList(s, T0).find((p) => p.id === 'mothers');

  it('keeps its slot last on the rail (D67), locked until the first graduation', () => {
    const fresh = newGame(T0);
    expect(rail(fresh)).toEqual(['well', 'bees', 'research', 'mothers']);
    expect(meadowOf(fresh)).toMatchObject({ id: 'mothers', open: false, status: 'Opens soon' });
    expect(rail(withMothers(1))).toEqual(rail(fresh));
    expect(meadowOf(withMothers(1))).toMatchObject({ open: true, status: '1 of 1 awake' });
  });

  it('leaves who is awake to the Meadow: the Well shows only its water (D90)', () => {
    const well = placeList(withMothers(1), T0).find((p) => p.id === 'well')!;
    expect(well.status).toMatch(/^\d+\/\d+$/);
  });
});

describe('lock lines (#62): one per place, its own gate, from the start', () => {
  const fresh = newGame(T0);

  it('the Meadow says what it is and what opens it, no link (D68)', () => {
    expect(lockedPlaceHint('mothers', fresh)).toEqual({ before: "A home for plants you keep, once they're ready to move." });
  });

  it('the Almanac points at the Hive, before and after the Hive opens', () => {
    const almanac = lockedPlaceHint('research', fresh);
    expect(plainText(almanac)).toBe('Opens when your 🐝 Hive is built.');
    expect(almanac.link).toEqual({ to: 'place', place: 'bees' });
    const hiveOpen = { ...fresh, hive: { ...fresh.hive, unlocked: true } };
    expect(lockedPlaceHint('research', hiveOpen)).toEqual(almanac);
  });

  it('the Hive names the flower whose bloom opens it (D65), a link once its seed is in the tray', () => {
    const line = 'Opens when your first 🌻 sunflower blooms.';
    expect(plainText(lockedPlaceHint('bees', fresh))).toBe(line);
    const seen = { ...fresh, seedsSeen: [...fresh.seedsSeen, HIVE.opensWithBloom] };
    expect(lockedPlaceHint('bees', seen).link).toEqual({ to: 'seed', plant: 'sunflower', lower: true });
    expect(plainText(lockedPlaceHint('bees', seen))).toBe(line);
  });
});
