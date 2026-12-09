import { nextSeed, seenKinds, seenSeeds } from '../../game/seedReveal';
import { seedShortfall } from '../../game/seeds';
import { KindTabs } from '../common/KindTabs';
import type { ViewProps } from '../viewProps';
import { NextSeedPacket } from './NextSeedPacket';
import { SeedChip } from './SeedChip';
import { trayKind } from './labels';

/**
 * Pick a seed, then tap a plot (buys one if you have none). Only seeds you've met show, then one
 * dimmed "next" seed as a goal; the kind tabs show once a second kind has seeds (R2, rails 1B).
 */
export function SeedBar({ s, now, ui, actions }: ViewProps) {
  const kinds = seenKinds(s);
  const next = nextSeed(s);
  return (
    <div className="seed-row">
      {kinds.length > 1 && <KindTabs kinds={kinds} shown={trayKind(ui.kind, kinds)} actions={actions} />}
      <div className="seeds">
        {seenSeeds(s, trayKind(ui.kind, kinds)).map((id) => (
          <SeedChip key={id} s={s} id={id} selected={id === ui.selectedSeed} short={seedShortfall(s, id, now)} onSelect={actions.selectSeed} />
        ))}
        {next && <NextSeedPacket id={next} onTap={actions.selectSeed} />}
      </div>
    </div>
  );
}
