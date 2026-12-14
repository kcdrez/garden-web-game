/** Discovery test (D326) rules: breeding, what a parent claims, the reveal stages. Pure: no React, no browser; `now` and `rng` come in. */
import { blendColour, clearOfSoil, wrapHue, type PlantColour, type Rng } from '../../game/colour';
import { colourName } from '../../game/colourNames';
import { LINE_SEEDS, PAIRING, type PersonalityId } from '../../game/content';
import { CLAIM_LINES, ELDERS, GLOW_LINES, QUIRKS, QUIRK_IDS, SHAPES, firstWordsFor, shapePlural, type ClaimKind, type Part, type QuirkId, type Voice } from './discoveryTestData';

export type Plant = {
  id: string; kind: 'elder' | 'child'; name: string;
  parents: [string, string] | null;
  /** A snapshot, so an origin line works for a plant we do not hold (a neighbour's, a swap's). */
  parentNames: [string, string] | null;
  colour: PlantColour; leaf: string; petal: string; glow: boolean; voice: Voice; quirk: QuirkId | null; bornAt: number;
};
export type Stage = 'colour' | 'shape' | 'voice';
export const STAGES: Stage[] = ['colour', 'shape', 'voice'];
export type Seed = {
  id: string; parents: [string, string]; startedAt: number; stageAt: Record<Stage, number>; childId: string;
  /** Test bookkeeping: stages already shown on screen, and a finished card put away. */
  seen?: Stage[]; dismissed?: boolean;
};
export type Claim = { parent: Plant; kind: ClaimKind; part?: Part };

/** [PLACEHOLDER: pace] The bee flies this long, then the reveal stages (spec section 2, minus the parents' gossip). */
export const BEE_MS = 6000;
const STAGE_OFFSET: Record<Stage, number> = { colour: 14000, shape: 22000, voice: 30000 };
/** [PLACEHOLDER: odds] 1 in 5 an odd shape or voice, 1 in 12 a glow, hue wobble +-12. */
const ODD_ONE_IN = 5;
const GLOW_ONE_IN = 12;
const WOBBLE = { hue: 12, saturation: 8, brightness: 8 };
/** [PLACEHOLDER: margin] The child's hue must be this much nearer one parent to claim colour from them. */
const COLOUR_MARGIN = 10;

const between = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));
const clamp = (n: number, [min, max]: [number, number]) => Math.min(max, Math.max(min, n));
const coin = <T>(rng: Rng, a: T, b: T): T => (rng() < 0.5 ? a : b);
const hueGap = (a: number, b: number) => Math.min(Math.abs(a - b) % 360, 360 - (Math.abs(a - b) % 360));
const idFrom = (rng: Rng) => `c-${Math.floor(rng() * 36 ** 6).toString(36).padStart(6, '0')}`;

/** The elders as plants, born at `now`. */
export const startingElders = (now: number): Plant[] =>
  ELDERS.map((e) => ({ id: e.id, kind: 'elder', name: e.name, parents: null, parentNames: null, colour: e.colour, leaf: e.leaf, petal: e.petal, glow: false, voice: e.voice, quirk: null, bornAt: now }));

function wobble(colour: PlantColour, rng: Rng): PlantColour {
  const { bounds } = LINE_SEEDS;
  return clearOfSoil({
    hue: wrapHue(colour.hue + between(rng, -WOBBLE.hue, WOBBLE.hue)),
    saturation: clamp(colour.saturation + between(rng, -WOBBLE.saturation, WOBBLE.saturation), bounds.saturation),
    brightness: clamp(colour.brightness + between(rng, -WOBBLE.brightness, WOBBLE.brightness), bounds.brightness),
  });
}

/** One parent's shape (coin flip), or one in five a shape neither parent has. */
function rollShape(part: Part, a: Plant, b: Plant, rng: Rng): string {
  if (rng() < 1 / ODD_ONE_IN) {
    const unseen = SHAPES[part].map((s) => s.id).filter((id) => id !== a[part] && id !== b[part]);
    if (unseen.length) return unseen[Math.floor(rng() * unseen.length)];
  }
  return coin(rng, a[part], b[part]);
}

function rollVoice(a: Plant, b: Plant, rng: Rng): Voice {
  if (rng() < 1 / PAIRING.anyPersonalityOneIn) return (['spicy', 'eager', 'generous'] as PersonalityId[])[Math.floor(rng() * 3)];
  return coin(rng, a.voice, b.voice);
}

/** A glowing parent passes it on a coin flip each; otherwise 1 in 12. */
const rollGlow = (a: Plant, b: Plant, rng: Rng) => (a.glow || b.glow ? rng() < 0.5 : rng() < 1 / GLOW_ONE_IN);

