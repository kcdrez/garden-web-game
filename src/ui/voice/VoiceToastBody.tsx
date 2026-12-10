import * as RadixToast from '@radix-ui/react-toast';
import type { ToastVoice } from '../useToast';
import { IconText } from '../common/IconText';

/**
 * The voice toast's body (D50, putting down roots): their face in a rose circle, their line, and
 * the plain words under it. Screen readers hear one sentence: "Pip says: … Pip put down roots in the meadow."
 */
export const VoiceToastBody = ({ text, voice }: { text: string; voice: ToastVoice }) => (
  <>
    <span className="voice-toast-face" aria-hidden="true">{voice.face}</span>
    <RadixToast.Description className="voice-toast-text">
      <span className="voice-toast-line" aria-hidden="true">{voice.line}</span>
      <span className="voice-toast-plain" aria-hidden="true"><IconText text={text} /></span>
      <span className="sr-only">{voice.said}</span>
    </RadixToast.Description>
  </>
);
