import { useEffect, useRef, useState } from 'react';
import { GARDENER_FLAVOUR, type FlavourTrigger } from '../../game/content';
import { momentsNow, newMoments, nextFlavour, type Moment, type Shown } from '../../game/gardenerFlavour';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';

const IDLE: Moment = { key: 'idle', trigger: 'idle', subject: 'meadow' };

/**
 * The gardener's flavour line now (D300, Option B), or null. A visit is this page staying open: what was said, the
 * cooldown and the idle clock live here, not in the save. A moment that arrives while `quiet` (a card or the guest book is
 * open, or the tutorial speaks) is dropped, not queued. One that arrives with a toast up (`waiting`: most actions say
 * something, so a pairing would never be noticed) waits for the toast to go, up to `holdMs`, then is dropped. Any tap
 * clears the line (and passes through).
 */
export function useGardenerFlavour(s: GameState, now: number, quiet: boolean, waiting: boolean): { text: string; id: number; trigger: FlavourTrigger } | null {
  const seen = useRef<Set<string> | null>(null);
  const shown = useRef<Shown[]>([]);
  const held = useRef<{ moments: Moment[]; at: number } | null>(null);
  const stirred = useRef(Date.now());
  const [line, setLine] = useState<{ text: string; id: number; trigger: FlavourTrigger } | null>(null);

  useEffect(() => {
    const tap = () => { stirred.current = Date.now(); setLine(null); };
    document.addEventListener('pointerdown', tap, true);
    return () => document.removeEventListener('pointerdown', tap, true);
  }, []);

  useEffect(() => {
    if (!line) return;
    const fade = setTimeout(() => setLine(null), GARDENER_FLAVOUR.rules.fadeMs);
    return () => clearTimeout(fade);
  }, [line]);

  useEffect(() => {
    const moments = momentsNow(s, now, NURSERY);
    const before = seen.current;
    seen.current = new Set(moments.map((m) => m.key));
    if (!before) return; // opening the game isn't a moment
    const at = Date.now();
    const { idleMs, holdMs } = GARDENER_FLAVOUR.rules;
    const fresh = newMoments(before, moments);
    if (fresh.length) stirred.current = at;
    else if (at - stirred.current >= idleMs) { fresh.push(IDLE); stirred.current = at; }
    if (held.current && at - held.current.at > holdMs) held.current = null;
    if (quiet || line) { held.current = null; return; }
    if (waiting) { if (fresh.length) held.current = { moments: [...(held.current?.moments ?? []), ...fresh], at: held.current?.at ?? at }; return; }
    const candidates = [...(held.current?.moments ?? []), ...fresh];
    held.current = null;
    if (!candidates.length) return;
    const next = nextFlavour(candidates, shown.current, at);
    if (!next) return;
    shown.current = [...shown.current, { trigger: next.trigger, at }];
    setLine({ ...next, id: at });
  }, [s, now, waiting]); // eslint-disable-line react-hooks/exhaustive-deps -- runs on each game change, clock tick or toast change

  return quiet ? null : line;
}
