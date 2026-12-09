import { PLANTS, type PlantId } from '../../game/content';

/**
 * The one "next" seed (rails 1B add-on, R2 "soon" packet): a dashed, greyed packet with its price,
 * a goal to save toward. A tap answers with a callout (what's missing), never picks it.
 */
export function NextSeedPacket({ id, onTap }: { id: PlantId; onTap(id: PlantId, at: Element): void }) {
  const def = PLANTS[id];
  return (
    <button className="packet teaser" data-action="next-seed" data-plant={id} aria-disabled="true"
      aria-label={`Next: ${def.name}, ${def.seedPrice} coins`} onClick={(e) => onTap(id, e.currentTarget)}>
      <span className="packet-icon" aria-hidden="true">{def.emoji}</span>
      <span className="price" aria-hidden="true">{def.seedPrice} 🪙</span>
    </button>
  );
}
