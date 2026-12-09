import { useEffect, useRef, useState } from 'react';
import { BPLUS_PACE_CHOICES, PETALS, PLANTS, PLANT_IDS, researchName, type BPlusPace, type BPlusTimer, type PetalId, type PlantId, type PlantKind, type ResearchId } from '../game/content';
import type { GameState, Result } from '../game/state';
import { collectGift, letItStay } from '../game/friends';
import { collectMotherGift, graduate, motherGiftStatus } from '../game/mothers';
import { plotStatus } from '../game/growth';
import { wellBatch, upgradeWell, waterAt } from '../game/well';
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
import { gameNow, getSpeed, resetClock, setSpeed, skip } from '../clock';
import { clearGame, loadGame, loadPace, saveGame, savePace } from '../storage';
import { CURRENCY_EMOJI, formatDuration } from './format';
import { Garden } from './Garden';
import { Panels, type Tab } from './Panels';

/** Everything a tap can do. Components call these; App applies them to the game. */
export interface Actions {
  selectSeed(id: PlantId): void;
  setKind(kind: PlantKind): void;
  plant(plot: number): void;
  harvest(plot: number, use: 'sell' | 'bees' | 'notes'): void;
  removePlant(plot: number): void;
  unlockPlot(plot: number): void;
  placePot(corner: number): void;
  tapPot(corner: number): void;
  pickHerb(use: 'sell' | 'notes'): void;
  removeHerb(): void;
  closePot(): void;
  letItStay(plot: number): void;
  /** Tap a friend: her card shows under the garden (tap again or ✕ to close). */
  selectFriend(plot: number | null): void;
  collectGift(plot: number): void;
  fillPetal(plot: number, petal: PetalId): void;
  /** A ready friend leaves her plot for the mother garden. */
  graduate(plot: number): void;
  /** Collect a mother's ripe gift (index in the mother garden). */
  collectMotherGift(index: number): void;
  /** 🌙 Rest a mother (she stops drinking; her gift waits). */
  restMother(index: number): void;
  /** 💧 Wake a resting mother; with every seat taken, `restInstead` rests in her place. */
  wakeMother(index: number, restInstead?: number): void;
  buy(id: PlantId): void;
  returnSeed(id: PlantId): void;
  research(id: ResearchId): void;
  buildHive(): void;
  upgradeWell(): void;
  setTab(tab: Tab): void;
}

export interface UiState {
  selectedSeed: PlantId;
  /** Which kind of seed the seed bar and shop show (sub-tabs). */
  kind: PlantKind;
  /** The herb pot you tapped (its plots light up and its buttons show under the garden), or null. */
  selectedPot: number | null;
  /** The friend plot you tapped (her card shows under the garden), or null. */
  selectedFriend: number | null;
  tab: Tab;
}

type Toast = { text: string; kind: 'ok' | 'error'; id: number };

