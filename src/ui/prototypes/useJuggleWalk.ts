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
 * The gardener's walk, one cell per STEP_MS. `at` is the cell being walked into. Taps are ignored while walking; a held key buffers at most one next step, so there is no instant travel. `onArrive(spot, false)` fires once, on the final cell of a tap-walk only; key steps do nothing by themselves. A tap on the cell you stand on, or the action key, confirms (`onArrive(spot, true)`).
 */
export function useJuggleWalk(onArrive: (spot: Spot, confirm: boolean) => void, onLeave: () => void) {
  const [at, setAt] = useState<Spot>(START);
  const [moving, setMoving] = useState(false);
  const atRef = useRef(START);
  const target = useRef(START);
  const moveRef = useRef(false);
  const actOnArrival = useRef(true);
  const pending = useRef<[number, number] | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const step = useCallback(() => {
    if (same(atRef.current, target.current) && pending.current) {
      const [dc, dr] = pending.current;
      pending.current = null;
      const to = { col: atRef.current.col + dc, row: atRef.current.row + dr };
      if (inside(to)) { target.current = to; actOnArrival.current = false; }
    }
    if (same(atRef.current, target.current)) {
      const arrived = moveRef.current && actOnArrival.current;
      moveRef.current = false; setMoving(false);
      if (arrived) onArrive(atRef.current, false);
      return;
    }
    const next = stepToward(atRef.current, target.current);
    atRef.current = next; moveRef.current = true;
    setAt(next); setMoving(true); onLeave();
    timer.current = setTimeout(step, STEP_MS);
  }, [onArrive, onLeave]);

  const walkTo = useCallback((spot: Spot) => {
    if (moveRef.current) return;
    if (same(atRef.current, spot)) return onArrive(spot, true);
    target.current = spot; actOnArrival.current = true;
    step();
  }, [step]);

  const nudge = useCallback((dc: number, dr: number) => {
    if (moveRef.current) { pending.current = [dc, dr]; return; }
    const to = { col: atRef.current.col + dc, row: atRef.current.row + dr };
    if (!inside(to)) return;
    walkTo(to);
    actOnArrival.current = false;
  }, [walkTo]);

  /** The action key: pick up or give at the current cell. */
  const act = useCallback(() => { if (!moveRef.current) onArrive(atRef.current, true); }, [onArrive]);

  return { at, moving, walkTo, nudge, act };
}
