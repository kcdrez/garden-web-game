import { useEffect, useRef } from 'react';
import type { GameState } from '../../game/state';
import { ONE_PLACE } from '../../mode';
import { bloomPrompt, type UiState } from '../uiState';

/** The newest of your friends who bloomed between `before` and `after` (#108), or null. */
export function newlyBloomed(before: GameState, after: GameState): number | null {
  const from = before.mothers?.length ?? 0;
  const fresh = (after.mothers ?? []).flatMap((m, i) => (i >= from && !m.elder ? [i] : []));
  return fresh.at(-1) ?? null;
}

/**
 * A friend blooms on their own (#108; Meadow builds): their details open, asking "Who should they visit?" with their
 * roots line, live or once on return for one who bloomed while away (`loaded`: the save as loaded, before it settles).
 */
export function useBloomPrompt(loaded: GameState, s: GameState, patchUi: (p: Partial<UiState>) => void) {
  const last = useRef<GameState>(loaded);
  useEffect(() => {
    const bloomed = newlyBloomed(last.current, s);
    last.current = s;
    if (ONE_PLACE && bloomed !== null) patchUi(bloomPrompt(bloomed));
  }, [s.mothers?.length]);
}
