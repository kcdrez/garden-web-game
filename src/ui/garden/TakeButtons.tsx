import type { PlantId } from '../../game/content';
import type { HarvestUse } from '../../game/harvest';
import { canTake, type HarvestChoice } from '../../game/harvestChoices';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { NewMark } from '../common/NewMark';
import { harvestGain } from './harvestGain';
import { TAKE_LABEL, takeSubline } from './labels';
import { IconText } from '../common/IconText';

type TakeButtonsProps = { s: GameState; now: number; actions: Actions; index: number; plant: PlantId; uses: HarvestUse[]; fresh: HarvestChoice[] };

/** Where a ready crop can go, each with its gain; a place it can't go now says why (the hive is full). New ones are marked. */
export function TakeButtons({ s, now, actions, index, plant, uses, fresh }: TakeButtonsProps) {
  return (
    <div className="take-buttons">
      {uses.map((use) => {
        const ok = canTake(s, index, use, now);
        const sub = ok ? takeSubline(harvestGain(s, index, plant, use, now), use) : 'Hive full';
        return (
          <BlockedButton key={use} data-action="harvest" data-use={use} data-plot={index} blocked={ok ? null : {}} onBlocked={actions.blockedTap}
            onClick={() => actions.harvest(index, use)}>
            {fresh.includes(use) && <NewMark />}
            {TAKE_LABEL[use]}<small><IconText text={sub} /></small>
          </BlockedButton>
        );
      })}
    </div>
  );
}
