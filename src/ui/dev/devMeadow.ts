// Dev Meadow tools: jars and raising stages, for testing the slice. Pure edits of a game state; the dev panel runs them.

import { JARS, type JarId, type Lean } from '../../game/content';
import { jarAmount } from '../../game/dew';
import { isRaised, raiseNow } from '../../game/raising';
import { changeSpot } from '../../game/nursery';
import { settle } from '../../game/settle';
import type { GameState } from '../../game/state';

/** Add `n` to a jar (up to its cap); `Infinity` fills it. */
export const addJar = (g: GameState, jar: JarId, n: number): GameState =>
  ({ ...g, jars: { ...g.jars, [jar]: Math.min(JARS[jar].cap, jarAmount(g, jar) + n) } });

/** Move every friend being raised to their next stage (the last one: their bloom) by shifting their clock back. */
export function nextStage(g: GameState, now: number): GameState {
  const shifted = g.nursery.reduce((s, { clearing }, spot) => {
    if (clearing?.stage !== 'planted' || !isRaised(clearing)) return s;
    const by = raiseNow(clearing, now).nextInMs;
    const { raise } = clearing.friend;
    const friend = { ...clearing.friend, raise: { ...raise, namedAt: raise.namedAt - by } };
    return changeSpot(s, spot, () => ({ clearing: { ...clearing, plantedAt: clearing.plantedAt - by, friend } }));
  }, g);
  return settle(shifted, now);
}

/** Set the lean of every friend being raised and every friend in the Meadow. */
export function setLeans(g: GameState, lean: Lean): GameState {
  const raised = g.nursery.reduce((s, { clearing }, spot) => {
    if (clearing?.stage !== 'planted' || !isRaised(clearing)) return s;
    const friend = { ...clearing.friend, raise: { ...clearing.friend.raise, lean } };
    return changeSpot(s, spot, () => ({ clearing: { ...clearing, friend } }));
  }, g);
  return { ...raised, mothers: raised.mothers?.map((m) => ({ ...m, lean })) };
}
