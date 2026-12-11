import { nearestStarterFrom } from '../../game/lineage';
import type { GameState } from '../../game/state';
import { LOOKS_WORDS } from '../../mode';
import { parentNames } from '../pairing/labels';
import { ancestorText, childOfText } from './lookLabels';

/**
 * Whom a plant came from (the lineage line, Meadow start only, D180): `Child of Bramble and Moss`, and from two
 * generations down their nearest starter ancestor, `Moss's great-grandchild`. None for a starter.
 */
export function LineageLines({ s, parents }: { s: GameState; parents?: [number, number] }) {
  if (!LOOKS_WORDS || !parents) return null;
  const ancestor = nearestStarterFrom(s.mothers ?? [], parents);
  const nearest = ancestor && ancestorText(s.mothers![ancestor.index].name, ancestor.generations);
  return (
    <span className="lineage-line" data-role="lineage">
      <span>{childOfText(...parentNames(s, parents))}</span>
      {nearest && <span>{nearest}</span>}
    </span>
  );
}
