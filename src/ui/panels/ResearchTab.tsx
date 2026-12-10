import { CHAPTER_IDS, RESEARCH, researchName } from '../../game/content';
import { researchStatus } from '../../game/research';
import { Bar } from '../common/Bar';
import { LinkedLine } from '../common/LinkedLine';
import { Row } from '../common/Row';
import { formatDuration } from '../format';
import type { ViewProps } from '../viewProps';
import { ChapterRow } from './ChapterRow';
import { honeyHint } from './labels';
import { useGlowScroll } from './useGlowScroll';

/**
 * The Almanac (research v2): one row per chapter with its level and the next level's unlock, cost
 * and time. The choice is which chapter to raise next; one at a time.
 */
export function ResearchTab({ s, now, ui, actions }: ViewProps) {
  const research = researchStatus(s, now);
  const cur = research.current;
  const glowAt = useGlowScroll(ui.glow?.n);
  const hint = honeyHint(s, research);
  return (
    <div ref={glowAt}>
      {hint && <p className="muted almanac-hint"><LinkedLine text={hint} actions={actions} /></p>}
      {cur && (
        <Row>
          <span className="stack">Studying {researchName(cur.id)}: {RESEARCH[cur.id].unlocks}
            <Bar progress={cur.progress} cls="wide" /><span className="muted">📖 {formatDuration(cur.remainingMs)}</span>
          </span>
        </Row>
      )}
      {CHAPTER_IDS.map((ch) => {
        const glow = ui.glow?.chapter === ch;
        // A new glow remounts the row, so its one-time animation plays again.
        return <ChapterRow key={glow ? `${ch}-${ui.glow!.n}` : ch} s={s} chapter={ch} research={research} actions={actions} glow={glow} />;
      })}
    </div>
  );
}
