import { describe, expect, it } from 'vitest';
import { MEADOW_START } from './content';
import { changeSpot, freeSpot, isNewSpot, openSpotCount, pairingsToNextSpot, spotAt } from './nursery';
import { nextPairingMs, pairBlock, startPairing } from './pairing';
import { settle } from './settle';
import { takeSeedling } from './seedlings';
import { PACE, T0, ok, seq, withPairs } from './testing';
import type { GameState } from './state';

const S = 1_000;
const RULES = { ladder: MEADOW_START.pairingLadderMs, spots: MEADOW_START.nurserySpots };
const withPairings = (pairings: number): GameState => ({ ...withPairs(), pairings });

/** Pair `a` with `b` at `at` in the first free spot, wait it out, take the seedling (the tray is emptied first). */
function pairAndTake(s: GameState, a: number, b: number, at: number): { s: GameState; at: number; ms: number } {
  const paired = ok(startPairing({ ...s, seedlings: [] }, a, b, at, PACE, seq(0.5), RULES));
  const spot = paired.nursery.findIndex((n) => n.clearing?.stage === 'pairing');
  const clearing = spotAt(paired, spot).clearing!;
  const end = at + (clearing.stage === 'pairing' ? clearing.ms : 0);
  return { s: ok(takeSeedling(settle(paired, end), end, spot)), at: end, ms: end - at };
}

describe('nursery spots (D183 items 3–4)', () => {
  it('the normal game has one spot, and never a next one', () => {
    expect([openSpotCount(withPairings(50)), pairingsToNextSpot(withPairings(50))]).toEqual([1, null]);
  });

  it('the Meadow start: 2 at the start, a 3rd after the 3rd pairing, a 4th after the 10th, then no more', () => {
    const counts = [0, 2, 3, 9, 10, 40].map((n) => openSpotCount(withPairings(n), RULES));
    expect(counts).toEqual([2, 2, 3, 3, 4, 4]);
    const toNext = [0, 2, 3, 9, 10].map((n) => pairingsToNextSpot(withPairings(n), RULES));
    expect(toNext).toEqual([3, 1, 7, 1, null]);
  });

  it('two pairings run at once from the start, each in its own spot; a third has to wait', () => {
    const one = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5), RULES));
    const two = ok(startPairing(one, 2, 3, T0, PACE, seq(0.5), RULES));
    expect(two.nursery.map((n) => n.clearing?.seedling.parents)).toEqual([[0, 1], [2, 3]]);
    expect(freeSpot(two, RULES)).toBeNull();
    expect(pairBlock(two, 4, T0, RULES)).toBe('Every nursery spot is busy');
  });

  it('the 3rd pairing opens the 3rd spot: with two running, a third spot is free', () => {
    const third = ok(startPairing(withPairings(2), 0, 1, T0, PACE, seq(0.5), RULES));
    expect(openSpotCount(third, RULES)).toBe(3);
    const fourth = ok(startPairing(third, 2, 3, T0, PACE, seq(0.5), RULES));
    expect(freeSpot(fourth, RULES)).toBe(2);
    expect(nextPairingMs(fourth, PACE, RULES)).toBe(10 * S);
  });

  it('each spot climbs its own ladder, so a new spot starts at 10 s', () => {
    let run = { s: withPairs(), at: T0 };
    const times: number[] = [];
    for (let i = 0; i < 3; i++) {
      const r = pairAndTake(run.s, 0, 1, run.at);
      times.push(r.ms);
      run = r;
    }
    // Always the first free spot: spot 0 climbs 10 s, 30 s, 1 m; spot 1 hasn't been used, so it would start at 10 s.
    expect(times).toEqual([10 * S, 30 * S, 60 * S]);
    expect(run.s.nursery.map((n) => n.pairings)).toEqual([3, 0, 0]); // every open spot is held (D213)
    const busy = ok(startPairing(run.s, 0, 1, run.at, PACE, seq(0.5), RULES));
    expect(nextPairingMs(busy, PACE, RULES)).toBe(10 * S);
  });

  it('both seeds open on time, each in its own spot, the sooner first', () => {
    const one = ok(startPairing(withPairings(1), 0, 1, T0, PACE, seq(0.5), RULES)); // spot 0, its first step: 10 s
    const two = ok(startPairing(one, 2, 3, T0 + 5 * S, PACE, seq(0.5), RULES)); // spot 1, also 10 s
    const later = settle(two, T0 + 12 * S);
    expect(later.nursery.map((n) => n.clearing?.stage)).toEqual(['hatched', 'pairing', undefined]);
    expect(settle(two, T0 + 15 * S).nursery.map((n) => n.clearing?.stage)).toEqual(['hatched', 'hatched', undefined]);
  });

  it('a spot that opened wears New until a pairing lands in it; the start\'s spots never do', () => {
    const s = withPairings(3);
    expect([0, 1, 2, 3].map((i) => isNewSpot(s, i, RULES))).toEqual([false, false, true, false]);
    expect(isNewSpot(changeSpot(s, 2, (n) => ({ ...n, pairings: 1 })), 2, RULES)).toBe(false);
    expect(isNewSpot(withPairings(50), 0)).toBe(false);
  });
});
