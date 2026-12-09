import { PLANTS, type PlantId } from '../../game/content';
import type { SeedShortfall } from '../../game/seeds';
import type { GameState } from '../../game/state';
import { packetClass, savedShare } from './labels';

type SeedChipProps = { s: GameState; id: PlantId; selected: boolean; short: SeedShortfall | null; onSelect(id: PlantId, at: Element): void };

/**
 * A seed packet in the tray: sprite, price, and the seeds you own as a corner badge. One you can't
 * pay for yet is "saving for" (R2 #14): dashed, warning price, a coin line filling as you save; a
 * tap answers with a callout instead of picking it (`aria-disabled`, never `disabled`).
 */
export function SeedChip({ s, id, selected, short, onSelect }: SeedChipProps) {
  const def = PLANTS[id];
  const owned = s.seeds[id];
  return (
    <button className={packetClass(selected, short)} data-action="select" data-plant={id} aria-pressed={selected}
      aria-disabled={short ? true : undefined} aria-label={`${def.name}, ${def.seedPrice} coins`} onClick={(e) => onSelect(id, e.currentTarget)}>
      <span className="packet-icon" aria-hidden="true">{def.emoji}</span>
      <span className="price" aria-hidden="true">{def.seedPrice} 🪙</span>
      {owned > 0 && <span className="badge corner">×{owned}</span>}
      {short?.kind === 'coins' && <span className="save-line" aria-hidden="true"><i style={{ width: savedShare(s.coins, def.seedPrice) }} /></span>}
    </button>
  );
}
