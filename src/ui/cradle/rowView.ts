// The cradle row as the Meadow draws it (D225): one view per place, in arrival order. Pure: state and time in, views out.

import { nextBeeHomeAt } from '../../game/beeRest';
import { hasSprouted, sproutAt, type PlantedCell } from '../../game/cradle';
import type { Seedling } from '../../game/hatch';
import type { Clearing } from '../../game/pairing';
import { flowerAt, isBloomed, isRaised, raiseNow } from '../../game/raising';
import type { StageNow } from '../../game/stages';
import type { PestKind } from '../../game/content';
import { pestNow } from '../../game/tending';
import type { GameState } from '../../game/state';
import { parentNames } from '../pairing/labels';

type Place = { spot: number; names: [string, string]; seedling: Seedling };

/**
 * One place in the row: a bee out (its ghost cell), a pod ready (`wrapped` until opened), a seed sprouting, a sprout to
 * name, a friend growing (their stage, D263; they bloom on their own, #108), or a bloomed friend waiting to be moved to
 * the Garden (D283).
 */
export type CellView = Place & (
  | { kind: 'flying'; remainingMs: number }
  | { kind: 'pod'; wrapped: boolean }
  | { kind: 'seed'; sproutInMs: number }
  | { kind: 'name' }
  | { kind: 'growing'; name: string; stage: StageNow; flowerInMs: number; pest?: PestKind }
  | { kind: 'bloomed'; name: string }
);

/** A planted place: sprouting, to name, or the friend's raise. */
function plantedView(place: Place, cell: PlantedCell, now: number): CellView {
  if (!isRaised(cell)) {
    return hasSprouted(cell, now) ? { ...place, kind: 'name' } : { ...place, kind: 'seed', sproutInMs: sproutAt(cell) - now };
  }
  if (isBloomed(cell, now)) return { ...place, kind: 'bloomed', name: cell.friend.name };
  const flowerInMs = Math.max(0, flowerAt(cell) - now);
  return { ...place, kind: 'growing', name: cell.friend.name, stage: raiseNow(cell, now), flowerInMs, pest: pestNow(cell, now)?.kind };
}

/** Place `spot`'s view at `now`. */
export function cellView(s: GameState, spot: number, clearing: Clearing, now: number): CellView {
  const place: Place = { spot, names: parentNames(s, clearing.seedling.parents), seedling: clearing.seedling };
  if (clearing.stage === 'pairing') return { ...place, kind: 'flying', remainingMs: Math.max(0, clearing.startedAt + clearing.ms - now) };
  if (clearing.stage === 'hatched') return { ...place, kind: 'pod', wrapped: !clearing.seen };
  return plantedView(place, clearing, now);
}

/** Every place in the row, in arrival order. */
export const rowCells = (s: GameState, now: number): CellView[] =>
  s.nursery.flatMap(({ clearing }, spot) => (clearing ? [cellView(s, spot, clearing, now)] : []));

/** Does this place wait for the player (a pod to open, a sprout to name, a pest to tend, a bloomed friend to move)? */
export const needsYou = (cell: CellView): boolean =>
  cell.kind === 'pod' || cell.kind === 'name' || cell.kind === 'bloomed' || (cell.kind === 'growing' && !!cell.pest);

/** What happens next by itself (D249): a pod ready, a sprout, a flower due, or a resting bee home; and how soon. */
export type NextEvent = { what: 'pod' | 'sprout' | 'flower' | 'bee'; inMs: number };

const EVENT_OF: Partial<Record<CellView['kind'], NextEvent['what']>> = { flying: 'pod', seed: 'sprout', growing: 'flower' };

/** The soonest thing to happen by itself at `now`: one of the row's places changing, or the first resting bee home. */
export function nextEvent(s: GameState, cells: CellView[], now: number): NextEvent | null {
  const events: NextEvent[] = cells.flatMap((c) => {
    const what = EVENT_OF[c.kind];
    return what ? [{ what, inMs: cellTimerMs(c)! }] : [];
  });
  const beeHome = nextBeeHomeAt(s, now);
  if (beeHome !== null) events.push({ what: 'bee', inMs: beeHome - now });
  return events.reduce<NextEvent | null>((soonest, e) => (!soonest || e.inMs < soonest.inMs ? e : soonest), null);
}

/** How long until this place changes by itself, or null when it waits for the player. */
export function cellTimerMs(cell: CellView): number | null {
  if (cell.kind === 'flying') return cell.remainingMs;
  if (cell.kind === 'seed') return cell.sproutInMs;
  return cell.kind === 'growing' ? cell.flowerInMs : null;
}
