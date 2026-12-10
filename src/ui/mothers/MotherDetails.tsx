import { PERSONALITIES, type BPlusPace } from '../../game/content';
import type { Mother } from '../../game/mothers';
import { pairingOf } from '../../game/pairing';
import { canWake } from '../../game/restSwitch';
import type { GameState } from '../../game/state';
import { motherVoice } from '../../game/voice';
import { motherStatesAt } from '../../game/wellMothers';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { KindLine } from '../friends/KindLine';
import { PartnerPicker } from '../pairing/PartnerPicker';
import { usePairPick } from '../pairing/usePairPick';
import { useFreshLine } from '../voice/useFreshLine';
import { VoiceLine } from '../voice/VoiceLine';
import { MotherBody } from './MotherBody';
import { MotherFace } from './MotherFace';
import { WhoRests } from './WhoRests';
import { RootedState } from './RootedState';
import type { PairingView } from './labels';
import { useWakeChoice } from './useWakeChoice';

type MotherDetailsProps = { s: GameState; now: number; pace: BPlusPace; actions: Actions; index: number };

/** A rooted plant's details (popover beside their tile), if there's one at this index. */
export function MotherDetails(props: MotherDetailsProps) {
  const m = props.s.mothers?.[props.index];
  return m ? <RootedDetails {...props} m={m} /> : null;
}

/** Who they're pairing with by name, and the time left, or null. */
function pairingView(s: GameState, index: number, now: number): PairingView | null {
  const p = pairingOf(s, index, now);
  return p && { partner: s.mothers![p.partner].name, remainingMs: p.remainingMs };
}

/**
 * Their voice (D50) first, then their body. Waking with every cup taken asks "Who rests instead?" in its place;
 * 🌸 Pair asks who to pair with there (test 2).
 */
function RootedDetails({ s, now, pace, actions, index, m }: MotherDetailsProps & { m: Mother }) {
  const states = motherStatesAt(s, now);
  const voice = motherVoice(m, states[index]);
  const fresh = useFreshLine(voice, m.heard, (at) => actions.hearMother(index, at));
  const waking = useWakeChoice(s, now, actions, index);
  const pairing = usePairPick(actions, index);
  const body = () => {
    if (waking.choosing) return <WhoRests s={s} states={states} waking={index} now={now} onPick={waking.pick} onCancel={waking.cancel} />;
    if (pairing.picking) return <PartnerPicker s={s} index={index} now={now} onPick={pairing.pick} onCancel={pairing.cancel} />;
    return <MotherBody s={s} m={m} index={index} state={states[index]} now={now} pace={pace} actions={actions} canWake={canWake(s, index, now)}
      onWake={waking.wake} pairing={pairingView(s, index, now)} onPair={pairing.open} />;
  };
  return (
    <>
      <DetailsHead tone="friend" title={m.name} face={<MotherFace m={m} />} note={PERSONALITIES[m.personality].note}
        sub={<KindLine personality={m.personality} plant={m.plant} rest={<RootedState state={states[index]} />} />}
        rename={{ onRename: (name) => actions.renameMother(index, name), role: 'rename-mother' }} />
      <div className="details-body">
        <VoiceLine name={m.name} personality={m.personality} event={voice} fresh={fresh} />
        {body()}
      </div>
    </>
  );
}
