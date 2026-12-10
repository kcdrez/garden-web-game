// How a pot on the bed looks and reads (D48, #101): pure, the pot and what's picked in, a view out.

import { PLANTS, type PlantId } from '../../game/content';
import { plotStatus } from '../../game/growth';
import type { Pot } from '../../game/pots';
import { potIcon } from './labels';
import { emptyPotLabel, fullPotLabel, growingPotLabel } from './potLabels';

/**
 * A pot's look: its state (the CSS class), its glyph (an empty pot shows the picked herb as a ghost, as an
 * empty plot shows its seed, #43), its screen-reader label, and a growing herb's progress (its green ring, D151 item 6b).
 * No hover tips (D151 item 6).
 */
export type PotView = { state: 'empty' | 'growing' | 'full'; glyph: string | null; ghost: boolean; label: string; progress?: number };

/** This pot's view; `picked`: the herb an empty pot's tap would plant; `helping`: the open plots around it. */
export function potView(pot: Pot, picked: PlantId | null, helping: number, now: number): PotView {
  if (!pot.herb) {
    return { state: 'empty', glyph: picked && PLANTS[picked].emoji, ghost: true, label: emptyPotLabel(picked) };
  }
  const status = plotStatus(pot.herb, now);
  const plant = pot.herb.plant;
  if (status.kind === 'growing') {
    return { state: 'growing', glyph: potIcon(plant, false), ghost: false, label: growingPotLabel(plant, status.remainingMs), progress: status.progress };
  }
  return { state: 'full', glyph: potIcon(plant, true), ghost: false, label: fullPotLabel(plant, helping) };
}
