import { PLANTS } from '../../game/content';
import { keepingOpenFor } from '../../game/friends';
import type { Seedling } from '../../game/hatch';
import type { GameState } from '../../game/state';
import { LOOKS_WORDS } from '../../mode';
import { lookWords } from '../friends/lookLabels';
import { MotherFace } from '../mothers/MotherFace';
import { parentNames, seedlingName } from '../pairing/labels';
import { PlantFace } from '../PlantFace';
import { KeepMark } from './KeepMark';
import { packetClass, seedlingPacketLabel } from './labels';

/** What a seedling is, for its label: its look in words in the Meadow start (the Looks slice), else its kind. */
const seedlingWhat = ({ plant, colour, pattern }: Seedling): string => (LOOKS_WORDS ? lookWords(plant, colour, pattern) : PLANTS[plant].name);

type SeedlingPacketProps = { s: GameState; seedling: Seedling; index: number; selected: boolean; onSelect(index: number): void };

/**
 * A seedling in the tray (hatch spec §5): one packet each, on surface with a rose edge; its grown art in its colour
 * (Dipped for a hybrid) on a small soil mound, both parents' faces where a price goes, the keep heart once keeping opens.
 */
export function SeedlingPacket({ s, seedling, index, selected, onSelect }: SeedlingPacketProps) {
  const name = seedlingName(...parentNames(s, seedling.parents));
  const keepable = keepingOpenFor(s, seedling.plant);
  const label = seedlingPacketLabel(name, seedlingWhat(seedling), keepable);
  return (
    <button className={`${packetClass(selected, null)} seedling`} data-action="select-seedling" data-seedling={index} aria-pressed={selected}
      aria-label={label} onClick={() => onSelect(index)}>
      {keepable && <KeepMark size="packet" />}
      <span className="packet-icon" aria-hidden="true"><PlantFace plant={seedling.plant} colour={seedling.colour} pattern={seedling.pattern} stage="grown" /></span>
      <span className="packet-parents" aria-hidden="true">{[...new Set(seedling.parents)].map((i) => <MotherFace key={i} m={s.mothers![i]} />)}</span>
    </button>
  );
}
