import type { BPlusPace, ChapterId, JarId, Lean, PestKind, PetalId, PlantId, ResearchId } from '../../game/content';
import type { HarvestUse } from '../../game/harvest';
import type { SeedTab } from '../../game/seedTabs';
import type { GameState, Result } from '../../game/state';
import type { CalloutInfo } from '../callout/useCallout';
import type { Block, Nudge } from '../callout/useNudge';
import type { BuilderTarget } from '../common/builder';
import type { LinkTarget } from '../common/links';
import type { Resource } from '../header/labels';
import type { UndoAt } from '../toastPlacement';
import type { Message } from '../useToast';
import type { Place, Selection, UiState } from '../uiState';

/**
 * Run a game rule now; on success keep (and save) the new state and toast `success`. `undoAt`: the
 * toast has ↩ Undo, which restores the state from before (instead of asking first, D31/#28), and
 * belongs to that plot or pot (on phones it sits there), or sits at the bottom (`AT_BOTTOM`, planting).
 */
export type Apply = (run: (g: GameState, t: number) => Result, success: Message, undoAt?: UndoAt) => boolean;

/** What every action module works with. Rebuilt each render, so it's never stale. */
export interface ActionContext {
  game: GameState;
  ui: UiState;
  pace: BPlusPace;
  apply: Apply;
  /** Save a mark that isn't the player's change (a line heard): no toast, doesn't end an Undo. */
  mark(run: (g: GameState) => GameState): void;
  patchUi(p: Partial<UiState>): void;
  /** Answer a "not yet" tap right where it was (callout + the missing currency pulses). */
  nudge: Nudge;
  /** The same answer on a control that already says why (no callout). */
  block: Block;
  /** Say what a thing is, in a callout at it (not a failure: nothing shakes). */
  explain(target: Element, info: CalloutInfo): void;
  /** Pulse a currency in the top bar once (you're short of it). */
  pulse(r: Resource): void;
}

/** Everything a tap can do. Components call these; App applies them to the game. */
export type Actions = GardenActions & PotActions & PotModeActions & FriendActions & MotherActions & PanelActions & DetailsActions & NameActions & BuilderActions & LinkActions
  & VoiceActions & PairingActions & BeeActions & FirstFriendActions & CradleActions & BlockedActions;

/**
 * Why a control can't act now (audit item 1 B): `why` is a callout, for a reason the control doesn't show itself;
 * `short` is the missing currency, which pulses. `{}`: blocked, and the control already says why.
 */
export type Blocked = { why?: CalloutInfo; short?: Resource };

/** A tap on something that can't act now always answers the same way: the shake and ring, then the reason. */
export interface BlockedActions {
  blockedTap(at: Element, blocked: Blocked): void;
}

export interface GardenActions {
  /** Pick a seed, even one you can't get yet (D36: its seed card says what's short). */
  selectSeed(id: PlantId): void;
  /** Pick a mother's line seeds (her index in the mother garden). */
  selectLine(index: number): void;
  setKind(tab: SeedTab): void;
  /** The tab's row-marker sign (D164): show its card in the seed card's slot, or hide it; the picked seed stays picked. */
  toggleSign(): void;
  /** Plant the picked seed; if it can't be planted yet, the plot (`at`) says why. */
  plant(plot: number, at: Element): void;
  harvest(plot: number, use: HarvestUse): void;
  /** Let a ready plot go to seed (D76): its harvest is given up for a seed head. */
  goToSeed(plot: number): void;
  /** Water a fruit plant waiting after a pick (S1): its next fruit starts. */
  giveDrink(plot: number): void;
  removePlant(plot: number): void;
  unlockPlot(plot: number): void;
  /** A tap on a plot the tutorial holds (D64): the nudge, and its gate in a callout at `at`. */
  explainHeldPlot(at: Element): void;
}

