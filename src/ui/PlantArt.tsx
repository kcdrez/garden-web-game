import { useId, type CSSProperties, type ReactElement } from 'react';
import type { PlantColour } from '../game/colour';
import { patternInk } from '../game/colourDistance';
import { PAIRING, type PatternId, type PlantId } from '../game/content';
import type { Pattern } from '../game/patterns';
import { PatternMask } from './art/patternMask';
import { BODIES, RadishTuft, SproutLeaves, type PlantBody } from './art/plantBodies';

// Simple tinted SVG art for B+ plants (KC, plan 2026-12-09 Q4: "simple, very primitive").
// The body is filled with the plant's own colour; an ink outline keeps it readable on any hue.
// [PLACEHOLDER: art is the developer's stand-in until the UI designer draws the sprites]

/** CSS colour for a hue/saturation/brightness colour (HSB → HSL, which CSS understands). */
export function cssColour({ hue, saturation, brightness }: PlantColour): string {
  const s = saturation / 100;
  const v = brightness / 100;
  const l = v * (1 - s / 2);
  const sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
  return `hsl(${hue} ${(sl * 100).toFixed(1)}% ${(l * 100).toFixed(1)}%)`;
}

/** A safe id inside url(#…). */
const useSvgId = (prefix: string) => `${prefix}${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

/** An ellipse lobe: centre x, y and radii x, y. */
type Lobe = [number, number, number, number];

const LobeShape = ({ lobe: [cx, cy, rx, ry], className }: { lobe: Lobe; className: string }) =>
  <ellipse className={className} cx={cx} cy={cy} rx={rx} ry={ry} />;

/** Where a body's two tones meet: 58% of the way down its lobes, as a wavy line. */
function dipWave(lobes: Lobe[]): string {
  const top = Math.min(...lobes.map(([, cy, , ry]) => cy - ry));
  const bottom = Math.max(...lobes.map(([, cy, , ry]) => cy + ry));
  const split = top + (bottom - top) * 0.58;
  return `M0 ${split} q 2 -2.2 4 0 t 4 0 t 4 0 t 4 0 t 4 0 t 4 0 t 4 0 t 4 0 V32 H0 Z`;
}

/** Two-tone "Dipped": the lobes in its colour, and again in its pale tone below a wavy line (a breakfast radish). */
function Dipped({ lobes }: { lobes: Lobe[] }) {
  const id = useSvgId('dip');
  return (
    <>
      {lobes.map((l, i) => <LobeShape key={i} lobe={l} className="art-body" />)}
      <clipPath id={id}><path d={dipWave(lobes)} /></clipPath>
      <g clipPath={`url(#${id})`}>{lobes.map((l, i) => <LobeShape key={i} lobe={l} className="art-body tone2" />)}</g>
    </>
  );
}

/** The hybrid's sprites (it has no body table: it takes no pattern, and keeps its built two-tone). */
const HYBRID_SPRITES: Record<'sprout' | 'grown', ReactElement> = {
  // Test 2's hybrid (hatch spec, two-tone B "Dipped"): a radish's tuft on a pumpkin's ribs, with a radish's tail.
  // [PLACEHOLDER: name and real art]
  sprout: (
    <>
      <SproutLeaves />
      <Dipped lobes={[[12.5, 24.5, 3.6, 3.6], [19.5, 24.5, 3.6, 3.6], [16, 24.5, 3.4, 4]]} />
    </>
  ),
  grown: (
    <>
      <RadishTuft />
      <path className="art-body" d="M15 29.5 L 16 31.5 L 17 29.5 Z" />
      <Dipped lobes={[[10.5, 20, 6, 8], [21.5, 20, 6, 8], [16, 20, 5.5, 8.8]]} />
    </>
  ),
};

/** Whether this kind has tinted art (otherwise the plot shows its emoji). */
export const hasPlantArt = (plant: PlantId) => plant === PAIRING.hybrid || plant in BODIES;

/**
 * A body with its pattern (Looks slice spec §4): the body's fill, then the pattern clipped to the body, then the body's
 * outline again on top, so ribs and edges sit over the marks. Plain: the body alone.
 */
function PatternedBody({ body, kind }: { body: PlantBody; kind: PatternId }) {
  const id = useSvgId('pat');
  return (
    <>
      {body.under}
      {body.shapes('art-body')}
      {kind !== 'plain' && (
        <>
          <clipPath id={id}>{body.shapes()}</clipPath>
          <g className="art-pattern" clipPath={`url(#${id})`}><PatternMask kind={kind} frame={body} /></g>
          {body.shapes('art-line')}
        </>
      )}
    </>
  );
}

/** The tints a sprite reads: its colour, and its pattern's at 3:1 against it (spec §3). */
function tints(colour: PlantColour, pattern?: Pattern): CSSProperties {
  const style: Record<string, string> = { '--plant-tint': cssColour(colour) };
  if (pattern?.colour) style['--pattern-tint'] = cssColour(patternInk(colour, pattern.colour));
  return style as CSSProperties;
}

/** A sprite's stage: a sprout while growing, the plant when ready; `leaves` between (a friend being raised, R2). */
export type ArtStage = 'sprout' | 'leaves' | 'grown';

type PlantArtProps = { plant: PlantId; colour: PlantColour; pattern?: Pattern; stage: ArtStage };

/** The body for a stage: its own, or (for leaves, where a kind has none) its grown one. */
const bodyAt = (plant: PlantId, stage: ArtStage): PlantBody | undefined => {
  const bodies = BODIES[plant as keyof typeof BODIES];
  return bodies && (stage === 'leaves' ? (bodies.leaves ?? bodies.grown) : bodies[stage]);
};

/** The tinted sprite for a plant, with its pattern: a sprout while growing, the plant when ready. */
export function PlantArt({ plant, colour, pattern, stage }: PlantArtProps) {
  if (!hasPlantArt(plant)) return null;
  const body = bodyAt(plant, stage);
  return (
    <svg className="plant-art" viewBox="0 0 32 32" style={tints(colour, pattern)} aria-hidden="true">
      {body ? <PatternedBody body={body} kind={pattern?.kind ?? 'plain'} /> : HYBRID_SPRITES[stage === 'sprout' ? 'sprout' : 'grown']}
    </svg>
  );
}
