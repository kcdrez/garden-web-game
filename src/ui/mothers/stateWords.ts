// A rooted plant's state in words (D78, Set A): ☀️ Awake, 😴 Napping, 🌙 Resting. The one place
// these words live; the rules call the awake state `drinking` (it takes water from the well), the
// player never sees that word for it ("drink" is the fruit's one-off drink).

import type { MotherState } from '../../game/drinking';

/** Each state's emoji and word (a shape, an emoji and a word each; colour never alone). */
export const STATE_EMOJI: Record<MotherState, string> = { drinking: '☀️', napping: '😴', resting: '🌙' };
export const STATE_WORD: Record<MotherState, string> = { drinking: 'Awake', napping: 'Napping', resting: 'Resting' };

/** A Meadow spot's state mid-sentence in its screen-reader label: `awake`, `napping`, `resting` (the spot shows STATE_WORD, #135). */
export const spotWord = (state: MotherState): string => STATE_WORD[state].toLowerCase();

/** `5 of 8 awake` (the rail, the awake drops, Move to the Meadow). */
export const awakeCountText = (awake: number, total: number): string => `${awake} of ${total} awake`;
