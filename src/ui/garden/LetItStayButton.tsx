import type { Actions } from '../actions/types';

/** 💛 Let it stay (rose): keep this ready plant as a friend. */
export const LetItStayButton = ({ actions, index }: { actions: Actions; index: number }) => (
  <button className="primary friend wide icon-row" data-action="let-it-stay" data-plot={index} onClick={() => actions.letItStay(index)}>
    <span aria-hidden="true">💛</span>
    <span>Let it stay<small>Keep her as a friend: a name and gifts</small></span>
  </button>
);