export interface PotModeActions {
  /** Enter the 🪴 placing mode (D147 item 6): the Herbs tab, the waiting chip, an herb seed's pot line. */
  startPlacingPot(): void;
  /** Leave it: Done, Esc, or a tap outside the bed. */
  stopPlacingPot(): void;
  /** A ＋ in the mode: the first tap previews its plots; a second sets a waiting pot down (Undo) or opens Make herb pot. */
  tapCorner(corner: number): void;
}

export interface PotActions {
  /** 👷 Make a pot on this corner (D52): books the builder, closes the details and ends the placing mode. */
  buildPot(corner: number): void;
  /** A pot (`at`): an empty one plants the picked herb (or picks one and opens its details); otherwise its details open or close (D48). */
  tapPot(corner: number, at: Element): void;
  pickHerb(corner: number, use: 'sell' | 'notes'): void;
  removeHerb(corner: number): void;
  /** Pick this pot up: it waits by the bed (an herb in it is dug up first). */
  pickUpPot(corner: number): void;
}

export interface FriendActions {
  /** Keep this ready plant as a friend named `name`. */
  letItStay(plot: number, name: string): void;
  collectGift(plot: number): void;
  fillPetal(plot: number, petal: PetalId): void;
  /** A ready friend leaves her plot for the mother garden. */
  graduate(plot: number): void;
}

export interface MotherActions {
  /** Collect a mother's ripe gift (index in the mother garden). */
  collectMotherGift(index: number): void;
  /** Gather dew (shade friend) or nectar (sun friend) into its jar (index in the Meadow). */
  gatherJar(index: number, jar: JarId): void;
  /** Set out a nectar dish beside this friend (D271). */
  setDish(index: number): void;
  /** Settle an open-handed friend on a lean (D273). */
  settleLean(index: number, lean: Lean): void;
  /** Welcome the guest who came to this friend's dish. */
  welcomeGuest(index: number): void;
  /** Take seeds of her line instead of her ripe gift. */
  takeLineSeeds(index: number): void;
  /** 🌙 Rest a mother (she stops drinking; her gift waits). */
  restMother(index: number): void;
  /** ☀️ Wake a resting mother; with every seat taken, `restInstead` rests in her place. */
  wakeMother(index: number, restInstead?: number): void;
}

/** Test 2: pairing and the hatch. */
export interface BeeActions {
  /** Send bee `bee` on a treat errand for nectar (D296). */
  sendForaging(bee: number): void;
  /** Take the find bee `bee` came back with. */
  takeFind(bee: number): void;
}

export interface PairingActions {
  /** 🐝 Pollinate this rooted plant with `partner` (indexes in the Meadow), with Undo; `bee` is the one to send (D288). */
  pair(index: number, partner: number, bee?: number): void;
  /** Take the seedling in nursery spot `spot` to the seed tray (it's picked there). */
  /** `pick`: the seed of the pod to raise (D221); none, the one shown. */
  takeSeedling(spot: number, pick?: number): void;
  /** Call the bee back from nursery spot `spot`: the pollination never happened (D213), with Undo. */
  callBeeBack(spot: number): void;
  /** The player has met the seedling in nursery spot `spot` (it's no longer new). */
  meetSeedling(spot: number): void;
  /** Pick a seedling in the tray (its index there). */
  selectSeedling(index: number): void;
}

