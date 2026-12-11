import type { BPlusPace } from '../../game/content';
import type { Mother } from '../../game/mothers';
import { canWake } from '../../game/restSwitch';
import type { GameState } from '../../game/state';
import { motherVoice } from '../../game/voice';
import { motherStatesAt } from '../../game/wellMothers';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { KindLine } from '../friends/KindLine';
import { LineageLines } from '../friends/LineageLines';
import { LookLine } from '../friends/LookLine';
import { CarriesLine } from '../friends/CarriesLine';
import { PartnerPicker } from '../pairing/PartnerPicker';
import { visitTitle } from '../pairing/labels';
import { usePairPick } from '../pairing/usePairPick';
import { useFreshLine } from '../voice/useFreshLine';
import { VoiceLine } from '../voice/VoiceLine';
import { MotherBody } from './MotherBody';
import { MotherFace } from './MotherFace';
import { WhoRests } from './WhoRests';
import { pairingView } from '../pairing/pairingView';
import { useWakeChoice } from './useWakeChoice';
import { personalityNote } from '../friends/labels';
import { SHOWS } from '../../mode';
import { ElderLine } from '../firstFriend/ElderLine';
import { elderMoment } from '../firstFriend/elderMoment';
import { ElderSeedButton } from '../firstFriend/ElderSeedButton';
import { GiftBundle } from '../firstFriend/GiftBundle';

type MotherDetailsProps = { s: GameState; now: number; pace: BPlusPace; actions: Actions; index: number; prompted?: boolean };

/** A rooted plant's details (popover beside their tile), if there's one at this index. */
export function MotherDetails(props: MotherDetailsProps) {
  const m = props.s.mothers?.[props.index];
  return m ? <RootedDetails {...props} m={m} /> : null;
}

/**
 * Their voice (D50) first (an elder's "pick me" while the gardener offers their seed, or their promise and bundle while
 * their gift waits, D243), then their body. Waking with every cup taken asks "Who rests instead?" in its place;
 * 🐝 Pollinate asks who with, there (test 2, D111); a friend who just bloomed opens on it (#108).
 */
function RootedDetails({ s, now, pace, actions, index, m, prompted }: MotherDetailsProps & { m: Mother }) {
  const states = motherStatesAt(s, now);
  const voice = motherVoice(m, states[index]);
  const fresh = useFreshLine(voice, m.heard, (at) => actions.hearMother(index, at));
  const waking = useWakeChoice(s, now, actions, index);
  const pairing = usePairPick(actions, index, prompted);
  const moment = elderMoment(s, index);
  const body = () => {
    if (waking.choosing) return <WhoRests s={s} states={states} waking={index} now={now} onPick={waking.pick} onCancel={waking.cancel} />;
    if (pairing.picking) {
      const title = prompted ? visitTitle(m.name) : undefined;
      return (
        <PartnerPicker s={s} index={index} now={now} title={title} onPick={pairing.pick} onCancel={pairing.cancel} onBlocked={actions.blockedTap} />
      );
    }
    return (
      <>
        <ElderSeedButton s={s} index={index} now={now} pace={pace} actions={actions} />
        {moment === 'waiting' && <GiftBundle m={m} />}
        <MotherBody s={s} m={m} index={index} state={states[index]} now={now} pace={pace} actions={actions} canWake={canWake(s, index, now)}
          onWake={waking.wake} pairing={pairingView(s, index, now)} onPair={pairing.open} />
      </>
    );
  };
  const line = m.elder
    ? <ElderLine m={m} moment={moment} />
    : <VoiceLine name={m.name} personality={m.personality} event={voice} fresh={fresh} />;
  return (
    <>
      <DetailsHead tone="friend" title={m.name} face={<MotherFace m={m} />} note={personalityNote(m.personality, SHOWS.gifts)}
        sub={<KindLine personality={m.personality} plant={m.plant} />}
        lines={<><LookLine plant={m.plant} colour={m.colour} pattern={m.pattern} /><CarriesLine copies={m.copies} /><LineageLines s={s} parents={m.parents} /></>}
        rename={{ onRename: (name) => actions.renameMother(index, name), role: 'rename-mother' }} />
      <div className="details-body">
        {line}
        {body()}
      </div>
    </>
  );
}
