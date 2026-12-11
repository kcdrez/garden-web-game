// Where a ready crop can go, and when a tap just does it (early-game rails 3A).
// One choice is one tap; with more (including 💛 Let it stay), the plot asks (D24: no "Harvest to" in test 1).
// A flower always asks until the hive is started: it can wait in bloom for the bees (D65); from the start of its build
// the bees can take it (D174).
// Choices the player hasn't been shown yet are "new" until they act on them.
// Pure rules: `now` comes in as an argument.

import { canBefriend } from './friends';
import type { HarvestUse } from './harvest';
import { hiveHasRoom, hiveTakesFlowers, isFlower, waitsForHive } from './hive';
import { tileStatus } from './plots';
import { notesOpen } from './research';
import { canGoToSeed } from './seeding';
import type { GameState } from './state';

/** A ready crop's choices: a place to go (sell, bees, notes), going to seed (D76), or 💛 Let it stay. */
export type HarvestChoice = HarvestUse | 'seed' | 'stay';

/** Is this choice a place for the harvest to go (not going to seed or Let it stay)? */
export const isHarvestUse = (c: HarvestChoice): c is HarvestUse => c !== 'seed' && c !== 'stay';

/** Where harvests can go in this garden, as they unlock. */
function harvestUses(s: GameState): HarvestUse[] {
  return ['sell', ...(hiveTakesFlowers(s) ? (['bees'] as const) : []), ...(notesOpen(s) ? (['notes'] as const) : [])];
}

/**
 * This ready plot's choices, in button order: its places to go, going to seed, then Let it stay. None if it isn't
 * ready. Going to seed makes a ready peas ask (D76's accepted cost: no one-tap sell until clover is learned).
 * `hidden`: places this build doesn't show (the Meadow start's paused bees and Notes, KC 2026-12-11).
 */
export function harvestChoices(s: GameState, tile: number, now: number, hidden: HarvestUse[] = []): HarvestChoice[] {
  const plot = s.plots[tile];
  if (!plot || plot.friend || tileStatus(s, tile, now).kind !== 'ready') return [];
  const uses: HarvestChoice[] = harvestUses(s).filter((u) => (u !== 'bees' || isFlower(plot.plant)) && !hidden.includes(u));
  if (canGoToSeed(s, tile, now)) uses.push('seed');
  return canBefriend(s, tile, now) ? [...uses, 'stay'] : uses;
}

/** Can this ready plot go there right now? (Bees: a flower, and room in the hive.) */
export function canTake(s: GameState, tile: number, use: HarvestUse, now: number): boolean {
  if (!harvestChoices(s, tile, now).includes(use)) return false;
  return use !== 'bees' || hiveHasRoom(s);
}

/** What one tap on this ready plot does: its only place to go, or null when it asks (more choices, or a flower before the hive). */
export function oneTapUse(s: GameState, tile: number, now: number, hidden: HarvestUse[] = []): HarvestUse | null {
  const plot = s.plots[tile];
  if (plot && !hidden.includes('bees') && waitsForHive(s, plot.plant)) return null;
  const [only, ...rest] = harvestChoices(s, tile, now, hidden);
  return only && isHarvestUse(only) && !rest.length ? only : null;
}

/** The choices here the player hasn't been shown yet (each gets a "new" mark). */
export const newChoices = (s: GameState, choices: HarvestChoice[]): HarvestChoice[] =>
  choices.filter((c) => !s.choicesSeen.includes(c));

/** Remember these choices as shown. The same object if none is new. */
export function markChoicesSeen(s: GameState, choices: HarvestChoice[]): GameState {
  const fresh = newChoices(s, choices);
  return fresh.length ? { ...s, choicesSeen: [...s.choicesSeen, ...fresh] } : s;
}
