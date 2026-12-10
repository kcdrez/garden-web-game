import { PLANTS } from '../../game/content';
import { pouchOf, seedsFromTap } from '../../game/lineSeeds';
import type { Mother } from '../../game/mothers';
import { lineSeedsButtonText, lineSeedsSubline } from './labels';

/**
 * Under Collect on a mother's ripe gift: take seeds of her line instead (step 6). Her next gift
 * starts either way. With her pouch full it stays, disabled, saying why.
 */
export function LineSeedsButton({ m, index, onTake }: { m: Mother; index: number; onTake(index: number): void }) {
  const seeds = seedsFromTap(m);
  return (
    <button className="sub wide" data-action="take-line-seeds" data-mother={index} disabled={seeds === 0} onClick={() => onTake(index)}>
      {lineSeedsButtonText(PLANTS[m.plant].emoji, seeds)}
      <small>{lineSeedsSubline(m.name, pouchOf(m))}</small>
    </button>
  );
}
