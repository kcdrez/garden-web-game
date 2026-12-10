import { CHAPTER_IDS } from '../../game/content';
import { researchStatus } from '../../game/research';
import { LinkedLine } from '../common/LinkedLine';
import type { ViewProps } from '../viewProps';
import { ChapterRow } from './ChapterRow';
import { honeyHint } from './labels';
import { useGlowScroll } from './useGlowScroll';

/**
 * The Almanac (research v2): one row per chapter with its level and the next level's unlock, cost
 * and time. The choice is which chapter to raise next; one at a time. What's being studied is on the
 * researcher chip (#67) and on its chapter's row.
 */
export function ResearchTab({ s, now, ui, actions }: ViewProps) {
  const research = researchStatus(s, now);
  const glowAt = useGlowScroll(ui.glow?.n);
  const hint = honeyHint(s, research);
  return (
    <div ref={glowAt}>
      {hint && <p className="muted almanac-hint"><LinkedLine text={hint} actions={actions} /></p>}
      {CHAPTER_IDS.map((ch) => {
        const glow = ui.glow?.chapter === ch;
        // A new glow remounts the row, so its one-time animation plays again.
        return <ChapterRow key={glow ? `${ch}-${ui.glow!.n}` : ch} s={s} chapter={ch} research={research} actions={actions} glow={glow} />;
      })}
    </div>
  );
}
