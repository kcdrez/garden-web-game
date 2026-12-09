import { PLANTS } from '../../game/content';
import type { ViewProps } from '../viewProps';
import { seedRecipe } from './recipe';
import { ReturnSeedButton } from './ReturnSeedButton';
import { SeedRecipe } from './SeedRecipe';

/** The selected seed under the tray: its recipe strip, and ↩ Return while you own one (it replaces the Shop). */
export function SeedInfo({ s, now, ui, actions }: ViewProps) {
  const def = PLANTS[ui.selectedSeed];
  return (
    <div className="seed-info-row">
      <SeedRecipe def={def} recipe={seedRecipe(s, def, now)} />
      {s.seeds[def.id] > 0 && <ReturnSeedButton id={def.id} actions={actions} />}
    </div>
  );
}
