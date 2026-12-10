import type { MotherState } from '../../game/drinking';
import { motherGiftStatus } from '../../game/mothers';
import { DetailsPopover } from '../details/DetailsPopover';
import { GiftChip } from '../gifts/GiftChip';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { MotherDetails } from './MotherDetails';
import { MotherFace } from './MotherFace';
import { motherChipLabel } from './labels';
import { STATE_EMOJI, STATE_TEXT } from './stateWords';

/** Her tile's classes: state, a ripe gift (ready ring), selected. */
const tileClass = (state: MotherState, ripe: boolean, selected: boolean) =>
  `mother ${state}${ripe ? ' ripe' : ''}${selected ? ' selected' : ''}`;

/**
 * One mother in the mother garden: state badge, face, name, state word and gift chip. Drinking =
 * solid; napping = dashed and sunken; resting = dusk. One tap: her details beside her.
 */
export function MotherTile({ s, now, ui, actions, index, state }: ViewProps & { index: number; state: MotherState }) {
  const m = s.mothers![index];
  const gift = motherGiftStatus(s, m, now);
  const open = isSelected(ui, 'mother', index);
  const tile = (
    <button className={tileClass(state, gift.kind === 'ripe', open)} data-action="mother" data-role="mother" data-mother={index} data-state={state}>
      <span className="state-badge" aria-hidden="true">{STATE_EMOJI[state]}</span>
      <MotherFace m={m} />
      <span className="plot-label">{m.name}</span>
      <span className="mother-state">{STATE_TEXT[state]}</span>
      <GiftChip gift={gift} label={motherChipLabel(gift)} paused={state !== 'drinking'} />
    </button>
  );
  return (
    <DetailsPopover side="left" open={open} onOpenChange={(o) => actions.showDetails('mother', index, o)} trigger={tile}>
      <MotherDetails s={s} now={now} actions={actions} index={index} />
    </DetailsPopover>
  );
}
