import type { MotherState } from '../../game/drinking';
import type { Mother } from '../../game/mothers';
import { motherOrder, motherVoice } from '../../game/voice';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { useLinger } from '../common/useLinger';
import { useFreshLine } from '../voice/useFreshLine';
import { VoiceLine } from '../voice/VoiceLine';

/** How long a friend's line stays over their spot after their card closes (D285: about 5 s, then it fades). */
export const BUBBLE_LINGER_MS = 5000;

type SpotVoiceProps = { s: GameState; actions: Actions; index: number; state: MotherState; selected: boolean };

/**
 * A friend's line in a speech bubble above their spot (D285): there while they're selected, then fading out after
 * BUBBLE_LINGER_MS. Voice only; the card keeps the rest. An elder's line stays on their card.
 */
export function SpotVoice({ s, actions, index, state, selected }: SpotVoiceProps) {
  const { shown, lingering } = useLinger(selected, BUBBLE_LINGER_MS);
  const m = s.mothers?.[index];
  if (!shown || !m || m.elder) return null;
  return <SpotBubble s={s} m={m} index={index} state={state} actions={actions} lingering={lingering} />;
}

type SpotBubbleProps = { s: GameState; m: Mother; index: number; state: MotherState; actions: Actions; lingering: boolean };

function SpotBubble({ s, m, index, state, actions, lingering }: SpotBubbleProps) {
  const voice = motherVoice(m, state);
  const fresh = useFreshLine(voice, m.heard, (at) => actions.hearMother(index, at));
  return (
    <div className={`spot-bubble${lingering ? ' linger' : ''}`} style={lingering ? { animationDuration: `${BUBBLE_LINGER_MS}ms` } : undefined}>
      <VoiceLine name={m.name} personality={m.personality} event={voice} fresh={fresh} order={motherOrder(s, index)} />
    </div>
  );
}
