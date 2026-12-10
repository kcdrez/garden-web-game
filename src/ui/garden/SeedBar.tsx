import { PLANTS } from '../../game/content';
import { linesWithSeeds } from '../../game/lineSeeds';
import { nextSeedIn, seenKinds, seenSeeds } from '../../game/seedReveal';
import { seedShortfall } from '../../game/seeds';
import { KindTabs } from '../common/KindTabs';
import { activeLine } from '../uiState';
import type { ViewProps } from '../viewProps';
import { LinePacket } from './LinePacket';
import { NextSeedPacket } from './NextSeedPacket';
import { SeedChip } from './SeedChip';
import { trayKind } from './labels';

/**
 * Pick a seed, then tap a plot (buys one if you have none). Only seeds you've met show, then one
 * dimmed "next" seed as a goal (in its own kind's tab only, D39), then each mother's line seeds while her pouch has some; the kind tabs show once a second kind has seeds (R2, rails 1B).
 */
export function SeedBar({ s, now, ui, actions }: ViewProps) {
  const kinds = seenKinds(s);
  const kind = trayKind(ui.kind, kinds);
  const next = nextSeedIn(s, kind);
  const line = activeLine(s, ui);
  const lines = linesWithSeeds(s).filter((i) => PLANTS[s.mothers![i].plant].kind === kind);
  return (
    <div className="seed-row">
      {kinds.length > 1 && <KindTabs kinds={kinds} shown={kind} actions={actions} />}
      <div className="seeds">
        {seenSeeds(s, kind).map((id) => (
          <SeedChip key={id} s={s} id={id} selected={line === null && id === ui.selectedSeed} short={seedShortfall(s, id, now)} onSelect={actions.selectSeed} />
        ))}
        {lines.map((i) => <LinePacket key={`line-${i}`} m={s.mothers![i]} index={i} selected={i === line} onSelect={actions.selectLine} />)}
        {next && <NextSeedPacket id={next} onTap={actions.explainNextSeed} />}
      </div>
    </div>
  );
}