export function App() {
  const [game, setGame] = useState<GameState>(() => loadGame(gameNow()));
  const [now, setNow] = useState(() => gameNow());
  const [ui, setUi] = useState<UiState>(() => ({
    selectedSeed: 'radish',
    kind: 'veggie',
    selectedPot: null,
    selectedFriend: null,
    tab: (localStorage.getItem('garden.tab') as Tab | null) ?? 'well',
  }));
  const [devOpen, setDevOpen] = useState(() => localStorage.getItem('garden.devOpen') === '1');
  const [speed, setSpeedUi] = useState(getSpeed);
  // B+ timer divisors (dev). Later B+ rules take this as an argument, like `now`.
  const [pace, setPace] = useState<BPlusPace>(loadPace);
  const [toast, setToast] = useState<Toast | null>(null);
  const [splashUntil, setSplashUntil] = useState(0);
  const lastWater = useRef<number | null>(null);

  const say = (text: string, kind: Toast['kind'] = 'ok') => {
    if (text) setToast({ text, kind, id: Date.now() + Math.random() });
  };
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

  // A batch of water arrived: a small splash (KC, 2026-12-08).
  // Water is fractional inside (mothers' upkeep comes off each batch); it shows whole.
  const water = Math.floor(waterAt(s, now).amount);
  useEffect(() => {
    if (lastWater.current !== null && water > lastWater.current) {
      say(`💧 +${water - lastWater.current}: the well filled up`);
      setSplashUntil(Date.now() + 1500);
    }
    lastWater.current = water;
  }, [water]);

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
        localStorage.setItem('garden.tab', 'mothers');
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
      localStorage.setItem('garden.tab', tab);
      patchUi({ tab });
    },
  };

  // ---------- Currency bar ----------
  const w = waterAt(s, now);
  // A thin bar under the water number shows progress to the next batch (no text, so nothing jumps).
  const batch = wellBatch(s);
  const waterProgress = w.nextInMs === null ? 1 : 1 - w.nextInMs / batch.everyMs;
  const waterTip = `Water: each crop needs some. ${w.nextInMs === null ? 'The well is full.' : `+${batch.amount} in ${formatDuration(w.nextInMs)}`}`;

  // ---------- Dev widget ----------
  const toggleDev = () => {
    localStorage.setItem('garden.devOpen', devOpen ? '0' : '1');
    setDevOpen(!devOpen);
  };
  const changePace = (timer: BPlusTimer, divisor: number) => {
    const p = { ...pace, [timer]: divisor };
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
    lastWater.current = null;
    setSpeedUi(getSpeed());
    patchUi({ selectedSeed: 'radish', selectedPot: null, selectedFriend: null });
    say('Fresh garden!');
  };

  return (
    <>
      <header>
        <h1>🌼 My Garden</h1>
        <div className="resources">
          <span className={`res water${Date.now() < splashUntil ? ' splash' : ''}`} data-tip={waterTip}>
            💧 <span className="num">{water}/{w.capacity}</span>
            <span className="res-bar"><span style={{ width: `${(waterProgress * 100).toFixed(1)}%` }} /></span>
          </span>
          <span className="res" data-tip="Coins: for seeds, plots and upgrades">🪙 <span className="num">{s.coins}</span></span>
          {/* Honey and notes show from the start, so you wonder what they're for (KC, 2026-12-08). */}
          <span className="res" data-tip="Honey: the bees make it from flowers. For the Almanac (research).">🍯 <span className="num">{s.honey}</span></span>
          <span className="res" data-tip="Notes: put a harvest in the Almanac instead of selling it. For research.">📖 <span className="num">{s.notes}</span></span>
        </div>
      </header>

      <main>
        <Garden s={s} now={now} ui={ui} actions={actions} />
        <Panels s={s} now={now} ui={ui} actions={actions} />
      </main>

      <div className={`dev${devOpen ? ' open' : ''}`}>
        {devOpen && (
          <>
            <div className="dev-row">
              <span className="muted">Speed</span>
              {[1, 60, 600].map((x) => (
                <button key={x} className={speed === x ? 'selected' : ''} data-action="speed" data-speed={x} onClick={() => { setSpeed(x); setSpeedUi(getSpeed()); setNow(gameNow()); }}>{x}×</button>
              ))}
            </div>
            <div className="dev-row">
              <span className="muted">Skip</span>
              {([[10_000, '10s'], [60_000, '1m'], [5 * 60_000, '5m'], [60 * 60_000, '1h'], [24 * 60 * 60_000, '1d']] as const).map(([ms, l]) => (
                <button key={ms} data-action="skip" data-ms={ms} onClick={() => { skip(ms); setNow(gameNow()); }}>+{l}</button>
              ))}
            </div>
            {/* B+ test pace: each kind of B+ timer runs at design time ÷ this. */}
            {([['friendStages', 'Stages'], ['gifts', 'Gifts'], ['pairing', 'Pairing'], ['motherUpkeep', 'Upkeep']] as const).map(([timer, label]) => (
              <div key={timer} className="dev-row">
                <span className="muted">{label}</span>
                {BPLUS_PACE_CHOICES.map((d) => (
                  <button key={d} className={pace[timer] === d ? 'selected' : ''} data-action="pace" data-timer={timer} data-divisor={d} onClick={() => changePace(timer, d)}>÷{d}</button>
                ))}
              </div>
            ))}
            <div className="dev-row">
              <span className="muted">Give</span>
              <button data-action="give" data-coins="5" onClick={() => give(5, 0)}>+5 🪙</button>
              <button data-action="give" data-coins="50" onClick={() => give(50, 0)}>+50 🪙</button>
              <button data-action="give" data-honey="5" onClick={() => give(0, 5)}>+5 🍯</button>
              <button data-action="give" data-honey="50" onClick={() => give(0, 50)}>+50 🍯</button>
            </div>
          </>
        )}
        <div className="dev-foot">
          {devOpen && <button data-action="reset" className="danger" onClick={reset}>Reset game</button>}
          <button className="dev-toggle" data-action="dev-toggle" onClick={toggleDev}>🛠️ Dev {devOpen ? '▾' : '▴'}</button>
        </div>
      </div>

      {/* key restarts the fade animation for each new message */}
      {toast && <div key={toast.id} className={`toast ${toast.kind} show`}>{toast.text}</div>}
    </>
  );
}
