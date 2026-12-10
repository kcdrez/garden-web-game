import { pairPartners } from '../../game/pairing';
import type { GameState } from '../../game/state';

/** Who `index` can be pollinated with, in picker order (hatch spec §1): the other kind first (the hybrid is the new
 *  thing), then the same kind; field order inside each. */
export function partnerOrder(s: GameState, index: number, now: number): number[] {
  const own = s.mothers![index].plant;
  const partners = pairPartners(s, index, now);
  const isOwn = (i: number) => s.mothers![i].plant === own;
  return [...partners.filter((i) => !isOwn(i)), ...partners.filter(isOwn)];
}
