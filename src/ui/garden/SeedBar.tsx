import { PLANTS, PLANT_IDS, type PlantKind } from '../../game/content';
import { seedUnlocked } from '../../game/seeds';
import type { GameState } from '../../game/state';
import { waterAt } from '../../game/well';
import { KindTabs } from '../common/KindTabs';
import type { ViewProps } from '../viewProps';
import { SeedChip } from './SeedChip';

/** The seeds of this kind you can plant or own. */
const seedsOf = (s: GameState, kind: PlantKind) =>
  PLANT_IDS.filter((id) => PLANTS[id].kind === kind && (seedUnlocked(s, id) || s.seeds[id] > 0));

/** Pick a seed, then tap a plot (buys one if you have none). */
export function SeedBar({ s, now, ui, actions }: ViewProps) {
  const wellCapacity = waterAt(s, now).capacity;
  return (
    <div className="seed-row">
      <KindTabs ui={ui} actions={actions} />
      <div className="seeds">
        {seedsOf(s, ui.kind).map((id) => (
          <SeedChip key={id} s={s} id={id} selected={id === ui.selectedSeed} wellCapacity={wellCapacity} onSelect={actions.selectSeed} />
        ))}
      </div>
    </div>
  );
}
