import { plantRgb } from '../../game/colourDistance';
import type { PlantColour } from '../../game/colour';

/** [PLACEHOLDER: art] A leaf path per shape id, and a petal path per shape id, in a 40x40 box. */
const LEAF: Record<string, string> = {
  round: 'M20 36 C6 30 6 12 20 6 C34 12 34 30 20 36Z',
  pointed: 'M20 38 C10 28 12 14 20 2 C28 14 30 28 20 38Z',
  frilly: 'M20 36 C8 34 4 24 10 20 C4 14 10 8 16 10 C18 4 24 4 26 10 C32 8 36 14 30 20 C36 24 32 34 20 36Z',
  long: 'M20 39 C14 28 14 12 20 1 C26 12 26 28 20 39Z',
};
const PETAL: Record<string, string> = {
  round: 'M20 20 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0Z',
  pointed: 'M20 2 L32 20 L20 38 L8 20Z',
  ruffled: 'M20 8 C26 2 34 10 30 16 C38 18 36 28 28 28 C28 36 18 38 16 30 C8 32 4 22 10 18 C6 10 14 4 20 8Z',
  tall: 'M20 1 C30 10 30 30 20 39 C10 30 10 10 20 1Z',
};
export const toCss = (c: PlantColour) => `rgb(${plantRgb(c).join(',')})`;

/** A plant drawn from its shape ids: the leaf in leaf green, the petal tinted its colour. A glow shimmers. */
export function DiscoveryTestArt({ colour, leaf, petal, glow, show }: { colour: PlantColour; leaf: string; petal: string; glow: boolean; show: 'colour' | 'shape' }) {
  return (
    <div className={`dc-art${glow ? ' glow' : ''}`} aria-hidden="true">
      {show === 'shape' && <svg viewBox="0 0 40 40" className="dc-leaf"><path d={LEAF[leaf] ?? LEAF.round} /></svg>}
      <svg viewBox="0 0 40 40" className="dc-petal" style={{ fill: toCss(colour) }}>
        <path d={show === 'shape' ? PETAL[petal] ?? PETAL.round : PETAL.round} />
      </svg>
    </div>
  );
}
