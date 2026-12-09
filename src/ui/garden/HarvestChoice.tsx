import type { PlantId } from '../../game/content';
import { canBefriend } from '../../game/friends';
import { harvestValue, notesValue } from '../../game/harvest';
import { honeyAt } from '../../game/herbs';
import { hiveCapacity, isFlower } from '../../game/hive';
import { almanacOpen } from '../../game/research';
import type { ViewProps } from '../viewProps';

/**
 * What a ready plot gives: sell, send flowers to the bees (once there's a hive), or put it in the
 * Almanac as 📖 notes (KC, 2026-12-08; replaces the basket). B+: or let her stay as a friend.
 */
export function HarvestChoice({ s, now, actions, index, plant }: Omit<ViewProps, 'ui'> & { index: number; plant: PlantId }) {
  const bees = isFlower(plant) && s.hive.built;
  const room = hiveCapacity(s) - s.hive.queue.length >= 1;
  return (
    <span className="harvest-choice">
      <button data-action="harvest" data-plot={index} onClick={() => actions.harvest(index, 'sell')}>+{harvestValue(plant)} 🪙</button>
      {bees && (
        <button data-action="harvest" data-use="bees" data-plot={index} disabled={!room} title={room ? undefined : 'The hive is full'}
          onClick={() => actions.harvest(index, 'bees')}>
          +{honeyAt(s, index, plant, now)} 🍯
        </button>
      )}
      {almanacOpen(s) && (
        <button data-action="harvest" data-use="notes" data-plot={index} data-tip="To the Almanac: notes for research"
          onClick={() => actions.harvest(index, 'notes')}>+{notesValue(plant)} 📖</button>
      )}
      {canBefriend(s, index, now) && (
        <button data-action="let-it-stay" data-plot={index} data-tip="Keep her as a friend: a name, a personality, and gifts"
          onClick={() => actions.letItStay(index)}>💛 Let it stay</button>
      )}
    </span>
  );
}
