// A rooted plant's state in words: ☀️ Awake or 🌙 Resting (D78, one rest state since D148 / D153). The one place
// these words live. The rules still tell two not-awake cases apart (`napping`: the Well has no room, they wake on
// their own; `resting`: you rested them), but the player sees one state, with the Well's reason as a line. The rules
// call the awake state `drinking` (it takes water from the well); the player never sees that word for it.

import type { MotherState } from '../../game/drinking';

/** The state the player sees (D148): awake, or resting for either reason. */
export type ShownState = Exclude<MotherState, 'napping'>;

/** The shown state for a rules state: the Well's case (`napping`) shows as resting. */
export const shownState = (state: MotherState): ShownState => (state === 'drinking' ? 'drinking' : 'resting');

/** Each shown state's emoji and word (a shape, an emoji and a word each; colour never alone). */
export const STATE_EMOJI: Record<ShownState, string> = { drinking: '☀️', resting: '🌙' };
export const STATE_WORD: Record<ShownState, string> = { drinking: 'Awake', resting: 'Resting' };

/** A rules state's word: `Awake` or `Resting`. */
export const stateWord = (state: MotherState): string => STATE_WORD[shownState(state)];

/** A Meadow spot's state mid-sentence in its screen-reader label: `awake` or `resting` (the spot shows the word, #135). */
export const spotWord = (state: MotherState): string => stateWord(state).toLowerCase();

/** `5 of 8 awake` (the rail, the awake drops, Move to the Meadow). */
export const awakeCountText = (awake: number, total: number): string => `${awake} of ${total} awake`;
