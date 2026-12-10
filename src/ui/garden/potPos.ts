import type { CSSProperties } from 'react';
import { GARDEN } from '../../game/content';
import { CORNER_COLUMNS } from '../../game/corners';

const ROWS = GARDEN.size / GARDEN.columns;

/** Where corner `c` sits over the plot grid. */
export const potPos = (c: number): CSSProperties => ({
  left: `calc(${c % CORNER_COLUMNS} * (100% + var(--gap)) / ${GARDEN.columns} - var(--gap) / 2)`,
  top: `calc(${Math.floor(c / CORNER_COLUMNS)} * (100% + var(--gap)) / ${ROWS} - var(--gap) / 2)`,
});

/** Which edge a corner's hover tip lines up with: the left column's starts at its left edge, so it stays on screen. */
export const tipSide = (c: number): 'start' | undefined => (c % CORNER_COLUMNS === 0 ? 'start' : undefined);
