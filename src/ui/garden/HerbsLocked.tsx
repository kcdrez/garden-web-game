import type { Actions } from '../actions/types';
import { ResearchLink } from '../common/ResearchLink';

/** Herbs before Herb lore: what opens them, the requirement as a link to the Almanac (R2 #16). */
export const HerbsLocked = ({ actions }: { actions: Actions }) => (
  <p className="seed-info">
    🔒 Study <ResearchLink id="herbs1" actions={actions} /> in the Almanac for herb pots: herbs on plot corners that help the plots around them.
  </p>
);
