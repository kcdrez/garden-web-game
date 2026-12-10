// The hatch's drawn pieces (hatch spec §2–3): the closed seed, its two halves once open, the ring of dot flowers.
// Decoration only: the clearing's label and the card's words say what they show.

/** The closed seed: a wood shell with an ink edge, a path-edge highlight and a dashed seam. */
export const SeedShell = () => (
  <svg className="seed-shell" viewBox="0 0 32 32" aria-hidden="true">
    <path className="shell" d="M16 3 C 24 9 26 19 23 25 C 20 30 12 30 9 25 C 6 19 8 9 16 3 Z" />
    <path className="shell-lit" d="M12 11 C 11 14 10.5 17 11 20 C 9.5 17 10 13 12 11 Z" />
    <path className="seam" d="M16 6 C 17.5 12 17.5 20 16 28" />
  </svg>
);

/** One half of the opened shell, tipped out at the seedling's feet. */
export const ShellHalf = ({ side }: { side: 'left' | 'right' }) => (
  <svg className={`shell-half ${side}`} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2 3 C 1 9 4 14 9 14 C 12 14 14 12 15 9 C 10 9 5 7 2 3 Z" />
  </svg>
);

/** The six dot flowers that bloom around the seedling (the Meadow's own flower), and stay. */
export const HatchFlowers = () => (
  <span className="hatch-flowers" aria-hidden="true">
    {[1, 2, 3, 4, 5, 6].map((n) => <i key={n} />)}
  </span>
);
