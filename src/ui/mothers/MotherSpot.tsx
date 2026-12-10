import type { MotherState } from '../../game/drinking';
import type { GiftStatus } from '../../game/gifts';
import { motherGiftStatus } from '../../game/mothers';
import { DetailsPopover } from '../details/DetailsPopover';
import { GiftChip } from '../gifts/GiftChip';
import { giftChipText } from '../gifts/labels';
import { clearingStop } from '../pairing/clearingView';
import { pollinatingSpotLabel } from '../pairing/labels';
import { pairingView, type PairingView } from '../pairing/pairingView';
import { PollenChip } from '../pairing/PollenChip';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { MotherDetails } from './MotherDetails';
import { MotherFace } from './MotherFace';
import { StateMark } from './StateMark';
import { motherChipLabel, spotLabel } from './labels';
import { shownState, spotWord, stateWord } from './stateWords';

/** Her spot's classes: the shown state (D148), being pollinated (test 2), a ripe gift (ring on the mound), selected. */
const spotClass = (state: MotherState, pollinating: boolean, ripe: boolean, selected: boolean) =>
  `meadow-spot ${shownState(state)}${pollinating ? ' pollinating' : ''}${ripe ? ' ripe' : ''}${selected ? ' selected' : ''}`;

type SpotChip = { gift: GiftStatus; label: string; paused: boolean; pairing: PairingView | null };

/** The spot's chip: the pollen chip while a bee is at them (D111), unless their gift is ripe; else the gift chip. */
const SpotChipView = ({ gift, label, paused, pairing }: SpotChip) =>
  pairing && gift.kind !== 'ripe' ? <PollenChip pairing={pairing} /> : <GiftChip gift={gift} label={label} paused={paused} />;

/** What the spot reads aloud: the bee at work while it runs (KC), else name, state and gift. */
function spotSays(name: string, state: MotherState, { gift, label, paused, pairing }: SpotChip): string {
  const chip = giftChipText(gift, label, paused);
  if (!pairing) return spotLabel(name, state, chip);
  return pollinatingSpotLabel(spotWord(state), pairing, gift.kind === 'ripe' ? chip : undefined);
}

/**
 * One rooted plant in the Meadow field (D81): no card, the whole spot is the button. Art on a soil
 * mound (with a sleep mark), name pill, state word and gift chip. One tap: their details beside them.
 */
export function MotherSpot({ s, now, pace, ui, actions, index, state }: ViewProps & { index: number; state: MotherState }) {
  const m = s.mothers![index];
  const gift = motherGiftStatus(s, m, now);
  const open = isSelected(ui, 'mother', index);
  // Their gift waits while they rest or a bee pollinates them (test 2: both skip a gift).
  const chip: SpotChip = { gift, label: motherChipLabel(gift), paused: state !== 'drinking' || !!m.pairing, pairing: pairingView(s, index, now) };
  const spot = (
    <button className={spotClass(state, !!m.pairing, gift.kind === 'ripe', open)}
      data-action="mother" data-role="mother" data-mother={index} data-state={state} data-stop={clearingStop(s, index) ?? undefined}
      aria-label={spotSays(m.name, state, chip)}>
      <span className="spot-art"><StateMark state={state} size="spot" /><MotherFace m={m} /></span>
      <span className="spot-name">{m.name}</span>
      <span className="spot-word">{stateWord(state)}</span>
      <SpotChipView {...chip} />
    </button>
  );
  return (
    <DetailsPopover side="left" open={open} onOpenChange={(o) => actions.showDetails('mother', index, o)} trigger={spot}>
      <MotherDetails s={s} now={now} pace={pace} actions={actions} index={index} />
    </DetailsPopover>
  );
}
