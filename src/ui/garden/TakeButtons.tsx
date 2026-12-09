import type { PlantId } from '../../game/content';
import { harvestValue, notesValue } from '../../game/harvest';
import { honeyAt } from '../../game/herbs';
import { hiveHasRoom, isFlower } from '../../game/hive';
import { almanacOpen } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';

type TakeButtonsProps = { s: GameState; now: number; actions: Actions; index: number; plant: PlantId };

/**
 * Where a ready crop goes, each with its gain: sell, the bees (a flower, once there's a hive), or
 * the Almanac as 📖 notes (KC, 2026-12-08).
 */
export function TakeButtons({ s, now, actions, index, plant }: TakeButtonsProps) {
  const bees = isFlower(plant) && s.hive.built;
  const room = hiveHasRoom(s);
  return (
    <div className="take-buttons">
      <button data-action="harvest" data-use="sell" data-plot={index} onClick={() => actions.harvest(index, 'sell')}>
        🪙 Sell<small>+{harvestValue(plant)} 🪙</small>
      </button>
      {bees && (
        <button data-action="harvest" data-use="bees" data-plot={index} disabled={!room} onClick={() => actions.harvest(index, 'bees')}>
          🍯 Bees<small>{room ? `+${honeyAt(s, index, plant, now)} 🍯` : 'Hive full'}</small>
        </button>
      )}
      {almanacOpen(s) && (
        <button data-action="harvest" data-use="notes" data-plot={index} onClick={() => actions.harvest(index, 'notes')}>
          📖 Notes<small>+{notesValue(plant)} 📖</small>
        </button>
      )}
    </div>
  );
}
