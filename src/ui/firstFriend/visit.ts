import { isReturn } from '../../game/returns';
import type { Visit } from '../../game/elderVoice';
import type { GameState } from '../../game/state';

// This visit, for the elders' lines (D301): the page load, or the latest return (the tab back after returnMs away), so
// the lines change on each return even on a phone that keeps the tab open for days. Not saved.
const visit: Visit = { key: Date.now(), backAt: null };

/** Note an opening of the game at `now` (before it's marked seen): a return starts a new visit. */
export function noteOpening(s: GameState, now: number): void {
  if (isReturn(s, now)) Object.assign(visit, { key: now, backAt: now });
}

/** This visit. */
export const currentVisit = (): Visit => visit;
