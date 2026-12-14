import { useCallback, useEffect, useRef, useState } from 'react';
import { arrive, type Wants } from './walkTendRules';
import { PLANTS, START, STEP_MS, WANT_DELAY_MS, distance, nthWant, type PlantId, type Spot, type Tool } from './walkTendWorld';

type Counts = Record<PlantId, number>;
const FIRST_WANTS: Wants = { friend: 'dew', corn: null, radish: 'aphids' };

/** Fires `fn` once per second while mounted (the only ticking; the rules take timestamps). */
function useSecond(fn: (now: number) => void) {
  useEffect(() => {
    const id = setInterval(() => fn(Date.now()), 1000);
    return () => clearInterval(id);
  }, [fn]);
}

/**
 * The gardener's state: where they are, what they carry, who wants what. A tap starts a walk that takes STEP_MS per cell;
 * taps during a walk are ignored (walking is a gate, D309). The tend happens on arrival.
 */
export function useWalkTend(onSteps: (n: number) => void, onTend: () => void) {
  const [at, setAt] = useState<Spot>(START);
  const [walkMs, setWalkMs] = useState(0);
  const [tool, setTool] = useState<Tool | null>(null);
  const [wants, setWants] = useState<Wants>(FIRST_WANTS);
  const [note, setNote] = useState('Tap a spot to walk there.');
  const answered = useRef<Counts>({ friend: 0, corn: 0, radish: 0 });
  const readyAt = useRef<Partial<Record<PlantId, number>>>({});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const walking = walkMs > 0;
  useEffect(() => () => clearTimeout(timer.current), []);

  const land = useCallback((spot: Spot, carrying: Tool | null, current: Wants) => {
    const result = arrive(spot, carrying, current);
    setTool(result.tool); setWants(result.wants); setNote(result.note); setWalkMs(0);
    if (!result.tended) return;
    onTend();
    answered.current[result.tended] += 1;
    readyAt.current[result.tended] = Date.now() + WANT_DELAY_MS;
  }, [onTend]);

  const walkTo = useCallback((spot: Spot) => {
    if (walking || (spot.col === at.col && spot.row === at.row)) return;
    const ms = distance(at, spot) * STEP_MS;
    onSteps(distance(at, spot));
    setAt(spot); setWalkMs(ms); setNote('');
    timer.current = setTimeout(() => land(spot, tool, wants), ms);
  }, [walking, at, tool, wants, land, onSteps]);

  const wake = useCallback((now: number) => setWants((w) => {
    const due = PLANTS.filter((p) => !w[p.id] && (readyAt.current[p.id] ?? Infinity) <= now);
    if (!due.length) return w;
    const next = { ...w };
    due.forEach((p) => { next[p.id] = nthWant(p, answered.current[p.id]); delete readyAt.current[p.id]; });
    return next;
  }), []);
  useSecond(wake);

  return { at, walkMs, tool, wants, note, walkTo };
}
