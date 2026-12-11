import type { PlantId } from '../../game/content';
import { harvestValue, notesValue } from '../../game/harvest';
import { notesOpen } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { gainText, TAKE_LABEL } from './labels';
import { SHOWS } from '../../mode';

type PotTakeButtonsProps = { s: GameState; actions: Actions; corner: number; plant: PlantId };

/** Where a full herb goes, as on a ready plot (D59): Sell, and Notes once the Almanac takes them (then 2 columns). */
export function PotTakeButtons({ s, actions, corner, plant }: PotTakeButtonsProps) {
  const notes = SHOWS.research && notesOpen(s);
  return (
    <div className={`take-buttons ${notes ? 'two' : 'one'}`}>
      <button data-action="pick-herb" data-use="sell" data-corner={corner} onClick={() => actions.pickHerb(corner, 'sell')}>
        {TAKE_LABEL.sell}<small>{gainText(harvestValue(plant), 'sell')}</small>
      </button>
      {notes && (
        <button data-action="pick-herb" data-use="notes" data-corner={corner} onClick={() => actions.pickHerb(corner, 'notes')}>
          {TAKE_LABEL.notes}<small>{gainText(notesValue(plant), 'notes')}</small>
        </button>
      )}
    </div>
  );
}