/** The child of `a` and `b`. Its name is "Little {A}"; the caller makes it unique. [PLACEHOLDER: names last] */
export function breedChild(a: Plant, b: Plant, rng: Rng, now: number): Plant {
  return {
    id: idFrom(rng), kind: 'child', name: `Little ${a.name.replace(/^(Old|Little) /, '')}`, parents: [a.id, b.id], parentNames: [a.name, b.name],
    colour: wobble(blendColour(a.colour, b.colour, rng), rng), leaf: rollShape('leaf', a, b, rng), petal: rollShape('petal', a, b, rng),
    glow: rollGlow(a, b, rng), voice: rollVoice(a, b, rng), quirk: QUIRK_IDS[Math.floor(rng() * QUIRK_IDS.length)], bornAt: now,
  };
}

/** The part of the child's shape that exactly one parent has, leaf first. */
function sharedPart(child: Plant, a: Plant, b: Plant): { parent: Plant; part: Part } | null {
  for (const part of ['leaf', 'petal'] as Part[]) {
    if (child[part] === a[part] && child[part] !== b[part]) return { parent: a, part };
    if (child[part] === b[part] && child[part] !== a[part]) return { parent: b, part };
  }
  return null;
}

/** Who claims the child and for what: shape, else voice, else colour, else odd (spec section 4). */
export function claimFor(child: Plant, a: Plant, b: Plant): Claim {
  const shape = sharedPart(child, a, b);
  if (shape) return { parent: shape.parent, kind: 'shape', part: shape.part };
  if (child.voice === a.voice && child.voice !== b.voice) return { parent: a, kind: 'voice' };
  if (child.voice === b.voice && child.voice !== a.voice) return { parent: b, kind: 'voice' };
  const gapA = hueGap(child.colour.hue, a.colour.hue);
  const gapB = hueGap(child.colour.hue, b.colour.hue);
  if (Math.abs(gapA - gapB) >= COLOUR_MARGIN) return { parent: gapA < gapB ? a : b, kind: 'colour' };
  return { parent: child.bornAt % 2 ? a : b, kind: 'odd' };
}

/** What the claiming parent says. */
export function claimLine(child: Plant, claim: Claim): string {
  const shape = claim.part ? shapePlural(claim.part, child[claim.part]) : '';
  return CLAIM_LINES[claim.kind][claim.parent.voice].replace('{shape}', shape);
}

/** The glow beat: the parent whose colour is nearest speaks. */
export const glowLine = (child: Plant, a: Plant, b: Plant) =>
  GLOW_LINES[(hueGap(child.colour.hue, a.colour.hue) <= hueGap(child.colour.hue, b.colour.hue) ? a : b).voice];

/** The child's first words: a sprouted line in its voice, then its quirk. The line is picked from its id, so it never changes. */
export function firstWords(child: Plant): string {
  const pick = [...child.id].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  const line = firstWordsFor(child.voice, pick);
  return child.quirk ? QUIRKS[child.quirk](line) : line;
}

/** The three stage times for a seed started at `now` (game time). */
export const stageTimes = (now: number): Record<Stage, number> => ({ colour: now + STAGE_OFFSET.colour, shape: now + STAGE_OFFSET.shape, voice: now + STAGE_OFFSET.voice });

/** Stages reached by `now`, in order. */
export const stagesReached = (seed: Seed, now: number): Stage[] => STAGES.filter((s) => now >= seed.stageAt[s]);
/** True until the voice stage: its parents are free but the seed still counts toward the cap. */
export const isGrowing = (seed: Seed, now: number) => now < seed.stageAt.voice;
/** A child hidden until its voice stage (its seed holds it back). */
export const isHidden = (plant: Plant, seeds: Seed[], now: number) => seeds.some((s) => s.childId === plant.id && isGrowing(s, now));

/** The Bred shelf's one line: "Name · A x B · A's pointed leaves, B's orange". */
export function shelfLine(child: Plant, a: Plant | undefined, b: Plant | undefined): string {
  const [nameA, nameB] = child.parentNames ?? ['?', '?'];
  const origin = `${child.name} · ${nameA} × ${nameB}`;
  if (!a || !b) return origin;
  const claim = claimFor(child, a, b);
  const colour = colourName(child.colour).toLowerCase();
  if (claim.kind !== 'shape' || !claim.part) return `${origin} · a shape of its own, ${colour}`;
  const other = claim.parent.id === a.id ? nameB : nameA;
  return `${origin} · ${claim.parent.name}'s ${shapePlural(claim.part, child[claim.part])}, ${other}'s ${colour}`;
}
