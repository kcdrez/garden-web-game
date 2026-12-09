import type { Actions } from '../actions/types';

/** The plot's ✕: dig the plant up. */
export const DigUpButton = ({ index, actions }: { index: number; actions: Actions }) => (
  <button className="dig-up" data-action="remove" data-plot={index} title="Dig up" onClick={() => actions.removePlant(index)}>✕</button>
);
