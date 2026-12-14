import { WANT_EMOJI, WANT_WORD, cellKind, plantAt, type PlantId, type Spot, type WantKind } from './walkTendWorld';

/** [PLACEHOLDER: art] What a cell shows, and its accessible name. */
function look(spot: Spot, want: WantKind | null): { icon: string; label: string } {
  const kind = cellKind(spot);
  if (kind === 'well') return { icon: '⛲', label: 'Well: fill the water can' };
  if (kind === 'shed') return { icon: '🛖', label: 'Shed: take a bee box' };
  const plant = plantAt(spot);
  if (!plant) return { icon: '', label: 'Grass: walk here' };
  return { icon: plant.emoji, label: `${plant.name}${want ? ` ${WANT_WORD[want]}` : ''}` };
}

export function WalkTendCell({ spot, want, onTap }: { spot: Spot; want: WantKind | null; onTap(s: Spot): void }) {
  const { icon, label } = look(spot, want);
  return (
    <button className={`wt-cell ${cellKind(spot)}`} data-action="walk-cell" aria-label={label} onClick={() => onTap(spot)}>
      <span className="wt-icon" aria-hidden="true">{icon}</span>
      {want && <span className="wt-want" aria-hidden="true">{WANT_EMOJI[want]}</span>}
    </button>
  );
}

/** The want on the plant standing at `spot`, if any. */
export function plantWant(spot: Spot, wants: Record<PlantId, WantKind | null>): WantKind | null {
  const plant = plantAt(spot);
  return plant ? wants[plant.id] : null;
}
