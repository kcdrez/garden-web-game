// Gathering dew (mechanics round, D268; Meadow builds only): a bloomed friend who leans toward the shade gives a little dew
// into the jar when tapped, then needs a while to refill (stored as when they were last gathered from, computed on read).
// The jars are a map by id, so nectar's jar can join later. Pure rules: `now` comes in as an argument.

import { JARS, type JarId } from './content';
import type { Mother } from './mothers';
import type { GameState, Result } from './state';

/** What's in the jar. */
export const jarAmount = (s: GameState, jar: JarId): number => s.jars?.[jar] ?? 0;

/** Does this friend give into the jar (by their lean)? */
export const givesInto = (m: Mother, jar: JarId): boolean => m.lean === JARS[jar].from;

/** How long until this friend has more to give (0: ready now). */
export const refillInMs = (m: Mother, jar: JarId, now: number): number =>
  m.gatheredAt === undefined ? 0 : Math.max(0, m.gatheredAt + JARS[jar].refillMs - now);

/** What a gather from this friend would add right now: a full jar takes only what fits. */
export const gatherAmount = (s: GameState, jar: JarId): number => Math.min(JARS[jar].perGather, JARS[jar].cap - jarAmount(s, jar));

/** Does any friend give into this jar? (The jar shows once there's one.) */
export const hasGiver = (s: GameState, jar: JarId): boolean => !!s.mothers?.some((m) => givesInto(m, jar));

/** Gather dew from the friend at `index`: the jar gains, and they need `refillMs` before the next. */
export function gatherDew(state: GameState, index: number, now: number): Result {
  const m = state.mothers?.[index];
  if (!m || !givesInto(m, 'dew')) return { ok: false, error: 'No dew to gather there' };
  if (refillInMs(m, 'dew', now) > 0) return { ok: false, error: `${m.name} needs a moment` };
  const amount = gatherAmount(state, 'dew');
  if (amount <= 0) return { ok: false, error: JARS.dew.fullError };
  const mothers = state.mothers!.map((x, i) => (i === index ? { ...x, gatheredAt: now } : x));
  return { ok: true, state: { ...state, mothers, jars: { ...state.jars, dew: jarAmount(state, 'dew') + amount } } };
}
