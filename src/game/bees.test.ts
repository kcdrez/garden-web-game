import { describe, expect, it } from 'vitest';
import { CORES, MEADOW_START } from './content';
import { beeCount, beePairings, freeBee, homeBees, nextBee, pairingsToNextBee } from './bees';
import { spotAt } from './nursery';
import { nextPairingMs, pairBlock, startPairing } from './pairing';
import { settle } from './settle';
import { takeSeedling } from './seedlings';
import { PACE, PAIRING_MS, T0, ok, seq, withPairs } from './testing';
import type { GameState } from './state';

const S = 1_000;
/** A two-bee start for the mechanics (the build's own schedule is tested on its own below). */
const RULES = { ladder: CORES.slow.pairingLadderMs, bees: { start: 2, after: [3, 10] } };
const withPairings = (pairings: number): GameState => ({ ...withPairs(), pairings });

/** Pair `a` with `b` at `at` in the first free spot, wait it out, take the seedling (the tray is emptied first). */
function pairAndTake(s: GameState, a: number, b: number, at: number): { s: GameState; at: number; ms: number } {
  const paired = ok(startPairing({ ...s, seedlings: [] }, a, b, at, PACE, seq(0.5), RULES));
  const spot = paired.nursery.findIndex((n) => n.clearing?.stage === 'pairing');
  const clearing = spotAt(paired, spot).clearing!;
  const end = at + (clearing.stage === 'pairing' ? clearing.ms : 0);
  return { s: ok(takeSeedling(settle(paired, end), end, spot)), at: end, ms: end - at };
}

describe('bees (B4-1, D220; were nursery spots, D183)', () => {
  it('the normal game has one bee, and never a next one', () => {
    expect([beeCount(withPairings(50)), pairingsToNextBee(withPairings(50))]).toEqual([1, null]);
  });

  it('a schedule: 2 at the start, a 3rd after the 3rd pairing, a 4th after the 10th, then no more', () => {
    const counts = [0, 2, 3, 9, 10, 40].map((n) => beeCount(withPairings(n), RULES));
    expect(counts).toEqual([2, 2, 3, 3, 4, 4]);
    const toNext = [0, 2, 3, 9, 10].map((n) => pairingsToNextBee(withPairings(n), RULES));
    expect(toNext).toEqual([3, 1, 7, 1, null]);
  });

  it('the Meadow start (#108 A): one bee until the 4th pairing\'s stowaway, a 2nd from the 5th pairing, a 3rd after the 10th', () => {
    const meadow = { bees: MEADOW_START.bees };
    expect([0, 4, 5, 9, 10, 40].map((n) => beeCount(withPairings(n), meadow))).toEqual([1, 1, 2, 2, 3, 3]);
  });

  it('two pairings run at once from the start, one bee each; a third waits for a bee', () => {
    const one = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5), RULES));
    const two = ok(startPairing(one, 2, 3, T0, PACE, seq(0.5), RULES));
    expect(two.nursery.map((n) => n.clearing?.seedling.parents)).toEqual([[0, 1], [2, 3]]);
    expect(freeBee(two, T0, RULES)).toBeNull();
    expect(pairBlock(two, 4, T0, RULES)).toBe('Every bee is out');
  });

  it('the 3rd pairing brings the 3rd bee: with two out, a third is home and starts at the first rung, 10 s', () => {
    const third = ok(startPairing(withPairings(2), 0, 1, T0, PACE, seq(0.5), RULES));
    expect(beeCount(third, RULES)).toBe(3);
    const fourth = ok(startPairing(third, 2, 3, T0, PACE, seq(0.5), RULES));
    expect(freeBee(fourth, T0, RULES)).toBe(2);
    expect(nextPairingMs(fourth, T0, PACE, RULES)).toBe(10 * S);
  });

  it('each bee climbs its own ladder, so a new bee starts at the first rung', () => {
    let run = { s: withPairs(), at: T0 };
    const times: number[] = [];
    for (let i = 0; i < 3; i++) {
      const r = pairAndTake(run.s, 0, 1, run.at);
      times.push(r.ms);
      run = r;
    }
    // Always the first bee home: bee 0 climbs 10 s, 2:30, 3 min; bee 1 hasn't flown, so it would start at 10 s.
    expect(times).toEqual([10 * S, 150 * S, 180 * S]);
    expect(run.s.bees).toEqual([3, 0, 0]); // every bee that has come stays (D213)
    const busy = ok(startPairing(run.s, 0, 1, run.at, PACE, seq(0.5), RULES));
    expect(nextPairingMs(busy, run.at, PACE, RULES)).toBe(10 * S);
  });

  it('both seeds are ready on time, each where it lies, the sooner first', () => {
    const one = ok(startPairing(withPairings(1), 0, 1, T0, PACE, seq(0.5), RULES)); // bee 0, its first step: 10 s
    const two = ok(startPairing(one, 2, 3, T0 + 2 * S, PACE, seq(0.5), RULES)); // bee 1, also 10 s
    expect(settle(two, T0 + 11 * S).nursery.map((n) => n.clearing?.stage)).toEqual(['hatched', 'pairing']);
    expect(settle(two, T0 + 12 * S).nursery.map((n) => n.clearing?.stage)).toEqual(['hatched', 'hatched']);
  });

  it('a ready seed waits in the nursery and holds no bee: the next pairing starts, its seed lies beside it', () => {
    const one = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5), RULES));
    const two = ok(startPairing(one, 2, 3, T0, PACE, seq(0.5), RULES));
    const ready = settle(two, T0 + 10 * S);
    expect(freeBee(ready, T0 + 10 * S, RULES)).toBe(0);
    const three = ok(startPairing(ready, 0, 3, T0 + 10 * S, PACE, seq(0.5), RULES));
    expect(three.nursery.map((n) => n.clearing?.stage)).toEqual(['hatched', 'hatched', 'pairing']);
    expect(spotAt(three, 2).clearing).toMatchObject({ bee: 0 });
    expect(beePairings(three, 0)).toBe(2);
  });

  it('the normal game: its one bee waits with the ready seed until it is taken (as built)', () => {
    const ready = settle(ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5))), T0 + PAIRING_MS);
    expect(freeBee(ready, T0 + PAIRING_MS)).toBeNull();
    expect(pairBlock(ready, 2, T0 + PAIRING_MS)).toBe('The clearing is busy');
  });
});

