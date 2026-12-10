import { useRef, type CSSProperties } from 'react';
import { GARDEN } from '../../game/content';
import { areaOpen } from '../../game/plotUnlocks';
import { previewIcon, previewTiles } from '../uiState';
import type { ViewProps } from '../viewProps';
import { Meadow } from './Meadow';
import { DESKTOP, useMediaQuery } from '../common/useMediaQuery';
import { useOutsideClose } from '../common/useOutsideClose';
import { Dock } from './Dock';
import { LoosePotChip } from './LoosePotChip';
import { PotLayer } from './PotLayer';
import { PotModeBar } from './PotModeBar';
import { Tile } from './Tile';
import { useKeepPlotFocus } from './useKeepPlotFocus';

/** A tile in the fenced area (any one tells whether it's open). */
const FENCED_TILE = Array.from({ length: GARDEN.size }, (_, i) => i).find((i) => GARDEN.areaOf(i) !== 0) ?? 0;

/** Overlays that belong to the bed while placing a pot (a ＋'s details, a callout, the Undo toast): tapping them isn't "outside". */
const BED_OVERLAYS = '[role="alertdialog"], .details-pop, .callout, .toast-viewport';

/** The previewed plots' herb icon (D151 item 6), for their CSS. */
const previewStyle = (icon: string): CSSProperties => ({ '--preview-icon': `"${icon}"` }) as CSSProperties;

/**
 * The garden: the 🪴 placing mode's bar (D147 item 6), the wooden bed (plots and pots), the pots waiting by it (D52), and
 * under it the dock (seed tray and info; on desktop it's the Seeds place, D47). Esc or a tap outside it ends placing.
 */
export function Garden(props: ViewProps) {
  const { s, ui, actions } = props;
  const desktop = useMediaQuery(DESKTOP);
  const garden = useRef<HTMLElement>(null);
  useOutsideClose(garden, !!ui.placing, actions.stopPlacingPot, BED_OVERLAYS);
  useKeepPlotFocus(garden);
  const previewed = previewTiles(s, ui);
  return (
    <section className="garden" aria-label="Garden" ref={garden}>
      {ui.placing && <PotModeBar onDone={actions.stopPlacingPot} />}
      <div className="bed">
        <div className="plots" style={previewStyle(previewIcon(s, ui))}>
          {s.plots.map((_, i) => (areaOpen(s, i) ? <Tile key={i} {...props} index={i} previewed={previewed.includes(i)} /> : null))}
          {!areaOpen(s, FENCED_TILE) && <Meadow {...props} />}
          <PotLayer {...props} />
        </div>
      </div>
      <LoosePotChip loose={s.loosePots} onTap={actions.startPlacingPot} />
      {!desktop && <Dock {...props} />}
    </section>
  );
}
