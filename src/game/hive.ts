// The beehive (D20): built with the shared builder, it turns queued flowers into honey one at a
// time, each at its own speed (computed on read up to a time). Pure rules: `now` comes in as an argument.

import { HIVE, PLANTS, type PlantId } from './content';
import { hasResearched } from './research';
import type { GameState, Result } from './state';
import { guardBuild, isBuilding, SLOT_BUSY } from './buildSlot';
import { settle } from './settle';

/**
 * The beehive. `queue` holds flowers in order; the first one has been turning into honey since
 * `since`. Honey made is computed on read (see `settle`).
 */
export interface HiveState {
  built: boolean;
  buildStartedAt: number | null;
  queue: PlantId[];
  since: number;
  /** Mint's extra honey, per queued flower. */
  extra?: number[];
}

/** Flowers can go to the bees; they're the plants that make honey. */
export const isFlower = (id: PlantId) => PLANTS[id].honey !== undefined;

/** Time the bees take on one of this flower, after research. */
export const hiveMsFor = (s: GameState, id: PlantId) =>
  Math.round((PLANTS[id].hiveMs ?? 0) * (hasResearched(s, 'bees3') ? HIVE.busyFactor : 1));

export const hiveCapacity = (s: GameState) =>
  (hasResearched(s, 'bees2') ? HIVE.roomyCapacity : HIVE.capacity) + (hasResearched(s, 'bees5') ? 1 : 0);

/** The hive turns queued flowers into honey, one at a time (each at its own speed), up to `upTo`. */
/** Is there a free place in the hive's queue for one more flower? */
export const hiveHasRoom = (s: GameState) => hiveCapacity(s) - s.hive.queue.length >= 1;

export function runHive(s: GameState, upTo: number): GameState {
  if (!s.hive.built || s.hive.queue.length === 0) return s;
  let { since } = s.hive;
  let done = 0;
  let made = 0;
  for (const [k, id] of s.hive.queue.entries()) {
    const ms = hiveMsFor(s, id);
    if (since + ms > upTo) break;
    since += ms;
    made += (PLANTS[id].honey ?? 0) + (s.hive.extra?.[k] ?? 0);
    done++;
  }
  if (done === 0) return s;
  const queue = s.hive.queue.slice(done);
  const extra = s.hive.extra?.slice(done);
  return { ...s, honey: s.honey + made, hive: { ...s.hive, queue, extra, since: queue.length ? since : upTo } };
}

export function hiveBuildDoneAt(state: GameState): number | null {
  return state.hive.buildStartedAt === null ? null : state.hive.buildStartedAt + HIVE.buildMs;
}

/** Settle step: the hive is built once its build time is up. */
export function finishHiveBuild(s: GameState, now: number): GameState {
  const doneAt = hiveBuildDoneAt(s);
  if (doneAt === null || now < doneAt) return s;
  return { ...s, hive: { ...s.hive, built: true, buildStartedAt: null } };
}

export type HiveStatus =
  | { kind: 'locked'; unlockAfter: PlantId }
  | { kind: 'available'; cost: number; buildMs: number }
  | { kind: 'building'; remainingMs: number; progress: number }
  | { kind: 'built'; queue: PlantId[]; capacity: number; nextHoneyInMs: number | null };

export function hiveStatus(state: GameState, now: number): HiveStatus {
  const s = settle(state, now);
  if (s.hive.built) {
    const next = s.hive.queue.length ? hiveMsFor(s, s.hive.queue[0]) - (now - s.hive.since) : null;
    return { kind: 'built', queue: s.hive.queue, capacity: hiveCapacity(s), nextHoneyInMs: next };
  }
  const doneAt = hiveBuildDoneAt(s);
  if (doneAt !== null) return { kind: 'building', remainingMs: doneAt - now, progress: 1 - (doneAt - now) / HIVE.buildMs };
  if (s.harvested[HIVE.unlockAfterHarvesting] < 1) return { kind: 'locked', unlockAfter: HIVE.unlockAfterHarvesting };
  return { kind: 'available', cost: HIVE.cost, buildMs: HIVE.buildMs };
}

export function buildHive(state: GameState, now: number): Result {
  const s = settle(state, now);
  const st = hiveStatus(s, now);
  if (st.kind === 'locked') return { ok: false, error: `Harvest a ${PLANTS[st.unlockAfter].name} first.` };
  if (st.kind !== 'available') return { ok: false, error: 'The hive is already built.' };
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  if (s.coins < HIVE.cost) return { ok: false, error: 'Not enough coins.' };
  return guardBuild({ ...s, coins: s.coins - HIVE.cost, hive: { ...s.hive, buildStartedAt: now } }, now);
}

/** Give a flower to the bees: it joins the queue with the `honey` it will make, if the hive has room. */
export function queueFlower(s: GameState, flower: PlantId, honey: number, now: number): Result {
  if (!isFlower(flower)) return { ok: false, error: 'Bees only want flowers.' };
  if (!s.hive.built) return { ok: false, error: 'Build a beehive first.' };
  if (!hiveHasRoom(s)) return { ok: false, error: 'The hive is full.' };
  // Mint's extra honey is kept per flower, beside the queue.
  const extra = [...(s.hive.extra ?? s.hive.queue.map(() => 0)), honey - (PLANTS[flower].honey ?? 0)];
  const since = s.hive.queue.length ? s.hive.since : now;
  return { ok: true, state: { ...s, hive: { ...s.hive, queue: [...s.hive.queue, flower], extra, since } } };
}
