import { seedComesBack, type Plot } from '../../game/growth';
import type { Actions } from '../actions/types';
import { DigUpButton } from './DigUpButton';
import { PickUpButton } from './PickUpButton';
import { potDigUpSub } from './potLabels';

type PotButtonsProps = { now: number; actions: Actions; corner: number; herb: Plot | null };

/** A pot's own buttons, full width and stacked (#101): 🪴 Pick up pot, then Dig up last (only with an herb in it). */
export function PotButtons({ now, actions, corner, herb }: PotButtonsProps) {
  return (
    <div className="pot-actions">
      <PickUpButton herb={herb?.plant ?? null} onPickUp={() => actions.pickUpPot(corner)} />
      {herb && <DigUpButton action="remove-herb" corner={corner} sub={potDigUpSub(seedComesBack(herb, now))} onDigUp={() => actions.removeHerb(corner)} />}
    </div>
  );
}
