import { PERSONALITIES, PLANTS } from '../game/content';
import { giftLabel, giftOdds, giftStatus, oddsPercent } from '../game/friends';
import type { GameState } from '../game/state';
import type { Actions } from './App';
import { GiftChip } from './Friends';
import { formatDuration } from './format';
import { hasPlantArt, PlantArt } from './PlantArt';

/**
 * The mother garden (B+ test 1: a plain panel, no canvas or arranging). Each mother: her art in
 * her colour, name, personality and kind, and her gift (tap to collect).
 */
export function MothersTab({ s, now, actions }: { s: GameState; now: number; actions: Actions }) {
  const mothers = s.mothers ?? [];
  return (
    <div className="mother-garden">
      {mothers.map((m, i) => {
        const gift = giftStatus(m, m, now);
        const personality = PERSONALITIES[m.personality];
        return (
          <div key={i} className="mother" data-role="mother" data-mother={i}>
            <span className="plot-icon">{m.colour && hasPlantArt(m.plant) ? <PlantArt plant={m.plant} colour={m.colour} stage="grown" /> : PLANTS[m.plant].emoji}</span>
            <strong>{m.name}</strong>
            <span className="muted">{personality.name} {PLANTS[m.plant].name.toLowerCase()}</span>
            <GiftChip gift={gift} label={giftLabel(oddsPercent(giftOdds(m)))} onCollect={() => actions.collectMotherGift(i)}
              data={{ 'data-action': 'collect-mother-gift', 'data-mother': i }} />
            {gift.kind === 'ripening' && <span className="muted">in {formatDuration(gift.remainingMs)}</span>}
          </div>
        );
      })}
    </div>
  );
}
