import { PERSONALITIES } from '../../game/content';
import type { Mother } from '../../game/mothers';
import { canWake } from '../../game/restSwitch';
import type { GameState } from '../../game/state';
import { motherVoice } from '../../game/voice';
import { motherStatesAt } from '../../game/wellMothers';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { KindLine } from '../friends/KindLine';
import { useFreshLine } from '../voice/useFreshLine';
import { VoiceLine } from '../voice/VoiceLine';
import { MotherBody } from './MotherBody';
import { MotherFace } from './MotherFace';
import { WhoRests } from './WhoRests';
import { RootedState } from './RootedState';
import { useWakeChoice } from './useWakeChoice';

type MotherDetailsProps = { s: GameState; now: number; actions: Actions; index: number };

/** A rooted plant's details (popover beside their tile), if there's one at this index. */
export function MotherDetails(props: MotherDetailsProps) {
  const m = props.s.mothers?.[props.index];
  return m ? <RootedDetails {...props} m={m} /> : null;
}

/** Their voice (D50) first, then their body; waking with every cup taken asks "Who rests instead?" in its place. */
function RootedDetails({ s, now, actions, index, m }: MotherDetailsProps & { m: Mother }) {
  const states = motherStatesAt(s, now);
  const voice = motherVoice(m, states[index]);
  const fresh = useFreshLine(voice, m.heard, (at) => actions.hearMother(index, at));
  const waking = useWakeChoice(s, now, actions, index);
  return (
    <>
      <DetailsHead tone="friend" title={m.name} face={<MotherFace m={m} />} note={PERSONALITIES[m.personality].note}
        sub={<KindLine personality={m.personality} plant={m.plant} rest={<RootedState state={states[index]} />} />}
        rename={{ onRename: (name) => actions.renameMother(index, name), role: 'rename-mother' }} />
      <div className="details-body">
        <VoiceLine name={m.name} personality={m.personality} event={voice} fresh={fresh} />
        {waking.choosing ? (
          <WhoRests s={s} states={states} waking={index} now={now} onPick={waking.pick} onCancel={waking.cancel} />
        ) : (
          <MotherBody s={s} m={m} index={index} state={states[index]} now={now} actions={actions} canWake={canWake(s, index, now)} onWake={waking.wake} />
        )}
      </div>
    </>
  );
}
