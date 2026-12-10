import { useEffect, useRef, useState } from 'react';
import type { GameState } from '../../game/state';
import { waterAt } from '../../game/well';
import type { Say } from '../useToast';

/**
 * A batch of water arrived: a small splash and a toast (KC, 2026-12-08). Returns whether the water
 * pill is splashing, and `forget` (after a reset, so the new garden's water isn't a "batch"). Water
 * that came from something done (the gardener's gift, an Undo) rewrites the stored water, so it isn't a batch.
 */
export function useWellSplash(s: GameState, now: number, say: Say): { splashing: boolean; forget: () => void } {
  const [splashUntil, setSplashUntil] = useState(0);
  const last = useRef<{ water: number; storedAt: number } | null>(null);
  // Water is fractional inside (mothers' upkeep comes off each batch); it shows whole.
  const water = Math.floor(waterAt(s, now).amount);
  useEffect(() => {
    if (last.current && last.current.storedAt === s.water.updatedAt && water > last.current.water) {
      say(`💧 +${water - last.current.water}: the well filled up`);
      setSplashUntil(Date.now() + 1500);
    }
    last.current = { water, storedAt: s.water.updatedAt };
  }, [water, s.water.updatedAt]);
  return { splashing: Date.now() < splashUntil, forget: () => { last.current = null; } };
}
