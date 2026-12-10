// A rooted plant's state in words (D78, Set A): ☀️ Awake, 😴 Napping, 🌙 Resting. The one place
// these words live; the rules call the awake state `drinking` (it takes water from the well), the
// player never sees that word for it ("drink" is the fruit's one-off drink).

import type { MotherState } from '../../game/drinking';

/** Each state's emoji and word (a shape, an emoji and a word each; colour never alone). */
export const STATE_EMOJI: Record<MotherState, string> = { drinking: '☀️', napping: '😴', resting: '🌙' };
export const STATE_WORD: Record<MotherState, string> = { drinking: 'Awake', napping: 'Napping', resting: 'Resting' };
export const STATE_TEXT: Record<MotherState, string> = {
  drinking: `${STATE_EMOJI.drinking} awake`, napping: `${STATE_EMOJI.napping} napping`, resting: `${STATE_EMOJI.resting} resting`,
};

/** `5 of 8 awake` (the rail, the cups, put down roots). */
export const awakeCountText = (awake: number, total: number): string => `${awake} of ${total} awake`;

/** After their kind in their details (`Eager radish` + ` · Rooted · ☀️ Awake`). */
export const rootedRest = (state: MotherState): string => ` · Rooted · ${STATE_EMOJI[state]} ${STATE_WORD[state]}`;
