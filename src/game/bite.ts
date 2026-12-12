// The can (D268; Meadow builds only): spend dew to cut a share of one stage's remaining wait on a friend being raised.
// Once per stage per friend, never stacks, and it never touches colour or odds. The bite is stored as the time it saved
// in that stage (stageBounds, pests.ts, takes it off the stage's end), so the times are computed on read. Pure rules.

import { BITE } from './content';
import { plantedIn, sproutAt } from './cradle';
import { jarAmount } from './dew';
import { changeSpot } from './nursery';
import { isBloomed, isRaised, raiseNow, type RaisedCell } from './raising';
import { stageBounds } from './pests';
import { settle } from './settle';
import { STAGE_ORDER, type RaiseStage } from './stages';
import type { GameState, Result } from './state';

/** A bite taken in a stage: the time it saved. */
export interface Bite {
  stage: RaiseStage;
  savedMs: number;
}

/** Has this stage had its bite? */
export const biteUsed = (cell: RaisedCell, stage: RaiseStage): boolean => !!cell.friend.raise.bites?.some((b) => b.stage === stage);

/** About how much a bite would cut now: a share of what's left of the friend's current stage (pests included). */
export function biteSavesMs(cell: RaisedCell, now: number): number {
  const { pests, bites } = cell.friend.raise;
  const end = stageBounds(cell.stages, sproutAt(cell), pests ?? [], bites)[STAGE_ORDER.indexOf(raiseNow(cell, now).stage) + 1];
  return Math.floor(Math.max(0, end - now) * BITE.share);
}

/** Why a bite can't be taken now, in words, or undefined when it can. */
export function biteBlock(s: GameState, cell: RaisedCell, now: number): string | undefined {
  if (isBloomed(cell, now)) return BITE.nothingLeft;
  if (biteUsed(cell, raiseNow(cell, now).stage)) return BITE.used;
  if (jarAmount(s, 'dew') < BITE.cost) return BITE.tooLittle.replace('{cost}', String(BITE.cost)).replace('{have}', String(jarAmount(s, 'dew')));
  return biteSavesMs(cell, now) > 0 ? undefined : BITE.nothingLeft;
}

/** Spend the dew to cut the current stage of the friend in place `spot`. */
export function takeBite(state: GameState, spot: number, now: number): Result {
  const s = settle(state, now);
  const cell = plantedIn(s, spot);
  if (!cell || !isRaised(cell)) return { ok: false, error: 'No one to help there' };
  const blocked = biteBlock(s, cell, now);
  if (blocked) return { ok: false, error: blocked };
  const bite: Bite = { stage: raiseNow(cell, now).stage, savedMs: biteSavesMs(cell, now) };
  const raise = { ...cell.friend.raise, bites: [...(cell.friend.raise.bites ?? []), bite] };
  const grown = changeSpot(s, spot, () => ({ clearing: { ...cell, friend: { ...cell.friend, raise } } }));
  return { ok: true, state: { ...grown, jars: { ...grown.jars, dew: jarAmount(s, 'dew') - BITE.cost } } };
}
