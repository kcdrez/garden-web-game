import { describe, expect, it } from 'vitest';
import { MEADOW_START, PLAY_PACE } from '../../game/content';
import { plantInRow } from '../../game/cradle';
import { addSpot } from '../../game/nursery';
import type { Clearing } from '../../game/pairing';
import { nameInRow } from '../../game/raising';
import type { GameState } from '../../game/state';
import { T0, ok, withPairs } from '../../game/testing';
import { cellLabel, cellPill, rowSummary, NOTHING_COMING } from './labels';
import { rowCells } from './rowView';

const seedling = {
  plant: 'radish' as const, colour: { hue: 330, saturation: 70, brightness: 60 }, personality: 'eager' as const, parents: [0, 1] as [number, number],
};
const flying: Clearing = { stage: 'pairing', startedAt: T0, ms: 40_000, bee: 0, seedling };
const pod: Clearing = { stage: 'hatched', hatchedAt: T0, seedling };
const pace = { ...PLAY_PACE, ...MEADOW_START.pace };
const row = (...cells: Clearing[]): GameState => cells.reduce(addSpot, { ...withPairs(), nursery: [] });

/** A row of a bee out, a wrapped pod, an eager seed sprouting (×0.85), a sprout to name, a friend growing (5 raised: 10 min). */
function fullRow(): GameState {
  const planted = ok(plantInRow(row(flying, pod, pod, pod, pod), 2, T0, 10_000));
  const sprouts = ok(plantInRow(ok(plantInRow(planted, 3, T0 - 20_000, 10_000)), 4, T0 - 20_000, 10_000));
  return ok(nameInRow(sprouts, 4, T0, pace, 'Wren'));
}

describe('the cradle row\'s views and words (D225)', () => {
  it('every place in arrival order, with its pill, never colour alone', () => {
    const cells = rowCells(fullRow(), T0);
    expect(cells.map((c) => c.kind)).toEqual(['flying', 'pod', 'seed', 'name', 'growing']);
    expect(cells.map(cellPill)).toEqual(['🐝 40s', '🎀 Ready', '⏱ 9s', '✏️ Name', '⏱ 9m 40s']);
  });

  it('read out per Arthur\'s note', () => {
    const cells = rowCells(fullRow(), T0);
    expect(cells.map(cellLabel)).toEqual([
      'Bee out with M0 and M1, back in 40s', "M0 and M1's pod, ready to open, new", 'Seedling of M0 and M1, sprouts in 9s',
      'Seedling of M0 and M1, sprout, ready to name', 'Wren, sprout, flower in 9m 40s',
    ]);
  });

  it('the summary says what waits for you, else the next change, else nothing on its way', () => {
    expect(rowSummary(rowCells(fullRow(), T0))).toBe('1 ready · 1 to name');
    expect(rowSummary(rowCells(row(flying), T0))).toBe('All growing · Next 40s');
    expect(rowSummary([])).toBe(NOTHING_COMING);
  });
});
