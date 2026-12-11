import { describe, expect, it } from 'vitest';
import { callBeeBack } from './callBeeBack';
import { FIRST_FRIEND, MEADOW_START, PLAY_PACE } from './content';
import { offeredElders, takeElderSeed } from './elderSeeds';
import { meadowStart } from './meadowStart';
import { beeCount } from './bees';
import { spotAt } from './nursery';
import { nextPairingMs, pairPartners, startPairing, type PairingRules } from './pairing';
import { PACE, T0, ok, seq, withPairs } from './testing';

const RULES: PairingRules = { ladder: MEADOW_START.pairingLadderMs, bees: MEADOW_START.bees };

describe('calling the bee back (D213): a cancelled pollination never happened', () => {
  it('the seed is gone, both partners are free, and the spot and the total count go back one', () => {
    const s = withPairs();
    const paired = ok(startPairing(s, 0, 1, T0, PACE, seq(0.5), RULES));
    const back = ok(callBeeBack(paired, 0, T0 + 1));
    expect(spotAt(back, 0)).toEqual({ clearing: null });
    expect(back.bees![0]).toBe(0); // its bee's rung goes back
    expect(back.pairings).toBe(0);
    expect(back.mothers!.some((m) => m.pairing)).toBe(false);
    expect(pairPartners(back, 0, T0 + 1)).toContain(1);
    expect(nextPairingMs(back, PACE, RULES)).toBe(nextPairingMs(s, PACE, RULES)); // the rung goes back too
  });

  it('a bee that has come stays when the count goes back below its threshold', () => {
    const third = MEADOW_START.bees.after[0];
    const s = { ...withPairs(), pairings: third - 1 };
    const paired = ok(startPairing(s, 0, 1, T0, PACE, seq(0.5), RULES));
    expect(beeCount(paired, RULES)).toBe(MEADOW_START.bees.start + 1);
    const back = ok(callBeeBack(paired, 0, T0 + 1));
    expect(back.pairings).toBe(third - 1);
    expect(beeCount(back, RULES)).toBe(MEADOW_START.bees.start + 1);
  });

  it('refuses a spot with no bee: empty, or a seed already ready (it is the player\'s)', () => {
    const paired = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5), RULES));
    expect(callBeeBack(withPairs(), 0, T0).ok).toBe(false);
    const ms = (spotAt(paired, 0).clearing as { ms: number }).ms;
    expect(callBeeBack(paired, 0, T0 + ms).ok).toBe(false);
  });
});

describe('calling the bee back from an elder\'s own seed', () => {
  const pace = { ...PLAY_PACE, ...MEADOW_START.pace };
  const rules: PairingRules = { ...RULES, voices: FIRST_FRIEND.voices };
  const start = meadowStart(T0, pace, seq(0.5));

  it('the first choice\'s seed goes back to the choice: every elder offers again', () => {
    const taken = ok(takeElderSeed(start, 1, T0, pace, seq(0.5), rules));
    expect(offeredElders(taken)).toEqual([]);
    const back = ok(callBeeBack(taken, 0, T0 + 1));
    expect(back.gardener).toEqual({ given: [] });
    expect(offeredElders(back)).toEqual(offeredElders(start));
  });

  it('a G1 seed goes back to waiting as that elder\'s offer', () => {
    const offered = { ...start, gardener: { given: [0], offer: 2 } };
    const taken = ok(takeElderSeed(offered, 2, T0, pace, seq(0.5), rules));
    expect(taken.gardener).toEqual({ given: [0, 2] });
    const back = ok(callBeeBack(taken, 0, T0 + 1));
    expect(back.gardener).toEqual({ given: [0], offer: 2 });
  });
});
