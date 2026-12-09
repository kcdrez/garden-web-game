import type { Actions } from '../actions/types';

/** 🎓 Graduate (rose): shown once she says she's ready; you pick when. `sub` says where she goes. */
export const GraduateButton = ({ actions, index, sub }: { actions: Actions; index: number; sub: string }) => (
  <button className="primary friend wide" data-action="graduate" data-plot={index} onClick={() => actions.graduate(index)}>
    🌳 Put down roots<small>{sub}</small>
  </button>
);
