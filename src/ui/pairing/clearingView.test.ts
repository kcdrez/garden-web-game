import { describe, expect, it } from 'vitest';
import { spotAt } from '../../game/nursery';
import { startPairing } from '../../game/pairing';
import { settle } from '../../game/settle';
import { ok, PACE, PAIRING_MS, seq, T0, withPairs } from '../../game/testing';
import { clearingStop, clearingView } from './clearingView';

// withPairs: 0, 2, 4 radishes; 1, 3 pumpkins; all awake.
describe('the busy clearing as the field draws it (hatch spec §2–3)', () => {
  it('the bee\'s stops: the first-picked is 1, their partner 2, anyone else none; none while the clearing is empty', () => {
    expect(clearingStop(withPairs(), 3)).toBeNull();
    const s = ok(startPairing(withPairs(), 3, 0, T0, PACE, seq(0.5)));
    expect([clearingStop(s, 3), clearingStop(s, 0), clearingStop(s, 1)]).toEqual([1, 2, null]);
    const opened = settle(s, T0 + PAIRING_MS + 1);
    expect(clearingStop(opened, 0)).toBe(2);
  });

  it('closed: the time left and how far along; open: fresh until met', () => {
    const s = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5)));
    const closed = clearingView(s, 0, spotAt(s, 0).clearing!, T0 + PAIRING_MS / 4);
    expect(closed).toMatchObject({ stage: 'pairing', names: ['M0', 'M1'], remainingMs: PAIRING_MS * 0.75, progress: 0.25, fresh: false });
    const opened = settle(s, T0 + PAIRING_MS + 1);
    expect(clearingView(opened, 0, spotAt(opened, 0).clearing!, T0 + PAIRING_MS + 1)).toMatchObject({ stage: 'hatched', progress: 1, fresh: true });
    const met = { ...spotAt(opened, 0).clearing!, seen: true as const };
    expect(clearingView(opened, 0, met, T0 + PAIRING_MS + 1).fresh).toBe(false);
  });

  it('where seeds wait wrapped (D214): ready and unopened is wrapped; opened (met) it is not; never while the bee works', () => {
    const s = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5)));
    expect(clearingView(s, 0, spotAt(s, 0).clearing!, T0 + 1, true).wrapped).toBe(false);
    const ready = settle(s, T0 + PAIRING_MS + 1);
    const clearing = spotAt(ready, 0).clearing!;
    expect(clearingView(ready, 0, clearing, T0 + PAIRING_MS + 1, true).wrapped).toBe(true);
    expect(clearingView(ready, 0, clearing, T0 + PAIRING_MS + 1).wrapped).toBe(false);
    const met = { ...clearing, seen: true } as typeof clearing;
    expect(clearingView(ready, 0, met, T0 + PAIRING_MS + 1, true).wrapped).toBe(false);
  });
});
