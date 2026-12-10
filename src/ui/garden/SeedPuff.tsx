// The seed head's drawn puff (seed head spec, option A): a stalk, a cream disc with 16 rays and tufts, a honey centre.
// Decoration only: the tile's label says what it shows. Colours come from the style sheet (`.seed-puff`).

/** One ray from the centre to r 11, with its small `^` tuft, turned to its place. */
const Ray = ({ turn }: { turn: number }) => (
  <g transform={`rotate(${turn} 21 16)`}>
    <line x1="21" y1="16" x2="21" y2="5" />
    <path d="M19 5 L21 3.2 L23 5" />
  </g>
);

const TURNS = Array.from({ length: 16 }, (_, i) => i * 22.5);

/** The puff; it swells with the head's progress from its stalk's foot (`--swell`, set on its slot). */
export const SeedPuff = () => (
  <svg className="seed-puff" viewBox="0 0 40 40" aria-hidden="true">
    <path className="stalk" d="M4 42 C 8 32 13 25 21 18" />
    <circle className="disc" cx="21" cy="16" r="14" />
    <g className="rays">{TURNS.map((turn) => <Ray key={turn} turn={turn} />)}</g>
    <circle className="centre" cx="21" cy="16" r="3.4" />
  </svg>
);
