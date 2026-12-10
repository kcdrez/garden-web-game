import { describe, expect, it } from 'vitest';
import type { ResearchId } from '../../game/content';
import { newGame, type GameState } from '../../game/state';
import { T0 } from '../../game/testing';
import { arrivalBook, firstOpenChapter } from './openBook';

const fresh = newGame(T0);
const learned = (ids: ResearchId[]): GameState => ({ ...fresh, research: { done: ids, current: null } });
const studying = (id: ResearchId): GameState => ({ ...fresh, research: { done: [], current: { id, startedAt: T0 } } });

describe('which Almanac book opens on arrival (spec §3, rules 2–4)', () => {
  it('the chapter being studied comes first, over the one remembered', () => {
    expect(arrivalBook(studying('water1'), T0, 'bees')).toBe('water');
    expect(arrivalBook(studying('water1'), T0, null)).toBe('water');
  });

  it('else the book last opened on this device, or none if they were all closed', () => {
    expect(arrivalBook(fresh, T0, 'soil')).toBe('soil');
    expect(arrivalBook(fresh, T0, null)).toBeNull();
  });

  it('a first visit: the first chapter on the shelf you can study now (day 1: 🐝 Bees)', () => {
    expect(arrivalBook(fresh, T0, undefined)).toBe('bees');
    const maxedBees = learned(Array.from({ length: 15 }, (_, i) => `busyWings${i + 1}` as ResearchId)
      .concat(Array.from({ length: 14 }, (_, i) => `richComb${i + 1}` as ResearchId)));
    expect(firstOpenChapter(maxedBees, T0)).toBe('soil');
  });
});
