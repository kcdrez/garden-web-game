import { hiveStatus } from '../../game/hive';
import { plotBuildStatus } from '../../game/plotUnlocks';
import type { GameState } from '../../game/state';
import { wellStatus } from '../../game/well';

/** Time until the shared builder is free (a well upgrade, a plot or the hive), or null when it's free now. */
export function builderFreeInMs(s: GameState, now: number): number | null {
  const well = wellStatus(s, now);
  if (well.kind === 'upgrading') return well.remainingMs;
  const plot = plotBuildStatus(s, now);
  if (plot.kind === 'building') return plot.remainingMs;
  const hive = hiveStatus(s, now);
  return hive.kind === 'building' ? hive.remainingMs : null;
}
