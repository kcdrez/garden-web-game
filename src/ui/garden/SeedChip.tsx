import { PLANTS, type PlantId } from '../../game/content';
import { keepingOpenFor } from '../../game/friends';
import type { SeedShortfall } from '../../game/seeds';
import type { GameState } from '../../game/state';
import { NewMark } from '../common/NewMark';
import { KeepMark } from './KeepMark';
import { packetClass, packetLabel } from './labels';

/**
 * `pop`: the gift seed just landed in your hand, or a kind a seed head gave just arrived (it pops in once, not on every
 * return to its tab). `fresh`: a kind from a seed head not tried yet (the `New` pill).
 */
type SeedChipProps = {
  s: GameState; id: PlantId; selected: boolean; short: SeedShortfall | null; pop: boolean; fresh: boolean; onSelect(id: PlantId): void;
};

/**
 * A seed packet in the tray: sprite, price, and the seeds you own as a corner badge. One you can't
 * get yet is "short" (R2 #14, D36): dashed, and when it's coins, its price in warning (no bar: a bar
 * means time, D121). It still selects like any seed; the seed card says what's short. A drawn heart marks a kind that can be kept, once keeping is open (#137, D103).
 */
export function SeedChip({ s, id, selected, short, pop, fresh, onSelect }: SeedChipProps) {
  const def = PLANTS[id];
  const owned = s.seeds[id];
  const keepable = keepingOpenFor(s, id);
  return (
    <button className={packetClass(selected, short, pop)} data-action="select" data-plant={id} aria-pressed={selected}
      aria-label={packetLabel(def, short, keepable)} onClick={() => onSelect(id)}>
      {keepable && <KeepMark size="packet" />}
      {fresh && <NewMark />}
      <span className="packet-icon" aria-hidden="true">{def.emoji}</span>
      <span className="price" aria-hidden="true">{def.seedPrice} <span className="ic">🪙</span></span>
      {owned > 0 && <span className="badge corner">×{owned}</span>}
    </button>
  );
}
