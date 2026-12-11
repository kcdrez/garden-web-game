// Test 2's hatch (plan 2026-12-09, Step 8 refresh; D104): what two rooted plants' seed opens into, its kind,
// colour and personality, and which parent it takes after. Pure rules: the `rng` comes in as an argument.

import { PAIRING, PERSONALITY_IDS, type PersonalityId, type PlantId } from './content';
import { blendColour, rollColour, type PlantColour, type Rng } from './colour';
import { colourDistance, plantRgb } from './colourDistance';
import type { Mother } from './mothers';
import { podLooks, type PatternCopies, type PatternLooks, type Pattern } from './patterns';

/**
 * A pair's seedling: what it grows into, its own colour, pattern (the Looks slice; missing for a hybrid, or when a parent
 * has no pattern, as in the normal game) and personality, and its parents (indexes in the Meadow).
 */
export interface Seedling {
  plant: PlantId;
  colour: PlantColour;
  pattern?: Pattern;
  /** Its two pattern copies (D221), with `pattern`. */
  copies?: PatternCopies;
  personality: PersonalityId;
  parents: [number, number];
  /** The first-friend slice's spots moment (sport.ts): spotted from outside the garden. Missing: as rolled. */
  sport?: true;
}

/** What a pair makes: a same-kind pair its own kind, a radish × pumpkin the hybrid. */
export const seedlingKind = (a: PlantId, b: PlantId): PlantId => (a === b ? a : PAIRING.hybrid);

/** Is this the two-tone hybrid? (Its art shows the finish; nothing else is stored for it.) */
export const isHybrid = (plant: PlantId): boolean => plant === PAIRING.hybrid;

/** One parent's personality, 50/50; 1 in PAIRING.anyPersonalityOneIn, any of `voices` (the build's personalities). */
export function rollPersonality(a: PersonalityId, b: PersonalityId, rng: Rng, voices: readonly PersonalityId[] = PERSONALITY_IDS): PersonalityId {
  if (rng() < 1 / PAIRING.anyPersonalityOneIn) return voices[Math.floor(rng() * voices.length)];
  return rng() < 0.5 ? a : b;
}

/** A parent's colour (one rooted before colours has none: their kind's roll stands in). */
const parentColour = (m: Mother, rng: Rng): PlantColour => m.colour ?? rollColour(m.plant, rng)!;

/** A parent's pattern trait, or null for one without (the normal game's plants). */
const patternOf = (m: Mother): (PatternLooks & { colour: PlantColour }) | null =>
  (m.pattern && m.copies && m.colour ? { pattern: m.pattern, copies: m.copies, colour: m.colour } : null);

/**
 * The pod's four pattern looks (D221), rolled after everything else so older rolls don't move: none for a hybrid (it
 * keeps its built two-tone) or when either parent has no pattern trait.
 */
function childPatterns(plant: PlantId, a: Mother, b: Mother, rng: Rng): PatternLooks[] {
  const [looksA, looksB] = [patternOf(a), patternOf(b)];
  return isHybrid(plant) || !looksA || !looksB ? [] : podLooks(looksA, looksB, rng);
}

/**
 * A pairing's pod (D221, option C): the seeds two rooted plants (`parents`: their indexes; the same one twice for an
 * elder's own seed) make, rolled once. All share one kind, blended colour and personality (`voices`: what an "any" roll
 * draws from); with patterns, four seeds, one per cell of the square; without, the one seed.
 */
export function rollPod(mothers: Mother[], parents: [number, number], rng: Rng, voices?: readonly PersonalityId[]): Seedling[] {
  const [a, b] = parents.map((i) => mothers[i]);
  const plant = seedlingKind(a.plant, b.plant);
  const seed: Seedling = {
    plant,
    colour: blendColour(parentColour(a, rng), parentColour(b, rng), rng),
    personality: rollPersonality(a.personality, b.personality, rng, voices),
    parents,
  };
  const looks = childPatterns(plant, a, b, rng);
  return looks.length ? looks.map((l) => ({ ...seed, ...l })) : [seed];
}

/** Who a seedling takes after: the parent its colour is nearer (by colourDistance), or both. */
export type TakesAfter = { kind: 'parent'; index: number } | { kind: 'both' };

/** Nearer one parent by more than PAIRING.bothWithin ΔE takes after them; otherwise "a bit of both". One parent: them. */
export function takesAfter(seedling: Seedling, mothers: Mother[]): TakesAfter {
  const [a, b] = seedling.parents;
  if (a === b) return { kind: 'parent', index: a };
  const [colourA, colourB] = [mothers[a]?.colour, mothers[b]?.colour];
  if (!colourA || !colourB) return { kind: 'both' };
  const own = plantRgb(seedling.colour);
  const toA = colourDistance(own, plantRgb(colourA));
  const toB = colourDistance(own, plantRgb(colourB));
  if (Math.abs(toA - toB) <= PAIRING.bothWithin) return { kind: 'both' };
  return { kind: 'parent', index: toA < toB ? a : b };
}
