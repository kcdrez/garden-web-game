// What differs between builds (Vite's mode). `play` and `meadow` are KC's playtest builds: no dev tools, their own tab
// title. `meadow` (`npm run meadow`, the Meadow start proof of concept) also starts a fresh save in the Meadow and pairs
// on a short ladder. Browser edge: the rules take these as arguments.

import { MEADOW_START } from './game/content';
import { meadowStart } from './game/meadowStart';
import type { PairingLadder } from './game/pairingLadder';
import { newGame, type GameState } from './game/state';
import type { Place } from './ui/uiState';

const MODE = import.meta.env.MODE;
const MEADOW = MODE === 'meadow';

/** The dev panel shows in dev builds only (a playtest can't skip time). */
export const DEV_TOOLS = MODE !== 'play' && !MEADOW;

/** The tab title, so KC can tell the builds apart. */
export const TAB_TITLE: string | null = { play: 'Garden · Play', meadow: 'Garden · Meadow' }[MODE] ?? null;

/** A fresh save. */
export const freshGame: (now: number) => GameState = MEADOW ? (now) => meadowStart(now) : newGame;

/** Pairing times: a ladder, or none (one gift's paced time). */
export const PAIRING_LADDER: PairingLadder | undefined = MEADOW ? MEADOW_START.pairingLadderMs : undefined;

/** How long a planted child grows: fixed in the Meadow start, or undefined (its kind's time). */
export const CHILD_GROW_MS: number | undefined = MEADOW ? MEADOW_START.childGrowMs : undefined;

/** Where a phone opens when it remembers no place: the Meadow in the Meadow start, else the Garden. */
export const HOME_PLACE: Place | null = MEADOW ? 'mothers' : null;
