import { describe, expect, it } from 'vitest';
import { RESEARCH, type ResearchId } from '../../game/content';
import { researchStatus } from '../../game/research';
import { newGame, type GameState } from '../../game/state';
import { T0, withKnob } from '../../game/testing';
import { plainText } from '../common/links';
import { almanacLines, canStudy, groupHeadingAt, hiveBuiltText, honeyHint, lineView, nextLevelText, studyShortWords } from './labels';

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

describe('the Almanac’s two 🐝 Bees rows (D131)', () => {
  const knob = (s: GameState, k: 'busyWings' | 'richComb') => lineView(s, { kind: 'knob', knob: k });

  it('Busy wings and Rich comb take the Bees chapter’s place, then Soil, Water, Herbs', () => {
    expect(almanacLines().map((l) => (l.kind === 'knob' ? l.knob : l.chapter))).toEqual(['busyWings', 'richComb', 'soil', 'water', 'herbs']);
    expect(knob(fresh, 'busyWings')).toMatchObject({ name: 'Busy wings', emoji: '🐝', level: 0, next: 'busyWings1' });
  });

  it('Busy wings’ result line names the sunflower’s hive time, then the study time', () => {
    expect(knob(fresh, 'busyWings').nextText).toBe('🌻 Sunflower in the Hive: 1m → 48s · 15m');
    expect(knob(withKnob(fresh, 'busyWings', 1), 'busyWings').nextText).toBe('🌻 Sunflower in the Hive: 48s → 46s · 22m');
    expect(knob(withKnob(fresh, 'busyWings', 14), 'busyWings').nextText).toBe('🌻 Sunflower in the Hive: 25s → 24s · 36h');
  });

  it('Rich comb’s result line: the sunflower’s whole honey at level 0, then the knob’s own percents, never a decimal (M2)', () => {
    expect(knob(fresh, 'richComb').nextText).toBe('🌻 Sunflower makes 2 → 3 🍯 · 15m');
    expect(knob(withKnob(fresh, 'richComb', 1), 'richComb').nextText).toBe('🍯 Honey from every flower: +50% → +52% · 22m');
    expect(knob(withKnob(fresh, 'richComb', 13), 'richComb').nextText).toBe('🍯 Honey from every flower: +74% → +75% · 31h 19m');
  });

  it('the 🐝 Bees heading goes above the first knob row only (M3)', () => {
    const lines = almanacLines();
    expect(lines.map((_, i) => groupHeadingAt(lines, i))).toEqual(['bees', null, null, null, null]);
    expect(knob(fresh, 'richComb').knob).toBe(true);
  });

  it('a knob at its max says All learned, with no next level', () => {
    expect(knob(withKnob(fresh, 'busyWings', 15), 'busyWings')).toMatchObject({ level: 15, next: undefined, doneText: 'All learned' });
    expect(knob(withKnob(fresh, 'richComb', 14), 'richComb')).toMatchObject({ level: 14, next: undefined, doneText: 'All learned' });
  });

  it('a knob row’s study button is off while anything is being studied, and when short', () => {
    const rich = withPurse(1000, 0);
    expect(canStudy(rich, RESEARCH.richComb1, 'available', false)).toBe(true);
    expect(canStudy(rich, RESEARCH.richComb1, 'available', true)).toBe(false);
    expect(canStudy(withPurse(9.5, 0), RESEARCH.richComb1, 'available', false)).toBe(false);
  });
});
