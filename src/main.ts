import './style.css';
import { PLANTS, PLANT_IDS, RESEARCH, RESEARCH_IDS, type PlantId, type ResearchId } from './game/content';
import { buildHive, buySeed, feedBees, harvest, harvestValue, plant, sellFlowers, sellSeed, settle, startResearch, unlockPlot, upgradeRefill, upgradeWell, type GameState, type Result } from './game/state';
import { gameNow, getSpeed, resetClock, setSpeed, skip } from './clock';
import { clearGame, loadGame, saveGame } from './storage';
import { render, type UiState } from './ui/render';

const root = document.getElementById('app')!;

let state: GameState = loadGame(gameNow());
const ui: UiState = { selectedSeed: 'radish', message: '', speed: getSpeed() };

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
    ui.message = success;
  } else {
    ui.message = result.error;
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
      ui.message = '';
      break;
    case 'plant':
      apply(plant(state, Number(plot), ui.selectedSeed, now), `Planted ${PLANTS[ui.selectedSeed].name}.`);
      break;
    case 'harvest': {
      const p = state.plots[Number(plot)];
      const flower = p && PLANTS[p.plant].honey !== undefined;
      apply(
        harvest(state, Number(plot), now),
        p ? (flower ? `Harvested ${PLANTS[p.plant].emoji} into the basket.` : `Harvested ${PLANTS[p.plant].emoji}: +${harvestValue(p.plant)} 🪙`) : '',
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
      ui.message = `Time runs at ${ui.speed}×.`;
      break;
    case 'skip':
      skip(Number(el.dataset.ms));
      ui.message = 'Skipped ahead.';
      break;
    case 'reset':
      if (!confirm('Start a new garden? This erases your save.')) return;
      clearGame();
      resetClock();
      state = loadGame(gameNow());
      ui.speed = getSpeed();
      ui.selectedSeed = 'radish';
      ui.message = 'Fresh garden!';
      break;
  }
  draw();
});

draw();
setInterval(draw, 1000);
