import type { Actions } from '../actions/types';

/** Dig the plant up (danger): frees the plot; the subline says what comes back. */
export const DigUpButton = ({ index, actions, sub }: { index: number; actions: Actions; sub: string }) => (
  <button className="danger wide" data-action="remove" data-plot={index} onClick={() => actions.removePlant(index)}>
    Dig up<small>{sub}</small>
  </button>
);
