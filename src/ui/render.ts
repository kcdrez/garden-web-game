import { PLANTS, PLANT_IDS, WELL_LEVELS, type PlantId } from '../game/content';
import { harvestValue, isBuilding, plotBuildStatus, plotStatus, settle, waterAt, wellStatus, type GameState } from '../game/state';

export interface UiState {
  selectedSeed: PlantId;
  message: string;
  speed: number;
}

export function formatDuration(ms: number): string {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return m ? `${h}h ${m}m` : `${h}h`;
  if (m > 0) return sec ? `${m}m ${String(sec).padStart(2, '0')}s` : `${m}m`;
  return `${sec}s`;
}

function renderPlot(state: GameState, index: number, now: number, ui: UiState): string {
  const status = plotStatus(state.plots[index], now);
  switch (status.kind) {
    case 'empty': {
      const def = PLANTS[ui.selectedSeed];
      const label = state.seeds[def.id] > 0 ? `Plant ${def.emoji}` : `No ${def.emoji} seeds`;
      return `<button class="plot empty" data-action="plant" data-plot="${index}">
        <span class="plot-label">${label}</span>
      </button>`;
    }
    case 'growing': {
      const def = PLANTS[status.plant];
      const icon = status.progress < 0.5 ? '🌱' : '🌿';
      return `<div class="plot growing">
        <span class="plot-icon">${icon}</span>
        <span class="plot-label">${def.name}</span>
        <div class="bar"><div class="bar-fill" style="width:${(status.progress * 100).toFixed(1)}%"></div></div>
        <span class="plot-time">${formatDuration(status.remainingMs)}</span>
      </div>`;
    }
    case 'ready': {
      const def = PLANTS[status.plant];
      return `<button class="plot ready" data-action="harvest" data-plot="${index}">
        <span class="plot-icon bounce">${def.emoji}</span>
        <span class="plot-label">Harvest · +${harvestValue(def.id)} 🪙</span>
      </button>`;
    }
  }
}

export function render(state: GameState, now: number, ui: UiState): string {
  const water = waterAt(state, now);
  const waterNext = water.nextInMs === null ? 'full' : `+1 in ${formatDuration(water.nextInMs)}`;

  const seeds = PLANT_IDS.map((id) => {
    const def = PLANTS[id];
    const selected = id === ui.selectedSeed ? ' selected' : '';
    return `<button class="chip${selected}" data-action="select" data-plant="${id}"
      title="${def.name}: ${def.waterCost} 💧, grows in ${formatDuration(def.growMs)}">
      ${def.emoji} × ${state.seeds[id]}
    </button>`;
  }).join('');

  const shop = PLANT_IDS.map((id) => {
    const def = PLANTS[id];
    const tooBig = def.waterCost > water.capacity;
    const disabled = tooBig || state.coins < def.seedPrice ? ' disabled' : '';
    const buyLabel = tooBig ? `Needs a bigger well (${def.waterCost} 💧)` : `Buy seed · ${def.seedPrice} 🪙`;
    return `<div class="row">
      <span class="stack">${def.emoji} ${def.name}
        <span class="muted">${def.waterCost} 💧 · ${formatDuration(def.growMs)} · sells for ${harvestValue(id)} 🪙</span></span>
      ${state.seeds[id] > 0 ? `<button data-action="return" data-plant="${id}" title="Return a seed for a full refund">Return · +${def.seedPrice} 🪙</button>` : ''}
      <button data-action="buy" data-plant="${id}"${disabled}>${buyLabel}</button>
    </div>`;
  }).join('');

  const well = wellStatus(state, now);
  const busy = isBuilding(settle(state, now));
  const wellBody =
    well.kind === 'upgrading'
      ? `<p>Level ${well.level + 1} → ${well.level + 2}</p>
         <div class="bar wide"><div class="bar-fill" style="width:${(well.progress * 100).toFixed(1)}%"></div></div>
         <p class="muted">Upgrading… ${formatDuration(well.remainingMs)} left</p>`
      : well.next
        ? `<div class="row">
             <span class="stack">Level ${well.level + 1}
               <span class="muted">Next: holds ${WELL_LEVELS[well.next.level].capacity} 💧 · builds in ${formatDuration(well.next.buildMs)}</span></span>
             <button data-action="upgrade-well"${busy || state.coins < well.next.cost ? ' disabled' : ''}>${busy ? 'Builder busy' : `Upgrade · ${well.next.cost} 🪙`}</button>
           </div>`
        : `<p>Level ${well.level + 1} (max)</p>`;

  const plotBuild = plotBuildStatus(state, now);
  const lockedPlot =
    plotBuild.kind === 'building'
      ? `<div class="plot locked">
          <span class="plot-icon">🛠️</span>
          <span class="plot-label">Building…</span>
          <div class="bar"><div class="bar-fill" style="width:${(plotBuild.progress * 100).toFixed(1)}%"></div></div>
          <span class="plot-time">${formatDuration(plotBuild.remainingMs)}</span>
        </div>`
      : plotBuild.next === null
        ? ''
        : `<button class="plot locked" data-action="unlock-plot"${busy || state.coins < plotBuild.next.cost ? ' disabled' : ''}>
          <span class="plot-icon">🔒</span>
          <span class="plot-label">${busy ? 'Builder busy' : `Unlock · ${plotBuild.next.cost} 🪙`}</span>
          <span class="plot-time">builds in ${formatDuration(plotBuild.next.buildMs)}</span>
        </button>`;

  const speedBtn = (s: number) =>
    `<button class="${ui.speed === s ? 'selected' : ''}" data-action="speed" data-speed="${s}">${s}×</button>`;

  return `
    <header>
      <h1>🌼 My Garden</h1>
      <div class="resources">
        <span class="res">🪙 ${state.coins}</span>
        <span class="res">💧 ${water.amount}/${water.capacity} <small class="muted">${waterNext}</small></span>
      </div>
    </header>

    <p class="message">${ui.message || '&nbsp;'}</p>

    <main>
      <section class="garden">
        <div class="section-head">
          <h2>Garden</h2>
          <div class="seeds"><span class="muted">Planting:</span> ${seeds}</div>
        </div>
        <div class="plots">${state.plots.map((_, i) => renderPlot(state, i, now, ui)).join('')}${lockedPlot}</div>
      </section>

      <aside>
        <section><h2>🪣 Well</h2>${wellBody}</section>
        <section><h2>🛒 Seed shop</h2>${shop}</section>
      </aside>
    </main>

    <footer class="dev">
      <span class="muted">Dev time:</span>
      ${[1, 60, 600].map(speedBtn).join('')}
      <button data-action="skip" data-ms="${10_000}">+10s</button>
      <button data-action="skip" data-ms="${60_000}">+1m</button>
      <button data-action="skip" data-ms="${5 * 60_000}">+5m</button>
      <button data-action="skip" data-ms="${60 * 60_000}">+1h</button>
      <button data-action="reset" class="danger">Reset game</button>
    </footer>
  `;
}
