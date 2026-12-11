import type { Mother } from '../../game/mothers';
import { VOICE_LINES } from '../../mode';
import { quoted, saysText } from '../voice/labels';
import { VoiceBubble } from '../voice/VoiceBubble';
import { pickMeText } from './labels';

/** An elder's line in their details: "pick me" while their seed is on offer, else who they are (the Meadow's intro). */
export function ElderLine({ m, offered }: { m: Mother; offered: boolean }) {
  const text = offered ? pickMeText(m.personality) : VOICE_LINES.intro[m.personality];
  return (
    <div className="voice-lines" role="status" data-role="voice">
      <VoiceBubble line="intro" arrive={false} text={quoted(text)} said={saysText(m.name, text)} />
    </div>
  );
}
