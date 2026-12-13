// Dew need, three ways (a throwaway comparison test, not part of the game). Every number here is a
// [PLACEHOLDER: first guess to feel on a phone]; ask KC's Devin to change any of them.

/** How wide the can is, in px: the catch width and the can's drawn width are the same, so a narrower can looks narrower. */
export const CATCH_WIDTH = 54;
/** A big drop is a bit easier to catch (more of its width counts), a small one harder. 0 = only its middle counts. */
export const CATCH_FORGIVE = 0.3;
/** How quickly the can follows the finger or mouse (higher = snappier; lower = a little lag, so it can be missed). */
export const FOLLOW_SPEED = 10;
/** Arrow keys move the can this far, in px. */
export const KEY_STEP = 48;

/** Catch: how many drops are in the air at once, and the wait between one appearing and the next, in ms. */
export const DROPS_IN_AIR = 4;
export const SPAWN_GAP = [350, 900] as const;
export const FIRST_DROP_DELAY = 500;
/** A new drop appears at least this far (px) sideways from any drop still near the top, so they never stack. */
export const MIN_SPREAD = 80;
/** Base fall speed in px per second, picked at random for each drop; each kind multiplies it (below). */
export const FALL_SPEED = [130, 210] as const;
/** Sideways drift in px per second: each drop picks a value between minus this and plus this, times its kind's `drift`. */
export const DRIFT = 22;
/** Keep a drop this far from the side edges, in px. */
export const EDGE_MARGIN = 30;
/** Catch: the share of drops that are the small bright kind (the rest are the big slow kind). 0 to 1. */
export const BRIGHT_SHARE = 0.45;

/**
 * The kinds of drop. `size` is the drawn width in px; `speed` multiplies the fall; `drift` multiplies the sideways drift.
 * Big and slow, medium and even, small and bright and quick: different in kind, not better or worse.
 */
export const DROP_KINDS = {
  cool: { size: 40, speed: 0.55, drift: 0.5 },
  plain: { size: 30, speed: 0.8, drift: 0.8 },
  bright: { size: 20, speed: 1.7, drift: 2.2 },
} as const;

/** The drop sinks into the can's mouth over this long, in ms (it shrinks and slides in, then the ripple). */
export const SINK_MS = 280;
/** How far down into the can the drop goes while it sinks, as a share of the can's height. */
export const SINK_DEPTH = 0.3;
/** How small the drop is by the time it has sunk in (1 = full size). */
export const SINK_SHRINK = 0.3;

/** Pick: how far a hanging drop bobs, in px; and how close a touch must be to a drop to take it (generous, for thumbs). */
export const HANG_BOB = 4;
export const PICK_TOUCH_RADIUS = 48;
/** Pick: where the three drops hang, as a share of the play area's height from the top. */
export const HANG_Y_SHARE = 0.2;
/** Pick: the chosen drop falls this fast, in px per second (the can slides under it as it falls: always caught). */
export const PICK_FALL_SPEED = 460;
/** Pick: the optional fast bright drop appears after this many ms, crosses the sky in this many ms, at this share of the height. */
export const FAST_DROP_DELAY = 1800;
export const FAST_DROP_CROSS = 2600;
export const FAST_DROP_Y_SHARE = 0.42;

/** With "reduce motion" on: everything moves at this fraction of the speed (effects are gentler too, in the css). */
export const REDUCED_MOTION_SPEED = 0.6;

/** The tally keeps this many of the latest visits as one row of letters. */
export const RECENT_VISITS = 10;
