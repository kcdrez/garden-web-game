import type { GameState } from '../../game/state';
import { waterAt, wellBatch } from '../../game/well';
import { nextBatchText, waterCallout } from './labels';
import type { CalloutInfo } from '../callout/useCallout';
import { WaterLine } from './WaterLine';

type WaterItemProps = {
  s: GameState; now: number; splashing: boolean; pulse: number | null;
  onTap(target: Element, info: CalloutInfo): void;
  /** The callout's `Well ›` shortcut (#51). */
  onGoWell(): void;
};

/** 💧 `78 / 160`, the next batch under it, and the fill line toward that batch (R2 #5). */
export function WaterItem({ s, now, splashing, pulse, onTap, onGoWell }: WaterItemProps) {
  const w = waterAt(s, now);
  const batch = wellBatch(s);
  const amount = Math.floor(w.amount);
  const progress = w.nextInMs === null ? 1 : 1 - w.nextInMs / batch.everyMs;
  const dueAt = w.nextInMs === null ? null : now + w.nextInMs;
  const cls = `res water${splashing ? ' splash' : ''}${pulse ? ' pulse' : ''}`;
  const callout = () => waterCallout(amount, w.capacity, w.nextInMs, batch.amount, onGoWell);
  return (
    <button key={pulse ?? 'rest'} className={cls} data-action="currency" data-currency="water"
      aria-label={`Water: ${amount} of ${w.capacity}`} onClick={(e) => onTap(e.currentTarget, callout())}>
      <span className="res-icon" aria-hidden="true">💧</span>
      <span className="res-num">{amount}<span className="res-of"> / {w.capacity}</span></span>
      <small className="res-word">
        {nextBatchText(w.nextInMs, batch.amount)}
        <WaterLine progress={progress} dueAt={dueAt} />
      </small>
    </button>
  );
}
