import { useEffect, useState } from 'react';
import { PETALS, PLANTS, PLANT_IDS, researchName, type BPlusPace } from '../game/content';
import type { GameState, Result } from '../game/state';
import { collectGift, letItStay } from '../game/friends';
import { collectMotherGift, graduate, motherGiftStatus } from '../game/mothers';
import { plotStatus } from '../game/growth';
import { upgradeWell } from '../game/well';
import { buySeed, seedUnlocked, sellSeed } from '../game/seeds';
import { startResearch } from '../game/research';
import { buildHive } from '../game/hive';
import { unlockPlot } from '../game/plotUnlocks';
import { buyAndPlant, removePlant } from '../game/plots';
import { harvest, harvestValue, notesValue } from '../game/harvest';
import { pickHerb, placePot, plantHerb, removeHerb } from '../game/pots';
import { fillPetal } from '../game/petals';
import { giftStatus } from '../game/gifts';
import { settle } from '../game/settle';
import { restMother, wakeMother } from '../game/restSwitch';
import { gameNow, resetClock } from '../clock';
import { clearGame, loadGame, loadPace, loadTab, saveGame, savePace, saveTab } from '../storage';
import { CURRENCY_EMOJI } from './format';
import { Garden } from './Garden';
import { Panels } from './Panels';
import type { Actions } from './actions/types';
import { startingUi, type UiState } from './uiState';
import { DevPanel } from './dev/DevPanel';
import { ResourceBar } from './header/ResourceBar';
import { useWellSplash } from './header/useWellSplash';
import { Toast } from './Toast';
import { useToast } from './useToast';

