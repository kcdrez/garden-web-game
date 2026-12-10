import { describe, expect, it } from 'vitest';
import { RESEARCH, type ResearchId } from '../../game/content';
import { researchStatus } from '../../game/research';
import { newGame, type GameState } from '../../game/state';
import { T0 } from '../../game/testing';
import { plainText } from '../common/links';
import { hiveBuiltText, honeyHint, nextLevelText, studyShortWords } from './labels';

const fresh = newGame(T0);
const withPurse = (honey: number, notes: number): GameState => ({ ...fresh, honey, notes });

describe('the Almanac’s next-level line (#109)', () => {
  it('says "Next:", the unlock and the time, no level arrow', () => {
    expect(nextLevelText(RESEARCH.soil1)).toMatch(/^Next: 🌽 Corn · /);
    expect(nextLevelText(RESEARCH.soil1)).not.toContain('→');
  });
});

describe('a chapter button says why it can’t start (D58)', () => {
  const def = RESEARCH.soil2;

  it('short on honey: how much more, honey first', () => {
    expect(def.cost).toBeGreaterThan(2);
    expect(studyShortWords(withPurse(2, 0), def)).toEqual({ sub: `Need ${def.cost - 2} more 🍯`, spoken: `need ${def.cost - 2} more Honey` });
  });

  it('enough honey, short on notes: how many more Notes', () => {
    expect(def.notes).toBeGreaterThan(1);
    expect(studyShortWords(withPurse(def.cost, def.notes - 1), def)).toEqual({ sub: 'Need 1 more 📖', spoken: 'need 1 more Note' });
  });

  it('honey keeps its fraction (B2): what is still missing rounds up', () => {
    const bw = RESEARCH.busyWings1; // 10 🍯
    expect(studyShortWords(withPurse(9.04, 0), bw)).toEqual({ sub: 'Need 1 more 🍯', spoken: 'need 1 more Honey' });
    expect(studyShortWords(withPurse(4.5, 0), bw)!.sub).toBe('Need 6 more 🍯');
    expect(studyShortWords(withPurse(10, 0), bw)).toBeNull();
  });

  it('nothing when you have both', () => {
    expect(studyShortWords(withPurse(def.cost, def.notes), def)).toBeNull();
  });
});

describe('the Almanac’s honey line (D58)', () => {
  const opened = (ids: ResearchId[], honey: number, notes = 0): GameState => ({ ...withPurse(honey, notes), research: { done: ids, current: null } });
  const hint = (s: GameState) => honeyHint(s, researchStatus(s, T0));
  const cheapest = Math.min(RESEARCH.busyWings1.cost, RESEARCH.soil1.cost, RESEARCH.water1.cost);

  it('links the Hive while no open chapter is affordable', () => {
    const line = hint(opened([], 0))!;
    expect(plainText(line)).toBe('Chapters cost 🍯 Honey from the 🐝 Hive.');
    expect(line.link).toEqual({ to: 'place', place: 'bees' });
  });

  it('goes once any open chapter is affordable', () => {
    expect(hint(opened([], cheapest, 1000))).toBeNull();
  });

  it('stays while short, even with other levels learned', () => {
    expect(hint(opened(['busyWings1', 'soil1', 'water1'], 0))).not.toBeNull();
  });
});

describe('the built Hive’s line (#107)', () => {
  it('says what bees do and how to give them flowers, linking the flowers once seen', () => {
    expect(plainText(hiveBuiltText(fresh))).toBe('Bees turn flowers into 🍯 Honey: when you harvest one, choose Hive.');
    expect(hiveBuiltText(fresh).link).toBeUndefined();
    const seen = { ...fresh, seedsSeen: [...fresh.seedsSeen, 'sunflower' as const] };
    expect(hiveBuiltText(seen).link).toEqual({ to: 'kind', kind: 'flower' });
    expect(plainText(hiveBuiltText(seen))).toBe('Bees turn flowers into 🍯 Honey: when you harvest one, choose Hive.');
  });
});
