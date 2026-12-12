import type { PersonalityId } from '../../game/content';
import { spokenText, voiceBubbles, voiceText, type VoiceEvent } from '../../game/voice';
import { quoted, saysText } from './labels';
import { useBeats } from './useBeats';
import { VOICE_LINES } from '../../mode';
import { lineKey } from './useFreshLine';
import { VoiceBubble } from './VoiceBubble';

type VoiceLineProps = { name: string; personality: PersonalityId; event: VoiceEvent; fresh: boolean; tell?: string | null; order?: number };

/**
 * A kept plant's voice at the top of their details (D50): their latest line. The `role="status"`
 * region stays mounted, so a new line is read once when it's added; a line already heard is
 * mounted in place and isn't re-read.
 */
export const VoiceLine = (props: VoiceLineProps) => (
  <div className="voice-lines" role="status" data-role="voice">
    <VoiceBeats key={lineKey(props.event)} {...props} />
  </div>
);

/** This line's bubbles: two beats at the first meeting (beat 2 a beat later), otherwise one. */
function VoiceBeats({ name, personality, event, fresh, tell, order }: VoiceLineProps) {
  const lines = voiceBubbles(event.moment, fresh);
  const shown = useBeats(lines.length, fresh);
  const bubbles = lines.slice(0, shown).map((line) => (
    <VoiceBubble key={line} line={line} arrive={fresh} text={quoted(voiceText(line, personality, name, VOICE_LINES, order))}
      said={saysText(name, spokenText(line, personality, name, VOICE_LINES, order))} />
  ));
  if (event.tells && tell) bubbles.push(<VoiceBubble key="tells" line="tells" arrive={fresh} text={quoted(tell)} said={saysText(name, tell)} />);
  return bubbles;
}
