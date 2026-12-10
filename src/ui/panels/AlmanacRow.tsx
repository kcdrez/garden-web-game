import { RESEARCH } from '../../game/content';
import type { ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { Row } from '../common/Row';
import { missingLevels, type LineView } from './labels';
import { MissingLevels } from './MissingLevels';
import { StudyButton } from './StudyButton';
import { IconText } from '../common/IconText';
import { Bar } from '../common/Bar';
import { formatDuration } from '../format';

type AlmanacRowProps = { s: GameState; view: LineView; research: ResearchView; actions: Actions; glow: boolean };

/**
 * One Almanac row, a chapter or a 🐝 Bees knob (D131): its level, and the next level's line, cost and time (or that
 * it's done). `glow`: a link pointed at its chapter.
 */
export function AlmanacRow({ s, view, research, actions, glow }: AlmanacRowProps) {
  const title = <RowTitle view={view} />;
  const glowCls = glow ? ' glow' : '';
  const knobCls = view.knob ? ' knob' : '';
  if (!view.next) {
    return (
      <Row cls={`${knobCls}${glowCls}`.trim()} tip={view.learned || undefined}>
        <span className="stack">{title}<span className="muted">{view.doneText}</span></span>
      </Row>
    );
  }
  const status = research.items.find((i) => i.id === view.next)!.status;
  const missing = status === 'locked' ? missingLevels(s, RESEARCH[view.next]) : [];
  return (
    <Row cls={`${status === 'locked' ? 'locked' : ''}${knobCls}${glowCls}`.trim()} tip={view.learned || undefined}>
      <span className="stack">{title}
        <span className="muted">{missing.length > 0 && <MissingLevels ids={missing} actions={actions} />}<IconText text={view.nextText} /></span>
        {status === 'researching' && research.current && <StudyingLine current={research.current} />}
      </span>
      {status === 'researching'
        ? <span className="muted">Studying</span>
        : <StudyButton s={s} id={view.next} status={status} studying={!!research.current} actions={actions} />}
    </Row>
  );
}

/** `<icon> Soil` `Lv 2`; a knob row has no icon of its own, its group heading carries 🐝 (spot-check M3). */
const RowTitle = ({ view }: { view: LineView }) => (
  <><span>{!view.knob && <><span className="ic">{view.emoji}</span> </>}{view.name}</span> <span className="muted">Lv {view.level}</span></>
);

/** Under the studied row's text (#67): its progress bar and time left. */
const StudyingLine = ({ current }: { current: NonNullable<ResearchView['current']> }) => (
  <><Bar progress={current.progress} cls="wide" /><span className="muted num">📖 {formatDuration(current.remainingMs)}</span></>
);
