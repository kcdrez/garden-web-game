import { PLANTS, type PlantId } from '../../game/content';
import { keepingOpenFor } from '../../game/friends';
import type { SeedShortfall } from '../../game/seeds';
import type { GameState } from '../../game/state';
import { KeepMark } from './KeepMark';
import { packetClass, packetLabel, savedShare } from './labels';

type SeedChipProps = { s: GameState; id: PlantId; selected: boolean; short: SeedShortfall | null; onSelect(id: PlantId): void };

/**
 * A seed packet in the tray: sprite, price, and the seeds you own as a corner badge. One you can't
 * get yet is "short" (R2 #14, D36): dashed, warning price, and when it's coins, a coin line filling
 * as you save. It still selects like any seed; the seed card says what's short. A drawn heart marks a kind that can be kept, once keeping is open (#137, D103).
 */
export function SeedChip({ s, id, selected, short, onSelect }: SeedChipProps) {
  const def = PLANTS[id];
  const owned = s.seeds[id];
  const keepable = keepingOpenFor(s, id);
  return (
    <button className={packetClass(selected, short, s.giftSeeds.includes(id))} data-action="select" data-plant={id} aria-pressed={selected}
      aria-label={packetLabel(def, short, keepable)} onClick={() => onSelect(id)}>
      {keepable && <KeepMark size="packet" />}
      <span className="packet-icon" aria-hidden="true">{def.emoji}</span>
      <span className="price" aria-hidden="true">{def.seedPrice} <span className="ic">🪙</span></span>
      {owned > 0 && <span className="badge corner">×{owned}</span>}
      {short?.kind === 'coins' && <span className="save-line" aria-hidden="true"><i style={{ width: savedShare(s.coins, def.seedPrice) }} /></span>}
    </button>
  );
}
