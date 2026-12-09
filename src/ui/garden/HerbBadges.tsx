import type { ReactNode } from 'react';
import { PLANTS, type PlantId } from '../../game/content';
import { herbHelp } from '../../game/herbs';
import { isFlower } from '../../game/hive';
import type { GameState } from '../../game/state';

/** A small herb badge in the plot's corner: which fully grown herb is helping it right now. */
export const HerbBadge = ({ herb, tip }: { herb: PlantId; tip: string }) => (
  <span data-tip={`${PLANTS[herb].name} next to it: ${tip}`}>{PLANTS[herb].emoji}</span>
);

/** The plot's badge corner; nothing when no herb is helping. */
export const Badges = ({ children }: { children: ReactNode[] }) =>
  children.some(Boolean) ? <span className="boost">{children}</span> : null;

/** Mint next to a flower: more honey (shown on the plot and in the honey button). */
export function mintBadge(s: GameState, index: number, plant: PlantId, now: number) {
  const mint = isFlower(plant) ? herbHelp(s, index, now, 'honey') : null;
  return mint ? <HerbBadge key="mint" herb={mint.herb} tip="more honey" /> : null;
}
