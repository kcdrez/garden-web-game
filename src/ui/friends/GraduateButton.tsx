import type { Actions } from '../actions/types';

/** 🌳 Put down roots (rose): shown once they're ready; you pick when. `sub` says where they go. */
export const GraduateButton = ({ actions, index, sub }: { actions: Actions; index: number; sub: string }) => (
  <button className="primary friend wide" data-action="graduate" data-plot={index} onClick={() => actions.graduate(index)}>
    <span><span className="ic">🌳</span> Put down roots</span><small>{sub}</small>
  </button>
);
