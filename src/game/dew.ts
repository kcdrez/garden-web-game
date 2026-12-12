// Gathering dew or nectar (mechanics round, D268; Meadow builds only): a bloomed friend who leans toward the shade (dew) or sun (nectar) gives a little
// into the jar when tapped, then needs a while to refill (stored as when they were last gathered from, computed on read).
// The jars are a map by id (dew and nectar). Pure rules: `now` comes in as an argument.

import { JARS, OPEN_HANDED, type JarId } from './content';
import type { Mother } from './mothers';
import type { GameState, Result } from './state';
import { jarsUnlocked } from './unlocks';

/** What's in the jar. */
export const jarAmount = (s: GameState, jar: JarId): number => s.jars?.[jar] ?? 0;

/** A friend with no lean is open-handed (D273): they give either jar, a smaller share. */
export const isOpenHanded = (m: Mother): boolean => !m.lean;

/** Does this friend give into the jar (by their lean, or either when open-handed)? */
export const givesInto = (m: Mother, jar: JarId): boolean => isOpenHanded(m) || m.lean === JARS[jar].from;

/** How long until this friend has more to give (0: ready now). */
export const refillInMs = (m: Mother, jar: JarId, now: number): number =>
  m.gatheredAt === undefined ? 0 : Math.max(0, m.gatheredAt + JARS[jar].refillMs - now);

/** What a gather from this friend would add right now: a full jar takes only what fits. */
export const gatherAmount = (s: GameState, m: Mother, jar: JarId): number =>
  Math.min(isOpenHanded(m) ? OPEN_HANDED.perGather : JARS[jar].perGather, JARS[jar].cap - jarAmount(s, jar));

export type GatherBlock = { kind: 'refilling'; remainingMs: number } | { kind: 'full' };

/** Why this friend can't be gathered from into `jar` now, or null when a tap works. */
export function gatherBlock(s: GameState, m: Mother, jar: JarId, now: number): GatherBlock | null {
  const remainingMs = refillInMs(m, jar, now);
  if (remainingMs > 0) return { kind: 'refilling', remainingMs };
  return gatherAmount(s, m, jar) <= 0 ? { kind: 'full' } : null;
}

/** Does any friend give into this jar (once dew and nectar are unlocked)? Elders never do. */
export const hasGiver = (s: GameState, jar: JarId): boolean => jarsUnlocked(s) && !!s.mothers?.some((m) => !m.elder && givesInto(m, jar));

/** Gather into `jar` from the friend at `index`: the jar gains, and they need `refillMs` before the next. */
export function gatherJar(state: GameState, index: number, jar: JarId, now: number): Result {
  const m = state.mothers?.[index];
  if (!m || !givesInto(m, jar)) return { ok: false, error: `No ${jar} to gather there` };
  const block = gatherBlock(state, m, jar, now);
  if (block) return { ok: false, error: block.kind === 'full' ? JARS[jar].fullError : `${m.name} needs a moment` };
  const amount = gatherAmount(state, m, jar);
  const mothers = state.mothers!.map((x, i) => (i === index ? { ...x, gatheredAt: now } : x));
  return { ok: true, state: { ...state, mothers, jars: { ...state.jars, [jar]: jarAmount(state, jar) + amount } } };
}
