import type { BPlusPace } from './game/content';
import { normalizePace } from './game/pace';
import { newGame, type GameState } from './game/state';

const KEY = 'garden.save';
/** Dev setting, not part of the save: the B+ timer divisors (see BPLUS_PACE). */
const PACE_KEY = 'garden.pace';

export function loadGame(now: number): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const state = JSON.parse(raw) as GameState;
      if (state.version === 16) return state; // older saves start fresh (KC, 2026-12-09: no migration)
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
