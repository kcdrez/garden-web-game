import { PLANTS, type PlantId } from '../../game/content';
import { NewMark } from '../common/NewMark';
import { SEED_SUBLINE, seedButtonLabel, seedButtonText } from './seedingLabels';

type GoToSeedButtonProps = { index: number; parent: PlantId; child: PlantId; fresh: boolean; onSeed(): void };

/** 🪻 Lavender · 4m (D76, seed head spec): let this ready plot go to seed, result first; `fresh`: marked "New". */
export const GoToSeedButton = ({ index, parent, child, fresh, onSeed }: GoToSeedButtonProps) => (
  <button className="go-to-seed wide" data-action="go-to-seed" data-plot={index} aria-label={seedButtonLabel(parent, child)} onClick={onSeed}>
    {fresh && <NewMark />}
    <span className="seed-button-line"><span className="ic" aria-hidden="true">{PLANTS[child].emoji}</span> {seedButtonText(parent, child)}</span>
    <small>{SEED_SUBLINE}</small>
  </button>
);
