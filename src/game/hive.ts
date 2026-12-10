// The beehive (D20): it opens when the first sunflower blooms (D62), is built with the shared
// builder, and turns queued flowers into honey one at a time, each at its own speed (computed on
// read up to a time). Pure rules: `now` comes in as an argument.

import { BEE_KNOB_LEVELS, HIVE, PLANTS, type PlantId } from './content';
import { knobLevel } from './research';
import type { GameState, Result } from './state';
import { guardBuild, isBuilding, SLOT_BUSY } from './buildSlot';
import { settle } from './settle';
import { tileStatus } from './plots';

/**
 * The beehive. `queue` holds flowers in order; the first one has been turning into honey since
 * `since`. Honey made is computed on read (see `settle`).
 */
export interface HiveState {
  /** It can be built: a sunflower has bloomed in the garden (D62; older saves past the first pumpkin, too). */
  unlocked: boolean;
  built: boolean;
  buildStartedAt: number | null;
  queue: PlantId[];
  since: number;
  /** Mint's extra honey, per queued flower. */
  extra?: number[];
  /** 📦 Boxes level (0–15): the hive holds one more flower a level (D131). */
  boxes: number;
  /** A Boxes build in progress, or null. */
  boxesStartedAt: number | null;
  /** The bees have made honey at least once (going to seed opens then, D76). */
  madeHoney: boolean;
}

/** Flowers can go to the bees; they're the plants that make honey. */
export const isFlower = (id: PlantId) => PLANTS[id].honey !== undefined;

/** 🐝 Busy wings: the share of each flower's hive time left at this level (1 at level 0). */
const busyWingsFactor = (level: number): number => (level ? 1 - BEE_KNOB_LEVELS[level - 1].busyWings / 100 : 1);

/** 🐝 Rich comb: how many times the honey a flower makes at this level (1 at level 0). */
const richCombFactor = (level: number): number => (level ? 1 + BEE_KNOB_LEVELS[level - 1].richComb! / 100 : 1);

/** Time the bees take on one of this flower at a Busy wings level. */
export const hiveMsAt = (id: PlantId, busyWings: number) => Math.round((PLANTS[id].hiveMs ?? 0) * busyWingsFactor(busyWings));

/** Time the bees take on one of this flower, after research. */
export const hiveMsFor = (s: GameState, id: PlantId) => hiveMsAt(id, knobLevel(s, 'busyWings'));

/** Honey a flower given with `honey` makes at a Rich comb level. Keeps its fraction (B2). */
export const richCombHoney = (honey: number, richComb: number): number => honey * richCombFactor(richComb);

/** Honey the bees make from a flower given with `honey` (mint's extra counted), after Rich comb. Keeps its fraction (B2). */
export const honeyMade = (s: GameState, honey: number): number => richCombHoney(honey, knobLevel(s, 'richComb'));

/** Honey the queued flower at `k` will make, after research (shown whole, D130). */
export const queuedHoney = (s: GameState, k: number): number =>
  honeyMade(s, (PLANTS[s.hive.queue[k]].honey ?? 0) + (s.hive.extra?.[k] ?? 0));

/** Flowers the hive holds: 5, and one more a 📦 Boxes level. */
export const hiveCapacity = (s: GameState) => HIVE.capacity + s.hive.boxes;

/** Is there a free place in the hive's queue for one more flower? */
export const hiveHasRoom = (s: GameState) => hiveCapacity(s) - s.hive.queue.length >= 1;

/**
 * The hive turns queued flowers into honey, one at a time (each at its own speed), up to `upTo`. Each flower's honey
 * counts Rich comb as learned when it finishes. `madeHoney` records the first honey (it opened going to seed until
 * D160; nothing reads it now).
 */
export function runHive(s: GameState, upTo: number): GameState {
  if (!s.hive.built || s.hive.queue.length === 0) return s;
  let { since } = s.hive;
  let done = 0;
  let made = 0;
  for (const [k, id] of s.hive.queue.entries()) {
    const ms = hiveMsFor(s, id);
    if (since + ms > upTo) break;
    since += ms;
    made += queuedHoney(s, k);
    done++;
  }
  if (done === 0) return s;
  const queue = s.hive.queue.slice(done);
  const extra = s.hive.extra?.slice(done);
  return { ...s, honey: s.honey + made, hive: { ...s.hive, queue, extra, since: queue.length ? since : upTo, madeHoney: true } };
}

/** Is this tile a flower in bloom (ready)? */
const bloomingFlower = (s: GameState, tile: number, now: number): boolean => {
  const status = tileStatus(s, tile, now);
  return status.kind === 'ready' && isFlower(status.plant);
};

