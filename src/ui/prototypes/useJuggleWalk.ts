import { useCallback, useEffect, useRef, useState } from 'react';
import { COLS, ROWS, START, same } from './juggleTendWorld';
import { STEP_MS, type Spot } from './walkTendWorld';

/** One cell toward `to`: sideways first, then up or down. */
function stepToward(from: Spot, to: Spot): Spot {
  if (from.col !== to.col) return { col: from.col + Math.sign(to.col - from.col), row: from.row };
  return { col: from.col, row: from.row + Math.sign(to.row - from.row) };
}
const inside = (s: Spot) => s.col >= 0 && s.col < COLS && s.row >= 0 && s.row < ROWS;

/**
 * The gardener's walk, one cell per STEP_MS. `at` is the cell being walked into. A new target (a tap or an arrow key) takes
 * effect from the next cell, so there is no instant travel. `onArrive` fires once, on the final cell.
 */
export function useJuggleWalk(onArrive: (spot: Spot) => void, onLeave: () => void) {
  const [at, setAt] = useState<Spot>(START);
  const [moving, setMoving] = useState(false);
  const atRef = useRef(START);
  const target = useRef(START);
  const moveRef = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const step = useCallback(() => {
    if (same(atRef.current, target.current)) {
      const arrived = moveRef.current;
      moveRef.current = false; setMoving(false);
      if (arrived) onArrive(atRef.current);
      return;
    }
    const next = stepToward(atRef.current, target.current);
    atRef.current = next; moveRef.current = true;
    setAt(next); setMoving(true); onLeave();
    timer.current = setTimeout(step, STEP_MS);
  }, [onArrive, onLeave]);

  const walkTo = useCallback((spot: Spot) => {
    target.current = spot;
    if (!moveRef.current) step();
  }, [step]);

  const nudge = useCallback((dc: number, dr: number) => {
    const to = { col: (moveRef.current ? target.current : atRef.current).col + dc, row: (moveRef.current ? target.current : atRef.current).row + dr };
    if (inside(to)) walkTo(to);
  }, [walkTo]);

  return { at, moving, walkTo, nudge };
}
