import { PLANTS } from '../../game/content';
import type { ViewProps } from '../viewProps';
import { seedRecipe } from './recipe';
import { SeedRecipe } from './SeedRecipe';

/** The selected seed under the tray: its recipe strip. */
export function SeedInfo({ s, now, ui }: ViewProps) {
  const def = PLANTS[ui.selectedSeed];
  return <SeedRecipe def={def} recipe={seedRecipe(s, def, now)} />;
}