/** Is a sunflower in bloom anywhere in the garden now? */
const sunflowerInBloom = (s: GameState, now: number): boolean =>
  s.plots.some((p, i) => p?.plant === HIVE.opensWithBloom && bloomingFlower(s, i, now));

/** Settle step: the first sunflower's bloom opens the hive (a bee finds it, D62). It stays open. */
export function unlockHive(s: GameState, now: number): GameState {
  if (s.hive.unlocked || !sunflowerInBloom(s, now)) return s;
  return { ...s, hive: { ...s.hive, unlocked: true } };
}

/** The tile the bee rests on (D65): the first flower in bloom, in plot order, until the hive is built; else null. */
export function beeTile(state: GameState, now: number): number | null {
  const s = settle(state, now);
  if (s.hive.built) return null;
  const tile = s.plots.findIndex((_, i) => bloomingFlower(s, i, now));
  return tile < 0 ? null : tile;
}

/** The hive takes flowers once its build has started (D174 item 3): a bloom needn't wait out the build. */
export const hiveTakesFlowers = (s: GameState): boolean => s.hive.built || s.hive.buildStartedAt !== null;

/** Until the hive is started, a ready flower can wait in bloom for it, so a tap asks instead of selling (D65). */
export const waitsForHive = (s: GameState, plant: PlantId): boolean => isFlower(plant) && !hiveTakesFlowers(s);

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
  | { kind: 'locked'; cost: number; buildMs: number }
  | { kind: 'available'; cost: number; buildMs: number }
  | { kind: 'building'; remainingMs: number; progress: number; queue: PlantId[]; capacity: number }
  | { kind: 'built'; queue: PlantId[]; capacity: number; nextHoneyInMs: number | null };

export function hiveStatus(state: GameState, now: number): HiveStatus {
  const s = settle(state, now);
  if (s.hive.built) {
    const next = s.hive.queue.length ? hiveMsFor(s, s.hive.queue[0]) - (now - s.hive.since) : null;
    return { kind: 'built', queue: s.hive.queue, capacity: hiveCapacity(s), nextHoneyInMs: next };
  }
  const doneAt = hiveBuildDoneAt(s);
  if (doneAt !== null) {
    const remainingMs = doneAt - now;
    return { kind: 'building', remainingMs, progress: 1 - remainingMs / HIVE.buildMs, queue: s.hive.queue, capacity: hiveCapacity(s) };
  }
  return { kind: s.hive.unlocked ? 'available' : 'locked', cost: HIVE.cost, buildMs: HIVE.buildMs };
}

/** The hive's own gate (#62), as its lock line says it. */
export const HIVE_LOCKED = `Opens when your first ${PLANTS[HIVE.opensWithBloom].emoji} ${PLANTS[HIVE.opensWithBloom].name.toLowerCase()} blooms`;

export function buildHive(state: GameState, now: number): Result {
  const s = settle(state, now);
  const st = hiveStatus(s, now);
  if (st.kind === 'locked') return { ok: false, error: HIVE_LOCKED };
  if (st.kind !== 'available') return { ok: false, error: 'The Hive is already built' };
  if (isBuilding(s)) return { ok: false, error: SLOT_BUSY };
  if (s.coins < HIVE.cost) return { ok: false, error: 'Not enough Coins' };
  return guardBuild({ ...s, coins: s.coins - HIVE.cost, hive: { ...s.hive, buildStartedAt: now } }, now);
}

/** When a flower joining an empty queue starts turning into honey: now, or when a hive being built is done (D174). */
const honeyStartsAt = (s: GameState, now: number): number => (s.hive.built ? now : hiveBuildDoneAt(s)!);

/**
 * Give a flower to the bees: it joins the queue with the `honey` it will make, if the hive has room. A hive being
 * built takes it too; its honey starts when the build is done (D174 item 3).
 */
export function queueFlower(s: GameState, flower: PlantId, honey: number, now: number): Result {
  if (!isFlower(flower)) return { ok: false, error: 'Bees only want flowers' };
  if (!hiveTakesFlowers(s)) return { ok: false, error: 'Build a beehive first' };
  if (!hiveHasRoom(s)) return { ok: false, error: 'The Hive is full' };
  // Mint's extra honey is kept per flower, beside the queue.
  const extra = [...(s.hive.extra ?? s.hive.queue.map(() => 0)), honey - (PLANTS[flower].honey ?? 0)];
  const since = s.hive.queue.length ? s.hive.since : honeyStartsAt(s, now);
  return { ok: true, state: { ...s, hive: { ...s.hive, queue: [...s.hive.queue, flower], extra, since } } };
}
