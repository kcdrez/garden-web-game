// Where the Undo toast sits on a phone (toast placement B, KC 2026-12-11): just under the plot or
// pot you acted on, above it if there's no room. Pure: rectangles in, a spot out.

/** The plot, pot or Meadow spot an Undo toast belongs to. */
export type ToastAnchor = { at: 'plot' | 'pot' | 'mother' | 'cell'; index: number };

/**
 * Where an Undo toast goes: at its tile, or at the usual bottom spot at every width (`AT_BOTTOM`: planting, j3, so a
 * replant run never taps the toast meant for the plot before).
 */
export type UndoAt = ToastAnchor | typeof AT_BOTTOM;
export const AT_BOTTOM = 'bottom';

/** An Undo toast for this plot. */
export const atPlot = (index: number): ToastAnchor => ({ at: 'plot', index });

/** An Undo toast for this place in the cradle row (D225). */
export const atCell = (index: number): ToastAnchor => ({ at: 'cell', index });

/** An Undo toast for this rooted plant's spot in the Meadow. */
export const atMother = (index: number): ToastAnchor => ({ at: 'mother', index });

const ANCHOR_SELECTORS: Record<ToastAnchor['at'], string> = {
  plot: '.plot[data-plot', pot: '.pot[data-corner', mother: '.meadow-spot[data-mother', cell: '.cradle-cell[data-spot',
};

/** A rectangle on screen (viewport coordinates, px). */
export interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

/** The part of the screen the toast may use: below the sticky top bar (`top`), down to `height` (the tab bar's top, D120). */
export interface Screen {
  top: number;
  width: number;
  height: number;
}

export type Spot = { top: number; left: number };

/** Space between the plot and the toast, and from the screen edges (`--space-4`, as the popover uses). */
export const TOAST_GAP = 8;

/** The tile on the page that an anchor names (plots, pots and Meadow spots carry their index as a data attribute). */
export const anchorSelector = ({ at, index }: ToastAnchor): string => `${ANCHOR_SELECTORS[at]}="${index}"]`;

/** The smallest box holding both (the plot and its open details, so the toast covers neither). */
export function unionBox(a: Box, b: Box): Box {
  const top = Math.min(a.top, b.top);
  const left = Math.min(a.left, b.left);
  const bottom = Math.max(a.top + a.height, b.top + b.height);
  const right = Math.max(a.left + a.width, b.left + b.width);
  return { top, left, width: right - left, height: bottom - top };
}

/** Under `avoid` if the toast fits there, else above it (below the top bar), else null. */
function spotTop(avoid: Box, height: number, screen: Screen): number | null {
  const below = avoid.top + avoid.height + TOAST_GAP;
  if (below + height <= screen.height - TOAST_GAP) return below;
  const above = avoid.top - TOAST_GAP - height;
  return above >= screen.top + TOAST_GAP ? above : null;
}

const clamp =(n: number, min: number, max: number) => Math.max(min, Math.min(n, max));

/**
 * The toast's top-left on screen: just under `avoid`, or just above it if it would go off the
 * bottom; centred on it and kept inside the screen sideways. Null if it fits on neither side
 * (the toast then stays at its usual bottom spot).
 */
export function toastSpot(avoid: Box, toast: { width: number; height: number }, screen: Screen): Spot | null {
  const top = spotTop(avoid, toast.height, screen);
  if (top === null) return null;
  const centred = avoid.left + avoid.width / 2 - toast.width / 2;
  return { top, left: clamp(centred, TOAST_GAP, screen.width - TOAST_GAP - toast.width) };
}
