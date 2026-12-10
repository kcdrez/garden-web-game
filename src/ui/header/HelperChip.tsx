import type { ComponentProps, ReactNode } from 'react';
import type { ResearchId } from '../../game/content';
import { LevelText } from '../common/LevelText';
import { ProgressLine } from '../common/ProgressLine';

/**
 * A helper chip's words: a title and subline (760px+), the phone tag's one word or time, and the spoken sentence. `level`:
 * the title ends with the Almanac level being studied, drawn with its chapter mark (phase-4 spec §2).
 */
export type HelperWords = { title: string; level?: ResearchId; sub: string; short: string; label: string };

type HelperChipProps = ComponentProps<'button'> & {
  /** Which helper (a CSS hook for its own motion): the builder (#44) or the researcher (#67). */
  who: 'builder' | 'researcher';
  words: HelperWords;
  /** Progress of the job (0–1), or null while free. */
  progress: number | null;
  sprite: ReactNode;
};

/**
 * One helper in the top bar, in the shared frame (style guide §4): free = dashed and still, busy = solid with a
 * progress line. 760px+ shows the title and subline; phones show the hanging tag's word or time (CSS picks).
 * Extra props (a popover trigger's, and its ref) pass through to the button.
 */
export function HelperChip({ who, words, progress, sprite, ...button }: HelperChipProps) {
  const busy = progress !== null;
  return (
    <button {...button} className={`helper-chip ${who} ${busy ? 'busy' : 'free'}`} data-action={who} aria-label={words.label}>
      {sprite}
      <span className="helper-words"><b><LevelText text={words.title} level={words.level} /></b><small>{words.sub}</small></span>
      <span className="helper-short">{words.short}</span>
      {busy && <span className="helper-line" aria-hidden="true"><ProgressLine progress={progress} /></span>}
    </button>
  );
}
