import type { PlantId } from '../../game/content';
import type { HarvestUse } from '../../game/harvest';
import { canTake, type HarvestChoice } from '../../game/harvestChoices';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { NewMark } from '../common/NewMark';
import { harvestGain } from './harvestGain';

type TakeButtonsProps = { s: GameState; now: number; actions: Actions; index: number; plant: PlantId; uses: HarvestUse[]; fresh: HarvestChoice[] };

/** Where a harvest goes, by its place's name (D44: the Hive, as everywhere else); no icon, the gain under it carries the unit (D59). */
const LABEL: Record<HarvestUse, string> = { sell: 'Sell', bees: 'Hive', notes: 'Notes' };
const UNIT: Record<HarvestUse, string> = { sell: '🪙', bees: '🍯', notes: '📖' };

/** Where a ready crop can go, each with its gain; a place it can't go now says why (the hive is full). New ones are marked. */
export function TakeButtons({ s, now, actions, index, plant, uses, fresh }: TakeButtonsProps) {
  return (
    <div className="take-buttons">
      {uses.map((use) => {
        const ok = canTake(s, index, use, now);
        const sub = ok ? `+${harvestGain(s, index, plant, use, now)} ${UNIT[use]}` : 'Hive full';
        return (
          <button key={use} data-action="harvest" data-use={use} data-plot={index} disabled={!ok} onClick={() => actions.harvest(index, use)}>
            {fresh.includes(use) && <NewMark />}
            {LABEL[use]}<small>{sub}</small>
          </button>
        );
      })}
    </div>
  );
}
