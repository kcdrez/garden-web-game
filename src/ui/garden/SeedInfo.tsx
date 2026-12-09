import { PLANTS } from '../../game/content';
import type { ViewProps } from '../viewProps';
import { HerbsLocked } from './HerbsLocked';
import { seedRecipe } from './recipe';
import { SeedRecipe } from './SeedRecipe';

/** The selected seed under the tray: its recipe strip (or, before Herb lore, what opens herbs). */
export function SeedInfo({ s, now, ui, actions, herbsOpen }: ViewProps & { herbsOpen: boolean }) {
  if (ui.kind === 'herb' && !herbsOpen) return <HerbsLocked actions={actions} />;
  const def = PLANTS[ui.selectedSeed];
  return <SeedRecipe def={def} recipe={seedRecipe(s, def, now)} />;
}
