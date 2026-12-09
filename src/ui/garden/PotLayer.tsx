import type { CSSProperties } from 'react';
import { GARDEN, POT } from '../../game/content';
import { CORNER_COLUMNS, CORNERS } from '../../game/corners';
import { plotStatus } from '../../game/growth';
import type { Pot } from '../../game/pots';
import type { ViewProps } from '../viewProps';
import { potIcon } from './labels';

const ROWS = GARDEN.size / GARDEN.columns;

/** Where corner `c` sits over the plot grid. */
const potPos = (c: number): CSSProperties => ({
  left: `calc(${c % CORNER_COLUMNS} * (100% + var(--gap)) / ${GARDEN.columns} - var(--gap) / 2)`,
  top: `calc(${Math.floor(c / CORNER_COLUMNS)} * (100% + var(--gap)) / ${ROWS} - var(--gap) / 2)`,
});

/** Herb pots on plot corners (KC, 2026-12-08); empty corners show a ＋ while you're looking at herbs. */
export function PotLayer({ s, now, ui, actions, herbsOpen }: ViewProps & { herbsOpen: boolean }) {
  return Array.from({ length: CORNERS }, (_, c) => {
    const pot = s.pots[c];
    if (pot) return <PotButton key={c} corner={c} pot={pot} now={now} selected={ui.selectedPot === c} onTap={actions.tapPot} />;
    if (!herbsOpen || ui.kind !== 'herb') return null;
    return <PotSpot key={c} corner={c} affordable={s.coins >= POT.cost} onPlace={actions.placePot} />;
  });
}

/** An empty corner: place a pot here (one you can't pay for yet answers with a callout, R2 #14). */
const PotSpot = ({ corner, affordable, onPlace }: { corner: number; affordable: boolean; onPlace(c: number, at: Element): void }) => (
  <button className="pot-spot" style={potPos(corner)} data-action="place-pot" data-corner={corner} aria-disabled={affordable ? undefined : true}
    aria-label={`Place a pot: ${POT.cost} coins`} data-tip={`Place a pot: ${POT.cost} 🪙`} onClick={(e) => onPlace(corner, e.currentTarget)}>＋</button>
);

/** A pot: empty, growing (🌱) or full (its herb). Tap to plant or select it. */
function PotButton({ corner, pot, now, selected, onTap }: {
  corner: number; pot: Pot; now: number; selected: boolean; onTap(c: number): void;
}) {
  const sel = selected ? ' selected' : '';
  if (!pot.herb) {
    return (
      <button className={`pot empty${sel}`} style={potPos(corner)} data-action="pot" data-corner={corner} data-tip="Empty pot"
        onClick={() => onTap(corner)} />
    );
  }
  const full = plotStatus(pot.herb, now).kind === 'ready';
  return (
    <button className={`pot ${full ? 'full' : 'growing'}${sel}`} style={potPos(corner)} data-action="pot" data-corner={corner}
      onClick={() => onTap(corner)}>
      {potIcon(pot.herb.plant, full)}
    </button>
  );
}
