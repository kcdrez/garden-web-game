import { SAVE_KEY_SUFFIX } from './mode';
import { CHAPTER_IDS, PLAY_PACE, type BPlusPace, type ChapterId } from './game/content';
import { migrateSave } from './game/migrate';
import { normalizePace } from './game/pace';
import { newGame, type GameState } from './game/state';
import type { Place } from './ui/uiState';

const KEY = `garden.save${SAVE_KEY_SUFFIX}`;
/** Dev setting, not part of the save: the B+ timer divisors (see BPLUS_PACE). */
const PACE_KEY = 'garden.pace';
/** UI settings, not part of the save: the open place (phones and tablets reopen on it; the Garden tab is `seeds`, D120) and whether the dev panel is open. */
const TAB_KEY = 'garden.tab';
const DEV_OPEN_KEY = 'garden.devOpen';
/** UI setting, not part of the save: the Almanac book open last (spec §3); `none` once they were all closed. */
const BOOK_KEY = 'garden.almanacBook';
const NO_BOOK = 'none';

/** The saved game, or `fresh`'s new one when there's none (or it's too old, corrupt, or not one `accepts` plays on). */
export function loadGame(now: number, fresh: (now: number) => GameState = newGame, accepts: (s: GameState) => boolean = () => true): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const state = migrateSave(JSON.parse(raw));
      if (state && accepts(state)) return state; // saves before v20 start fresh
    }
  } catch {
    // corrupt save: start fresh
  }
  return fresh(now);
}

export function saveGame(state: GameState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage unavailable (private mode, sandboxed preview): play on without saving
  }
}

export function clearGame(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // storage unavailable: nothing to clear
  }
}

export function loadPace(): BPlusPace {
  try {
    const raw = localStorage.getItem(PACE_KEY);
    return normalizePace(raw ? JSON.parse(raw) : null, PLAY_PACE);
  } catch {
    return normalizePace(null, PLAY_PACE);
  }
}

export function savePace(pace: BPlusPace): void {
  try {
    localStorage.setItem(PACE_KEY, JSON.stringify(pace));
  } catch {
    // storage unavailable: the pace lasts until reload
  }
}

/** The place (tab) open last time, or null. */
export function loadPlace(): Place | null {
  try {
    return localStorage.getItem(TAB_KEY) as Place | null;
  } catch {
    return null;
  }
}

export function savePlace(place: Place): void {
  try {
    localStorage.setItem(TAB_KEY, place);
  } catch {
    // storage unavailable: the place lasts until reload
  }
}

/** The Almanac book opened last on this device: a chapter, null (all closed), or undefined (never chosen here). */
export function loadBook(): ChapterId | null | undefined {
  try {
    const raw = localStorage.getItem(BOOK_KEY);
    if (raw === NO_BOOK) return null;
    return CHAPTER_IDS.find((id) => id === raw);
  } catch {
    return undefined;
  }
}

export function saveBook(book: ChapterId | null): void {
  try {
    localStorage.setItem(BOOK_KEY, book ?? NO_BOOK);
  } catch {
    // storage unavailable: the book lasts until reload
  }
}

export function loadDevOpen(): boolean {
  try {
    return localStorage.getItem(DEV_OPEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveDevOpen(open: boolean): void {
  try {
    localStorage.setItem(DEV_OPEN_KEY, open ? '1' : '0');
  } catch {
    // storage unavailable: the dev panel stays as it is until reload
  }
}
