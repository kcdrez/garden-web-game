import type { Seedling } from '../../game/hatch';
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
