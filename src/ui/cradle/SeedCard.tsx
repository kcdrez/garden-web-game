import { LookLine } from '../friends/LookLine';
import { CarriesLine } from '../friends/CarriesLine';
import { DetailsHead } from '../details/DetailsHead';
import { ParentsName } from '../pairing/ParentsName';
import { PlantFace } from '../PlantFace';
import { sproutsInText } from './labels';
import type { CellView } from './rowView';

/** A seed planted in its place, before it sprouts: who it's from, its look, and `Sprouts in 8s`. Nothing to do yet. */
export function SeedCard({ cell, sproutInMs }: { cell: CellView; sproutInMs: number }) {
  const { plant, colour, pattern, copies } = cell.seedling;
  return (
    <DetailsHead tone="friend" title={cell.names.join(' and ')} titleNode={<ParentsName names={cell.names} />}
      face={<PlantFace plant={plant} colour={colour} pattern={pattern} stage="sprout" />} sub={sproutsInText(sproutInMs)}
      lines={<><LookLine plant={plant} colour={colour} pattern={pattern} /><CarriesLine copies={copies} /></>} />
  );
}
