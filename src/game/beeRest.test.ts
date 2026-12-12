import { describe, expect, it } from 'vitest';
import { CORES } from './content';
import { beePairings, freeBee, homeBees } from './bees';
import { ladderStep } from './pairingLadder';
import { nextBeeHomeAt, restEndsAt, restingBees } from './beeRest';
import { callBeeBack } from './callBeeBack';
import { spotAt } from './nursery';
import { pairBlock, startPairing, type PairingRules } from './pairing';
import { settle } from './settle';
import { takeSeedling } from './seedlings';
import { PACE, T0, ok, seq, withPairs } from './testing';
import type { GameState } from './state';

const S = 1_000;
const M = 60 * S;
const H = 60 * M;
/** The bloom core's 6th flight (its own later step, past the opening, D263). */
const FLIGHT = 10 * S;
/** The bloom and slow cores, with one bee so each flight is the same bee. */
const BLOOM: PairingRules = { ladder: CORES.bloom.pairingLadderMs, beeRestMs: CORES.bloom.beeRestMs, bees: { start: 1, after: [] } };
const SLOW: PairingRules = { ladder: CORES.slow.pairingLadderMs, beeRestMs: CORES.slow.beeRestMs, bees: { start: 1, after: [] } };

/** Bee 0 flies `flights` times on `rules`, each as soon as it is home; the times it left. */
function flyAll(rules: PairingRules, flights: number): { s: GameState; left: number[] } {
  let s = withPairs();
  let at = T0;
  const left: number[] = [];
  for (let i = 0; i < flights; i++) {
    at = Math.max(at, restEndsAt(s, 0, at) ?? at);
    left.push(at);
    s = ok(startPairing({ ...s, seedlings: [] }, 0, 1, at, PACE, seq(0.5), rules));
    at += (spotAt(s, s.nursery.length - 1).clearing as { ms: number }).ms;
    s = ok(takeSeedling(settle(s, at), at, s.nursery.length - 1));
  }
  return { s, left };
}

describe('the bloom core: each bee rests after a flight (D247, D250)', () => {
  it('no rest for its first five flights, then 1, 5, 30 min, 1 h, then 4 h every flight after (D250)', () => {
    const { left } = flyAll(BLOOM, 12);
    const gaps = left.slice(1).map((t, i) => t - left[i] - ladderStep(CORES.bloom.pairingLadderMs, i));
    expect(gaps).toEqual([0, 0, 0, 0, 0, 1 * M, 5 * M, 30 * M, 1 * H, 4 * H, 4 * H]);
  });

  it('the rest starts when the flight ends: the bee is out, then resting, then home', () => {
    const { s: before } = flyAll(BLOOM, 5);
    const out = ok(startPairing(before, 0, 1, T0, PACE, seq(0.5), BLOOM));
    expect(restingBees(out, T0 + FLIGHT - 1)).toEqual([]); // still out
    const back = settle(out, T0 + FLIGHT);
    expect(restingBees(back, T0 + FLIGHT)).toEqual([0]);
    expect(nextBeeHomeAt(back, T0 + FLIGHT)).toBe(T0 + FLIGHT + 1 * M);
    expect(freeBee(back, T0 + FLIGHT, BLOOM)).toBeNull();
    expect(pairBlock(back, 2, T0 + FLIGHT, BLOOM)).toBe('Every bee is out or resting');
    expect(homeBees(back, T0 + FLIGHT + 1 * M, BLOOM)).toEqual([0]);
    expect(nextBeeHomeAt(back, T0 + FLIGHT + 1 * M)).toBeNull();
  });

  it('a resting bee leaves the others free: the next bee home goes', () => {
    const two: PairingRules = { ...BLOOM, bees: { start: 2, after: [] } };
    const s = { ...withPairs(), bees: [5, 0], beeRests: { 0: { from: T0 - 1, ms: 5 * M } } };
    expect(homeBees(s, T0, two)).toEqual([1]);
    const paired = ok(startPairing(s, 0, 1, T0, PACE, seq(0.5), two));
    expect(spotAt(paired, 0).clearing).toMatchObject({ bee: 1 });
  });

  it('called back, the flight never happened and neither does its rest', () => {
    const { s: before } = flyAll(BLOOM, 5);
    const out = ok(startPairing(before, 0, 1, T0, PACE, seq(0.5), BLOOM));
    const back = ok(callBeeBack(out, 0, T0 + 1));
    expect(beePairings(back, 0)).toBe(5);
    expect(restingBees(back, T0 + FLIGHT)).toEqual([]);
    expect(freeBee(back, T0 + 1, BLOOM)).toBe(0);
  });
});

describe('the slow core: bees never rest (D248)', () => {
  it('each flight follows the last at once', () => {
    const { s, left } = flyAll(SLOW, 6);
    expect(left.slice(1).map((t, i) => t - left[i])).toEqual([10 * S, 150 * S, 3 * M, 5 * M, 10 * M]);
    expect(s.beeRests).toEqual({});
  });
});
