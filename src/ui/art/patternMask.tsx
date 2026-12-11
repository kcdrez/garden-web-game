import type { PatternId } from '../../game/content';

// The six pattern masks (Looks slice spec §4): exact shapes in the 32-unit box, placed from a body's centre (and, for
// dipped, its box), so one mask fits every body. Fixed sizes, so they read at 36px. Clipped to the body by PlantArt.

/** A body's bounds [x0, y0, x1, y1] and centre [cx, cy] in the 32-unit viewBox. */
export type BodyFrame = { box: [number, number, number, number]; centre: [number, number] };

const SPOT_ROWS = [-2, -1, 0, 1, 2];
const SPOT_COLUMNS = [-3, -2, -1, 0, 1, 2, 3];
const STRIPES = [-13.75, -8.25, -2.75, 2.75, 8.25, 13.75];
const RINGS = [3.6, 8.6];

/** Spots: r 2.1 on a staggered grid, rows 6 apart, columns 7 apart, odd rows shifted half a column. */
const Spots = ({ centre: [cx, cy] }: BodyFrame) => (
  <>{SPOT_ROWS.flatMap((k) => SPOT_COLUMNS.map((j) => <circle key={`${k},${j}`} cx={cx + j * 7 + (k % 2 ? 3.5 : 0)} cy={cy + k * 6} r={2.1} />))}</>
);

/** Stripes: six full-height bands, 2.4 wide, clear of the pumpkin's ribs. */
const Stripes = ({ centre: [cx] }: BodyFrame) => <>{STRIPES.map((d) => <rect key={d} x={cx + d - 1.2} y={0} width={2.4} height={32} />)}</>;

/** Rings: a bullseye of two open circles. */
const Rings = ({ centre: [cx, cy] }: BodyFrame) => <>{RINGS.map((r) => <circle key={r} className="ring" cx={cx} cy={cy} r={r} />)}</>;

/** One calico blob: centre offset from the body's, radii, and a tilt. */
type Blob = [dx: number, dy: number, rx: number, ry: number, tilt: number];
const BLOBS: Blob[] = [[-6, -4.5, 4.6, 3.6, -20], [-3.6, -6, 2.6, 2.2, 0], [6.5, 1.5, 4.2, 5, 15], [4.2, 5, 2.4, 2.2, 0], [-3, 7.5, 3.2, 2.4, 0]];

/** Patches: three big calico blobs and two small ones, off-centre. */
const Patches = ({ centre: [cx, cy] }: BodyFrame) => (
  <>
    {BLOBS.map(([dx, dy, rx, ry, tilt]) => (
      <ellipse key={`${dx},${dy}`} cx={cx + dx} cy={cy + dy} rx={rx} ry={ry} transform={tilt ? `rotate(${tilt} ${cx + dx} ${cy + dy})` : undefined} />
    ))}
  </>
);

/** Dipped: everything above a wave 42% of the way down the body (the top, so it never reads as the hybrid's bottom). */
function Dipped({ box: [, y0, , y1] }: BodyFrame) {
  const split = y0 + (y1 - y0) * 0.42;
  return <path d={`M0 ${split} q 2 2.2 4 0 t 4 0 t 4 0 t 4 0 t 4 0 t 4 0 t 4 0 t 4 0 V0 H0 Z`} />;
}

const MASKS: Record<Exclude<PatternId, 'plain'>, (frame: BodyFrame) => React.JSX.Element> = {
  spots: Spots, stripes: Stripes, rings: Rings, patches: Patches, dipped: Dipped,
};

/** The pattern's shapes for a body with this frame (plain draws nothing). */
export function PatternMask({ kind, frame }: { kind: PatternId; frame: BodyFrame }) {
  if (kind === 'plain') return null;
  const Mask = MASKS[kind];
  return <Mask {...frame} />;
}
