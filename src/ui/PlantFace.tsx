import type { ReactNode } from 'react';
import type { PlantColour } from '../game/colour';
import { PLANTS, type PlantId } from '../game/content';
import { hasPlantArt, PlantArt } from './PlantArt';

/** A B+ plant's face: her art in her colour, or `fallback` (her kind's emoji unless given). */
export function PlantFace({ plant, colour, stage, fallback = PLANTS[plant].emoji }: {
  plant: PlantId; colour?: PlantColour; stage: 'sprout' | 'grown'; fallback?: ReactNode;
}) {
  return colour && hasPlantArt(plant) ? <PlantArt plant={plant} colour={colour} stage={stage} /> : <>{fallback}</>;
}
