import type { ResearchView } from '../../game/research';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { Bar } from '../common/Bar';
import { IconText } from '../common/IconText';
import type { StudyRowView } from './bookLabels';
import type { ResultLine } from './resultLines';
import { StudyButton } from './StudyButton';
import { SeedBlock } from './SeedBlock';
import { AlsoKeep } from './AlsoKeep';
import { studyingStatus } from './studyLabels';

type StudyRowProps = { s: GameState; row: StudyRowView; research: ResearchView; actions: Actions };

/** Where a row's level stands; a knob at its max has none (`done`). */
const rowStatus = (row: StudyRowView, research: ResearchView) =>
  (row.id ? research.items.find((i) => i.id === row.id)!.status : 'done');

/**
 * One row inside an open book (spec §4): the level as its title, one result line (or the seeds it opens, j2), then the
 * study button. Studied, it's
 * tinted with a green edge and a bar, and the button's place says the time left; at a knob's max, `✓ All learned`.
 */
export function StudyRow({ s, row, research, actions }: StudyRowProps) {
  const status = rowStatus(row, research);
  const current = status === 'researching' ? research.current : null;
  return (
    <div className={`study-row${current ? ' studying' : ''}`} data-research={row.id ?? undefined}>
      <div className="study-text">
        <span className="study-title"><span className="study-name">{row.title}</span>{row.level !== null && <span className="lv">Lv {row.level}</span>}</span>
        {row.seeds?.length ? row.seeds.map((seed) => <SeedBlock key={seed.key} seed={seed} />) : <ResultText line={row.result} />}
        {row.alsoKeep && <AlsoKeep />}
        {current && <Bar progress={current.progress} cls="wide" />}
      </div>
      {status === 'done' && <span className="study-done">✓ All learned</span>}
      {current && <StudyStatus remainingMs={current.remainingMs} />}
      {row.id && status !== 'researching' && <StudyButton s={s} id={row.id} status={status} current={research.current} actions={actions} />}
    </div>
  );
}

/**
 * `Bees make honey quicker from every flower.` / `🌻 Sunflower: 1m → 48s`: what it means, if said, then the before →
 * after pair, which never splits; the new number stands out.
 */
const ResultText = ({ line }: { line: ResultLine }) => (
  <>
    {line.meaning && <span className="study-meaning">{line.meaning}</span>}
    {line.spoken && <span className="sr-only">{line.spoken}</span>}
    <ResultPair line={line} />
  </>
);

/**
 * The result line itself, clamped to 3 lines (the meaning above it is prose and wraps freely, like the seed lines).
 * Hidden from screen readers when the line has its own spoken words (J4).
 */
const ResultPair = ({ line }: { line: ResultLine }) => (
  <span className="study-result" aria-hidden={line.spoken ? true : undefined}>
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
