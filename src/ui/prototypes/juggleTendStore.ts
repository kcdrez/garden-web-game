import { useEffect, useState } from 'react';
import { START_BOOK, type Book } from './juggleTendCells';

/** Its own key: never the game's save, never the walk-and-tend tally. How many times KC has opened it, and the meeting book. */
const KEY = 'gardenJuggleTend.v1';
type Saved = { visits?: number; book?: Book };

function read(): Saved {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { return {}; }
}
function write(patch: Saved) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...read(), ...patch })); } catch { /* storage off: lives on screen */ }
}

/** The saved meeting book (the six starting friends if none). */
export const loadBook = (): Book => ({ ...START_BOOK, ...read().book });
export const saveBook = (book: Book) => write({ book });

/** Counts this open as a visit once and returns the number. */
export function useJuggleVisit(): number {
  const [visit] = useState(() => (Number(read().visits) || 0) + 1);
  useEffect(() => write({ visits: visit }), [visit]);
  return visit;
}
