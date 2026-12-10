import type { BPlusPace } from './game/content';
import { normalizePace } from './game/pace';
import { newGame, type GameState } from './game/state';
import type { Place } from './ui/uiState';

const KEY = 'garden.save';
/** Dev setting, not part of the save: the B+ timer divisors (see BPLUS_PACE). */
const PACE_KEY = 'garden.pace';
/** UI settings, not part of the save: the open place (key kept from the tabs) and whether the dev panel is open. */
const TAB_KEY = 'garden.tab';
const DEV_OPEN_KEY = 'garden.devOpen';

export function loadGame(now: number): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const state = JSON.parse(raw) as GameState;
      if (state.version === 20) return state; // older saves start fresh (KC, 2026-12-09 and 12-10: no migration)
    }
  } catch {
    // corrupt save: start fresh
  }
  return newGame(now);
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
    return normalizePace(raw ? JSON.parse(raw) : null);
  } catch {
    return normalizePace(null);
  }
}

export function savePace(pace: BPlusPace): void {
  try {
    localStorage.setItem(PACE_KEY, JSON.stringify(pace));
  } catch {
    // storage unavailable: the pace lasts until reload
  }
}

/** The tab open last time, or null. */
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
