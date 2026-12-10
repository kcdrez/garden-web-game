import { NOTES_LEVELS } from '../../game/research';
import type { Actions } from '../actions/types';
import { GoLink } from '../common/GoLink';

/** `[(🌱) Soil 1] or [(💧) Water 1]`: the levels that open keeping, each a link to the Almanac with its chapter mark (j1). */
export const KeepLevelLinks = ({ actions }: { actions: Pick<Actions, 'goTo'> }) => (
  <>
    {NOTES_LEVELS.map((id, i) => (
      <span key={id}>{i > 0 && ' or '}<GoLink target={{ to: 'research', id }} actions={actions} /></span>
    ))}
  </>
);
