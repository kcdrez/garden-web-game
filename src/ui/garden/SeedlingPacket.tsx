import { keepingOpenFor } from '../../game/friends';
import type { Seedling } from '../../game/hatch';
import type { GameState } from '../../game/state';
import { MotherFace } from '../mothers/MotherFace';
import { parentNames, seedlingName, seedlingPacketLabel } from '../pairing/labels';
import { PlantFace } from '../PlantFace';
import { KeepMark } from './KeepMark';
import { packetClass } from './labels';

type SeedlingPacketProps = { s: GameState; seedling: Seedling; index: number; selected: boolean; onSelect(index: number): void };

/** A pair's seedling in the tray (test 2): one packet each, its own colour, and both parents' faces; rose like a line's. */
export function SeedlingPacket({ s, seedling, index, selected, onSelect }: SeedlingPacketProps) {
  const name = seedlingName(...parentNames(s, seedling.parents));
  return (
    <button className={`${packetClass(selected, null)} line seedling`} data-action="select-seedling" data-seedling={index} aria-pressed={selected}
      aria-label={seedlingPacketLabel(name, seedling.plant)} onClick={() => onSelect(index)}>
      {keepingOpenFor(s, seedling.plant) && <KeepMark size="packet" />}
      <span className="packet-icon" aria-hidden="true"><PlantFace plant={seedling.plant} colour={seedling.colour} stage="sprout" /></span>
      <span className="packet-parents" aria-hidden="true">{seedling.parents.map((i) => <MotherFace key={i} m={s.mothers![i]} />)}</span>
    </button>
  );
}
