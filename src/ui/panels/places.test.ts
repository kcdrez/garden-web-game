import { describe, expect, it } from 'vitest';
import { HIVE, HOUR, PLANTS } from '../../game/content';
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

  it('keeps its slot after the Well, locked until the first graduation', () => {
    const fresh = newGame(T0);
    expect(rail(fresh)).toEqual(['well', 'mothers', 'bees', 'research']);
    expect(placeList(fresh, T0)[1]).toMatchObject({ id: 'mothers', open: false, status: 'Opens soon' });
    expect(rail(withMothers(1))).toEqual(rail(fresh));
    expect(placeList(withMothers(1), T0)[1]).toMatchObject({ open: true, status: '1 of 1 drink' });
  });
});

describe('lock lines (#62): one per place, its own gate, from the start', () => {
  const fresh = newGame(T0);

  it('the Meadow says what opens it, no link', () => {
    expect(lockedPlaceHint('mothers', fresh)).toEqual({ before: 'Opens when a plant you keep puts down roots.' });
  });

  it('the Almanac points at the Hive, before and after the Hive opens', () => {
    const almanac = lockedPlaceHint('research', fresh);
    expect(plainText(almanac)).toBe('Opens when your 🐝 Hive is built.');
    expect(almanac.link).toEqual({ to: 'place', place: 'bees' });
    const hiveOpen = { ...fresh, harvested: { ...fresh.harvested, pumpkin: 1 } };
    expect(lockedPlaceHint('research', hiveOpen)).toEqual(almanac);
  });

  it('the Hive names its plant, a link once its seed is in the tray', () => {
    const plant = PLANTS[HIVE.unlockAfterHarvesting];
    const line = `Opens after your first ${plant.emoji} ${plant.name} harvest.`;
    expect(plainText(lockedPlaceHint('bees', fresh))).toBe(line);
    const seen = { ...fresh, seedsSeen: [...fresh.seedsSeen, plant.id] };
    expect(lockedPlaceHint('bees', seen).link).toEqual({ to: 'seed', plant: plant.id });
    expect(plainText(lockedPlaceHint('bees', seen))).toBe(line);
  });
});
