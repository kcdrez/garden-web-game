import type { TakesAfter } from '../../game/hatch';
import type { Mother } from '../../game/mothers';
import type { ReactNode } from 'react';
import { MotherFace } from '../mothers/MotherFace';

/** A parent in the row, with their Meadow index. */
export type FamilySide = { m: Mother; index: number };

type FamilyRowProps = {
  /** The parents as the clearing shows them, [left, right]. */
  sides: [FamilySide, FamilySide];
  /** The seed or the seedling, between them. */
  child: ReactNode;
  /** Who it takes after (solid, thick line), `both` (both solid); null while it's a seed (both dashed). */
  near: TakesAfter | null;
};

/** Is the line to this parent the near one? */
const isNear = (near: TakesAfter | null, index: number): boolean =>
  near !== null && (near.kind === 'both' || near.index === index);

/** One parent in the row: face and name. */
const FamilyWho = ({ m }: { m: Mother }) => (
  <span className="family-who"><MotherFace m={m} /><span>{m.name}</span></span>
);

/**
 * The seedling card's family row (hatch spec §4): parent · seedling · parent, joined by rose lines; the line to the
 * parent it takes after is solid and thick, the other dashed. A picture only: the words under it are read.
 */
export function FamilyRow({ sides: [left, right], child, near }: FamilyRowProps) {
  const link = (side: 'left' | 'right', index: number) => <i className={`family-link ${side}${isNear(near, index) ? ' near' : ''}`} />;
  return (
    <div className="family-row" aria-hidden="true" data-role="family-row">
      <FamilyWho m={left.m} />
      <span className="family-child">{link('left', left.index)}{child}{link('right', right.index)}</span>
      <FamilyWho m={right.m} />
    </div>
  );
}
