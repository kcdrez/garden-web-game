import { PLANTS, type PlantKind } from '../../game/content';
import { signKind } from '../../game/seedSigns';
import { seenTabs } from '../../game/seedTabs';
import { returnableSeeds } from '../../game/seeds';
import { CHILD_GROW_MS, FIRST_FRIEND_SLICE } from '../../mode';
import { parentNames } from '../pairing/labels';
import { LookLine } from '../friends/LookLine';
import { PlantFace } from '../PlantFace';
import { activeLine, activeSeedling } from '../uiState';
import type { ViewProps } from '../viewProps';
import { lineSeedTitle, seedRecipe } from './recipe';
import { KindSignCard } from './KindSignCard';
import { trayTab } from './labels';
import { ReturnSeedButton } from './ReturnSeedButton';
import { SeedRecipe } from './SeedRecipe';

type CardProps = Pick<ViewProps, 's' | 'now' | 'actions'> & { index: number };

/**
 * The card under the tray: the tab's sign card while the sign is on (D164), else the selected seed's recipe strip, and
 * ↩ Return while you own one you bought (a gift has none; it replaces the Shop).
 */
export function SeedInfo({ s, now, ui, actions }: ViewProps) {
  const sign = signKind(s, trayTab(ui.kind, seenTabs(s)));
  if (ui.signOn && sign) return <SignInfo s={s} kind={sign} actions={actions} />;
  const seedling = activeSeedling(s, ui);
  if (seedling !== null) return <SeedlingInfo s={s} now={now} index={seedling} actions={actions} />;
  const line = activeLine(s, ui);
  if (line !== null) return <LineSeedInfo s={s} now={now} index={line} actions={actions} />;
  const def = PLANTS[ui.selectedSeed];
  return (
    <div className="seed-info-row">
      <SeedRecipe icon={def.emoji} title={def.name} recipe={seedRecipe(s, def, now)} actions={actions} />
      {returnableSeeds(s, def.id) > 0 && <ReturnSeedButton id={def.id} actions={actions} />}
    </div>
  );
}

/** The tab's sign card (D164) in the seed card's slot. */
const SignInfo = ({ s, kind, actions }: Pick<ViewProps, 's' | 'actions'> & { kind: PlantKind }) => (
  <div className="seed-info-row"><KindSignCard s={s} kind={kind} actions={actions} /></div>
);

/** A picked line seed's card: her face, "Pip's pumpkin", and her personality on what you get (no Return: it isn't from the shop). */
function LineSeedInfo({ s, now, index, actions }: CardProps) {
  const m = s.mothers![index];
  const def = PLANTS[m.plant];
  const icon = <PlantFace plant={m.plant} colour={m.colour} stage="grown" />;
  const recipe = seedRecipe(s, def, now, { name: m.name, personality: m.personality });
  return (
    <div className="seed-info-row">
      <SeedRecipe icon={icon} title={lineSeedTitle(def, m.name)} recipe={recipe} actions={actions} />
    </div>
  );
}

/** A picked seedling's card (test 2): its face, "Pip and Moss's hybrid", and its personality on what you get. */
function SeedlingInfo({ s, now, index, actions }: CardProps) {
  const seedling = s.seedlings[index];
  const def = PLANTS[seedling.plant];
  const name = parentNames(s, seedling.parents).join(' and ');
  const icon = <PlantFace plant={seedling.plant} colour={seedling.colour} pattern={seedling.pattern} stage="sprout" />;
  // The first-friend slice holds the voice back until sprout (S2), so no perk on the card.
  const personality = FIRST_FRIEND_SLICE ? undefined : seedling.personality;
  const recipe = seedRecipe(s, def, now, { name, personality, seedling: true, baseGrowMs: CHILD_GROW_MS });
  return (
    <div className="seed-info-row">
      <SeedRecipe icon={icon} title={lineSeedTitle(def, name)} recipe={recipe} actions={actions}
        look={<LookLine plant={seedling.plant} colour={seedling.colour} pattern={seedling.pattern} />} />
    </div>
  );
}
