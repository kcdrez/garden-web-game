import type { VoiceLineId } from '../../game/content';

type VoiceBubbleProps = { line: VoiceLineId | 'tells'; text: string; said: string; arrive: boolean };

/**
 * One line in their voice (D50): the rose-edged bubble with the line in quotes (decoration for
 * screen readers, which hear `said`). `arrive`: it's new, so it rises in with a halo.
 */
export const VoiceBubble = ({ line, text, said, arrive }: VoiceBubbleProps) => (
  <p className={`voice${arrive ? ' arrive' : ''}`} data-line={line}>
    <span aria-hidden="true">{text}</span>
    <span className="sr-only">{said}</span>
  </p>
);
