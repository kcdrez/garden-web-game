// What differs between builds (Vite's mode). `play` and `meadow` are KC's playtest builds: no dev tools, their own tab
// title. `meadow` (`npm run meadow`, the Meadow start proof of concept) also starts a fresh save in the Meadow, pairs
// on a short ladder in nursery spots that open as you pair, and shows the Looks slice's words. Browser edge: the rules take these as arguments.

import { MEADOW_START, PLAY_PACE, type BPlusPace } from './game/content';
import { meadowStart } from './game/meadowStart';
import type { NurseryRules } from './game/nursery';
import { newGame, type GameState } from './game/state';
import type { Place } from './ui/uiState';

const MODE = import.meta.env.MODE;
/** `meadow-dev` is the Meadow start with the dev panel, for feel checks (KC, 2026-12-11). */
const MEADOW = MODE === 'meadow' || MODE === 'meadow-dev';

/** The dev panel shows in dev builds only (a playtest can't skip time). */
export const DEV_TOOLS = MODE !== 'play' && MODE !== 'meadow';

/** The tab title, so KC can tell the builds apart. */
export const TAB_TITLE: string | null =
  ({ play: 'Garden · Play', meadow: 'Garden · Meadow', 'meadow-dev': 'Garden · Meadow (dev)' } as Record<string, string>)[MODE] ?? null;

/** The B+ pace this build plays at, from the stored one: the Meadow start's own over it (a child ready at once, no upkeep). */
export const buildPace = (stored: BPlusPace): BPlusPace => (MEADOW ? { ...stored, ...MEADOW_START.pace } : stored);

/** A fresh save. */
export const freshGame: (now: number) => GameState = MEADOW ? (now) => meadowStart(now, buildPace(PLAY_PACE)) : newGame;

/** The nursery: the Meadow start's pairing ladder and spots that open, or the normal game's one spot at one gift's time. */
export const NURSERY: NurseryRules = MEADOW ? { ladder: MEADOW_START.pairingLadderMs, spots: MEADOW_START.nurserySpots } : {};

/** The Looks slice's words show (colour and pattern names, the lineage line): the Meadow start only (D182). */
export const LOOKS_WORDS = MEADOW;

/** How long a planted child grows: fixed in the Meadow start, or undefined (its kind's time). */
export const CHILD_GROW_MS: number | undefined = MEADOW ? MEADOW_START.childGrowMs : undefined;

/** Where a phone opens when it remembers no place: the Meadow in the Meadow start, else the Garden. */
export const HOME_PLACE: Place | null = MEADOW ? 'mothers' : null;
