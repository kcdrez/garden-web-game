import type { Actions } from '../actions/types';
import { LeadIcon } from '../common/LeadIcon';

/** 🌳 Move to the Meadow (rose, D107): shown once they're ready; you pick when. 🌳 in the leading slot (D151 item 3); `sub` says how many are awake there. */
export const GraduateButton = ({ actions, index, sub }: { actions: Actions; index: number; sub: string }) => (
  <button className="primary friend wide lead" data-action="graduate" data-plot={index} onClick={() => actions.graduate(index)}>
    <LeadIcon>🌳</LeadIcon><span>Move to the Meadow</span><small>{sub}</small>
  </button>
);
