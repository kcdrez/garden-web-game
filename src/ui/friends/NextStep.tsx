import type { GameState } from '../../game/state';
import { wellMothers } from '../../game/wellMothers';
import type { Actions } from '../actions/types';
import { DetailsBox } from '../details/DetailsBox';
import { GraduateButton } from './GraduateButton';
import { graduateSubline, NEXT_STEP_TEXT } from './labels';

/** A ready friend's next step: what graduating means, and 🎓 Graduate. */
export function NextStep({ s, now, actions, index }: { s: GameState; now: number; actions: Actions; index: number }) {
  return (
    <DetailsBox title="Next step" role="next-step">
      <span>{NEXT_STEP_TEXT}</span>
      <GraduateButton actions={actions} index={index} sub={graduateSubline(s.mothers?.length ? wellMothers(s, now) : null)} />
    </DetailsBox>
  );
}
