import type { Actions } from '../actions/types';
import { NewMark } from '../common/NewMark';

/** 💛 Let it stay (rose): keep this ready plant as a friend; `fresh`: marked "New". */
export const LetItStayButton = ({ actions, index, fresh }: { actions: Actions; index: number; fresh: boolean }) => (
  <button className="primary friend wide icon-row" data-action="let-it-stay" data-plot={index} onClick={() => actions.letItStay(index)}>
    {fresh && <NewMark />}
    <span aria-hidden="true">💛</span>
    <span>Let it stay<small>Keep her as a friend: a name and gifts</small></span>
  </button>
);
