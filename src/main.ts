import './style.css';
import { PLANTS, PLANT_IDS, RESEARCH, RESEARCH_IDS, type PlantId, type ResearchId } from './game/content';
import { buildHive, buyAndPlant, buySeed, feedBees, harvest, harvestValue, sellFlowers, sellSeed, settle, startResearch, unlockPlot, upgradeRefill, upgradeWell, type GameState, type Result } from './game/state';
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
};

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
  root.innerHTML = render(state, now, ui);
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
    case 'select':
      if (isPlant(plantId)) ui.selectedSeed = plantId;
      break;
    case 'plant':
      apply(buyAndPlant(state, Number(plot), ui.selectedSeed, now), '');
      break;
    case 'harvest': {
      const p = state.plots[Number(plot)];
      const flower = p && PLANTS[p.plant].honey !== undefined;
      apply(
        harvest(state, Number(plot), now),
        p ? (flower ? `${PLANTS[p.plant].emoji} → 🧺` : `+${harvestValue(p.plant)} 🪙`) : '',
      );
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
    case 'sell-flowers':
      if (isPlant(plantId)) apply(sellFlowers(state, plantId, Number(el.dataset.qty), now), 'Sold!');
      break;
    case 'feed':
      if (isPlant(plantId)) apply(feedBees(state, plantId, Number(el.dataset.qty), now), 'The bees are busy. 🐝');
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
    case 'upgrade-refill':
      apply(upgradeRefill(state, now), 'Making the well refill faster.');
      break;
    case 'unlock-plot':
      apply(unlockPlot(state, now), 'Building a new plot.');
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
      ui.speed = getSpeed();
      ui.selectedSeed = 'radish';
      toast('Fresh garden!');
      break;
  }
  draw();
});

draw();
setInterval(draw, 1000);
