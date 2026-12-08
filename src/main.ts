import './style.css';
import { PLANTS, PLANT_IDS, RESEARCH, RESEARCH_IDS, type PlantId, type PlantKind, type ResearchId } from './game/content';
import { buildHive, buyAndPlant, pickHerb, placePot, plantHerb, plotStatus, removeHerb, buySeed, removePlant, seedUnlocked, harvest, harvestValue, sellSeed, settle, startResearch, waterAt, unlockPlot, upgradeWell, type GameState, type Result } from './game/state';
import { gameNow, getSpeed, resetClock, setSpeed, skip } from './clock';
import { clearGame, loadGame, saveGame } from './storage';
import { render, type Tab, type UiState } from './ui/render';

const root = document.getElementById('app')!;

let state: GameState = loadGame(gameNow());
const ui: UiState = {
  selectedSeed: 'radish',
  speed: getSpeed(),
  devOpen: localStorage.getItem('garden.devOpen') === '1',
  tab: (localStorage.getItem('garden.tab') as Tab | null) ?? 'well',
  kind: 'veggie',
  splash: false,
  selectedPot: null,
};
let lastWater: number | null = null;
let splashUntil = 0;

// Messages pop up near the bottom and fade. The toast lives outside the redrawn area so the
// once-a-second redraw doesn't restart its animation.
const toastEl = document.createElement('div');
toastEl.className = 'toast';
document.body.appendChild(toastEl);
function toast(text: string, kind: 'ok' | 'error' = 'ok') {
  if (!text) return;
  toastEl.textContent = text;
  toastEl.className = `toast ${kind}`;
  void toastEl.offsetWidth; // restart the animation
  toastEl.classList.add('show');
}

function draw() {
  const now = gameNow();
  // Apply finished timers (plot builds, well upgrades) so the screen shows them.
  const settled = settle(state, now);
  if (settled !== state) {
    state = settled;
    saveGame(state);
  }
  // A batch of water arrived since the last redraw: a small splash (KC, 2026-12-08).
  const water = waterAt(state, now).amount;
  if (lastWater !== null && water > lastWater) {
    toast(`💧 +${water - lastWater}: the well filled up`);
    splashUntil = Date.now() + 1500;
  }
  lastWater = water;
  ui.splash = Date.now() < splashUntil;
  // The redraw rebuilds the page, so carry over where scrollable rows were scrolled to.
  const scrolls = [...root.querySelectorAll<HTMLElement>('[data-keep-scroll]')].map((el) => [el.dataset.keepScroll, el.scrollLeft] as const);
  root.innerHTML = render(state, now, ui);
  for (const [key, left] of scrolls) {
    const el = root.querySelector<HTMLElement>(`[data-keep-scroll="${key}"]`);
    if (el) el.scrollLeft = left;
  }
}

function apply(result: Result, success: string) {
  if (result.ok) {
    state = result.state;
    saveGame(state);
    toast(success);
  } else {
    toast(result.error, 'error');
  }
}

function isPlant(id: string | undefined): id is PlantId {
  return !!id && (PLANT_IDS as string[]).includes(id);
}

