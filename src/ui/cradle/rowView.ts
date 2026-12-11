// The cradle row as the Meadow draws it (D225): one view per place, in arrival order. Pure: state and time in, views out.

import { hasSprouted, type PlantedCell } from '../../game/cradle';
import type { Seedling } from '../../game/hatch';
import type { Clearing } from '../../game/pairing';
import { raiseStage } from '../../game/raising';
import type { GameState } from '../../game/state';
import { parentNames } from '../pairing/labels';

type Place = { spot: number; names: [string, string]; seedling: Seedling };

/**
 * One place in the row: a bee out (its ghost cell), a pod ready (`wrapped` until opened), a seed sprouting, a sprout to
 * name, a friend growing (`leaves` once they've come), or a friend ready to bloom.
 */
export type CellView = Place & (
  | { kind: 'flying'; remainingMs: number }
  | { kind: 'pod'; wrapped: boolean }
  | { kind: 'seed'; sproutInMs: number }
  | { kind: 'name' }
  | { kind: 'growing'; name: string; leaves: boolean; flowerInMs: number }
  | { kind: 'bloom'; name: string }
);

/** A planted place: sprouting, to name, or the friend's raise. */
function plantedView(place: Place, cell: PlantedCell, now: number): CellView {
  const friend = cell.friend;
  if (!friend?.raise) {
    return hasSprouted(cell, now) ? { ...place, kind: 'name' } : { ...place, kind: 'seed', sproutInMs: cell.plantedAt + cell.growMs - now };
  }
  const stage = raiseStage(friend.raise, now);
  if (stage.kind === 'flowerDue') return { ...place, kind: 'bloom', name: friend.name };
  return { ...place, kind: 'growing', name: friend.name, leaves: stage.kind === 'leaves', flowerInMs: friend.raise.flowerAt - now };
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

/** Does this place wait for the player (a pod to open, a sprout to name, a bloom)? */
export const needsYou = (cell: CellView): boolean => cell.kind === 'pod' || cell.kind === 'name' || cell.kind === 'bloom';

/** How long until this place changes by itself, or null when it waits for the player. */
export function cellTimerMs(cell: CellView): number | null {
  if (cell.kind === 'flying') return cell.remainingMs;
  if (cell.kind === 'seed') return cell.sproutInMs;
  return cell.kind === 'growing' ? cell.flowerInMs : null;
}
