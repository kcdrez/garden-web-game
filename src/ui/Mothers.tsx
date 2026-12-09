import { useState } from 'react';
import { PERSONALITIES, PLANTS } from '../game/content';
import type { MotherState } from '../game/drinking';
import { motherGiftStatus, type Mother } from '../game/mothers';
import type { GameState } from '../game/state';
import { giftLabel, giftOdds, oddsPercent } from '../game/gifts';
import { motherStatesAt, wellMothers } from '../game/wellMothers';
import { wakeNeedsChoice } from '../game/restSwitch';
import type { Actions } from './App';
import { GiftChip } from './Friends';
import { formatDuration } from './format';
import { hasPlantArt, PlantArt } from './PlantArt';

type Props = { s: GameState; now: number; actions: Actions };

const STATE_TEXT: Record<MotherState, string> = { drinking: '💧 drinking', napping: '😴 napping', resting: '🌙 resting' };

/** Her face: her art in her colour, or her kind's emoji. */
const Face = ({ m }: { m: Mother }) => (
  <span className="plot-icon">{m.colour && hasPlantArt(m.plant) ? <PlantArt plant={m.plant} colour={m.colour} stage="grown" /> : PLANTS[m.plant].emoji}</span>
);

/**
 * `mothers N of M drinking` on the well; "More info" shows the upkeep per mother, the planting
 * share, and who drinks or naps next.
 */
export function WellMothersRow({ s, now }: Pick<Props, 's' | 'now'>) {
  const [open, setOpen] = useState(false);
  if (!s.mothers?.length) return null;
  const w = wellMothers(s, now);
  return (
    <div className="row well-mothers" data-role="well-mothers">
      <span className="stack">mothers {w.drinking} of {w.total} drinking
        <span className="muted">−{w.upkeepAll} 💧/hr from the flow</span>
      </span>
      <button className={open ? 'selected' : ''} data-action="well-mothers-details" aria-expanded={open} onClick={() => setOpen(!open)}>
        More info {open ? '▾' : '▸'}
      </button>
      {open && (
        <span className="friend-details" data-role="well-mothers-details">
          <span>Each drinking mother: {w.upkeepEach} 💧/hr. Napping and resting cost nothing.</span>
          <span>Planting always keeps {w.plantingShare * 100}% of the flow ({w.flow * w.plantingShare} of {w.flow} 💧/hr), so {w.seats} can drink.</span>
          <span>
            {w.nextToDrink
              ? `Next to drink when a seat frees: ${w.nextToDrink}.`
              : w.freeSeats > 0
                ? `${w.freeSeats} free: the next ${w.freeSeats === 1 ? 'mother drinks' : `${w.freeSeats} mothers drink`}.`
                : 'All seats taken: the next mother to graduate naps.'}
          </span>
        </span>
      )}
    </div>
  );
}

/** "Who rests instead?": the drinking mothers' faces; picking one wakes `waking` in her place. */
function WhoRests({ s, waking, states, actions, onDone }: Pick<Props, 's' | 'actions'> & { waking: number; states: MotherState[]; onDone: () => void }) {
  const mothers = s.mothers ?? [];
  return (
    <div className="pot-info who-rests" data-role="who-rests">
      <strong>Who rests instead?</strong>
      <span className="muted">Every seat is taken. {mothers[waking].name} drinks in her place.</span>
      {mothers.map((m, i) => states[i] === 'drinking' && (
        <button key={i} className="who-rests-pick" data-action="rest-instead" data-mother={i} onClick={() => { actions.wakeMother(waking, i); onDone(); }}>
          <Face m={m} /> {m.name}
        </button>
      ))}
      <button data-action="cancel-wake" title="Cancel" onClick={onDone}>✕</button>
    </div>
  );
}

/**
 * The mother garden (B+ test 1: a plain panel, no canvas or arranging). Each mother: her art in
 * her colour, name, personality and kind, drinking / 😴 napping / 🌙 resting with a 💧/🌙
 * switch, and her gift (tap to collect; it pauses while she isn't drinking).
 */
export function MothersTab({ s, now, actions }: Props) {
  const [waking, setWaking] = useState<number | null>(null);
  const mothers = s.mothers ?? [];
  const states = motherStatesAt(s, now);
  const wake = (i: number) => (wakeNeedsChoice(s, i, now) ? setWaking(i) : actions.wakeMother(i));
  return (
    <>
      <WellMothersRow s={s} now={now} />
      {waking !== null && mothers[waking]?.resting && <WhoRests s={s} waking={waking} states={states} actions={actions} onDone={() => setWaking(null)} />}
      <div className="mother-garden">
        {mothers.map((m, i) => {
          const gift = motherGiftStatus(m, now);
          const state = states[i];
          const personality = PERSONALITIES[m.personality];
          return (
            <div key={i} className={`mother ${state}`} data-role="mother" data-mother={i} data-state={state}>
              <Face m={m} />
              <strong>{m.name}</strong>
              <span className="muted">{personality.name} {PLANTS[m.plant].name.toLowerCase()}</span>
              <span className="mother-state">{STATE_TEXT[state]}</span>
              <span className="switch" role="group" aria-label={`${m.name}: drink or rest`}>
                <button className={m.resting ? '' : 'selected'} data-action="wake-mother" data-mother={i} aria-pressed={!m.resting}
                  data-tip="Drinks from the well when there's a seat" onClick={() => m.resting && wake(i)}>💧</button>
                <button className={m.resting ? 'selected' : ''} data-action="rest-mother" data-mother={i} aria-pressed={!!m.resting}
                  data-tip="Rests: no water, no seat, her gift waits" onClick={() => !m.resting && actions.restMother(i)}>🌙</button>
              </span>
              <GiftChip gift={gift} label={giftLabel(oddsPercent(giftOdds(m)))} paused={state !== 'drinking'} onCollect={() => actions.collectMotherGift(i)}
                data={{ 'data-action': 'collect-mother-gift', 'data-mother': i }} />
              {gift.kind === 'ripening' && (
                <span className="muted">{state === 'drinking' ? `in ${formatDuration(gift.remainingMs)}` : `paused · ${formatDuration(gift.remainingMs)} left`}</span>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
