import { PLANTS, type PlantId } from '../../game/content';
import { linesWithSeeds } from '../../game/lineSeeds';
import { nextSeedIn, seenKinds, seenSeeds } from '../../game/seedReveal';
import { untriedRelative } from '../../game/seeding';
import { hasSign, nextRelative } from '../../game/seedSigns';
import { seedShortfall } from '../../game/seeds';
import { KindLabel } from '../common/KindLabel';
import { KindTabs } from '../common/KindTabs';
import { useAddedSince } from '../common/useAddedSince';
import { useArrivedHere } from '../common/useArrivedHere';
import { activeLine, activeSeedling } from '../uiState';
import type { ViewProps } from '../viewProps';
import { placePotShown } from './cornerView';
import { KindSign } from './KindSign';
import { LinePacket } from './LinePacket';
import { PlacePotButton } from './PlacePotButton';
import { SeedChip } from './SeedChip';
import { SeedlingPacket } from './SeedlingPacket';
import { trayKind } from './labels';

/**
 * Pick a seed, then tap a plot (buys one if you have none). Only seeds you've met show, then each mother's
 * line seeds while her pouch has some, then pairs' seedlings (test 2), then the one "next" seed as a goal (in its own kind's tab only, D39):
 * a short packet like any other, which selects (#99). Above them, the kind's name, which becomes the kind
 * tabs once a second kind has seeds (#56, rails 1B). Veggies, Flowers and Fruits end with a row-marker sign (D164). A kind that appears, and the gift packet when it lands, show it once (tutorial §2); so does a kind a seed
 * head gives (D76), marked New until tried. On the Herbs tab, `🪴 Place a pot` enters the placing mode (D147 item 6).
 */
export function SeedBar({ s, now, ui, actions }: ViewProps) {
  const kinds = seenKinds(s);
  const kind = trayKind(ui.kind, kinds);
  const freshKinds = useAddedSince(kinds);
  const giftPop = useArrivedHere(s.giftSeeds.length > 0, kind);
  const fromSeedHead = useAddedSince(s.relatives);
  const next = nextSeedIn(s, kind);
  const line = activeLine(s, ui);
  const lines = linesWithSeeds(s).filter((i) => PLANTS[s.mothers![i].plant].kind === kind);
  const seedling = activeSeedling(s, ui);
  const seedlings = s.seedlings.flatMap((sd, i) => (PLANTS[sd.plant].kind === kind ? [i] : []));
  const shopPick = line === null && seedling === null;
  const placePot = kind === 'herb' && placePotShown(s, ui);
  const packet = (id: PlantId) => (
    <SeedChip key={id} s={s} id={id} selected={shopPick && id === ui.selectedSeed} short={seedShortfall(s, id, now)}
      pop={(giftPop && s.giftSeeds.includes(id)) || fromSeedHead.includes(id)} fresh={untriedRelative(s, id)} onSelect={actions.selectSeed} />
  );
  return (
    <div className="seed-row">
      {kinds.length > 1 ? <KindTabs kinds={kinds} fresh={freshKinds} shown={kind} actions={actions} /> : <KindLabel kind={kind} />}
      <div className="seeds">
        {seenSeeds(s, kind).map(packet)}
        {lines.map((i) => <LinePacket key={`line-${i}`} m={s.mothers![i]} index={i} selected={i === line} onSelect={actions.selectLine} />)}
        {seedlings.map((i) => (
          <SeedlingPacket key={`seedling-${i}`} s={s} seedling={s.seedlings[i]} index={i} selected={i === seedling}
            onSelect={actions.selectSeedling} />
        ))}
        {next && packet(next)}
        {hasSign(s, kind) && <KindSign kind={kind} next={nextRelative(s, kind)} on={ui.signOn} onToggle={actions.toggleSign} />}
      </div>
      {placePot && <PlacePotButton onPlace={actions.startPlacingPot} />}
    </div>
  );
}
