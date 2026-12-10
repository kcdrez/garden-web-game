import type { BPlusPace } from '../../game/content';
import { offersPair, pairBlock, pairingMs } from '../../game/pairing';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { IconText } from '../common/IconText';
import { pairSubline, POLLINATE_LABEL } from './labels';

type PairButtonProps = { s: GameState; index: number; now: number; pace: BPlusPace; onPair(): void; onBlocked: Actions['blockedTap'] };

/**
 * `🐝 Pollinate` in an awake rooted plant's details (test 2, D111), rose-edged, `Both skip a gift · 1m`. Blocked,
 * the subline saying why (D71): `The clearing is busy`, `No one awake to pollinate with`. None while a bee is at
 * them, or for a hybrid.
 */
export function PairButton({ s, index, now, pace, onPair, onBlocked }: PairButtonProps) {
  if (!offersPair(s, index)) return null;
  const block = pairBlock(s, index, now);
  return (
    <BlockedButton className="sub wide pollinate" data-action="pair" data-mother={index} blocked={block === null ? null : {}} onBlocked={onBlocked}
      onClick={onPair}>
      <IconText text={POLLINATE_LABEL} /><small>{block ?? pairSubline(pairingMs(pace))}</small>
    </BlockedButton>
  );
}
