import { RESEARCH, type ResearchId } from '../../game/content';
import type { ResearchItemStatus, ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { IconText } from '../common/IconText';
import { studyBlocked, studyButtonWords } from './studyLabels';

type StudyButtonProps = { s: GameState; id: ResearchId; status: ResearchItemStatus; current: ResearchView['current']; actions: Actions };

/**
 * A level's study button (spec §4): the price with a minus over the time, or over `Need 3 more 📖` (D58). Blocked, a
 * tap nudges (D144 item 1); screen readers hear one sentence.
 */
export function StudyButton({ s, id, status, current, actions }: StudyButtonProps) {
  const def = RESEARCH[id];
  const words = studyButtonWords(s, def, status, current !== null);
  return (
    <BlockedButton className="study" data-action="research" data-research={id} blocked={studyBlocked(s, def, status, current, actions.showResearch)}
      onBlocked={actions.blockedTap} onClick={() => actions.research(id)}>
      <span className="study-price" aria-hidden="true"><IconText text={words.price} /></span>
      <small aria-hidden="true"><IconText text={words.sub} /></small>
      <span className="sr-only">{words.spoken}</span>
    </BlockedButton>
  );
}
