import { describe, expect, it } from 'vitest';
import { CHAPTER_IDS, HERBS, RESEARCH, chapterOffered } from './content';
import { growTime } from './growth';
import { setDownPot } from './loosePots';
import { buildPot, potJobsOpen } from './potBuilds';
import { pickHerb, plantHerb } from './pots';
import { researchStatus, startResearch } from './research';
import { seedUnlocked } from './seeds';
import { seenKinds, seenSeeds } from './seedReveal';
import { settle } from './settle';
import { isStuck } from './stuck';
import { newGame, type GameState } from './state';
import { T0, herbal, ok, withHerbs } from './testing';

// Herbs are off for option B (D166, D167 item 1): nothing herb-shaped is offered; an old save keeps what it has.

/** An old save: Herbs 1 learned, basil met, a fully grown basil in a pot on corner 6 and a basil seed in hand. */
function oldHerbSave(): GameState {
  const undo = withHerbs();
  const s = ok(plantHerb(ok(setDownPot(herbal(), 6, T0)), 6, 'basil', T0));
  undo();
  return { ...s, seeds: { ...s.seeds, basil: 1 }, seedsSeen: [...s.seedsSeen, 'radish', 'basil'] };
}

/** The old save once its basil is fully grown. */
const grown = (s: GameState) => T0 + growTime(s.pots[6]!.herb!);

/** Bees built and enough honey for anything, with Soil 2 learned (Herbs 1's other need). */
const readyToStudy = (): GameState => {
  const s = newGame(T0);
  return { ...s, honey: 1000, notes: 1000, hive: { ...s.hive, unlocked: true, built: true }, research: { done: ['soil2'], current: null } };
};

describe('herbs off (D167)', () => {
  it('is the default', () => {
    expect(HERBS.enabled).toBe(false);
  });

  it('offers no Herbs chapter: the shelf is Bees, Soil and Water, and no herb level is listed or can start', () => {
    expect(CHAPTER_IDS.filter(chapterOffered)).toEqual(['bees', 'soil', 'water']);
    const items = researchStatus(readyToStudy(), T0).items;
    expect(items.some((i) => RESEARCH[i.id].chapter === 'herbs')).toBe(false);
    expect(startResearch(readyToStudy(), 'herbs1', T0).ok).toBe(false);
  });

  it('Soil 2 still reads and studies right without the Herbs chapter', () => {
    expect(RESEARCH.soil2.unlocks).toBe('🌱 Bigger garden: plots 7–12 · Going to seed');
    const s = { ...readyToStudy(), research: { done: ['soil1' as const], current: null } };
    expect(researchStatus(s, T0).items.find((i) => i.id === 'soil2')?.status).toBe('available');
    expect(startResearch(s, 'soil2', T0).ok).toBe(true);
  });

  it('offers no herb seed and no Herbs tab, even to an old save that met basil', () => {
    const s = oldHerbSave();
    expect(seedUnlocked(s, 'basil')).toBe(false);
    expect(seenSeeds(s, 'herb')).toEqual([]);
    expect(seenKinds(s)).not.toContain('herb');
  });

  it('offers no pot job and no planting or snipping, even with Herbs 1 learned', () => {
    const s = oldHerbSave();
    expect(potJobsOpen(s)).toBe(false);
    expect(buildPot(s, 0, T0)).toEqual({ ok: false, error: 'Herb pots are closed for now' });
    expect(pickHerb(s, 6, grown(s))).toEqual({ ok: false, error: 'Herbs are closed for now' });
    const emptyPot = { ...s, pots: s.pots.map((p, i) => (i === 6 ? { herb: null } : p)) };
    expect(plantHerb(emptyPot, 6, 'basil', T0)).toEqual({ ok: false, error: 'Herbs are closed for now' });
  });

  it('an old save keeps its pot, its herb, its seed and Herbs 1 when it loads and settles', () => {
    const s = settle(oldHerbSave(), T0 + 1);
    expect(s.pots[6]?.herb?.plant).toBe('basil');
    expect(s.seeds.basil).toBe(1);
    expect(s.research.done).toContain('herbs1');
  });

  it('the stuck guard no longer counts an herb as a way to coins (it can\'t be snipped)', () => {
    const s = oldHerbSave();
    const broke = { ...s, coins: 0, seeds: { ...s.seeds, basil: 0 }, plots: s.plots.map(() => null) };
    expect(isStuck(broke, grown(s))).toBe(true);
  });
});
