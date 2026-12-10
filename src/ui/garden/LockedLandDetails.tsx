import type { ResearchId } from '../../game/content';
import { researchStatus } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { Bar } from '../common/Bar';
import { LockLine } from '../common/LockLine';
import { ResearchLink } from '../common/ResearchLink';
import { DetailsHead } from '../details/DetailsHead';
import { formatDuration } from '../format';
import { lockedLandSub } from './labels';

type LockedLandDetailsProps = { s: GameState; now: number; actions: Actions; research: ResearchId };

/**
 * The fenced land's details (D41, #66): what opens it (a link to the level in the Almanac), its study
 * time while it's being studied, and that its plots are still cleared one by one. Nothing to do here.
 */
export function LockedLandDetails({ s, now, actions, research }: LockedLandDetailsProps) {
  return (
    <>
      <DetailsHead title="More land" sub={lockedLandSub()} face="🔒" />
      <div className="details-body">
        <LockLine>Opens with <ResearchLink id={research} actions={actions} />.</LockLine>
        <Studying s={s} now={now} research={research} />
        <p className="place-about muted land-note">Each plot is cleared like the <span className="ic">🪨</span> rocky ones.</p>
      </div>
    </>
  );
}

/** While the level is being studied: `📖 Studying · 12m 30s` and its bar; nothing otherwise. */
function Studying({ s, now, research }: { s: GameState; now: number; research: ResearchId }) {
  const current = researchStatus(s, now).current;
  if (current?.id !== research) return null;
  return (
    <div className="land-study">
      <span className="muted num">📖 Studying · {formatDuration(current.remainingMs)}</span>
      <Bar progress={current.progress} cls="wide" />
    </div>
  );
}
