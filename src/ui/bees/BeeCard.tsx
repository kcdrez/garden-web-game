import { beeFolk } from '../../game/beeKnack';
import type { BeeStatus } from '../../game/beeStatus';
import type { GameState } from '../../game/state';
import { NURSERY } from '../../mode';
import { DetailsHead } from '../details/DetailsHead';
import type { Actions } from '../actions/types';
import { BeeErrand } from './BeeErrand';
import { BeeKnack } from '../pairing/BeeKnack';
import { doingWords, knackWords, moodLine, saysLine, stateWord, timeLeftWords } from './beeWords';

type BeeCardProps = { s: GameState; now: number; bee: number; status: BeeStatus; actions: Actions };

/** The plants a flying bee goes between, by name (first-picked first), or null when it isn't flying. */
const flyingNames = (s: GameState, status: BeeStatus): [string, string] | null =>
  status.kind === 'flying' ? [s.mothers?.[status.parents[0]]?.name ?? '', s.mothers?.[status.parents[1]]?.name ?? ''] : null;

/**
 * A bee's card, shaped like a plant's (bee batch 2): name and state, the knack in words with its bright and dim icons,
 * what it's doing, the time left (away or resting only), two lines in its own voice, and the treat errand (BeeErrand).
 */
export function BeeCard({ s, now, bee, status, actions }: BeeCardProps) {
  const folk = beeFolk(bee, NURSERY);
  if (!folk) return null;
  const time = timeLeftWords(status, now);
  return (
    <>
      <DetailsHead tone="friend" title={folk.name} face={status.kind === 'resting' ? '😴' : '🐝'} sub={stateWord(status)} />
      <div className="details-body">
        <div className="details-box" data-role="bee-card">
          <div className="details-row"><span>{knackWords(folk.knack)}</span><BeeKnack knack={folk.knack} /></div>
          <div className="details-row">
            <span>{doingWords(status, flyingNames(s, status))}</span>
            {time && <strong data-role="bee-time">{time}</strong>}
          </div>
        </div>
        <p className="details-note" data-role="bee-says">“{saysLine(folk)}”</p>
        <p className="details-note" data-role="bee-mood">“{moodLine(folk, status)}”</p>
        <BeeErrand s={s} now={now} bee={bee} status={status} actions={actions} />
      </div>
    </>
  );
}
