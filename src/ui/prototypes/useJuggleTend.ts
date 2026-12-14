import { useCallback, useEffect, useRef, useState } from 'react';
import { nextDay } from './juggleTendDay';
import { START_GARDEN, type Garden } from './juggleTendGarden';
import { arrive, tick, warm } from './juggleTendRules';
import { loadBook, saveBook } from './juggleTendStore';
import { ghostFor } from './juggleTendView';
import { COMPANY_MS } from './juggleTendWorld';
import type { Spot } from './walkTendWorld';
import { useJuggleWalk } from './useJuggleWalk';

/** Time moves only while the garden is open and visible (consequences accrue only while you are here). */
function useGardenClock(set: (fn: (g: Garden) => Garden) => void, paused: boolean) {
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  useEffect(() => {
    const id = setInterval(() => { if (!document.hidden && !pausedRef.current) set((g) => tick(g, 1000, Math.random)); }, 1000);
    return () => clearInterval(id);
  }, [set]);
}

/** The garden, the day clock and the gardener's walk. */
export function useJuggleTend() {
  const [garden, setGarden] = useState<Garden>(() => ({ ...START_GARDEN, book: loadBook() }));
  const latest = useRef(garden);
  latest.current = garden;
  useEffect(() => saveBook(garden.book), [garden.book]);
  const companyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(companyTimer.current), []);

  const land = useCallback((spot: Spot, confirm: boolean) => {
    const { garden: next, stand } = arrive(latest.current, spot, confirm);
    latest.current = next;
    setGarden(next);
    if (stand) companyTimer.current = setTimeout(() => setGarden((g) => warm(g, stand)), COMPANY_MS);
  }, []);
  const leave = useCallback(() => { clearTimeout(companyTimer.current); setGarden((g) => ({ ...g, note: '' })); }, []);
  const walk = useJuggleWalk(land, leave);
  const startNextDay = useCallback(() => setGarden(nextDay), []);

  const ghost = ghostFor(garden, walk.at, walk.moving);
  useGardenClock(setGarden, !!ghost); // the day waits while the ghost card is being read
  return { ...walk, garden, ghost, startNextDay };
}
