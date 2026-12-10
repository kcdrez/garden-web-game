import type { ReactNode } from 'react';
import { PLANTS, type PlantId } from '../../game/content';
import { herbHelp } from '../../game/herbs';
import { isFlower } from '../../game/hive';
import type { GameState } from '../../game/state';

/** A herb's mark: which fully grown herb is helping this plot right now (screen readers hear what it does). */
export const HerbBadge = ({ herb, tip }: { herb: PlantId; tip: string }) => (
  <span role="img" aria-label={`${PLANTS[herb].name} helping: ${tip}`}>{PLANTS[herb].emoji}</span>
);

/** The plot's helper corner (bottom-right); nothing when no herb is helping. */
export const HelperMark = ({ children }: { children: ReactNode[] }) =>
  children.some(Boolean) ? <span className="helper">{children}</span> : null;

/** Mint next to a flower: more Honey (shown on the plot and in the honey button). */
export function mintBadge(s: GameState, index: number, plant: PlantId, now: number) {
  const mint = isFlower(plant) ? herbHelp(s, index, now, 'honey') : null;
  return mint ? <HerbBadge key="mint" herb={mint.herb} tip="more Honey" /> : null;
}

/** Basil next to a growing plot, once fully grown: it grows faster. */
export const basilBadge = (boosted: boolean) => (boosted ? <HerbBadge key="basil" herb="basil" tip="grows faster" /> : null);
