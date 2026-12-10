// Keeping is locked (D175 j1, Arthur's option B): where the player looks, say which levels open it, with the chapter
// mark: "once you learn (🌱) Soil 1 or (💧) Water 1". Pure: words only; `KeepLevelLinks` draws the levels.

import { researchTitle } from '../../game/content';
import { NOTES_LEVELS } from '../../game/research';

/** `Soil 1 or Water 1`: the levels that open keeping, as words (what screen readers hear). */
export const KEEP_LEVELS_WORDS = NOTES_LEVELS.map(researchTitle).join(' or ');

/** The Meadow lock line's second sentence, before the levels (the first is the Meadow's own gate). */
export const MEADOW_KEEP_LOCK = ' You can keep plants once you learn ';

/** The seed card's note on a keepable kind, before the levels: a label, no full stop. */
export const CARD_KEEP_LOCK = 'Can be kept once you learn ';

/** The seed card's note as its sentence says it: `Can be kept once you learn Soil 1 or Water 1.` */
export const CARD_KEEP_LOCK_WORDS = `${CARD_KEEP_LOCK}${KEEP_LEVELS_WORDS}.`;

/** The sale toast's hint, once a session (`+4 🪙 · To keep one, learn `; capital after ` · `, D154 d1); the toast draws the levels after it. */
export const keepHintText = (sold: string): string => `${sold} · To keep one, learn`;

/** Under the Soil 1 and Water 1 rows while neither is learned: shown after the drawn keep heart, and spoken. */
export const ALSO_OPENS = { before: 'Also: ', keep: 'Keep a plant', notes: '📖 Notes', spoken: 'Also opens keeping a plant, and Notes.' };
