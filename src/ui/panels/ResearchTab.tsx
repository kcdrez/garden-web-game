import { CHAPTER_IDS, RESEARCH, researchName } from '../../game/content';
import { researchStatus } from '../../game/research';
import { Bar } from '../common/Bar';
import { Row } from '../common/Row';
import { formatDuration } from '../format';
import type { ViewProps } from '../viewProps';
import { ChapterRow } from './ChapterRow';

/**
 * The Almanac (research v2): one row per chapter with its level and the next level's unlock, cost
 * and time. The choice is which chapter to raise next; one at a time.
 */
export function ResearchTab({ s, now, actions }: ViewProps) {
  const research = researchStatus(s, now);
  const cur = research.current;
  return (
    <>
      {cur && (
        <Row>
          <span className="stack">Studying {researchName(cur.id)}: {RESEARCH[cur.id].unlocks}
            <Bar progress={cur.progress} cls="wide" /><span className="muted">📖 {formatDuration(cur.remainingMs)}</span>
          </span>
        </Row>
      )}
      {CHAPTER_IDS.map((ch) => <ChapterRow key={ch} s={s} chapter={ch} research={research} actions={actions} />)}
    </>
  );
}
