import { useState } from 'react';
import { canWake, wakeNeedsChoice } from '../../game/restSwitch';
import type { GameState } from '../../game/state';
import { PERSONALITIES } from '../../game/content';
import { motherStatesAt } from '../../game/wellMothers';
import type { Actions } from '../actions/types';
import { DetailsHead } from '../details/DetailsHead';
import { KindLine } from '../friends/KindLine';
import { MotherBody } from './MotherBody';
import { MotherFace } from './MotherFace';
import { WhoRests } from './WhoRests';
import { rootedRest } from './labels';

type MotherDetailsProps = { s: GameState; now: number; actions: Actions; index: number };

/** A mother's details (popover beside her tile). Waking her with every cup taken asks "Who rests instead?" here. */
export function MotherDetails({ s, now, actions, index }: MotherDetailsProps) {
  const [choosing, setChoosing] = useState(false);
  const mothers = s.mothers ?? [];
  const m = mothers[index];
  if (!m) return null;
  const states = motherStatesAt(s, now);
  const wake = () => (wakeNeedsChoice(s, index, now) ? setChoosing(true) : actions.wakeMother(index));
  const pick = (i: number) => {
    actions.wakeMother(index, i);
    setChoosing(false);
  };
  return (
    <>
      <DetailsHead tone="friend" title={m.name} face={<MotherFace m={m} />} note={PERSONALITIES[m.personality].note}
        sub={<KindLine personality={m.personality} plant={m.plant} rest={rootedRest(states[index])} />}
        rename={{ onRename: (name) => actions.renameMother(index, name), role: 'rename-mother' }} />
      <div className="details-body">
        {choosing ? (
          <WhoRests s={s} states={states} waking={index} now={now} onPick={pick} onCancel={() => setChoosing(false)} />
        ) : (
          <MotherBody s={s} m={m} index={index} state={states[index]} now={now} actions={actions} canWake={canWake(s, index, now)} onWake={wake} />
        )}
      </div>
    </>
  );
}
