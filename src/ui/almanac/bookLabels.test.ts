import { describe, expect, it } from 'vitest';
import type { ResearchId } from '../../game/content';
import { newGame, type GameState } from '../../game/state';
import { T0, withKnob } from '../../game/testing';
import { bookGoal, bookRows, chapterProgress, learnedText, nextGoalText, studiedProgress } from './bookLabels';

const fresh = newGame(T0);
const learned = (ids: ResearchId[], s: GameState = fresh): GameState => ({ ...s, research: { done: [...s.research.done, ...ids], current: null } });
/** Both knobs at these levels (`withKnob` sets one knob only). */
const bees = (busyWings: number, richComb: number): GameState =>
  learned([...withKnob(fresh, 'busyWings', busyWings).research.done, ...withKnob(fresh, 'richComb', richComb).research.done]);
const studying = (id: ResearchId, remainingMs: number, progress = 0.5) => ({ id, remainingMs, progress });

describe('a closed book’s goal line (spec §2)', () => {
  it('the next level’s unlock up to its first colon', () => {
    expect(nextGoalText('soil2')).toBe('Next: 🌱 Bigger garden');
    expect(nextGoalText('water1')).toBe('Next: 💧 Bigger batches');
    expect(bookGoal(learned(['soil1']), 'soil', null))
      .toEqual({ kind: 'words', text: 'Next: 🌱 Bigger garden', spoken: 'Next: 🌱 Bigger garden: plots 7–12 · Going to seed', live: false });
  });

  it('a next level that waits on another chapter is the lock line (D140), with the levels it needs', () => {
    expect(bookGoal(fresh, 'herbs', null)).toEqual({ kind: 'lock', missing: ['soil2'] });
    expect(bookGoal(learned(['soil1', 'soil2', 'soil3']), 'soil', null)).toEqual({ kind: 'lock', missing: ['water2'] });
  });

  it('🐝 Bees names its knobs, until both are at their max', () => {
    expect(bookGoal(fresh, 'bees', null)).toMatchObject({ kind: 'words', text: 'Busy wings · Rich comb' });
    const maxed = bees(15, 14);
    expect(bookGoal(maxed, 'bees', null)).toMatchObject({ text: 'All learned' });
  });

  it('being studied: the level and its time left, short; only on its own chapter’s book', () => {
    const current = studying('busyWings1', 9 * 60_000 + 59_000);
    expect(bookGoal(fresh, 'bees', current)).toMatchObject({ kind: 'words', text: '📖 Busy wings 1 · 9m', live: true });
    expect(bookGoal(fresh, 'soil', current)).toMatchObject({ text: 'Next: 🌽 Corn', live: false });
    expect(studiedProgress('bees', current)).toBe(0.5);
    expect(studiedProgress('soil', current)).toBeNull();
  });

  it('a finished chapter: All learned, or More coming later for Herbs', () => {
    expect(bookGoal(learned(['water1', 'water2', 'water3', 'water4', 'water5']), 'water', null)).toMatchObject({ text: 'All learned' });
    expect(bookGoal(learned(['soil1', 'soil2', 'herbs1', 'herbs2', 'herbs3']), 'herbs', null)).toMatchObject({ text: 'More coming later' });
  });

  it('🐝 Bees’ level is both knobs added up', () => {
    expect(chapterProgress(bees(2, 1), 'bees').level).toBe(3);
  });
});

describe('the rows inside an open book (spec §4)', () => {
  it('🐝 Bees: one row per knob, titled with the level its button studies', () => {
    expect(bookRows(fresh, 'bees').map((r) => [r.id, r.title, r.level])).toEqual([['busyWings1', 'Busy wings 1', null], ['richComb1', 'Rich comb 1', null]]);
  });

  it('a knob at its max: its name and level, no level to study', () => {
    expect(bookRows(withKnob(fresh, 'richComb', 14), 'bees')[1]).toMatchObject({ id: null, title: 'Rich comb', level: 14 });
  });

  it('a chapter: one row, its next level, with the full unlock as the result line', () => {
    expect(bookRows(learned(['soil1']), 'soil')).toEqual([
      { key: 'soil2', id: 'soil2', title: 'Soil 2', level: null, result: { lead: '🌱 Bigger garden: plots 7–12 · Going to seed' }, seeds: [], alsoKeep: false },
    ]);
    expect(bookRows(learned(['water1', 'water2', 'water3', 'water4', 'water5']), 'water')).toEqual([]);
  });

  it('a level that opens a seed shows its seed card lines (j2); Soil 1 and Water 1 also open keeping until one is learned (j1)', () => {
    const [soil1] = bookRows(fresh, 'soil');
    expect(soil1.seeds!.map((seed) => seed.name)).toEqual(['🌽 Corn']);
    expect(soil1.alsoKeep).toBe(true);
    expect(bookRows(fresh, 'water')[0].alsoKeep).toBe(true);
    expect(bookRows(learned(['soil1']), 'water')[0].alsoKeep).toBe(false);
  });

  it('the learned footer: chapter books once a level is learned; never 🐝 Bees', () => {
    expect(learnedText(fresh, 'soil')).toBeNull();
    expect(learnedText(learned(['soil1', 'soil2']), 'soil')).toBe('Learned: 🌽 Corn · 🌱 Bigger garden: plots 7–12 · Going to seed');
    expect(learnedText(withKnob(fresh, 'busyWings', 3), 'bees')).toBeNull();
  });
});
