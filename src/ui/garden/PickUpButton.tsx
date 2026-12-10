import type { PlantId } from '../../game/content';
import { pickUpSub } from './potLabels';

/** 🪴 Pick up pot (D52): a secondary button with what happens as its subline; acts at once, with Undo. */
export function PickUpButton({ herb, onPickUp }: { herb: PlantId | null; onPickUp(): void }) {
  const sub = pickUpSub(herb);
  return (
    <button className="with-sub" data-action="pick-up-pot" onClick={onPickUp}>
      <span><span aria-hidden="true">🪴 </span>Pick up pot</span>
      <small>{sub}</small>
    </button>
  );
}
