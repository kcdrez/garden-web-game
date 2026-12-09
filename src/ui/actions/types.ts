import type { BPlusPace, PetalId, PlantId, PlantKind, ResearchId } from '../../game/content';
import type { GameState, Result } from '../../game/state';
import type { Nudge } from '../callout/useNudge';
import type { Place, Selection, UiState } from '../uiState';

/** Run a game rule now; on success keep (and save) the new state and toast `success`. */
export type Apply = (run: (g: GameState, t: number) => Result, success: string) => boolean;

/** What every action module works with. Rebuilt each render, so it's never stale. */
export interface ActionContext {
  game: GameState;
  ui: UiState;
  pace: BPlusPace;
  apply: Apply;
  patchUi(p: Partial<UiState>): void;
  /** Answer a "not yet" tap right where it was (callout + the missing currency pulses). */
  nudge: Nudge;
}

/** Everything a tap can do. Components call these; App applies them to the game. */
export type Actions = GardenActions & PotActions & FriendActions & MotherActions & PanelActions & DetailsActions;

export interface GardenActions {
  selectSeed(id: PlantId): void;
  setKind(kind: PlantKind): void;
  plant(plot: number): void;
  harvest(plot: number, use: 'sell' | 'bees' | 'notes'): void;
  removePlant(plot: number): void;
  unlockPlot(plot: number): void;
}

export interface PotActions {
  placePot(corner: number): void;
  tapPot(corner: number): void;
  pickHerb(use: 'sell' | 'notes'): void;
  removeHerb(): void;
  closePot(): void;
}

export interface FriendActions {
  letItStay(plot: number): void;
  collectGift(plot: number): void;
  fillPetal(plot: number, petal: PetalId): void;
  /** A ready friend leaves her plot for the mother garden. */
  graduate(plot: number): void;
}

export interface MotherActions {
  /** Collect a mother's ripe gift (index in the mother garden). */
  collectMotherGift(index: number): void;
  /** 🌙 Rest a mother (she stops drinking; her gift waits). */
  restMother(index: number): void;
  /** 💧 Wake a resting mother; with every seat taken, `restInstead` rests in her place. */
  wakeMother(index: number, restInstead?: number): void;
}

export interface PanelActions {
  buy(id: PlantId): void;
  returnSeed(id: PlantId): void;
  research(id: ResearchId): void;
  buildHive(): void;
  upgradeWell(): void;
  setPlace(place: Place): void;
}

export interface DetailsActions {
  /** Open (or close) a tile's details popover. */
  showDetails(at: Selection['at'], index: number, open: boolean): void;
}
