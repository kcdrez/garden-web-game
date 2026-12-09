import type { GameState } from '../../game/state';
import { WaterPill } from './WaterPill';

/** The currencies at the top: water, coins, honey and notes. */
export function ResourceBar({ s, now, splashing }: { s: GameState; now: number; splashing: boolean }) {
  return (
    <div className="resources">
      <WaterPill s={s} now={now} splashing={splashing} />
      <span className="res" data-tip="Coins: for seeds, plots and upgrades">🪙 <span className="num">{s.coins}</span></span>
      {/* Honey and notes show from the start, so you wonder what they're for (KC, 2026-12-08). */}
      <span className="res" data-tip="Honey: the bees make it from flowers. For the Almanac (research).">
        🍯 <span className="num">{s.honey}</span>
      </span>
      <span className="res" data-tip="Notes: put a harvest in the Almanac instead of selling it. For research.">
        📖 <span className="num">{s.notes}</span>
      </span>
    </div>
  );
}
