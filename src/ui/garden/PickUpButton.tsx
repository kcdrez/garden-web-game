import type { PlantId } from '../../game/content';
import { LeadIcon } from '../common/LeadIcon';
import { pickUpSub } from './potLabels';

/** 🪴 Pick up pot (D52): a secondary button, 🪴 in the leading slot (D151 item 3), what happens as its subline; acts at once, with Undo. */
export function PickUpButton({ herb, onPickUp }: { herb: PlantId | null; onPickUp(): void }) {
  const sub = pickUpSub(herb);
  return (
    <button className="sub lead" data-action="pick-up-pot" onClick={onPickUp}>
      <LeadIcon>🪴</LeadIcon><span>Pick up pot</span><small>{sub}</small>
    </button>
  );
}
