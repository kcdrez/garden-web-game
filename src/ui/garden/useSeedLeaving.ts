import { useEffect, useRef, useState } from 'react';
import type { PlantId } from '../../game/content';
import type { PlotStatus } from '../../game/growth';
import { tokenMs } from '../messageTimes';

/** A seed head that just finished on screen: its parent and the kind it gave. */
export type SeedLeaving = { parent: PlantId; gives: PlantId };

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/** How long the done head stays: the seeds' drift, or with reduced motion the crossfade (`--dur-base`). */
const leavingMs = (): number => tokenMs(window.matchMedia(REDUCED_MOTION).matches ? '--dur-base' : '--dur-seed-drift');

/**
 * The head this plot just finished while on screen (seeding → empty with its kind learned), for `--dur-seed-drift`;
 * else null. A dug-up head (nothing learned) and a head that finished while away don't play it. Checked during render,
 * so the empty tile never flashes before the drift.
 */
export function useSeedLeaving(status: PlotStatus, relatives: PlantId[]): SeedLeaving | null {
  const last = useRef<SeedLeaving | null>(null);
  const [leaving, setLeaving] = useState<SeedLeaving | null>(null);
  const was = last.current;
  last.current = status.kind === 'seeding' ? { parent: status.plant, gives: status.gives } : null;
  if (was && !leaving && status.kind === 'empty' && relatives.includes(was.gives)) setLeaving(was);
  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => setLeaving(null), leavingMs());
    return () => window.clearTimeout(t);
  }, [leaving]);
  return status.kind === 'empty' ? leaving : null;
}
