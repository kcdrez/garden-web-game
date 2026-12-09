import { useEffect, useState } from 'react';
import { settle } from '../game/settle';
import type { GameState } from '../game/state';
import { gameNow, resetClock } from '../clock';
import type { DevGift } from './dev/DevPanel';
import { clearGame, loadGame, saveGame } from '../storage';
import type { Apply } from './actions/types';
import type { Say } from './useToast';

/**
 * The game and the time it's drawn at. `s` is the game with finished timers applied (and saved);
 * `apply` runs a rule; `tick` moves the time to now.
 */
export function useGame(say: Say) {
  const [game, setGame] = useState<GameState>(() => loadGame(gameNow()));
  const [now, setNow] = useState(() => gameNow());
  const keep = (g: GameState) => {
    setGame(g);
    saveGame(g);
  };

  // Apply finished timers (plot builds, well upgrades, research) so they're saved.
  const s = settle(game, now);
  useEffect(() => {
    if (s !== game) keep(s);
  }, [s, game]);

  /** Run a game rule now; on success keep the new state, else show why not. */
  const apply: Apply = (run, success) => {
    const t = gameNow();
    const r = run(game, t);
    if (r.ok) {
      keep(r.state);
      say(success);
    } else {
      say(r.error, 'error');
    }
    setNow(t);
    return r.ok;
  };

  /** Dev: add coins and honey. */
  const give = ({ coins = 0, honey = 0, notes = 0 }: DevGift) =>
    keep({ ...game, coins: game.coins + coins, honey: game.honey + honey, notes: game.notes + notes });

  /** Dev: erase the save and start over (after asking). Returns whether it did. */
  const reset = () => {
    if (!confirm('Start a new garden? This erases your save.')) return false;
    clearGame();
    resetClock();
    const t = gameNow();
    setGame(loadGame(t));
    setNow(t);
    return true;
  };

  return { game, s, now, apply, give, reset, tick: () => setNow(gameNow()) };
}
