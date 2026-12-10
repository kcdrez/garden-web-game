import type { BPlusPace } from '../game/content';
import type { GameState } from '../game/state';
import type { Actions } from './actions/types';
import type { UiState } from './uiState';

/** What every game view gets: the (settled) game, the time, the B+ pace (dev), the UI state and the actions. */
export type ViewProps = { s: GameState; now: number; pace: BPlusPace; ui: UiState; actions: Actions };
