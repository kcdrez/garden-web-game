import type { Clearing } from '../../game/pairing';
import type { GameState } from '../../game/state';
import { formatDuration } from '../format';
import { closedSeedLabel, parentNames } from './labels';

type ClosedSeedProps = { s: GameState; pairing: Extract<Clearing, { stage: 'pairing' }>; now: number };

/** A pair's closed seed in the clearing, with the time until it opens. Nothing to do: it's only to watch. */
export function ClosedSeed({ s, pairing, now }: ClosedSeedProps) {
  const left = Math.max(0, pairing.startedAt + pairing.ms - now);
  const [a, b] = parentNames(s, pairing.seedling.parents);
  return (
    <span className="clearing-seed" role="img" aria-label={closedSeedLabel(a, b, left)}>
      <span className="seed-shape" aria-hidden="true" />
      <span className="clearing-time" aria-hidden="true">{formatDuration(left)}</span>
    </span>
  );
}
