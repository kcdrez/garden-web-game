import { RESEARCH, researchTitle, type ResearchId } from '../../game/content';
import type { Actions } from '../actions/types';
import { LinkWords } from './LinkWords';

/** A requirement (`(🌿) Herbs 1`, with its chapter mark) as a link to the Almanac; its chapter glows once there (R2 #16). */
export const ResearchLink = ({ id, actions }: { id: ResearchId; actions: Actions }) => (
  <button className="req-link go-link" data-action="research-link" data-research={id} onClick={() => actions.showResearch(id)}>
    <LinkWords text={researchTitle(id)} mark={RESEARCH[id].chapter} />
  </button>
);