export function App() {
  const [game, setGame] = useState<GameState>(() => loadGame(gameNow()));
  const [now, setNow] = useState(() => gameNow());
  const [ui, setUi] = useState<UiState>(() => startingUi(loadTab() ?? 'well'));
  // B+ timer divisors (dev). Later B+ rules take this as an argument, like `now`.
  const [pace, setPace] = useState<BPlusPace>(loadPace);
  const { toast, say } = useToast();
  const patchUi = (p: Partial<UiState>) => setUi((u) => ({ ...u, ...p }));

  // The clock: computed state is redrawn once a second (React only touches what changed).
  useEffect(() => {
    const t = setInterval(() => setNow(gameNow()), 1000);
    return () => clearInterval(t);
  }, []);

  // Apply finished timers (plot builds, well upgrades, research) so they're saved.
  const s = settle(game, now);
  useEffect(() => {
    if (s !== game) {
      setGame(s);
      saveGame(s);
    }
  }, [s, game]);

  const splash = useWellSplash(s, now, say);

  /** Run a game rule now; on success keep the new state, else show why not. */
  const apply = (run: (g: GameState, t: number) => Result, success: string) => {
    const t = gameNow();
    const r = run(game, t);
    if (r.ok) {
      setGame(r.state);
      saveGame(r.state);
      say(success);
    } else {
      say(r.error, 'error');
    }
    setNow(t);
    return r.ok;
  };

  const actions: Actions = {
    selectSeed: (id) => patchUi({ selectedSeed: id }),
    setKind: (kind) => {
      // Keep the planting seed in the kind you're looking at.
      const selectedSeed = PLANTS[ui.selectedSeed].kind === kind
        ? ui.selectedSeed
        : PLANT_IDS.find((id) => PLANTS[id].kind === kind && seedUnlocked(game, id)) ?? ui.selectedSeed;
      patchUi({ kind, selectedSeed });
    },
    plant: (plot) => apply((g, t) => buyAndPlant(g, plot, ui.selectedSeed, t), ''),
    harvest: (plot, use) => {
      const p = game.plots[plot];
      const msg = !p ? '' : use === 'bees' ? `${PLANTS[p.plant].emoji} → 🐝` : use === 'notes' ? `+${notesValue(p.plant)} 📖` : `+${harvestValue(p.plant)} 🪙`;
      apply((g, t) => harvest(g, plot, t, use), msg);
    },
    removePlant: (plot) => {
      const p = game.plots[plot];
      if (!p) return;
      const name = PLANTS[p.plant].name;
      const seedBack = !p.picks && plotStatus(p, gameNow()).kind !== 'ready';
      const ask = seedBack
        ? `Dig up this ${name}? You get the seed back, but not the water.`
        : `Dig up this ${name}? The plot will be free, but nothing comes back.`;
      if (!confirm(ask)) return;
      apply((g, t) => removePlant(g, plot, t), seedBack ? `Dug up the ${name}; the seed is back in your bag.` : `Dug up the ${name}.`);
    },
    unlockPlot: (plot) => apply((g, t) => unlockPlot(g, t, plot), 'Building a new plot.'),
    // ---------- Herb pots ----------
    placePot: (corner) => {
      if (apply((g, t) => placePot(g, corner, t), 'Placed a pot.')) patchUi({ selectedPot: corner });
    },
    tapPot: (corner) => {
      const pot = game.pots[corner];
      // An empty pot plants the selected herb; otherwise tapping selects the pot (its buttons show under the garden).
      if (pot && !pot.herb && PLANTS[ui.selectedSeed].kind === 'herb') apply((g, t) => plantHerb(g, corner, ui.selectedSeed, t), '');
      patchUi({ selectedPot: ui.selectedPot === corner && pot?.herb ? null : corner, selectedFriend: null });
    },
    pickHerb: (use) => {
      if (ui.selectedPot === null) return;
      const herb = game.pots[ui.selectedPot]?.herb;
      const corner = ui.selectedPot;
      apply((g, t) => pickHerb(g, corner, t, use), !herb ? '' : use === 'notes' ? `+${notesValue(herb.plant)} 📖` : `+${harvestValue(herb.plant)} 🪙`);
    },
    removeHerb: () => {
      const corner = ui.selectedPot;
      const herb = corner === null ? null : game.pots[corner]?.herb;
      if (corner === null || !herb) return;
      const seedBack = !herb.picks && plotStatus(herb, gameNow()).kind !== 'ready';
      if (!confirm(`Dig up this ${PLANTS[herb.plant].name}? ${seedBack ? 'You get the seed back, but not the water.' : 'Nothing comes back.'} The pot stays.`)) return;
      apply((g, t) => removeHerb(g, corner, t), `Dug up the ${PLANTS[herb.plant].name}.`);
    },
    closePot: () => patchUi({ selectedPot: null }),
    // ---------- B+ friends ----------
    letItStay: (plot) => {
      const p = game.plots[plot];
      if (!p || !confirm(`Let this ${PLANTS[p.plant].name} stay? She becomes a friend and gives gifts, but can't be harvested any more.`)) return;
      const t = gameNow();
      const r = letItStay(game, plot, t, pace);
      const friend = r.ok ? r.state.plots[plot]?.friend : undefined;
      if (apply(() => r, friend ? `💛 ${friend.name} is staying!` : '')) patchUi({ selectedFriend: plot, selectedPot: null });
    },
    selectFriend: (plot) => patchUi({ selectedFriend: plot === ui.selectedFriend ? null : plot, selectedPot: null }),
    collectGift: (plot) => {
      const p = game.plots[plot];
      const t = gameNow();
      const g = p?.friend ? giftStatus(p, p.friend, t) : null;
      apply((st, at) => collectGift(st, plot, at, pace), g?.kind === 'ripe' ? `+${g.amount} ${CURRENCY_EMOJI[g.currency]} from ${p!.friend!.name}` : '');
    },
    fillPetal: (plot, petal) => {
      const name = game.plots[plot]?.friend?.name ?? '';
      apply((g, t) => fillPetal(g, plot, petal, t), `${PETALS[petal].emoji} ${name}'s ${PETALS[petal].name} petal is filled.`);
    },
    graduate: (plot) => {
      const name = game.plots[plot]?.friend?.name;
      if (!name || !confirm(`Graduate ${name}? She leaves this plot for the mother garden and keeps giving gifts there.`)) return;
      // Show her arriving: the mother garden tab appears with the first graduation.
      if (apply((g, t) => graduate(g, plot, t, pace), `🎓 ${name} moved to the mother garden.`)) {
        saveTab('mothers');
        patchUi({ selectedFriend: null, tab: 'mothers' });
      }
    },
    collectMotherGift: (index) => {
      const m = game.mothers?.[index];
      const g = m ? motherGiftStatus(m, gameNow()) : null;
      apply((st, at) => collectMotherGift(st, index, at, pace), g?.kind === 'ripe' ? `+${g.amount} ${CURRENCY_EMOJI[g.currency]} from ${m!.name}` : '');
    },
    restMother: (index) => {
      const name = game.mothers?.[index]?.name ?? '';
      apply((g, t) => restMother(g, index, t), `🌙 ${name} is resting.`);
    },
    wakeMother: (index, restInstead) => {
      const name = game.mothers?.[index]?.name ?? '';
      const other = restInstead === undefined ? null : game.mothers?.[restInstead]?.name;
      apply((g, t) => wakeMother(g, index, t, restInstead), other ? `💧 ${name} drinks; 🌙 ${other} rests.` : `💧 ${name} is awake.`);
    },
    // ---------- Panels ----------
    buy: (id) => {
      apply((g, t) => buySeed(g, id, t), `Bought a ${PLANTS[id].name} seed.`);
      patchUi({ selectedSeed: id });
    },
    returnSeed: (id) => apply((g, t) => sellSeed(g, id, t), `Returned a ${PLANTS[id].name} seed.`),
    research: (id) => apply((g, t) => startResearch(g, id, t), `Studying ${researchName(id)}.`),
    buildHive: () => apply(buildHive, 'Building a beehive.'),
    upgradeWell: () => apply(upgradeWell, 'Making the well bigger.'),
    setTab: (tab) => {
      saveTab(tab);
      patchUi({ tab });
    },
  };

  // ---------- Dev widget ----------
  const changePace = (p: BPlusPace) => {
    setPace(p);
    savePace(p);
  };
  const give = (coins: number, honey: number) => {
    const g = { ...game, coins: game.coins + coins, honey: game.honey + honey };
    setGame(g);
    saveGame(g);
  };
  const reset = () => {
    if (!confirm('Start a new garden? This erases your save.')) return;
    clearGame();
    resetClock();
    const t = gameNow();
    setGame(loadGame(t));
    setNow(t);
    splash.forget();
    patchUi({ selectedSeed: 'radish', selectedPot: null, selectedFriend: null });
    say('Fresh garden!');
  };

  return (
    <>
      <header>
        <h1>🌼 My Garden</h1>
        <ResourceBar s={s} now={now} splashing={splash.splashing} />
      </header>

      <main>
        <Garden s={s} now={now} ui={ui} actions={actions} />
        <Panels s={s} now={now} ui={ui} actions={actions} />
      </main>

      <DevPanel pace={pace} onPace={changePace} onGive={give} onReset={reset} onClock={() => setNow(gameNow())} />
      <Toast toast={toast} />
    </>
  );
}
