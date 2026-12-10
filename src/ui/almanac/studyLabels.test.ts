import { describe, expect, it, vi } from 'vitest';
import { RESEARCH, type ResearchId } from '../../game/content';
import { researchStatus } from '../../game/research';
import { newGame, type GameState } from '../../game/state';
import { T0 } from '../../game/testing';
import { plainText } from '../common/links';
import { honeyHint, researchCost, studyBlocked, studyButtonWords, studyingStatus, studyShortWords } from './studyLabels';

const fresh = newGame(T0);
const withPurse = (honey: number, notes: number): GameState => ({ ...fresh, honey, notes });
const busy = { id: 'soil2' as const, progress: 0.5, remainingMs: 5 * 60_000 };

describe('the study button: the price with a minus over the time (spec §4)', () => {
  it('a minus on every amount, honey first', () => {
    expect(researchCost(RESEARCH.busyWings1)).toBe('−10 🍯');
    expect(researchCost(RESEARCH.soil2)).toBe('−5 🍯 −4 📖');
  });

  it('the time under the price; short of an open level’s price, how much more instead (D58)', () => {
    expect(studyButtonWords(withPurse(100, 100), RESEARCH.busyWings1, 'available', false))
      .toEqual({ price: '−10 🍯', sub: '15m', spoken: 'Study Busy wings 1: 10 Honey, 15 minutes.' });
    expect(studyButtonWords(withPurse(5, 1), RESEARCH.soil2, 'available', false).sub).toBe('Need 3 more 📖');
  });

  it('busy or locked: still the time, and the reason in the sentence', () => {
    expect(studyButtonWords(withPurse(100, 100), RESEARCH.richComb1, 'available', true))
      .toMatchObject({ sub: '15m', spoken: 'Study Rich comb 1: 10 Honey, 15 minutes, the researcher is busy.' });
    const herbs = studyButtonWords(withPurse(0, 0), RESEARCH.herbs1, 'locked', false);
    expect(herbs.sub).toBe('2h');
    expect(herbs.spoken).toBe('Study Herbs 1: 40 Honey, 60 Notes, 2 hours, locked: needs Soil 2.');
  });

  it('short in the sentence too', () => {
    expect(studyButtonWords(withPurse(5, 1), RESEARCH.soil2, 'available', false).spoken)
      .toBe('Study Soil 2: 5 Honey, 4 Notes, 30 minutes, need 3 more Notes.');
  });

  it('the studied row’s status: the time left, and a sentence', () => {
    expect(studyingStatus(9 * 60_000 + 59_000)).toEqual({ time: '📖 9m 59s', spoken: 'Studying, 9 minutes 59 seconds left' });
  });
});

describe('a study button says why it can’t start (D58)', () => {
  const def = RESEARCH.soil2;

  it('short on honey: how much more, honey first', () => {
    expect(studyShortWords(withPurse(2, 0), def)).toEqual({ sub: `Need ${def.cost - 2} more 🍯`, spoken: `need ${def.cost - 2} more Honey` });
  });

  it('enough honey, short on notes: how many more Notes', () => {
    expect(studyShortWords(withPurse(def.cost, def.notes - 1), def)).toEqual({ sub: 'Need 1 more 📖', spoken: 'need 1 more Note' });
  });

  it('honey keeps its fraction (B2): what is still missing rounds up', () => {
    const bw = RESEARCH.busyWings1; // 10 🍯
    expect(studyShortWords(withPurse(9.04, 0), bw)).toEqual({ sub: 'Need 1 more 🍯', spoken: 'need 1 more Honey' });
    expect(studyShortWords(withPurse(4.5, 0), bw)!.sub).toBe('Need 6 more 🍯');
    expect(studyShortWords(withPurse(10, 0), bw)).toBeNull();
  });
});

describe('a blocked study tap always nudges (D144 item 1)', () => {
  const goTo = vi.fn();

  it('free and affordable: not blocked', () => {
    expect(studyBlocked(withPurse(1000, 0), RESEARCH.richComb1, 'available', null, goTo)).toBeNull();
  });

  it('researcher busy: a callout says what and for how long', () => {
    expect(studyBlocked(withPurse(1000, 0), RESEARCH.richComb1, 'available', busy, goTo)?.why?.sub).toBe('5m left');
  });

  it('short: the missing currency pulses, honey first', () => {
    expect(studyBlocked(withPurse(9.5, 0), RESEARCH.richComb1, 'available', null, goTo)).toEqual({ short: 'honey' });
    expect(studyBlocked(withPurse(5, 0), RESEARCH.soil2, 'available', null, goTo)).toEqual({ short: 'notes' });
  });

  it('locked: a callout names the level it needs, with a shortcut that opens it', () => {
    const blocked = studyBlocked(fresh, RESEARCH.herbs1, 'locked', null, goTo)!;
    expect(blocked.why).toMatchObject({ title: 'Needs', level: 'soil2', go: { label: 'Soil 2 ›' } });
    blocked.why!.go!.onGo();
    expect(goTo).toHaveBeenCalledWith('soil2');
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
