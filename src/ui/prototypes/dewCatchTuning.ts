// Dew catch (a throwaway feel test, not part of the game). Every number here is a
// [PLACEHOLDER: first guess to feel on a phone]; ask KC's Devin to change any of them.

/** How wide the can is, in px: the catch width and the can's drawn width are the same, so a wider can looks wider. */
export const CATCH_WIDTH = 76;
/** A big drop is this much easier to catch (more of its width counts), a small one harder. 0 = only its middle counts. */
export const CATCH_FORGIVE = 0.5;

/** The can needs this many drops' worth of water to be full. */
export const CAN_FULL_AT = 5;
/** How long the happy "full" moment lasts before the can empties and play goes on, in ms. */
export const FULL_PAUSE_MS = 1900;
/** How quickly the can follows the finger or mouse (higher = snappier). */
export const FOLLOW_SPEED = 16;
/** Arrow keys move the can this far, in px. */
export const KEY_STEP = 48;

/** Fall speed in px per second, picked at random for each drop. */
export const FALL_SPEED = [140, 250] as const;
/** Sideways drift in px per second: each drop picks a value between minus this and plus this. */
export const DRIFT = 26;
/** Wait before the next drop appears, in ms. */
export const NEXT_DROP_DELAY = [450, 1100] as const;
/** The first drop's wait, in ms. */
export const FIRST_DROP_DELAY = 700;
/** Keep a drop this far from the side edges, in px. */
export const EDGE_MARGIN = 30;

/** The kinds of drop. `chance` is out of 1 (what's left over is the normal drop); `speed` multiplies the fall; `fill` is how much water it adds. */
export const BIG_DROP = { chance: 0.15, speed: 0.6, fill: 2 };
export const QUICK_DROP = { chance: 0.15, speed: 1.7, fill: 1 };
export const NORMAL_DROP = { speed: 1, fill: 1 };

/** With "reduce motion" on: everything moves at this fraction of the speed (effects are gentler too, in the css). */
export const REDUCED_MOTION_SPEED = 0.6;
