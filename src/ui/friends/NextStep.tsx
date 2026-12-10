import type { GameState } from '../../game/state';
import { wellMothers } from '../../game/wellMothers';
import type { Actions } from '../actions/types';
import { LinkedLine } from '../common/LinkedLine';
import { DetailsBox } from '../details/DetailsBox';
import { GraduateButton } from './GraduateButton';
import { graduateSubline, nextStepText } from './labels';

/** A ready friend's next step: what moving to the Meadow means, and 🌳 Move to the Meadow. */
export function NextStep({ s, now, actions, index }: { s: GameState; now: number; actions: Actions; index: number }) {
  return (
    <DetailsBox title="Next step" role="next-step">
      <span><LinkedLine text={nextStepText(s.plots[index]?.friend?.name ?? '')} actions={actions} /></span>
      <GraduateButton actions={actions} index={index} sub={graduateSubline(s.mothers?.length ? wellMothers(s, now) : null)} />
    </DetailsBox>
  );
}
