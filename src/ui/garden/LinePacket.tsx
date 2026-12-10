import { PLANTS } from '../../game/content';
import { pouchOf } from '../../game/lineSeeds';
import type { Mother } from '../../game/mothers';
import { PlantFace } from '../PlantFace';
import { KeepMark } from './KeepMark';
import { linePacketLabel, packetClass } from './labels';

type LinePacketProps = { m: Mother; index: number; selected: boolean; onSelect(index: number): void };

/** A mother's line seeds in the tray (step 6): their face and "3 left", rose like everything friend (layout pass), and the keep heart (a line can always be kept, #137). */
export function LinePacket({ m, index, selected, onSelect }: LinePacketProps) {
  const left = pouchOf(m);
  return (
    <button className={`${packetClass(selected, null)} line`} data-action="select-line" data-mother={index} aria-pressed={selected}
      aria-label={linePacketLabel(m.name, PLANTS[m.plant].name, left, m.personality)} onClick={() => onSelect(index)}>
      <KeepMark size="packet" />
      <span className="packet-icon" aria-hidden="true"><PlantFace plant={m.plant} colour={m.colour} stage="grown" /></span>
      <span className="price" aria-hidden="true">{left} left</span>
    </button>
  );
}
