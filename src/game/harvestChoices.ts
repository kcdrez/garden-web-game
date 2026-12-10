// Where a ready crop can go, and when a tap just does it (early-game rails 3A).
// One choice is one tap; with more (including 💛 Let it stay), the plot asks (D24: no "Harvest to" in test 1).
// A flower always asks until the hive is built: it can wait in bloom for the bees (D65).
// Choices the player hasn't been shown yet are "new" until they act on them.
// Pure rules: `now` comes in as an argument.

import { canBefriend } from './friends';
import type { HarvestUse } from './harvest';
import { hiveHasRoom, isFlower, waitsForHive } from './hive';
import { tileStatus } from './plots';
import { notesOpen } from './research';
import type { GameState } from './state';

/** A ready crop's choices: a place to go (sell, bees, notes) or 💛 Let it stay. */
export type HarvestChoice = HarvestUse | 'stay';

/** Where harvests can go in this garden, as they unlock. */
function harvestUses(s: GameState): HarvestUse[] {
  return ['sell', ...(s.hive.built ? (['bees'] as const) : []), ...(notesOpen(s) ? (['notes'] as const) : [])];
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

/** What one tap on this ready plot does: its only place to go, or null when it asks (more choices, or a flower before the hive). */
export function oneTapUse(s: GameState, tile: number, now: number): HarvestUse | null {
  const plot = s.plots[tile];
  if (plot && waitsForHive(s, plot.plant)) return null;
  const [only, ...rest] = harvestChoices(s, tile, now);
  return only && only !== 'stay' && !rest.length ? only : null;
}

/** The choices here the player hasn't been shown yet (each gets a "new" mark). */
export const newChoices = (s: GameState, choices: HarvestChoice[]): HarvestChoice[] =>
  choices.filter((c) => !s.choicesSeen.includes(c));

/** Remember these choices as shown. The same object if none is new. */
export function markChoicesSeen(s: GameState, choices: HarvestChoice[]): GameState {
  const fresh = newChoices(s, choices);
  return fresh.length ? { ...s, choicesSeen: [...s.choicesSeen, ...fresh] } : s;
}
