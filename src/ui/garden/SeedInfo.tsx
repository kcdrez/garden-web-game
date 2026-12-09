import { PLANTS } from '../../game/content';
import type { GameState } from '../../game/state';
import type { UiState } from '../uiState';
import { HERBS_LOCKED_TEXT } from './labels';
import { seedRecipe } from './recipe';
import { SeedRecipe } from './SeedRecipe';

/** The selected seed under the tray: its recipe strip (or, before Herb lore, what opens herbs). */
export function SeedInfo({ s, now, ui, herbsOpen }: { s: GameState; now: number; ui: UiState; herbsOpen: boolean }) {
  if (ui.kind === 'herb' && !herbsOpen) return <p className="seed-info">{HERBS_LOCKED_TEXT}</p>;
  const def = PLANTS[ui.selectedSeed];
  return <SeedRecipe def={def} recipe={seedRecipe(s, def, now)} />;
}
