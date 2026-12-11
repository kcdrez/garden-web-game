import type { BPlusPace } from '../../game/content';
import { nextPairingMs, offersPair, pairBlock } from '../../game/pairing';
import { NURSERY } from '../../mode';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { LeadIcon } from '../common/LeadIcon';
import { pairSubline, POLLINATE_ICON, POLLINATE_WORD } from './labels';
import { SHOWS } from '../../mode';

type PairButtonProps = { s: GameState; index: number; now: number; pace: BPlusPace; onPair(): void; onBlocked: Actions['blockedTap'] };

/**
 * `🐝 Pollinate` in a rooted plant's details (test 2, D111): a plain sticker, 🐝 in the leading slot (D151 items 2, 3),
 * `Both skip a gift · 1m`. Blocked, the subline says why (D71, D144): `Wake Pip first` when they aren't awake (D147
 * item 3), `The clearing is busy` (`Every nursery spot is busy` with more than one). None while a bee is at them, or for a hybrid.
 */
export function PairButton({ s, index, now, pace, onPair, onBlocked }: PairButtonProps) {
  if (!offersPair(s, index)) return null;
  const block = pairBlock(s, index, now, NURSERY);
  const subline = block ?? pairSubline(nextPairingMs(s, now, pace, NURSERY), SHOWS.gifts);
  return (
    <BlockedButton className="sub wide lead pollinate" data-action="pair" data-mother={index} blocked={block === null ? null : {}} onBlocked={onBlocked}
      onClick={onPair}>
      <LeadIcon>{POLLINATE_ICON}</LeadIcon><span>{POLLINATE_WORD}</span><small>{subline}</small>
    </BlockedButton>
  );
}
