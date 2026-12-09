import type { Actions } from '../actions/types';

/** 🎓 Graduate: shown once she says she's ready; you pick when. */
export const GraduateButton = ({ actions, index }: { actions: Actions; index: number }) => (
  <button data-action="graduate" data-plot={index} data-tip="She leaves this plot for the mother garden and keeps giving gifts there"
    onClick={() => actions.graduate(index)}>
    🎓 Graduate
  </button>
);