/** The cradle row (D225, Meadow builds): planting a pod's seed in its place, letting it drift, naming (#108: blooms come alone). */
export interface CradleActions {
  /** Plant seed `pick` of the pod in place `spot` (the one shown without a pick), with Undo; its card stays open. */
  plantSeed(spot: number, pick?: number): void;
  /** Let the pod in place `spot` drift off whole (D228), with Undo. */
  letDrift(spot: number): void;
  /** Name the sprout in place `spot` (S2): they become a friend being raised. */
  nameSprout(spot: number, name: string): void;
  /** Answer the leaves stage's question for the friend in place `spot`: their lean, for good. */
  leanToward(spot: number, lean: Lean): void;
  /** Send the helper to the pest on the friend in place `spot`, with Undo. */
  tendPest(spot: number, kind: PestKind): void;
  /** Spend dew to cut the current stage of the friend in place `spot` (named `name`), with Undo. */
  takeBite(spot: number, name: string): void;
  /** Move the bloomed friend in place `spot` (named `name`) to the first free Garden spot (D284), with Undo. */
  moveToGarden(spot: number, name: string): void;
  /** Leave the pest on the friend in place `spot` alone: remembered, with Undo. */
  ignorePest(spot: number, at: number): void;
  /** The player has the pest on the friend in place `spot` in front of them at `at`: seen, quietly. */
  seePest(spot: number, at: number): void;
}

/** The first-friend slice (Meadow builds): the gardener's first choice and the huff. */
export interface FirstFriendActions {
  /** Take this elder's own seed (their index in the Meadow), with Undo: the first choice. */
  takeElderSeed(elder: number): void;
  /** Close the huff (H1). */
  closeHuff(): void;
  /** Dismiss the gardener's tutorial line `line` for this visit (D295). */
  dismissGardener(line: string): void;
}

export interface PanelActions {
  returnSeed(id: PlantId): void;
  research(id: ResearchId): void;
  buildHive(): void;
  upgradeWell(): void;
  /** Book the builder for the Hive's next 📦 Boxes level. */
  buildBoxes(): void;
  setPlace(place: Place): void;
  /** Go to the Almanac and make this level's chapter glow (a requirement link, R2 #16). */
  showResearch(id: ResearchId): void;
  /** Tap an Almanac book's spine: open it (the open one closes), or close it if it's open (spec §3). */
  toggleBook(chapter: ChapterId): void;
  /** Something research opens was tapped: say which level, with a shortcut to the Almanac. */
  explainResearch(id: ResearchId, at: Element): void;
}

export interface BuilderActions {
  /** The builder chip (#44): open the place being built (or to build), or bring the plot being cleared into view. */
  openBuilderTarget(target: BuilderTarget): void;
  /** "What to build"'s plot link (D45): bring that plot into view and open its clear details; short of coins pulses them. */
  openClearPlot(index: number, coinsShort: boolean): void;
  /** "What to build"'s pot link (D52): the Herbs kind, then this corner's Make a pot here; short of coins pulses them. */
  openMakePot(corner: number, coinsShort: boolean): void;
}

/** A kept plant's line was shown (D50): newer lines arrive with a halo, already-seen ones don't. */
export interface VoiceActions {
  /** The player has seen the line said `at` by the kept plant on this plot. */
  hearFriend(plot: number, at: number): void;
  /** The player has seen the line said `at` by this rooted plant. */
  hearMother(index: number, at: number): void;
}

export interface LinkActions {
  /** A link in plain text or a callout shortcut (#51, D40): go where it points, in one tap. */
  goTo(target: LinkTarget): void;
}

export interface NameActions {
  /** Name your garden; false (with the reason shown) if the name was empty. */
  renameGarden(name: string): boolean;
  /** Rename the friend on this plot; false (with the reason shown) if the name was empty. */
  renameFriend(plot: number, name: string): boolean;
  /** Rename a Rooted friend in the Meadow; false (with the reason shown) if the name was empty. */
  renameMother(index: number, name: string): boolean;
}

export interface DetailsActions {
  /** Open (or close) a tile's details popover. */
  showDetails(at: Selection['at'], index: number, open: boolean): void;
  /** Open (or close) a build's details (a plot to clear, a ＋ corner's Make a pot here); opening one you can't pay for pulses the coins. */
  /** Open (or close) the guest book in the Meadow's dock; opening it closes any friend's card. */
  showGuestBook(open: boolean): void;
  showBuildDetails(at: 'plot' | 'corner', index: number, open: boolean, coinsShort: boolean): void;
}
