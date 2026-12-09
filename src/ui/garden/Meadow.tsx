import { researchName } from '../../game/content';
import type { Actions } from '../actions/types';
import { meadowArea } from './labels';

/**
 * The land 🌱 Soil 2 opens: one fenced meadow with one sign over its columns (R2, instead of a sign
 * on every tile). A tap says which level opens it, with a shortcut to the Almanac.
 */
export const Meadow = ({ actions }: { actions: Actions }) => (
  <button className="meadow" style={meadowArea()} data-action="locked-land" aria-label={`Locked: opens with ${researchName('soil2')}`}
    onClick={(e) => actions.explainResearch('soil2', e.currentTarget)}>
    <span className="meadow-icon" aria-hidden="true">🔒</span>
    <span className="tag dash" aria-hidden="true">{researchName('soil2')}</span>
  </button>
);
