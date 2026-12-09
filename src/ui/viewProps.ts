import type { GameState } from '../game/state';
import type { Actions } from './actions/types';
import type { UiState } from './uiState';

/** What every game view gets: the (settled) game, the time, the UI state and the actions. */
export type ViewProps = { s: GameState; now: number; ui: UiState; actions: Actions };
