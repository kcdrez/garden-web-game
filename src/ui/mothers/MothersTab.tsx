import { useState } from 'react';
import { wakeNeedsChoice } from '../../game/restSwitch';
import { motherStatesAt } from '../../game/wellMothers';
import type { ViewProps } from '../viewProps';
import { MotherCard } from './MotherCard';
import { WellMothersRow } from './WellMothersRow';
import { WhoRests } from './WhoRests';

/**
 * The mother garden (B+ test 1: a plain panel, no canvas or arranging). Each mother: her art in
 * her colour, name, personality and kind, drinking / 😴 napping / 🌙 resting with a 💧/🌙
 * switch, and her gift (tap to collect; it pauses while she isn't drinking).
 */
export function MothersTab({ s, now, actions }: Pick<ViewProps, 's' | 'now' | 'actions'>) {
  const [waking, setWaking] = useState<number | null>(null);
  const mothers = s.mothers ?? [];
  const states = motherStatesAt(s, now);
  // Waking with every seat taken asks who rests instead.
  const wake = (i: number) => (wakeNeedsChoice(s, i, now) ? setWaking(i) : actions.wakeMother(i));
  const asking = waking !== null && mothers[waking]?.resting;
  return (
    <>
      <WellMothersRow s={s} now={now} />
      {asking && <WhoRests s={s} waking={waking} states={states} actions={actions} onDone={() => setWaking(null)} />}
      <div className="mother-garden">
        {mothers.map((m, i) => <MotherCard key={i} m={m} index={i} state={states[i]} now={now} actions={actions} onWake={wake} />)}
      </div>
    </>
  );
}
