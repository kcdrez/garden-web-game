import { CHAPTERS, RESEARCH, type ChapterId } from '../../game/content';
import type { ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { Row } from '../common/Row';
import { canStudy, chapterDoneText, chapterProgress, missingLevels, nextLevelText, researchCost } from './labels';
import { MissingLevels } from './MissingLevels';

type ChapterRowProps = { s: GameState; chapter: ChapterId; research: ResearchView; actions: Actions; glow: boolean };

/** One Almanac chapter: its level, and the next level's unlock, cost and time (or that it's done). `glow`: a link pointed here. */
export function ChapterRow({ s, chapter, research, actions, glow }: ChapterRowProps) {
  const { level, learned, next } = chapterProgress(s, chapter);
  const { name, emoji } = CHAPTERS[chapter];
  const title = <>{emoji} {name} <span className="muted">Lv {level}</span></>;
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
        <span className="muted">{status === 'locked' && <MissingLevels ids={missingLevels(s, def)} actions={actions} />}{nextLevelText(def)}</span>
      </span>
      {status === 'researching' ? (
        <span className="muted">studying…</span>
      ) : (
        <button data-action="research" data-research={next} disabled={!canStudy(s, def, status, !!research.current)}
          onClick={() => actions.research(next)}>
          {researchCost(def)}
        </button>
      )}
    </Row>
  );
}
