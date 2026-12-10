import type { BPlusPace } from '../../game/content';
import { offersPair, pairBlock, pairingMs } from '../../game/pairing';
import type { GameState } from '../../game/state';
import { PAIR_LABEL, pairSubline } from './labels';

type PairButtonProps = { s: GameState; index: number; now: number; pace: BPlusPace; onPair(): void };

/**
 * `🌸 Pair` in a rooted plant's details (test 2): `Both skip a gift · 1m`. Disabled, saying why (D71), when the
 * clearing is busy, they're not awake, or no one is awake to pair with. None while they pair, or for a hybrid.
 */
export function PairButton({ s, index, now, pace, onPair }: PairButtonProps) {
  if (!offersPair(s, index)) return null;
  const block = pairBlock(s, index, now);
  return (
    <button className="sub wide" data-action="pair" data-mother={index} disabled={block !== null} onClick={onPair}>
      {PAIR_LABEL}<small>{block ?? pairSubline(pairingMs(pace))}</small>
    </button>
  );
}
