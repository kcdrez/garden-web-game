import { PLANTS } from '../../game/content';
import { PlantFace } from '../PlantFace';
import { activeLine } from '../uiState';
import type { ViewProps } from '../viewProps';
import { lineSeedTitle, seedRecipe } from './recipe';
import { ReturnSeedButton } from './ReturnSeedButton';
import { SeedRecipe } from './SeedRecipe';

/** The selected seed under the tray: its recipe strip, and ↩ Return while you own one (it replaces the Shop). */
export function SeedInfo({ s, now, ui, actions }: ViewProps) {
  const line = activeLine(s, ui);
  if (line !== null) return <LineSeedInfo s={s} now={now} index={line} />;
  const def = PLANTS[ui.selectedSeed];
  return (
    <div className="seed-info-row">
      <SeedRecipe icon={def.emoji} title={def.name} recipe={seedRecipe(s, def, now)} />
      {s.seeds[def.id] > 0 && <ReturnSeedButton id={def.id} actions={actions} />}
    </div>
  );
}

/** A picked line seed's card: her face, "Pip's pumpkin", and her personality on what you get (no Return: it isn't from the shop). */
function LineSeedInfo({ s, now, index }: Pick<ViewProps, 's' | 'now'> & { index: number }) {
  const m = s.mothers![index];
  const def = PLANTS[m.plant];
  const icon = <PlantFace plant={m.plant} colour={m.colour} stage="grown" />;
  return (
    <div className="seed-info-row">
      <SeedRecipe icon={icon} title={lineSeedTitle(def, m.name)} recipe={seedRecipe(s, def, now, { name: m.name, personality: m.personality })} />
    </div>
  );
}
