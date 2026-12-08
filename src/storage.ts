import { newGame, type GameState } from './game/state';

const KEY = 'garden.save';

export function loadGame(now: number): GameState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const state = JSON.parse(raw) as GameState;
      if (state.version === 14) return state; // older saves start fresh (prototype)
    }
  } catch {
    // corrupt save: start fresh
  }
  return newGame(now);
}

export function saveGame(state: GameState): void {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function clearGame(): void {
  localStorage.removeItem(KEY);
}
