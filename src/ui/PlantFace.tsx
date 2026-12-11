import type { ReactNode } from 'react';
import type { PlantColour } from '../game/colour';
import type { Pattern } from '../game/patterns';
import { PLANTS, type PlantId } from '../game/content';
import { hasPlantArt, PlantArt, type ArtStage } from './PlantArt';

/** A B+ plant's face: their art in their colour and pattern, or `fallback` (their kind's emoji unless given). */
export function PlantFace({ plant, colour, pattern, stage, fallback = PLANTS[plant].emoji }: {
  plant: PlantId; colour?: PlantColour; pattern?: Pattern; stage: ArtStage; fallback?: ReactNode;
}) {
  return colour && hasPlantArt(plant) ? <PlantArt plant={plant} colour={colour} pattern={pattern} stage={stage} /> : <>{fallback}</>;
}
