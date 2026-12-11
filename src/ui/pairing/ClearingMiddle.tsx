import type { PlantColour } from '../../game/colour';
import type { Seedling } from '../../game/hatch';
import { cssColour } from '../PlantArt';
import { ProgressLine } from '../common/ProgressLine';
import { LookLine } from '../friends/LookLine';
import { PlantFace } from '../PlantFace';
import { opensInText } from './labels';
import { ParentsName } from './ParentsName';
import { HatchFlowers, SeedShell, ShellHalf } from './SeedArt';

type ClosedProps = { names: [string, string]; remainingMs: number; progress: number };

/**
 * The clearing's middle while the bee works (bee-path spec §4): the closed seed in its dimple over one row, the
 * `Pip × Moss` pill and `Opens in 40s` (rose progress line).
 */
export const ClosedMiddle = ({ names, remainingMs, progress }: ClosedProps) => (
  <span className="clearing-middle">
    <span className="hatch-art"><SeedShell /></span>
    <span className="clearing-under">
      <span className="spot-name"><ParentsName names={names} /></span>
      <span className="gift-chip ripening" data-role="opens-in">
        <span className="gift-chip-text">{opensInText(remainingMs)}</span>
        <ProgressLine progress={progress} />
      </span>
    </span>
  </span>
);

type ParentColours = [PlantColour | undefined, PlantColour | undefined];
type WrappedProps = { names: [string, string]; parents: ParentColours };

/**
 * A ready seed, still wrapped (D214): the closed seed wiggles gently, with the parents' two colours at its feet, over the
 * `Pip × Moss` pill. The child's look waits for the tap. [PLACEHOLDER: the ready look, Arthur's later]
 */
export const WrappedMiddle = ({ names, parents }: WrappedProps) => (
  <span className="clearing-middle">
    <span className="hatch-art"><SeedShell /><ParentDots colours={parents} /></span>
    <span className="spot-name"><ParentsName names={names} /></span>
  </span>
);

/** The parents' two colours as dots by the wrapped seed. */
const ParentDots = ({ colours }: { colours: ParentColours }) => (
  <span className="parent-dots" aria-hidden="true">
    {colours.map((c, i) => <i key={i} style={c ? { background: cssColour(c) } : undefined} />)}
  </span>
);

type OpenProps = { seedling: Seedling; names: [string, string]; live: boolean };

/**
 * Once open: the seedling (grown art, its colour, Dipped for a hybrid [PLACEHOLDER: a hatchling sprite; grown art stands
 * in]) in its opened shell, inside the ring of dot flowers, over the `Pip × Moss` pill. `live`: the closed seed is
 * drawn too, for the moment it wobbles and splits.
 */
export const OpenMiddle = ({ seedling, names, live }: OpenProps) => (
  <span className="clearing-middle">
    <span className="hatch-art">
      <HatchFlowers />
      {live && <SeedShell />}
      <ShellHalf side="left" /><ShellHalf side="right" />
      <span className="plot-icon"><PlantFace plant={seedling.plant} colour={seedling.colour} pattern={seedling.pattern} stage="grown" /></span>
    </span>
    <LookLine plant={seedling.plant} colour={seedling.colour} pattern={seedling.pattern} />
    <span className="spot-name"><ParentsName names={names} /></span>
  </span>
);
