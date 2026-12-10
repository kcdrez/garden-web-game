import { PLANTS } from '../../game/content';
import { pouchOf, seedTake } from '../../game/lineSeeds';
import type { Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { BlockedButton } from '../common/BlockedButton';
import { PouchLine } from './PouchLine';
import { lineSeedsButtonText } from './labels';
import { IconText } from '../common/IconText';

type LineSeedsButtonProps = { s: GameState; m: Mother; index: number; now: number; actions: Actions };

/**
 * Under Collect on a mother's ripe gift: take seeds of her line instead (step 6), with the rest of
 * the gift when they don't all fit (D79). Her next gift starts either way. With her pouch full it
 * stays, blocked, saying why.
 */
export function LineSeedsButton({ s, m, index, now, actions }: LineSeedsButtonProps) {
  const take = seedTake(s, m, now);
  if (!take) return null;
  return (
    <BlockedButton className="sub wide" data-action="take-line-seeds" data-mother={index} blocked={take.seeds === 0 ? {} : null}
      onBlocked={actions.blockedTap} onClick={() => actions.takeLineSeeds(index)}>
      <IconText text={lineSeedsButtonText(PLANTS[m.plant].emoji, take)} />
      <PouchLine name={m.name} inPouch={pouchOf(m)} adding={take.seeds} />
    </BlockedButton>
  );
}
