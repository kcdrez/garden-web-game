import { PLANTS, type PlantId } from '../../game/content';
import type { HarvestUse } from '../../game/harvest';
import { waitsForHive } from '../../game/hive';
import type { GameState } from '../../game/state';
import { harvestGain } from './harvestGain';
import { gainText } from './labels';
import { IconText } from '../common/IconText';

type ReadyTagProps = { s: GameState; now: number; index: number; plant: PlantId; quick: HarvestUse | null };

/** A ready plot's tag: the gain one tap gives (`+4 🪙`), or a flower waiting for the Hive its sale (D65 mockup); else its name as plain text (D144). */
export function ReadyTag({ s, now, index, plant, quick }: ReadyTagProps) {
  const use = quick ?? (waitsForHive(s, plant) ? 'sell' : null);
  if (use) return <span className="tag gain"><IconText text={gainText(harvestGain(s, index, plant, use, now), use)} /></span>;
  return <span className="plot-label">{PLANTS[plant].name}</span>;
}
