import { describe, expect, it } from 'vitest';
import { RAISE_STAGES } from './content';
import { bloomDueAt, stageAt, stageRung } from './stages';

const S = 1_000;
const SPROUT = 100 * S;

/** Friend `n`'s rung as seconds: to the sprout, then each stage. */
const seconds = (n: number) => {
  const { sproutMs, stagesMs, afterNameMs } = stageRung(RAISE_STAGES, n);
  return { sprout: sproutMs / S, stages: stagesMs.map((ms) => ms / S), afterName: afterNameMs / S };
};

describe('the stage ladder by friend number (D263)', () => {
  it('friend 1: a 3 s sprout, no leaves or bud, the bloom 6 s after the name', () => {
    expect(seconds(1)).toEqual({ sprout: 3, stages: [], afterName: 6 });
  });

  it('friends 2, 3 and 4: sprout, then leaves, bud and bloom, each counted from the stage before', () => {
    expect(seconds(2)).toEqual({ sprout: 15, stages: [20, 30, 40], afterName: 0 });
    expect(seconds(3)).toEqual({ sprout: 15, stages: [30, 45, 60], afterName: 0 });
    expect(seconds(4)).toEqual({ sprout: 20, stages: [45, 60, 90], afterName: 0 });
  });

  it('friend 5 and on: friend 4\'s times ×1.5, repeating', () => {
    const fifth = { sprout: 30, stages: [67.5, 90, 135], afterName: 0 };
    expect([5, 6, 20].map(seconds)).toEqual([fifth, fifth, fifth]);
  });
});

describe('reading a friend\'s stage', () => {
  const second = stageRung(RAISE_STAGES, 2);

  it('sprout, then leaves, then bud, then the bloom, from the sprout', () => {
    const at = (s: number) => stageAt(second, SPROUT, SPROUT, SPROUT + s * S);
    expect(at(0)).toEqual({ stage: 'sprout', next: 'leaves', nextInMs: 20 * S });
    expect(at(20)).toEqual({ stage: 'leaves', next: 'bud', nextInMs: 30 * S });
    expect(at(49)).toEqual({ stage: 'leaves', next: 'bud', nextInMs: 1 * S });
    expect(at(50)).toEqual({ stage: 'bud', next: 'bloom', nextInMs: 40 * S });
    expect(bloomDueAt(second, SPROUT, SPROUT)).toBe(SPROUT + 90 * S);
  });

  it('the stages run from the sprout while the name waits, but the bloom never comes before the name', () => {
    const named = SPROUT + 120 * S;
    expect(stageAt(second, SPROUT, named, named)).toEqual({ stage: 'bud', next: 'bloom', nextInMs: 0 });
    expect(bloomDueAt(second, SPROUT, named)).toBe(named);
  });

  it('friend 1 stays a sprout and blooms 6 s after the name, however late', () => {
    const first = stageRung(RAISE_STAGES, 1);
    expect(stageAt(first, SPROUT, SPROUT + 8 * S, SPROUT + 8 * S)).toEqual({ stage: 'sprout', next: 'bloom', nextInMs: 6 * S });
    expect(bloomDueAt(first, SPROUT, SPROUT + 8 * S)).toBe(SPROUT + 14 * S);
  });
});
