import { describe, expect, it } from 'vitest';
import { MEADOW_START, PLAY_PACE } from '../../game/content';
import { plantInRow } from '../../game/cradle';
import { addSpot } from '../../game/nursery';
import type { Clearing } from '../../game/pairing';
import { nameInRow } from '../../game/raising';
import type { GameState } from '../../game/state';
import { T0, ok, withPairs } from '../../game/testing';
import { formatClockTime } from '../format';
import { cellLabel, cellPill, readyWhen, rowSummary, stageRowText, NOTHING_COMING } from './labels';
import { nextEvent, rowCells } from './rowView';

const seedling = {
  plant: 'radish' as const, colour: { hue: 330, saturation: 70, brightness: 60 }, personality: 'eager' as const, parents: [0, 1] as [number, number],
};
const flying: Clearing = { stage: 'pairing', startedAt: T0, ms: 40_000, bee: 0, seedling };
const pod: Clearing = { stage: 'hatched', hatchedAt: T0, seedling };
const pace = { ...PLAY_PACE, ...MEADOW_START.pace };
/** A row in a Meadow of elders only (so the first seed planted is friend 1). */
const row = (...cells: Clearing[]): GameState => {
  const elders = withPairs().mothers!.map((m) => ({ ...m, elder: true as const }));
  return cells.reduce(addSpot, { ...withPairs(), mothers: elders, nursery: [] });
};

/**
 * A row of a bee out, a wrapped pod, friend 1's seed sprouting (3 s), friend 2's sprout to name, and friend 3 growing,
 * in their leaves since 15 s (planted a minute ago: sprout at 15 s, leaves 30 s later, bud 45 s after that; D263).
 */
function fullRow(): GameState {
  const planted = ok(plantInRow(row(flying, pod, pod, pod, pod), 2, T0));
  const sprouts = ok(plantInRow(ok(plantInRow(planted, 3, T0 - 60_000)), 4, T0 - 60_000));
  return ok(nameInRow(sprouts, 4, T0, pace, 'Wren', () => 0.99));
}

describe('the cradle row\'s views and words (D225)', () => {
  it('every place in arrival order, with its pill, never colour alone', () => {
    const cells = rowCells(fullRow(), T0);
    expect(cells.map((c) => c.kind)).toEqual(['flying', 'pod', 'seed', 'name', 'growing']);
    expect(cells.map(cellPill)).toEqual(['🐝 40s', '🎀 Ready', '⏱ 3s', '✏️ Name', '🌱 Leaves · 30s']);
  });

  it('read out per Arthur\'s note', () => {
    const cells = rowCells(fullRow(), T0);
    expect(cells.map(cellLabel)).toEqual([
      'Bee out with M0 and M1, back in 40s', "M0 and M1's pod, ready to open, new", 'Seedling of M0 and M1, sprouts in 3s',
      'Seedling of M0 and M1, sprout, ready to name', 'Wren, leaves, bud in 30s',
    ]);
  });

  it('a growing friend\'s card shows their stage and the next (D263)', () => {
    const wren = rowCells(fullRow(), T0)[4];
    expect(wren.kind === 'growing' && stageRowText(wren.stage)).toBe('🌱 Leaves · bud in 30s');
    expect(stageRowText({ stage: 'bud', next: 'bloom', nextInMs: 45_000 })).toBe('🌱 Bud · bloom in 45s');
  });

  it('the summary says what waits for you, else the next thing to happen (D249), else nothing on its way', () => {
    const summary = (s: GameState) => rowSummary(rowCells(s, T0), nextEvent(s, rowCells(s, T0), T0), T0);
    expect(summary(fullRow())).toBe('1 ready · 1 to name');
    expect(summary(row(flying))).toBe('All growing · Next pod ready in 40s');
    expect(summary(row())).toBe(NOTHING_COMING);
  });

  it('a resting bee home is the next thing too, alone in an empty row; beyond 10 min it is a clock time (D249)', () => {
    const resting = { ...row(), beeRests: { 0: { from: T0 - 1, ms: 5 * 60_000 } } };
    expect(nextEvent(resting, [], T0)).toEqual({ what: 'bee', inMs: 5 * 60_000 - 1 });
    expect(rowSummary([], nextEvent(resting, [], T0), T0)).toBe('Next bee home in 5m');
    const later = { ...row(flying), beeRests: { 1: { from: T0, ms: 20_000 } } };
    expect(nextEvent(later, rowCells(later, T0), T0)).toEqual({ what: 'bee', inMs: 20_000 });
    expect(readyWhen(9 * 60_000, T0)).toBe('in 9m');
    expect(readyWhen(10 * 60_000, T0)).toBe(`at ${formatClockTime(T0 + 10 * 60_000)}`);
    expect(formatClockTime(new Date(2026, 11, 11, 14, 5).getTime())).toBe('14:05');
  });
});
