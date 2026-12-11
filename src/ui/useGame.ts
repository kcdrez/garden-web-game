import { useEffect, useRef, useState } from 'react';
import { settle } from '../game/settle';
import type { GameState } from '../game/state';
import { gameNow, resetClock } from '../clock';
import type { DevGift } from './dev/DevPanel';
import { clearGame, loadGame, saveGame } from '../storage';
import { acceptsSave, freshGame, openedGame } from '../mode';
import type { Apply } from './actions/types';
import type { Say, SayUndo } from './useToast';
import { undoState, undoTicket, type UndoTicket } from '../game/undo';

/**
 * The game and the time it's drawn at. `s` is the game with finished timers applied (and saved);
 * `apply` runs a rule; `tick` moves the time to now.
 */
export function useGame(say: Say, sayUndo: SayUndo) {
  const [game, setGame] = useState<GameState>(() => openedGame(loadGame(gameNow(), freshGame, acceptsSave), gameNow()));
  const [now, setNow] = useState(() => gameNow());
  /** Counts the player's changes, so an Undo only applies while nothing else has changed since. */
  const changes = useRef(0);
  const keep = (g: GameState) => {
    setGame(g);
    saveGame(g);
  };
  const change = (g: GameState) => {
    changes.current++;
    keep(g);
  };

  /** Put the game back as it was before an action, if nothing else changed since. */
  const undoTo = (ticket: UndoTicket<GameState>) => () => {
    const before = undoState(ticket, changes.current);
    if (!before) return say('Too late to undo: the garden changed since', 'error');
    change(before);
    setNow(gameNow());
  };

  // Apply finished timers (plot builds, well upgrades, research) so they're saved.
  const s = settle(game, now);
  useEffect(() => {
    if (s !== game) keep(s);
  }, [s, game]);

  /** Run a game rule now; on success keep the new state (with Undo at `undoAt`, if given), else show why not. */
  const apply: Apply = (run, success, undoAt) => {
    const t = gameNow();
    const r = run(game, t);
    if (r.ok) {
      change(r.state);
      if (undoAt) sayUndo(success, undoTo(undoTicket(game, changes.current)), undoAt);
      else say(success);
    } else {
      say(r.error, 'error');
    }
    setNow(t);
    return r.ok;
  };

  /** Save a mark that isn't a player's change (a line they've now heard, D50): no toast, and an Undo still works. */
  const mark = (run: (g: GameState) => GameState) =>
    setGame((g) => {
      const next = run(g);
      if (next !== g) saveGame(next);
      return next;
    });

  /** Dev: add coins and honey. */
  const give = ({ coins = 0, honey = 0, notes = 0 }: DevGift) =>
    change({ ...game, coins: game.coins + coins, honey: game.honey + honey, notes: game.notes + notes });

  /** Dev: change the garden by `run` now (Learn), with no toast. */
  const edit = (run: (g: GameState, now: number) => GameState) => {
    const t = gameNow();
    change(run(game, t));
    setNow(t);
  };

  /** Dev: replace the save with `build`'s game, on a fresh 1× clock (Reset, Jump to; a dialog asked first). */
  const replace = (build: (now: number) => GameState) => {
    resetClock();
    const t = gameNow();
    changes.current++;
    keep(openedGame(build(t), t));
    setNow(t);
  };

  /** Dev: erase the save and start over. */
  const reset = () => {
    clearGame();
    replace((t) => loadGame(t, freshGame, acceptsSave));
  };

  return { game, s, now, apply, mark, give, edit, reset, replace, tick: () => setNow(gameNow()) };
}
