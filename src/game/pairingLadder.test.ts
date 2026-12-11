import { describe, expect, it } from 'vitest';
import { spotAt } from './nursery';
import { CORES } from './content';
import { ladderStep } from './pairingLadder';
import { nextPairingMs, pairingMs, startPairing } from './pairing';
import { takeSeedling } from './seedlings';
import { settle } from './settle';
import { PACE, T0, ok, seq, withPairs } from './testing';
import type { GameState } from './state';

const S = 1_000;
const M = 60 * S;
const LADDER = CORES.slow.pairingLadderMs;
const H = 60 * M;
const RULES = { ladder: LADDER };

/** Pair 0 with 1 at `at` on the ladder, wait it out, and take the seedling: the clearing is free again. */
function pairAndTake(s: GameState, at: number): { s: GameState; at: number } {
  const paired = ok(startPairing(s, 0, 1, at, PACE, seq(0.5), RULES));
  const clearing = spotAt(paired, 0).clearing;
  const end = at + (clearing?.stage === 'pairing' ? clearing.ms : 0);
  return { s: ok(takeSeedling(settle(paired, end), end)), at: end };
}

describe('the pairing ladder', () => {
  it('the slow core\'s ladder: #108 A\'s opening 3, 20, 45 s, 1, 1.5, 2 min, then 5, 10, 15, 30 min, 1, 2 h, then 4 h', () => {
    const steps = Array.from({ length: 14 }, (_, done) => ladderStep(LADDER, done));
    expect(steps).toEqual([3 * S, 20 * S, 45 * S, 1 * M, 90 * S, 2 * M, 5 * M, 10 * M, 15 * M, 30 * M, 1 * H, 2 * H, 4 * H, 4 * H]);
  });

  it('the bloom core\'s flights: the same opening, then 10 s every time (D247, #108 A)', () => {
    const steps = [0, 1, 2, 3, 4, 5, 6, 40].map((done) => ladderStep(CORES.bloom.pairingLadderMs, done));
    expect(steps).toEqual([3 * S, 20 * S, 45 * S, 1 * M, 90 * S, 2 * M, 10 * S, 10 * S]);
  });

  it('without a ladder, the next pairing takes one gift\'s paced time, however many came before', () => {
    expect(nextPairingMs({ ...withPairs(), pairings: 3 }, T0, PACE)).toBe(pairingMs(PACE));
  });

  it('a pairing on the ladder takes its step, and counts, so the next one takes the next step', () => {
    let run = { s: withPairs(), at: T0 };
    const times: number[] = [];
    for (let i = 0; i < 8; i++) {
      const before = run.at;
      run = pairAndTake({ ...run.s, seedlings: [] }, run.at);
      times.push(run.at - before);
    }
    expect(times).toEqual([3 * S, 20 * S, 45 * S, 1 * M, 90 * S, 2 * M, 5 * M, 10 * M]);
    expect(run.s.pairings).toBe(8);
  });

  it('a save from before the count reads as no pairings yet (the ladder starts at its first step)', () => {
    const { pairings: _, ...old } = withPairs();
    expect(nextPairingMs({ ...old, nursery: [] }, T0, PACE, RULES)).toBe(3 * S);
  });

  it('the normal game counts pairings too, and its time is unchanged', () => {
    const s = ok(startPairing(withPairs(), 0, 1, T0, PACE, seq(0.5)));
    expect(s.pairings).toBe(1);
    expect(spotAt(s, 0).clearing).toMatchObject({ stage: 'pairing', ms: pairingMs(PACE) });
  });
});
