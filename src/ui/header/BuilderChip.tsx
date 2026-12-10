import type { GameState } from '../../game/state';
import { builderJob, builderTarget, type BuilderTarget } from '../common/builder';
import { ProgressLine } from '../common/ProgressLine';
import { builderWords } from './builderLabels';

type BuilderChipProps = { s: GameState; now: number; onOpen(target: BuilderTarget): void };

/**
 * The one builder in the top bar (#44): asleep when free, hammering when busy. 760px+ shows a
 * title and subline; phones show the hanging tag's one word or time (CSS picks).
 */
export function BuilderChip({ s, now, onOpen }: BuilderChipProps) {
  const job = builderJob(s, now);
  const words = builderWords(job);
  const busy = job.kind !== 'free';
  return (
    <button className={`builder ${busy ? 'busy' : 'free'}`} data-action="builder" aria-label={words.label}
      onClick={() => onOpen(builderTarget(s, now))}>
      <BuilderSprite busy={busy} />
      <span className="builder-words"><b>{words.title}</b><small>{words.sub}</small></span>
      <span className="builder-short">{words.short}</span>
      {busy && <span className="builder-line" aria-hidden="true"><ProgressLine progress={job.progress} /></span>}
    </button>
  );
}

/** 👷 (placeholder until a sprite) with 💤 when free or 🔨 when busy; the 🔨 taps each time it mounts (CSS). */
const BuilderSprite = ({ busy }: { busy: boolean }) => (
  <span className="builder-who" aria-hidden="true">
    <span className="builder-body">👷</span>
    {busy ? <span key="tool" className="builder-badge tool">🔨</span> : <span key="zz" className="builder-badge zz">💤</span>}
  </span>
);
