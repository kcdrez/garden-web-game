import { describe, expect, it } from 'vitest';
import { RESEARCH } from '../../game/content';
import { newGame } from '../../game/state';
import { T0 } from '../../game/testing';
import { devLearn, nextLevel } from './devLearn';

const fresh = () => newGame(T0);

describe('dev Learn (D117)', () => {
  it("learns the chapter's next level now, free, and keeps the garden", () => {
    const s = { ...fresh(), honey: 3, notes: 1 };
    const after = devLearn(s, 'bees', T0);
    expect(after.research.done).toEqual(['busyWings1']);
    expect([after.honey, after.notes, after.coins]).toEqual([3, 1, s.coins]);
    expect(nextLevel(after.research, 'bees')).toBe('busyWings2');
  });

  it('learns what a level needs first: herbs1 needs soil2, and its gift pot arrives', () => {
    const after = devLearn(fresh(), 'herbs', T0);
    expect(after.research.done).toEqual(['soil1', 'soil2', 'herbs1']);
    expect(after.loosePots).toBe(1);
  });

  it('a level being studied stays in study, or is finished if it was one of them', () => {
    const studying = { ...fresh(), research: { done: [], current: { id: 'water1' as const, startedAt: T0 } } };
    expect(devLearn(studying, 'soil', T0).research.current).toEqual({ id: 'water1', startedAt: T0 });
    const after = devLearn(studying, 'water', T0);
    expect(after.research).toEqual({ done: ['water1'], current: null });
  });

  it('a chapter at its last level has no next level and changes nothing', () => {
    const done = Object.values(RESEARCH).filter((r) => r.chapter === 'herbs').map((r) => r.id);
    const s = { ...fresh(), research: { done: ['soil1' as const, 'soil2' as const, ...done], current: null } };
    expect(nextLevel(s.research, 'herbs')).toBeNull();
    expect(devLearn(s, 'herbs', T0)).toBe(s);
  });
});
