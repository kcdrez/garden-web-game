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
import { DESKTOP, useMediaQuery } from '../common/useMediaQuery';
import { isSelected } from '../uiState';
import type { ViewProps } from '../viewProps';
import { MotherDetails } from './MotherDetails';
import { MotherFace } from './MotherFace';
import { SpotVoice } from './SpotVoice';
import { StateMark } from './StateMark';
import { motherChipLabel, spotLabel } from './labels';
import { shownState, spotWord, stateWord } from './stateWords';
import { SHOWS } from '../../mode';
import { BUNDLE_MARK, bundleBy, ELDER_MARK } from '../firstFriend/labels';

/** Her spot's classes: the shown state (D148), being pollinated (test 2), a ripe gift (ring on the mound), selected. */
const spotClass = (state: MotherState, pollinating: boolean, ripe: boolean, selected: boolean) =>
  `meadow-spot ${shownState(state)}${pollinating ? ' pollinating' : ''}${ripe ? ' ripe' : ''}${selected ? ' selected' : ''}`;

type SpotChip = { gift: GiftStatus; label: string; paused: boolean; pairing: PairingView | null };

/** The spot's chip: the pollen chip while a bee is at them (D111), unless their gift is ripe; else the gift chip (if gifts show). */
function SpotChipView({ gift, label, paused, pairing }: SpotChip) {
  if (pairing && (gift.kind !== 'ripe' || !SHOWS.gifts)) return <PollenChip pairing={pairing} />;
  return SHOWS.gifts ? <GiftChip gift={gift} label={label} paused={paused} /> : null;
}

/** What the spot reads aloud: the bee at work while it runs (KC), else name, state and gift (each only if this build shows it). */
function chipSays(name: string, state: MotherState, { gift, label, paused, pairing }: SpotChip): string {
  const chip = SHOWS.gifts ? giftChipText(gift, label, paused) : undefined;
  const awake = SHOWS.rest ? spotWord(state) : undefined;
  if (!pairing) return spotLabel(name, awake, chip);
  return pollinatingSpotLabel(awake, pairing, gift.kind === 'ripe' ? chip : undefined);
}

/** The spot read aloud: its chip's words, then a waiting elder's bundle (D243). */
const spotSays = (name: string, state: MotherState, chip: SpotChip, bundle: string | null): string =>
  [chipSays(name, state, chip), bundle].filter(Boolean).join(', ');

/**
 * One rooted plant in the field (D81): no card, the whole spot is the button. Art on a soil
 * mound (with a sleep mark), name pill, state word, a waiting elder's bundle (D243) and gift chip. One tap: their
 * details beside them.
 */
export function MotherSpot({ s, now, pace, ui, actions, index, state }: ViewProps & { index: number; state: MotherState }) {
  const m = s.mothers![index];
  const gift = motherGiftStatus(s, m, now);
  const open = isSelected(ui, 'mother', index);
  // Their gift waits while they rest or a bee pollinates them (test 2: both skip a gift).
  const chip: SpotChip = { gift, label: motherChipLabel(gift), paused: state !== 'drinking' || !!m.pairing, pairing: pairingView(s, index, now) };
  const bundle = bundleBy(s, index);
  // Desktop: the details are the overlay card's (D285), so the spot is a plain toggle; else the popover's trigger.
  const docked = useMediaQuery(DESKTOP);
  const spot = (
    <button className={spotClass(state, !!m.pairing, SHOWS.gifts && gift.kind === 'ripe', open)}
      data-action="mother" data-role="mother" data-mother={index} data-state={state} data-stop={clearingStop(s, index) ?? undefined}
      aria-label={spotSays(m.name, state, chip, bundle)}
      onClick={docked ? () => actions.showDetails('mother', index, !open) : undefined}>
      <span className="spot-art"><StateMark state={state} size="spot" /><MotherFace m={m} /></span>
      <span className="spot-name">{m.name}</span>
      {SHOWS.rest && <span className="spot-word">{stateWord(state)}</span>}
      {m.elder && <span className="spot-word" data-role="elder-mark">{ELDER_MARK}</span>}
      {bundle && <span className="spot-word" data-role="gift-bundle-mark">{BUNDLE_MARK}</span>}
      <SpotChipView {...chip} />
    </button>
  );
  const trigger = docked ? spot : (
    <DetailsPopover side="left" open={open} onOpenChange={(o) => actions.showDetails('mother', index, o)} trigger={spot}>
      <MotherDetails s={s} now={now} pace={pace} actions={actions} index={index} prompted={ui.prompted === index} />
    </DetailsPopover>
  );
  return (
    <div className="spot-slot">
      {trigger}
      <SpotVoice s={s} actions={actions} index={index} state={state} selected={open} />
    </div>
  );
}
