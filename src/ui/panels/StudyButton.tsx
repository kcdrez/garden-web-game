import { RESEARCH, type ResearchId } from '../../game/content';
import type { ResearchItemStatus, ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { researchCost, studyBlocked, studyShortWords } from './labels';
import { BlockedButton } from '../common/BlockedButton';
import { IconText } from '../common/IconText';

type StudyButtonProps = { s: GameState; id: ResearchId; status: ResearchItemStatus; current: ResearchView['current']; actions: Actions };

/** A level's study button: its price, and on an open level you can't afford, why (D58: `Need 12 more 🍯`). Blocked, a tap nudges. */
export function StudyButton({ s, id, status, current, actions }: StudyButtonProps) {
  const def = RESEARCH[id];
  const short = status === 'available' ? studyShortWords(s, def) : null;
  return (
    <BlockedButton className="study" data-action="research" data-research={id} blocked={studyBlocked(s, def, status, current)}
      onBlocked={actions.blockedTap} onClick={() => actions.research(id)}>
      <IconText text={researchCost(def)} />
      {short && <small aria-hidden="true"><IconText text={short.sub} /></small>}
      {short && <span className="sr-only">, {short.spoken}</span>}
    </BlockedButton>
  );
}
