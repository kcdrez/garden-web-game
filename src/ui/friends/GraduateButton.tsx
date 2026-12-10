import type { Actions } from '../actions/types';

/** 🌳 Put down roots (rose): shown once they're ready; you pick when. `sub` says where they go. */
export const GraduateButton = ({ actions, index, sub }: { actions: Actions; index: number; sub: string }) => (
  <button className="primary friend wide" data-action="graduate" data-plot={index} onClick={() => actions.graduate(index)}>
    🌳 Put down roots<small>{sub}</small>
  </button>
);
