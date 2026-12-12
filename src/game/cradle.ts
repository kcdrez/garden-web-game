// The cradle row (D225, option A; Meadow builds only): the nursery and the bed are one row. A pod's pick plants the seed
// right in its place (no beds, no tray), and a present's stowaway (D216) is planted with it in the next place (#206).
// The seed sprouts there on the stage ladder (stages.ts), is named, and is raised until it blooms into the Meadow
// (raising.ts). A pod can raise none: a mixed pod's seeds drift off whole (D228), offered on its card before planting;
// once planted, a seed is raised (D232).
// The elders' own seeds open on their own (#108), and an all-alike pod straight to its sprout on its tap, with no drift
// (D232, D251). Places keep arrival order (nursery.ts).
// Pure rules: `now` comes in as an argument.

import { RAISE_STAGES } from './content';
import { isElder, yourRooted } from './family';
import type { Friend } from './friends';
import type { Seedling } from './hatch';
import { addSpot, changeSpot, closeSpot, spotAt } from './nursery';
import type { Clearing } from './pairing';
import { pickFromPod } from './pod';
import { settle } from './settle';
import { stageRung, type StageTimes } from './stages';
import type { GameState, Result } from './state';

/**
 * A seed planted in its place: when, how long it takes to sprout, its stage times after that (its friend number's rung,
 * stored at planting), and once named, the friend being raised.
 */
export interface Planted {
  stage: 'planted';
  plantedAt: number;
  growMs: number;
  stages: StageTimes;
  friend?: Friend;
}

/** A planted place as stored (its seedling is the one planted). */
export type PlantedCell = Extract<Clearing, { stage: 'planted' }>;

/** The planted seed in place `spot`, or null. */
export function plantedIn(s: GameState, spot: number): PlantedCell | null {
  const clearing = spotAt(s, spot).clearing;
  return clearing?.stage === 'planted' ? clearing : null;
}

/** When the planted seed sprouts. */
export const sproutAt = (cell: PlantedCell): number => cell.plantedAt + cell.growMs;

/** Has the planted seed sprouted by `now` (it speaks, and waits for a name)? */
export const hasSprouted = (cell: PlantedCell, now: number): boolean => now >= sproutAt(cell);

/** The friend number a seed planted now gets (D263): your friends in the Meadow and those planted in the row, + 1. */
const nextFriendNumber = (s: GameState): number =>
  yourRooted(s).length + s.nursery.filter(({ clearing }) => clearing?.stage === 'planted').length + 1;

/** A seedling planted at `now` in `s`: its sprout and stage times by its friend number's rung of the stage ladder. */
function plantedSeed(s: GameState, seedling: Seedling, now: number): PlantedCell {
  const { sproutMs, ...stages } = stageRung(RAISE_STAGES, nextFriendNumber(s));
  return { stage: 'planted', seedling, plantedAt: now, growMs: sproutMs, stages };
}

/** The same game with each of a present's stowaways in a new place at the end: planted now (#206), or still waiting. */
function placeStowaways(s: GameState, clearing: Clearing, now: number, plant: boolean): GameState {
  const hatchedAt = clearing.stage === 'hatched' ? clearing.hatchedAt : now;
  const waiting = (seedling: Seedling): Clearing => ({ stage: 'hatched', hatchedAt, seen: true, seedling });
  return (clearing.extras ?? []).reduce((acc, extra) => addSpot(acc, plant ? plantedSeed(acc, extra, now) : waiting(extra)), s);
}

/**
 * Plant seed `pick` of the opened pod in place `spot` (the one shown without a pick, as an all-same pod opens): it's
 * planted right there at `now`, the others drift off (D222), and a stowaway is planted in the next place (#206).
 */
export function plantInRow(state: GameState, spot: number, now: number, pick?: number): Result {
  const s = settle(state, now);
  const clearing = spotAt(s, spot).clearing;
  if (clearing?.stage !== 'hatched') return { ok: false, error: 'No seed to plant there' };
  const seedling = pickFromPod(clearing, pick);
  if (!seedling) return { ok: false, error: 'No such seed in the pod' };
  const planted = changeSpot(s, spot, () => ({ clearing: plantedSeed(s, seedling, now) }));
  return { ok: true, state: placeStowaways(planted, clearing, now, true) };
}

/** Is this an elder's own seed (the first friend, the gardener's gifts)? It opens straight to its sprout (D232). */
export const isElderGift = (s: GameState, { parents: [a, b] }: Seedling): boolean => a === b && isElder(s.mothers?.[a]);

/**
 * Does this opened seed open on its own (#108: nothing to reveal)? An elder's own seed (the first pick, an earned gift)
 * does, and so does any seed that isn't a mixed pod (a stowaway is planted beside it); a mixed pod waits for its pick.
 */
const opensOnItsOwn = (s: GameState, clearing: Clearing): boolean =>
  clearing.stage === 'hatched' && !isMixedPod(s, clearing);

/**
 * For `settle`: each elder's own seed with nothing to reveal is planted on its own, at the moment it opened (the cradle
 * row is Meadow builds only).
 */
export function openElderSeeds(s: GameState): GameState {
  const spot = s.nursery.findIndex(({ clearing }) => clearing && opensOnItsOwn(s, clearing));
  if (spot < 0) return s;
  const clearing = spotAt(s, spot).clearing as Extract<Clearing, { stage: 'hatched' }>;
  const planted = plantedSeed(s, clearing.seedling, clearing.hatchedAt);
  const placed = changeSpot(s, spot, () => ({ clearing: planted }));
  return openElderSeeds(placeStowaways(placed, clearing, clearing.hatchedAt, true));
}

/** Is this pod a real pick: its seeds differ (D251: an all-alike pod is no choice)? Never an elder's gift. */
const isMixedPod = (s: GameState, clearing: Clearing): boolean => !!clearing.pod && !isElderGift(s, clearing.seedling);

/**
 * Does the ready seed in place `spot` open straight to its sprout when tapped, not to its card? An elder's gift (D232)
 * and an all-alike pod (D251) do; only a mixed pod has a card to pick from.
 */
export function opensStraight(s: GameState, spot: number): boolean {
  const clearing = spotAt(s, spot).clearing;
  return clearing?.stage === 'hatched' && !isMixedPod(s, clearing);
}

/** Can place `spot`'s seeds drift off (D228, D251): a ready mixed pod only; never once planted. */
export function canDrift(s: GameState, spot: number): boolean {
  const clearing = spotAt(s, spot).clearing;
  return clearing?.stage === 'hatched' && isMixedPod(s, clearing);
}

/** Let them all drift (D228): the place closes and nothing is kept of its seeds; a present's stowaway waits at the end. */
export function letDrift(state: GameState, spot: number, now: number): Result {
  const s = settle(state, now);
  if (!canDrift(s, spot)) return { ok: false, error: 'Nothing to let drift there' };
  return { ok: true, state: placeStowaways(closeSpot(s, spot), spotAt(s, spot).clearing!, now, false) };
}
