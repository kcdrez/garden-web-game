import type { Actions } from '../actions/types';

/** 🌳 Move to the Meadow (rose, D107): shown once they're ready; you pick when. `sub` says how many are awake there. */
export const GraduateButton = ({ actions, index, sub }: { actions: Actions; index: number; sub: string }) => (
  <button className="primary friend wide" data-action="graduate" data-plot={index} onClick={() => actions.graduate(index)}>
    <span><span className="ic">🌳</span> Move to the Meadow</span><small>{sub}</small>
  </button>
);
