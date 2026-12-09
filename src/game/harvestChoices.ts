// Where a ready crop can go, and when a tap just does it (early-game rails 3A; D24 "Harvest to").
// One choice is one tap; with more, the plot asks, unless a "Harvest to" pick fits the plant.
// Choices the player hasn't been shown yet are "new" until they act on them.
// Pure rules: `now` comes in as an argument.

import { canBefriend } from './friends';
import type { HarvestUse } from './harvest';
import { hiveHasRoom, isFlower } from './hive';
import { tileStatus } from './plots';
import { almanacOpen } from './research';
import type { GameState } from './state';

/** A ready crop's choices: a place to go (sell, bees, notes) or 💛 Let it stay. */
export type HarvestChoice = HarvestUse | 'stay';

/** Where harvests can go in this garden (the "Harvest to" options, as they unlock). */
export function harvestUses(s: GameState): HarvestUse[] {
  return ['sell', ...(s.hive.built ? (['bees'] as const) : []), ...(almanacOpen(s) ? (['notes'] as const) : [])];
}

/** This ready plot's choices, in button order: its places to go, then Let it stay. None if it isn't ready. */
export function harvestChoices(s: GameState, tile: number, now: number): HarvestChoice[] {
  const plot = s.plots[tile];
  if (!plot || plot.friend || tileStatus(s, tile, now).kind !== 'ready') return [];
  const uses = harvestUses(s).filter((u) => u !== 'bees' || isFlower(plot.plant));
  return canBefriend(s, tile, now) ? [...uses, 'stay'] : uses;
}

/** Can this ready plot go there right now? (Bees: a flower, and room in the hive.) */
export function canTake(s: GameState, tile: number, use: HarvestUse, now: number): boolean {
  if (!harvestChoices(s, tile, now).includes(use)) return false;
  return use !== 'bees' || hiveHasRoom(s);
}

/**
 * What one tap on this ready plot does: its only choice, or the picked "Harvest to" if it can go
 * there; null when the plot should ask (open its choices). Never re-routed to another place.
 * A plant that could stay always asks: a "Harvest to" pick never skips 💛 Let it stay (KC #37).
 */
export function oneTapUse(s: GameState, tile: number, now: number, picked: HarvestUse | null): HarvestUse | null {
  const choices = harvestChoices(s, tile, now);
  const [only] = choices;
  if (choices.length === 1 && only !== 'stay') return only;
  if (choices.includes('stay')) return null;
  return picked && canTake(s, tile, picked, now) ? picked : null;
}

/** The choices here the player hasn't been shown yet (each gets a "new" mark). */
export const newChoices = (s: GameState, choices: HarvestChoice[]): HarvestChoice[] =>
  choices.filter((c) => !s.choicesSeen.includes(c));

/** Remember these choices as shown. The same object if none is new. */
export function markChoicesSeen(s: GameState, choices: HarvestChoice[]): GameState {
  const fresh = newChoices(s, choices);
  return fresh.length ? { ...s, choicesSeen: [...s.choicesSeen, ...fresh] } : s;
}
