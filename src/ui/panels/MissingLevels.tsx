import { Fragment } from 'react';
import type { ResearchId } from '../../game/content';
import type { Actions } from '../actions/types';
import { ResearchLink } from '../common/ResearchLink';

/** `🔒 Needs 🌱 Soil 3 + 💧 Water 2`, on its own line above `Next:`: each level a link that makes its chapter glow (R2 #16). */
export const MissingLevels = ({ ids, actions }: { ids: ResearchId[]; actions: Actions }) => (
  <span className="missing-levels">
    <span className="ic">🔒</span> Needs {ids.map((id, i) => <Fragment key={id}>{i > 0 && ' + '}<ResearchLink id={id} actions={actions} /></Fragment>)}
  </span>
);
