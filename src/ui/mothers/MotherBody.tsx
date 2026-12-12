import type { BPlusPace } from '../../game/content';
import { upkeepOf, type MotherState } from '../../game/drinking';
import { giftDetails, giftLabel, giftOdds, oddsPercent } from '../../game/gifts';
import { motherGiftStatus, type Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import { wellMothers } from '../../game/wellMothers';
import type { Actions } from '../actions/types';
import type { LinkedText } from '../common/links';
import { LinkedLine } from '../common/LinkedLine';
import { MoreInfo } from '../common/MoreInfo';
import { GiftDetailsView } from '../friends/GiftDetailsView';
import { perkText } from '../friends/labels';
import { PerkLine } from '../friends/PerkLine';
import { TraitLines } from '../friends/TraitLines';
import { GiftBox } from '../gifts/GiftBox';
import { giftIcons } from '../gifts/labels';
import { PairButton } from '../pairing/PairButton';
import { leanUnlocked } from '../../game/unlocks';
import { GatherRow } from './GatherRow';
import { SettleLater } from './SettleLater';
import { NectarDish } from './NectarDish';
import { LineSeedsButton } from './LineSeedsButton';
import { RestSwitch } from './RestSwitch';
import type { PairingView } from '../pairing/pairingView';
import { giftPause, rootedStateNote } from './labels';
import { StateMark } from './StateMark';
import { CALL_BEE_BACK, SHOWS } from '../../mode';
import { CallBeeBackButton } from '../pairing/CallBeeBackButton';

type MotherBodyProps = {
  s: GameState; m: Mother; index: number; state: MotherState; now: number; pace: BPlusPace; actions: Actions;
  /** Waking them is possible now (the switch's Awake half is blocked otherwise). */
  canWake: boolean;
  onWake(): void;
  /** While a bee pollinates them (test 2): both names and the time left; else null. */
  pairing: PairingView | null;
  /** 🐝 Pollinate was tapped: the details show who with. */
  onPair(): void;
};

/**
 * A rooted plant's details (the switch and the gift only where this build shows them): their Awake | Resting switch, the state box (resting for the Well, pollinating), their gift,
 * 🐝 Pollinate (blocked unless awake, D147 item 3) or, while a bee works, Call the bee back (D213), More info.
 */
export function MotherBody({ s, m, index, state, now, pace, actions, canWake, onWake, pairing, onPair }: MotherBodyProps) {
  const pausedBy = giftPause(state, !!pairing);
  const note = rootedStateNote(state, wellMothers(s, now).seats, pairing);
  const percent = oddsPercent(giftOdds(m));
  // More info holds the gift's numbers and the perk; with neither (an elder in the Meadow builds) it isn't there.
  const moreInfo = SHOWS.gifts || perkText(m.personality, SHOWS.coins) !== null;
  return (
    <>
      {SHOWS.rest && (
        <RestSwitch m={m} index={index} state={state} canWake={canWake} onWake={onWake} onRest={actions.restMother} onBlocked={actions.blockedTap}
          upkeep={upkeepOf(m)} pairingLeftMs={pairing?.remainingMs ?? null} />
      )}
      <TraitLines lean={m.lean} loves={m.loves} marks={m.marks} drinks={m.drinks} />
      <GatherRow s={s} m={m} index={index} now={now} actions={actions} />
      <NectarDish s={s} m={m} index={index} now={now} actions={actions} />
      <SettleLater unlocked={leanUnlocked(s)} m={m} index={index} actions={actions} />
      {note && <StateNote state={state} text={note} actions={actions} />}
      {CALL_BEE_BACK && pairing && <CallBeeBackButton spot={pairing.spot} onCall={actions.callBeeBack} />}
      {SHOWS.gifts && (
        <GiftBox gift={motherGiftStatus(s, m, now)} name={m.name} label={giftIcons(percent)} spoken={giftLabel(percent)} pausedBy={pausedBy}
          onCollect={() => actions.collectMotherGift(index)} data={{ 'data-action': 'collect-mother-gift', 'data-mother': index }}
          instead={<LineSeedsButton s={s} m={m} index={index} now={now} actions={actions} />} />
      )}
      <PairButton s={s} index={index} now={now} pace={pace} onPair={onPair} onBlocked={actions.blockedTap} />
      {moreInfo && (
        <MoreInfo action="mother-details" role="gift-details">
          {SHOWS.gifts && <GiftDetailsView d={giftDetails(s, m)} />}
          <PerkLine personality={m.personality} />
        </MoreInfo>
      )}
    </>
  );
}

/** Their state box (D114): resting for the Well, with its link to the Well, or a bee at work. */
const StateNote = ({ state, text, actions }: { state: MotherState; text: LinkedText; actions: Actions }) => (
  <p className="details-note state-note" data-role="mother-state"><StateMark state={state} size="inline" /><LinkedLine text={text} actions={actions} /></p>
);