// pointerdown instead of click: the page redraws every second, and a redraw between
// mousedown and mouseup would swallow a click.
root.addEventListener('pointerdown', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-action]');
  if (!el || (el as HTMLButtonElement).disabled) return;
  const { action, plant: plantId, plot } = el.dataset;
  const now = gameNow();

  switch (action) {
    // ---------- Herb pots ----------
    case 'place-pot':
      apply(placePot(state, Number(el.dataset.corner), now), 'Placed a pot.');
      ui.selectedPot = Number(el.dataset.corner);
      break;
    case 'pot': {
      const corner = Number(el.dataset.corner);
      const pot = state.pots[corner];
      // An empty pot plants the selected herb; otherwise tapping selects the pot (its buttons show above the garden).
      if (pot && !pot.herb && PLANTS[ui.selectedSeed].kind === 'herb') {
        apply(plantHerb(state, corner, ui.selectedSeed, now), '');
      }
      ui.selectedPot = ui.selectedPot === corner && pot?.herb ? null : corner;
      break;
    }
    case 'pick-herb':
      if (ui.selectedPot !== null) {
        const herb = state.pots[ui.selectedPot]?.herb;
        apply(pickHerb(state, ui.selectedPot, now), herb ? `+${harvestValue(herb.plant)} 🪙` : '');
      }
      break;
    case 'remove-herb': {
      const herb = ui.selectedPot === null ? null : state.pots[ui.selectedPot]?.herb;
      if (!herb) break;
      const seedBack = !herb.picks && plotStatus(herb, now).kind !== 'ready';
      if (!confirm(`Dig up this ${PLANTS[herb.plant].name}? ${seedBack ? 'You get the seed back, but not the water.' : 'Nothing comes back.'} The pot stays.`)) return;
      apply(removeHerb(state, ui.selectedPot!, now), `Dug up the ${PLANTS[herb.plant].name}.`);
      break;
    }
    case 'close-pot':
      ui.selectedPot = null;
      break;
    case 'select':
      if (isPlant(plantId)) ui.selectedSeed = plantId;
      break;
    case 'plant':
      apply(buyAndPlant(state, Number(plot), ui.selectedSeed, now), '');
      break;
    case 'harvest': {
      const p = state.plots[Number(plot)];
      const bees = el.dataset.use === 'bees';
      const msg = !p ? '' : bees ? `${PLANTS[p.plant].emoji} → 🐝` : `+${harvestValue(p.plant)} 🪙`;
      apply(harvest(state, Number(plot), now, bees ? 'bees' : 'sell'), msg);
      break;
    }
    case 'remove': {
      const p = state.plots[Number(plot)];
      if (!p) return;
      const name = PLANTS[p.plant].name;
      const seedBack = !p.picks && plotStatus(p, now).kind !== 'ready';
      const ask = seedBack
        ? `Dig up this ${name}? You get the seed back, but not the water.`
        : `Dig up this ${name}? The plot will be free, but nothing comes back.`;
      if (!confirm(ask)) return;
      apply(removePlant(state, Number(plot), now), seedBack ? `Dug up the ${name}; the seed is back in your bag.` : `Dug up the ${name}.`);
      break;
    }
    case 'buy':
      if (isPlant(plantId)) {
        apply(buySeed(state, plantId, now), `Bought a ${PLANTS[plantId].name} seed.`);
        ui.selectedSeed = plantId;
      }
      break;
    case 'return':
      if (isPlant(plantId)) apply(sellSeed(state, plantId, now), `Returned a ${PLANTS[plantId].name} seed.`);
      break;
    case 'research': {
      const id = el.dataset.research as ResearchId;
      if ((RESEARCH_IDS as string[]).includes(id)) apply(startResearch(state, id, now), `Researching ${RESEARCH[id].name}.`);
      break;
    }
    case 'build-hive':
      apply(buildHive(state, now), 'Building a beehive.');
      break;
    case 'upgrade-well':
      apply(upgradeWell(state, now), 'Making the well bigger.');
      break;
    case 'unlock-plot':
      apply(unlockPlot(state, now, Number(plot)), 'Building a new plot.');
      break;
    case 'speed':
      setSpeed(Number(el.dataset.speed));
      ui.speed = getSpeed();
      break;
    case 'skip':
      skip(Number(el.dataset.ms));
      break;
    case 'give':
      state = { ...state, coins: state.coins + Number(el.dataset.coins ?? 0), honey: state.honey + Number(el.dataset.honey ?? 0) };
      saveGame(state);
      break;
    case 'kind':
      ui.kind = el.dataset.kind as PlantKind;
      // Keep the planting seed in the kind you're looking at.
      if (PLANTS[ui.selectedSeed].kind !== ui.kind) {
        ui.selectedSeed = PLANT_IDS.find((id) => PLANTS[id].kind === ui.kind && seedUnlocked(state, id)) ?? ui.selectedSeed;
      }
      break;
    case 'tab':
      ui.tab = el.dataset.tab as Tab;
      localStorage.setItem('garden.tab', ui.tab);
      break;
    case 'dev-toggle':
      ui.devOpen = !ui.devOpen;
      localStorage.setItem('garden.devOpen', ui.devOpen ? '1' : '0');
      break;
    case 'reset':
      if (!confirm('Start a new garden? This erases your save.')) return;
      clearGame();
      resetClock();
      state = loadGame(gameNow());
      lastWater = null;
      ui.speed = getSpeed();
      ui.selectedSeed = 'radish';
      toast('Fresh garden!');
      break;
  }
  draw();
});

draw();
setInterval(draw, 1000);
