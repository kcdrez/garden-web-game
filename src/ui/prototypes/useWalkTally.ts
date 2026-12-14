import { useCallback, useEffect, useState } from 'react';

/** What KC's visits did: opens, cells walked, plants tended. Its own key: never the game's save. */
export type WalkTally = { visits: number; steps: number; tends: number };

const KEY = 'gardenWalkTend.v1';
const EMPTY: WalkTally = { visits: 0, steps: 0, tends: 0 };

function load(): WalkTally {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { return EMPTY; }
}

export function useWalkTally() {
  const [tally, setTally] = useState<WalkTally>(load);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(tally)); } catch { /* storage off: lives on screen */ }
  }, [tally]);
  const add = useCallback((key: keyof WalkTally, n = 1) => setTally((t) => ({ ...t, [key]: t[key] + n })), []);
  const reset = useCallback(() => setTally(EMPTY), []);
  return { tally, add, reset };
}
