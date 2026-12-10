import type { MotherState } from '../../game/drinking';
import { motherGiftStatus } from '../../game/mothers';
import { DetailsPopover } from '../details/DetailsPopover';
import { GiftChip } from '../gifts/GiftChip';
import { giftChipText } from '../gifts/labels';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { MotherDetails } from './MotherDetails';
import { MotherFace } from './MotherFace';
import { StateMark } from './StateMark';
import { motherChipLabel, spotLabel } from './labels';
import { STATE_WORD } from './stateWords';

/** Her spot's classes: state, pairing (test 2), a ripe gift (ring on the mound), selected. */
const spotClass = (state: MotherState, pairing: boolean, ripe: boolean, selected: boolean) =>
  `meadow-spot ${state}${pairing ? ' pairing' : ''}${ripe ? ' ripe' : ''}${selected ? ' selected' : ''}`;

/**
 * One rooted plant in the Meadow field (D81): no card, the whole spot is the button. Art on a soil
 * mound (with a sleep mark), name pill, state word and gift chip. One tap: their details beside them.
 */
export function MotherSpot({ s, now, pace, ui, actions, index, state }: ViewProps & { index: number; state: MotherState }) {
  const m = s.mothers![index];
  const gift = motherGiftStatus(s, m, now);
  const open = isSelected(ui, 'mother', index);
  // Their gift waits while they nap, rest or pair (test 2: both skip a gift).
  const paused = state !== 'drinking' || !!m.pairing;
  const chipLabel = motherChipLabel(gift);
  const spot = (
    <button className={spotClass(state, !!m.pairing, gift.kind === 'ripe', open)}
      data-action="mother" data-role="mother" data-mother={index} data-state={state}
      aria-label={spotLabel(m.name, state, giftChipText(gift, chipLabel, paused))}>
      <span className="spot-art"><StateMark state={state} size="spot" /><MotherFace m={m} /></span>
      <span className="spot-name">{m.name}</span>
      <span className="spot-word">{STATE_WORD[state]}</span>
      <GiftChip gift={gift} label={chipLabel} paused={paused} />
    </button>
  );
  return (
    <DetailsPopover side="left" open={open} onOpenChange={(o) => actions.showDetails('mother', index, o)} trigger={spot}>
      <MotherDetails s={s} now={now} pace={pace} actions={actions} index={index} />
    </DetailsPopover>
  );
}
