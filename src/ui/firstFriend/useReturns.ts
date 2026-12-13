import { useEffect, useRef } from 'react';
import { getSpeed } from '../../clock';
import { FIRST_FRIEND } from '../../game/content';
import { openGame, stayInGame } from '../../game/returns';
import type { GameState } from '../../game/state';
import { noteOpening } from './visit';
import { FIRST_FRIEND_SLICE } from '../../mode';

/**
 * The first-friend slice's returns (PM call 5). The first visible tick (opening, or the tab coming back) opens the game;
 * later ticks add the game time the player was there (real time × the dev speed, so a dev skip isn't presence and
 * counts as time away), noted once a minute. A hidden tab isn't presence.
 */
export function useReturns(now: number, mark: (run: (g: GameState) => GameState) => void) {
  const since = useRef<number | null>(null);
  const present = useRef(0);
  useEffect(() => {
    if (!FIRST_FRIEND_SLICE) return;
    if (document.visibilityState !== 'visible') {
      since.current = null;
      return;
    }
    const real = Date.now();
    if (since.current === null) mark((g) => { noteOpening(g, now); return openGame(g, now); });
    else present.current += (real - since.current) * getSpeed();
    since.current = real;
    const step = present.current;
    if (step >= FIRST_FRIEND.seenEveryMs) present.current = 0;
    mark((g) => stayInGame(g, now, step));
  }, [now]);
}
