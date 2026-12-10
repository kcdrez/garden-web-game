import * as Popover from '@radix-ui/react-popover';

/** The pointer's size (Radix lays it out from these; the art below is drawn for them). */
const WIDTH = 18;
const HEIGHT = 9;

/**
 * The popover's pointer to its tile (#47). Drawn pointing out of the popover from y = 0, the
 * outline's outer edge; it reaches 2px back over the outline (y = -2) so it opens it cleanly.
 * The ink is the outline continued along the two sides; the face is inset by the outline's
 * width (2px across a 45° side = 2.83 sideways) and overlaps the inside by 1px so no seam shows.
 */
const INK = '-2,-2 20,-2 9,9';
const FACE = '-0.17,-3 18.17,-3 9,6.17';

export const DetailsPointer = () => (
  <Popover.Arrow asChild width={WIDTH} height={HEIGHT}>
    <svg className="details-pointer" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
      <polygon className="details-pointer-ink" points={INK} />
      <polygon className="details-pointer-face" points={FACE} />
    </svg>
  </Popover.Arrow>
);
