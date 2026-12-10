import { useEffect, useState } from 'react';
import { tokenMs } from '../messageTimes';

/**
 * True for `--dur-slow` after the bee stops flying (the seed opened, or the pollinating was undone), so it can rise and
 * fade from wherever it is (bee-path spec §4); then false and the bee is gone. Set during render, so the bee stays
 * mounted (and keeps its place on the route) through the switch.
 */
export function useBeeLeaving(flying: boolean): boolean {
  const [wasFlying, setWasFlying] = useState(flying);
  const [leaving, setLeaving] = useState(false);
  if (wasFlying !== flying) {
    setWasFlying(flying);
    setLeaving(wasFlying);
  }
  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => setLeaving(false), tokenMs('--dur-slow'));
    return () => window.clearTimeout(t);
  }, [leaving]);
  return leaving;
}
