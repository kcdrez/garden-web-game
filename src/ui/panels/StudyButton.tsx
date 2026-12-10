import { RESEARCH, type ResearchId } from '../../game/content';
import type { ResearchItemStatus } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { canStudy, researchCost, studyShortWords } from './labels';
import { IconText } from '../common/IconText';

type StudyButtonProps = { s: GameState; id: ResearchId; status: ResearchItemStatus; studying: boolean; actions: Actions };

/** A level's study button: its price, and on an open level you can't afford, why (D58: `Need 12 more 🍯`). */
export function StudyButton({ s, id, status, studying, actions }: StudyButtonProps) {
  const def = RESEARCH[id];
  const short = status === 'available' ? studyShortWords(s, def) : null;
  return (
    <button className="study" data-action="research" data-research={id} disabled={!canStudy(s, def, status, studying)} onClick={() => actions.research(id)}>
      <IconText text={researchCost(def)} />
      {short && <small aria-hidden="true"><IconText text={short.sub} /></small>}
      {short && <span className="sr-only">, {short.spoken}</span>}
    </button>
  );
}
