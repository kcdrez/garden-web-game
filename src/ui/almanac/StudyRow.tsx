import type { ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { Bar } from '../common/Bar';
import { IconText } from '../common/IconText';
import type { StudyRowView } from './bookLabels';
import type { ResultLine } from './resultLines';
import { StudyButton } from './StudyButton';
import { studyingStatus } from './studyLabels';

type StudyRowProps = { s: GameState; row: StudyRowView; research: ResearchView; actions: Actions };

/** Where a row's level stands; a knob at its max has none (`done`). */
const rowStatus = (row: StudyRowView, research: ResearchView) =>
  (row.id ? research.items.find((i) => i.id === row.id)!.status : 'done');

/**
 * One row inside an open book (spec §4): the level as its title, one result line, then the study button. Studied, it's
 * tinted with a green edge and a bar, and the button's place says the time left; at a knob's max, `✓ All learned`.
 */
export function StudyRow({ s, row, research, actions }: StudyRowProps) {
  const status = rowStatus(row, research);
  const current = status === 'researching' ? research.current : null;
  return (
    <div className={`study-row${current ? ' studying' : ''}`} data-research={row.id ?? undefined}>
      <div className="study-text">
        <span className="study-title"><span className="study-name">{row.title}</span>{row.level !== null && <span className="lv">Lv {row.level}</span>}</span>
        <ResultText line={row.result} />
        {current && <Bar progress={current.progress} cls="wide" />}
      </div>
      {status === 'done' && <span className="study-done">✓ All learned</span>}
      {current && <StudyStatus remainingMs={current.remainingMs} />}
      {row.id && status !== 'researching' && <StudyButton s={s} id={row.id} status={status} current={research.current} actions={actions} />}
    </div>
  );
}

/** `🌻 Sunflower in the Hive: 1m → 48s`: the before → after pair never splits, and the new number stands out. */
const ResultText = ({ line }: { line: ResultLine }) => (
  <span className="study-result">
    <IconText text={line.lead} />
    {line.pair && <span className="nums">{line.pair.from} → <b>{line.pair.to}</b>{line.pair.unit && <IconText text={line.pair.unit} />}</span>}
  </span>
);

/** The studied row's status in the button's footprint (not a button, not a live region: it ticks every second). */
function StudyStatus({ remainingMs }: { remainingMs: number }) {
  const words = studyingStatus(remainingMs);
  return (
    <span className="study-status">
      <span className="study-price num" aria-hidden="true"><IconText text={words.time} /></span>
      <small aria-hidden="true">Studying</small>
      <span className="sr-only">{words.spoken}</span>
    </span>
  );
}
