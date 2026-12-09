import type { GameState } from '../../game/state';
import { waterAt, wellBatch } from '../../game/well';
import { formatDuration } from '../format';

/** "Water: each crop needs some. +N in 5m" (or "The well is full."). */
function waterTip(nextInMs: number | null, amount: number): string {
  return `Water: each crop needs some. ${nextInMs === null ? 'The well is full.' : `+${amount} in ${formatDuration(nextInMs)}`}`;
}

/** 💧 water / capacity, with a thin bar for progress to the next batch (no text, so nothing jumps). */
export function WaterPill({ s, now, splashing }: { s: GameState; now: number; splashing: boolean }) {
  const w = waterAt(s, now);
  const batch = wellBatch(s);
  const progress = w.nextInMs === null ? 1 : 1 - w.nextInMs / batch.everyMs;
  return (
    <span className={`res water${splashing ? ' splash' : ''}`} data-tip={waterTip(w.nextInMs, batch.amount)}>
      💧 <span className="num">{Math.floor(w.amount)}/{w.capacity}</span>
      <span className="res-bar"><span style={{ width: `${(progress * 100).toFixed(1)}%` }} /></span>
    </span>
  );
}
