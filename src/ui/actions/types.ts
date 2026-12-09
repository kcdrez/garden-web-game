import type { PetalId, PlantId, PlantKind, ResearchId } from '../../game/content';
import type { Tab } from '../uiState';

/** Everything a tap can do. Components call these; App applies them to the game. */
export interface Actions {
  selectSeed(id: PlantId): void;
  setKind(kind: PlantKind): void;
  plant(plot: number): void;
  harvest(plot: number, use: 'sell' | 'bees' | 'notes'): void;
  removePlant(plot: number): void;
  unlockPlot(plot: number): void;
  placePot(corner: number): void;
  tapPot(corner: number): void;
  pickHerb(use: 'sell' | 'notes'): void;
  removeHerb(): void;
  closePot(): void;
  letItStay(plot: number): void;
  /** Tap a friend: her card shows under the garden (tap again or ✕ to close). */
  selectFriend(plot: number | null): void;
  collectGift(plot: number): void;
  fillPetal(plot: number, petal: PetalId): void;
  /** A ready friend leaves her plot for the mother garden. */
  graduate(plot: number): void;
  /** Collect a mother's ripe gift (index in the mother garden). */
  collectMotherGift(index: number): void;
  /** 🌙 Rest a mother (she stops drinking; her gift waits). */
  restMother(index: number): void;
  /** 💧 Wake a resting mother; with every seat taken, `restInstead` rests in her place. */
  wakeMother(index: number, restInstead?: number): void;
  buy(id: PlantId): void;
  returnSeed(id: PlantId): void;
  research(id: ResearchId): void;
  buildHive(): void;
  upgradeWell(): void;
  setTab(tab: Tab): void;
}
