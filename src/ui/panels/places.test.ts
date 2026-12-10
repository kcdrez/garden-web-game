import { describe, expect, it } from 'vitest';
import { HOUR } from '../../game/content';
import { motherGiftStatus } from '../../game/mothers';
import { T0, withMothers } from '../../game/testing';
import { giftsReadyLabel, placeList } from './places';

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
