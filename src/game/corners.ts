// Plot corners: where herb pots sit (KC, 2026-12-08). Pure grid geometry; the UI uses it too.

import { GARDEN } from './content';

const ROWS = GARDEN.size / GARDEN.columns;
/** Corners are numbered row by row on a (columns + 1) × (rows + 1) lattice. */
export const CORNER_COLUMNS = GARDEN.columns + 1;
export const CORNERS = CORNER_COLUMNS * (ROWS + 1);

/** The plots a corner touches: 4 in the middle, 2 on an edge, 1 at an outer corner. */
export function cornerTiles(corner: number): number[] {
  const r = Math.floor(corner / CORNER_COLUMNS);
  const c = corner % CORNER_COLUMNS;
  const tiles: number[] = [];
  for (const [tr, tc] of [[r - 1, c - 1], [r - 1, c], [r, c - 1], [r, c]]) {
    if (tr >= 0 && tr < ROWS && tc >= 0 && tc < GARDEN.columns) tiles.push(tr * GARDEN.columns + tc);
  }
  return tiles;
}

/** The 4 corners of a plot. */
export function tileCorners(tile: number): number[] {
  const r = Math.floor(tile / GARDEN.columns);
  const c = tile % GARDEN.columns;
  return [r * CORNER_COLUMNS + c, r * CORNER_COLUMNS + c + 1, (r + 1) * CORNER_COLUMNS + c, (r + 1) * CORNER_COLUMNS + c + 1];
}
