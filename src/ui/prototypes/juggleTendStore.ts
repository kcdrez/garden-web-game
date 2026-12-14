import { useEffect, useState } from 'react';

/** Its own key: never the game's save, never the walk-and-tend tally. Only how many times KC has opened it. */
const KEY = 'gardenJuggleTend.v1';

function load(): number {
  try { return Number(JSON.parse(localStorage.getItem(KEY) ?? '{}').visits) || 0; } catch { return 0; }
}

/** Counts this open as a visit once and returns the number. */
export function useJuggleVisit(): number {
  const [visit] = useState(() => load() + 1);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ visits: visit })); } catch { /* storage off: lives on screen */ }
  }, [visit]);
  return visit;
}
