import { PLANTS } from '../../game/content';
import { pouchOf, seedTake } from '../../game/lineSeeds';
import type { Mother } from '../../game/mothers';
import type { GameState } from '../../game/state';
import { PouchLine } from './PouchLine';
import { lineSeedsButtonText } from './labels';
import { IconText } from '../common/IconText';

type LineSeedsButtonProps = { s: GameState; m: Mother; index: number; now: number; onTake(index: number): void };

/**
 * Under Collect on a mother's ripe gift: take seeds of her line instead (step 6), with the rest of
 * the gift when they don't all fit (D79). Her next gift starts either way. With her pouch full it
 * stays, disabled, saying why.
 */
export function LineSeedsButton({ s, m, index, now, onTake }: LineSeedsButtonProps) {
  const take = seedTake(s, m, now);
  if (!take) return null;
  return (
    <button className="sub wide" data-action="take-line-seeds" data-mother={index} disabled={take.seeds === 0} onClick={() => onTake(index)}>
      <IconText text={lineSeedsButtonText(PLANTS[m.plant].emoji, take)} />
      <PouchLine name={m.name} inPouch={pouchOf(m)} adding={take.seeds} />
    </button>
  );
}
