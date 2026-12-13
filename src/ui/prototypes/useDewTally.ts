import { useCallback, useEffect, useState } from 'react';
import type { Mode } from './dewCatchKinds';
import { RECENT_VISITS } from './dewCatchTuning';

/** Which mode was chosen each visit, plus how many drops soaked in and how many finds. Its own key: never the game's save. */
export type DewTally = { visits: Record<Mode, number>; recent: Mode[]; soaked: number; finds: number };

const KEY = 'gardenDewComparison.v1';
const EMPTY: DewTally = { visits: { tap: 0, catch: 0, pick: 0 }, recent: [], soaked: 0, finds: 0 };

function load(): DewTally {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return raw && raw.visits ? { ...EMPTY, ...raw, visits: { ...EMPTY.visits, ...raw.visits } } : EMPTY;
  } catch { return EMPTY; }
}

export const totalVisits = (t: DewTally) => t.visits.tap + t.visits.catch + t.visits.pick;

/** The tally, kept in localStorage under its own key. */
export function useDewTally() {
  const [tally, setTally] = useState<DewTally>(load);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(tally)); } catch { /* storage off: the tally just lives on screen */ }
  }, [tally]);
  const recordVisit = useCallback((mode: Mode) => setTally((t) => ({
    ...t, visits: { ...t.visits, [mode]: t.visits[mode] + 1 }, recent: [...t.recent, mode].slice(-RECENT_VISITS),
  })), []);
  const recordSoak = useCallback(() => setTally((t) => ({ ...t, soaked: t.soaked + 1 })), []);
  const recordFind = useCallback(() => setTally((t) => ({ ...t, finds: t.finds + 1 })), []);
  const reset = useCallback(() => setTally(EMPTY), []);
  return { tally, recordVisit, recordSoak, recordFind, reset };
}
