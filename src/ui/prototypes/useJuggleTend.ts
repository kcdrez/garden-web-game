import { useCallback, useEffect, useRef, useState } from 'react';
import { arrive, START_GARDEN, tick, warm, type Garden } from './juggleTendRules';
import { COMPANY_MS, START } from './juggleTendWorld';
import { STEP_MS, distance, type Spot } from './walkTendWorld';

/** Time moves only while the garden is open and visible (consequences accrue only while you are here). */
function useGardenClock(set: (fn: (g: Garden) => Garden) => void) {
  useEffect(() => {
    const id = setInterval(() => { if (!document.hidden) set((g) => tick(g, 1000, Math.random)); }, 1000);
    return () => clearInterval(id);
  }, [set]);
}

/** The gardener: where they are, the garden, and the walk (walking is a gate: STEP_MS per cell, taps during a walk ignored). */
export function useJuggleTend() {
  const [at, setAt] = useState<Spot>(START);
  const [walkMs, setWalkMs] = useState(0);
  const [garden, setGarden] = useState<Garden>(START_GARDEN);
  const latest = useRef(garden);
  latest.current = garden;
  const walkTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const companyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => { clearTimeout(walkTimer.current); clearTimeout(companyTimer.current); }, []);
  useGardenClock(setGarden);

  const land = useCallback((spot: Spot) => {
    const { garden: next, stand } = arrive(latest.current, spot);
    setGarden(next); setWalkMs(0);
    if (stand) companyTimer.current = setTimeout(() => setGarden((g) => warm(g, stand)), COMPANY_MS);
  }, []);

  const walkTo = useCallback((spot: Spot) => {
    if (walkMs > 0 || (spot.col === at.col && spot.row === at.row)) return;
    clearTimeout(companyTimer.current);
    const ms = distance(at, spot) * STEP_MS;
    setAt(spot); setWalkMs(ms); setGarden((g) => ({ ...g, note: '' }));
    walkTimer.current = setTimeout(() => land(spot), ms);
  }, [walkMs, at, land]);

  return { at, walkMs, garden, walkTo };
}
