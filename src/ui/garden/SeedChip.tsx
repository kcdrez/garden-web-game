import { PLANTS, type PlantId } from '../../game/content';
import { canGetSeed } from '../../game/seeds';
import type { GameState } from '../../game/state';

/** A seed packet in the tray. The price always shows; seeds you own are a badge on the corner (used before buying more). */
export function SeedChip({ s, id, selected, wellCapacity, onSelect }: {
  s: GameState; id: PlantId; selected: boolean; wellCapacity: number; onSelect(id: PlantId): void;
}) {
  const def = PLANTS[id];
  const owned = s.seeds[id];
  const cls = `packet${selected ? ' selected' : ''}${canGetSeed(s, id, wellCapacity) ? '' : ' dim'}`;
  return (
    <button className={cls} data-action="select" data-plant={id} aria-pressed={selected} onClick={() => onSelect(id)}>
      <span className="packet-icon" aria-hidden="true">{def.emoji}</span>
      <span className="price">{def.seedPrice} 🪙</span>
      {owned > 0 && <span className="badge corner">×{owned}</span>}
    </button>
  );
}
