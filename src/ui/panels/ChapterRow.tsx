import { CHAPTERS, RESEARCH, type ChapterId } from '../../game/content';
import type { ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { Row } from '../common/Row';
import { chapterDoneText, chapterProgress, missingLevels, nextLevelText } from './labels';
import { MissingLevels } from './MissingLevels';
import { StudyButton } from './StudyButton';
import { IconText } from '../common/IconText';
import { Bar } from '../common/Bar';
import { formatDuration } from '../format';

type ChapterRowProps = { s: GameState; chapter: ChapterId; research: ResearchView; actions: Actions; glow: boolean };

/** One Almanac chapter: its level, and the next level's unlock, cost and time (or that it's done). `glow`: a link pointed here. */
export function ChapterRow({ s, chapter, research, actions, glow }: ChapterRowProps) {
  const { level, learned, next } = chapterProgress(s, chapter);
  const { name, emoji } = CHAPTERS[chapter];
  const title = <><span><span className="ic">{emoji}</span> {name}</span> <span className="muted">Lv {level}</span></>;
  const glowCls = glow ? ' glow' : '';
  if (!next) {
    return (
      <Row cls={glowCls.trim()} tip={learned}>
        <span className="stack">{title}<span className="muted">{chapterDoneText(chapter)}</span></span>
      </Row>
    );
  }
  const def = RESEARCH[next];
  const status = research.items.find((i) => i.id === next)!.status;
  return (
    <Row cls={`${status === 'locked' ? 'locked' : ''}${glowCls}`.trim()} tip={learned || undefined}>
      <span className="stack">{title}
        <span className="muted">{status === 'locked' && <MissingLevels ids={missingLevels(s, def)} actions={actions} />}<IconText text={nextLevelText(def)} /></span>
        {status === 'researching' && research.current && <StudyingLine current={research.current} />}
      </span>
      {status === 'researching'
        ? <span className="muted">Studying</span>
        : <StudyButton s={s} id={next} status={status} studying={!!research.current} actions={actions} />}
    </Row>
  );
}

/** Under the studied chapter's text (#67): its progress bar and time left. */
const StudyingLine = ({ current }: { current: NonNullable<ResearchView['current']> }) => (
  <><Bar progress={current.progress} cls="wide" /><span className="muted num">📖 {formatDuration(current.remainingMs)}</span></>
);
