import type { CSSProperties } from 'react';
import { GARDEN, POT } from '../../game/content';
import { CORNER_COLUMNS, CORNERS } from '../../game/corners';
import { plotStatus } from '../../game/growth';
import { cornerHasOpenPlot, type Pot } from '../../game/pots';
import type { ViewProps } from '../viewProps';
import { potIcon, potSpotTip } from './labels';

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
    return <PotSpot key={c} corner={c} hasOpenPlot={cornerHasOpenPlot(s, c)} affordable={s.coins >= POT.cost} onPlace={actions.placePot} />;
  });
}

/**
 * An empty corner: place a pot here. One you can't place yet (no coins, or every plot beside it
 * locked, KC #38) is dimmed and answers with a callout (R2 #14).
 */
function PotSpot({ corner, hasOpenPlot, affordable, onPlace }: {
  corner: number; hasOpenPlot: boolean; affordable: boolean; onPlace(c: number, at: Element): void;
}) {
  const tip = potSpotTip(hasOpenPlot);
  return (
    <button className="pot-spot" style={potPos(corner)} data-action="place-pot" data-corner={corner}
      aria-disabled={hasOpenPlot && affordable ? undefined : true} aria-label={tip} data-tip={tip} onClick={(e) => onPlace(corner, e.currentTarget)}>＋</button>
  );
}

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