describe('a bee comes only when you can use them (D229)', () => {
  /** The pairs with only `friends` of them yours (the rest the gardener's elders), and `pairings` so far. */
  const withFriends = (friends: number, pairings = 0): GameState => {
    const s = withPairs();
    return { ...s, pairings, mothers: s.mothers!.map((m, i) => (i < friends ? m : { ...m, elder: true as const })) };
  };
  /** A seed out with bee `bee` (pollinating), between plants 0 and 1. */
  const out = (s: GameState, bee: number): GameState => {
    const seedling = { plant: 'radish' as const, colour: { hue: 0, saturation: 50, brightness: 50 }, personality: 'eager' as const, parents: [0, 1] as [number, number] };
    return { ...s, nursery: [...s.nursery, { clearing: { stage: 'pairing' as const, startedAt: T0, ms: 10 * S, bee, seedling } }] };
  };

  it('you start with one bee; one more per friend of yours in the Meadow, never past the schedule', () => {
    expect([0, 1, 2, 3, 4].map((n) => beeCount(withFriends(n), RULES))).toEqual([1, 1, 2, 2, 2]);
    expect([2, 3, 5].map((n) => beeCount(withFriends(n, 3), RULES))).toEqual([2, 3, 3]);
    expect(pairingsToNextBee(withFriends(1), RULES)).toBe(3); // the schedule's count, not the friends'
    expect(nextBee(withFriends(1), RULES)).toEqual({ kind: 'friend' }); // the 2nd bee waits for a 2nd friend
    expect(nextBee(withFriends(2), RULES)).toEqual({ kind: 'pairings', pairings: 3 });
    expect(nextBee(withFriends(2, 3), RULES)).toEqual({ kind: 'friend' });
  });

  it('an old save keeps a bee that is out; only free bees are capped', () => {
    const twoOut = out(out({ ...withFriends(0), bees: [1, 1] }, 0), 1);
    expect(beeCount(twoOut, RULES)).toBe(2);
    expect(homeBees(twoOut, T0, RULES)).toEqual([]);
    const oneOut = out({ ...withFriends(1), bees: [0, 1] }, 1);
    expect(beeCount(oneOut, RULES)).toBe(1);
    expect(homeBees(oneOut, T0, RULES)).toEqual([]);
    expect(homeBees({ ...oneOut, nursery: [] }, T0, RULES)).toEqual([0]);
  });
});
