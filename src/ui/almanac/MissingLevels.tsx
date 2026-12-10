import { Fragment } from 'react';
import type { ResearchId } from '../../game/content';
import type { Actions } from '../actions/types';
import { ResearchLink } from '../common/ResearchLink';

/** `🔒 Needs 🌱 Soil 2 + 💧 Water 2`, a locked book's goal line (D140): each level a link that opens and glows its chapter (R2 #16). */
export const MissingLevels = ({ ids, actions }: { ids: ResearchId[]; actions: Actions }) => (
  <>
    <span className="ic">🔒</span> Needs {ids.map((id, i) => <Fragment key={id}>{i > 0 && ' + '}<ResearchLink id={id} actions={actions} /></Fragment>)}
  </>
);
