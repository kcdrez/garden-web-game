import { PLANTS, type PlantId } from '../../game/content';
import type { HarvestUse } from '../../game/harvest';
import type { GameState } from '../../game/state';
import { harvestGain } from './harvestGain';
import { gainText, skippedText } from './labels';

type ReadyTagProps = { s: GameState; now: number; index: number; plant: PlantId; quick: HarvestUse | null; skippedFor: HarvestUse | null };

/** A ready plot's tag: the gain one tap gives (`+4 🪙`), `No 🍯` when the pick can't take it, else its name. */
export function ReadyTag({ s, now, index, plant, quick, skippedFor }: ReadyTagProps) {
  if (skippedFor) return <span className="tag dash">{skippedText(skippedFor)}</span>;
  if (quick) return <span className="tag gain">{gainText(harvestGain(s, index, plant, quick, now), quick)}</span>;
  return <span className="tag">{PLANTS[plant].name}</span>;
}
