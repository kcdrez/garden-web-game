import { useEffect, useRef } from 'react';
import { UNLOCKS } from '../game/content';
import type { GameState } from '../game/state';
import { jarsUnlocked } from '../game/unlocks';
import type { Say } from './useToast';

/** The quiet reveal when dew and nectar open: one toast, the moment the unlock flag turns on (not for a save that already had it). */
export function useUnlockToast(loaded: GameState, s: GameState, say: Say) {
  const had = useRef(jarsUnlocked(loaded));
  const has = jarsUnlocked(s);
  useEffect(() => {
    if (has && !had.current) say(UNLOCKS.jarsToast);
    had.current = has;
  }, [has]);
}
