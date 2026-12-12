import { useEffect, useRef, useState } from 'react';
import type { ViewProps } from '../viewProps';
import { CradleCell } from './CradleCell';
import { HiveChip } from './HiveChip';
import { ZoneTitle } from '../common/ZoneTitle';
import { rowListLabel, rowSummary } from './labels';
import { nextEvent, rowCells } from './rowView';

/** The first place that waits for the player, brought into view (and focused, on a tap of the summary). */
function showFirstNeed(list: HTMLElement | null, focus: boolean): void {
  const cell = list?.querySelector<HTMLElement>('[data-needs]');
  cell?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  if (focus) cell?.focus();
}

/**
 * The cradle row at the top of the Meadow (D225, Arthur's layout note): the summary line (a tap goes to the first place
 * that needs you), the hive chip, then every place in arrival order as a labelled list. On load the row shows the first
 * place that needs you, and the summary is read once (polite). [PLACEHOLDER: the look, cradles not slots, D215]
 */
export function CradleRow(props: ViewProps) {
  const cells = rowCells(props.s, props.now);
  const summary = rowSummary(cells, nextEvent(props.s, cells, props.now), props.now);
  const [onLoad] = useState(summary);
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => showFirstNeed(list.current, false), []);
  return (
    <div className="cradle" data-role="cradle-row">
      <ZoneTitle zone="nursery" />
      <button className="cradle-summary" data-action="row-summary" onClick={() => showFirstNeed(list.current, true)}>{summary}</button>
      <p className="sr-only" role="status">{onLoad}</p>
      <div className="cradle-scroll">
        <HiveChip {...props} />
        <ul className="cradle-cells" role="list" aria-label={rowListLabel(cells.length)} ref={list}>
          {cells.map((cell) => <CradleCell key={cell.spot} {...props} cell={cell} />)}
        </ul>
      </div>
    </div>
  );
}
