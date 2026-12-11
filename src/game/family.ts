// The first-friend slice's family (D204–D209, Meadow builds only): the gardener's elders, and your own friends, wherever
// they are (rooted in the Meadow, raised on a bed, waiting in the seed tray or in a nursery spot). Pure: state in, facts out.

import type { PlantColour } from './colour';
import type { Mother } from './mothers';
import { seedlingsIn } from './nursery';
import type { Pattern, PatternCopies } from './patterns';
import type { GameState } from './state';

/** One of your family wherever they are: their look, and their parents (indexes in the Meadow) when they have them. */
export interface Member {
  colour?: PlantColour;
  pattern?: Pattern;
  copies?: PatternCopies;
  parents?: readonly [number, number];
}

/** Is this rooted plant one of the gardener's elders? */
export const isElder = (m: Mother | undefined): boolean => !!m?.elder;

/** Are both rooted plants elders? The picker never offers that pair (D204; selfing is the gardener's, PM call 11). */
export const bothElders = (mothers: Mother[], a: number, b: number): boolean => isElder(mothers[a]) && isElder(mothers[b]);

/** Two different parents (a cross), not an elder's own seed. */
export const isCross = (parents: readonly [number, number]): boolean => parents[0] !== parents[1];

/** Your family, the elders left out: rooted friends, friends and seedlings on beds, the seed tray, the nursery's seeds. */
export function familyMembers(s: GameState): Member[] {
  const rooted = (s.mothers ?? []).filter((m) => !m.elder);
  const onBeds = s.plots.flatMap((p) => (p?.hatch ? [{ colour: p.colour, pattern: p.pattern, copies: p.copies, parents: p.hatch.parents }] : []));
  const inNursery = s.nursery.flatMap((spot) => (spot.clearing ? seedlingsIn(spot.clearing) : []));
  return [...rooted, ...onBeds, ...s.seedlings, ...inNursery];
}

/** Has any seed of two different parents been made yet (the first cross, D204 item 2)? */
export const hasCrossed = (s: GameState): boolean => familyMembers(s).some((m) => !!m.parents && isCross(m.parents));

/** Your friends rooted in the Meadow (not the elders), as indexes. */
export const yourRooted = (s: GameState): number[] => (s.mothers ?? []).flatMap((m, i) => (m.elder ? [] : [i]));
