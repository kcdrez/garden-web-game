import type { Mother } from '../../game/mothers';
import { VOICE_LINES } from '../../mode';
import { quoted, saysText } from '../voice/labels';
import { VoiceBubble } from '../voice/VoiceBubble';
import type { ElderMoment } from './elderMoment';
import { pickMeText, promiseText } from './labels';

/** What they say in that moment: "pick me", their bundle's promise, else who they are (the Meadow's intro). */
function elderText(m: Mother, moment: ElderMoment): string {
  if (moment === 'offered') return pickMeText(m.personality);
  return moment === 'waiting' ? promiseText(m.personality) : VOICE_LINES.intro[m.personality];
}

/** An elder's line in their details, for where they are with the gardener. */
export function ElderLine({ m, moment }: { m: Mother; moment: ElderMoment }) {
  const text = elderText(m, moment);
  return (
    <div className="voice-lines" role="status" data-role="voice">
      <VoiceBubble line="intro" arrive={false} text={quoted(text)} said={saysText(m.name, text)} />
    </div>
  );
}
