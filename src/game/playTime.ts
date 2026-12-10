// How long this save has been going, for KC's playtest notes ("at 27h 44m"). Real time since the save began.
import type { GameState } from './state';

/** When this save began. A save made before `startedAt` existed uses its well's first batch time, which is set
 * when a new game starts and only moves on a well upgrade, so it's a close guess. */
export const saveStartedAt = (s: GameState): number => s.startedAt ?? s.well.batchesFrom;

/** "27h 44m", or "44m" under an hour. */
export function playedFor(s: GameState, now: number): string {
  const minutes = Math.max(0, Math.floor((now - saveStartedAt(s)) / 60_000));
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
