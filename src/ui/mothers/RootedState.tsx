import type { MotherState } from '../../game/drinking';
import { StateMark } from './StateMark';
import { STATE_WORD } from './stateWords';

/** After their kind in their details: ` · 🌳 Rooted · ☀️ Awake`, or a sleep word with its disc (` · 🌳 Rooted · (🌙) Resting`); 🌳 like 🌱 Young / 🌿 Grown (D127). */
export const RootedState = ({ state }: { state: MotherState }) => (
  <> · 🌳 Rooted · <span className="nowrap"><StateMark state={state} size="inline" />{STATE_WORD[state]}</span></>
);
