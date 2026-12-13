import { givenText, pickMeText, promiseText } from '../../game/elderVoice';
import type { GameState } from '../../game/state';
import { quoted, saysText } from '../voice/labels';
import { VoiceBubble } from '../voice/VoiceBubble';
import type { ElderMoment } from './elderMoment';
import { currentVisit } from './visit';

/** What elder `index` says in that moment (D301): "pick me", their bundle's promise, else their line as an old friend. */
function elderText(s: GameState, index: number, moment: ElderMoment, now: number): string {
  const m = s.mothers![index];
  const visit = currentVisit();
  if (moment === 'offered') return pickMeText(m.name, m.personality, visit);
  return moment === 'waiting' ? promiseText(m.name, m.personality, visit) : givenText(s, index, visit, now);
}

/** An elder's line in their details, for where they are with the gardener. */
export function ElderLine({ s, index, moment, now }: { s: GameState; index: number; moment: ElderMoment; now: number }) {
  const text = elderText(s, index, moment, now);
  return (
    <div className="voice-lines" role="status" data-role="voice">
      <VoiceBubble line="intro" arrive={false} text={quoted(text)} said={saysText(s.mothers![index].name, text)} />
    </div>
  );
}
