import { PLANTS, PLANT_IDS, RESEARCH, REFILL_LEVELS, RESEARCH_COMING_LATER, WELL_LEVELS, type PlantId } from '../game/content';
import { harvestValue, hasResearched, hiveStatus, isBuilding, researchStatus, plotBuildStatus, plotStatus, refillStatus, settle, waterAt, wellStatus, type GameState } from '../game/state';

export interface UiState {
  selectedSeed: PlantId;
  speed: number;
  devOpen: boolean;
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
  // A thin bar under the water number shows progress to the next unit (no text, so nothing jumps).
  const refillMs = refillStatus(state, now).msPerWater;
  const waterProgress = water.nextInMs === null ? 1 : 1 - water.nextInMs / refillMs;
  const waterTitle = water.nextInMs === null ? 'The well is full' : `+1 💧 in ${formatDuration(water.nextInMs)}`;

  const unlocked = (id: PlantId) => !PLANTS[id].research || hasResearched(settle(state, now), PLANTS[id].research!);
  const seeds = PLANT_IDS.filter((id) => unlocked(id) || state.seeds[id] > 0).map((id) => {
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
    const locked = !unlocked(id);
    const disabled = locked || tooBig || state.coins < def.seedPrice ? ' disabled' : '';
    const buyLabel = locked
      ? `Research ${RESEARCH[def.research!].name} 🔬`
      : tooBig
        ? `Needs a bigger well (${def.waterCost} 💧)`
        : `Buy seed · ${def.seedPrice} 🪙`;
    return `<div class="row">
      <span class="stack">${def.emoji} ${def.name}
        <span class="muted">${def.waterCost} 💧 · ${formatDuration(def.growMs)} · sells for ${harvestValue(id)} 🪙</span></span>
      ${state.seeds[id] > 0 ? `<button data-action="return" data-plant="${id}" title="Return a seed for a full refund">Return · +${def.seedPrice} 🪙</button>` : ''}
      <button data-action="buy" data-plant="${id}"${disabled}>${buyLabel}</button>
    </div>`;
  }).join('');

  const well = wellStatus(state, now);
  const refill = refillStatus(state, now);
  const settled = settle(state, now);
  const busy = isBuilding(settled);
  const upgradingRow = (title: string, progress: number, remainingMs: number) =>
    `<div class="stack">${title}
       <div class="bar wide"><div class="bar-fill" style="width:${(progress * 100).toFixed(1)}%"></div></div>
       <span class="muted">Upgrading… ${formatDuration(remainingMs)} left</span></div>`;
  const sizeRow =
    well.kind === 'upgrading'
      ? upgradingRow(`Size: ${WELL_LEVELS[well.level].capacity} → ${WELL_LEVELS[well.level + 1].capacity} 💧`, well.progress, well.remainingMs)
      : well.next
        ? `<div class="row">
             <span class="stack">Size: holds ${WELL_LEVELS[well.level].capacity} 💧
               <span class="muted">Next: ${WELL_LEVELS[well.next.level].capacity} 💧 · builds in ${formatDuration(well.next.buildMs)}</span></span>
             <button data-action="upgrade-well"${busy || state.coins < well.next.cost ? ' disabled' : ''}>${busy ? 'Builder busy' : `Upgrade · ${well.next.cost} 🪙`}</button>
           </div>`
        : `<p>Size: holds ${WELL_LEVELS[well.level].capacity} 💧 (max)</p>`;
  // The refill path costs honey, so it appears once the hive is built (D21).
  const refillRow = !settled.hive.built
    ? ''
    : refill.kind === 'upgrading'
      ? upgradingRow(`Refill: +1 💧 every ${formatDuration(refill.msPerWater)} → ${formatDuration(REFILL_LEVELS[refill.level + 1].msPerWater)}`, refill.progress, refill.remainingMs)
      : refill.next
        ? `<div class="row">
             <span class="stack">Refill: +1 💧 every ${formatDuration(refill.msPerWater)}
               <span class="muted">Next: every ${formatDuration(refill.next.msPerWater)} · builds in ${formatDuration(refill.next.buildMs)}</span></span>
             <button data-action="upgrade-refill"${busy || state.coins < refill.next.cost || state.honey < refill.next.honey ? ' disabled' : ''}>${busy ? 'Builder busy' : `Upgrade · ${refill.next.cost} 🪙 ${refill.next.honey} 🍯`}</button>
           </div>`
        : `<p>Refill: +1 💧 every ${formatDuration(refill.msPerWater)} (max)</p>`;
  const wellBody = sizeRow + refillRow;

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
        ? plotBuild.needsResearch
          ? `<div class="plot locked"><span class="plot-icon">🔬</span>
              <span class="plot-label">Research ${RESEARCH[plotBuild.needsResearch].name}</span></div>`
          : ''
        : `<button class="plot locked" data-action="unlock-plot"${busy || state.coins < plotBuild.next.cost ? ' disabled' : ''}>
          <span class="plot-icon">🔒</span>
          <span class="plot-label">${busy ? 'Builder busy' : `Unlock · ${plotBuild.next.cost} 🪙`}</span>
          <span class="plot-time">builds in ${formatDuration(plotBuild.next.buildMs)}</span>
        </button>`;

  // Flower basket: sell or give to the bees (D20).
  const hive = hiveStatus(state, now);
  const hiveRoom = hive.kind === 'built' ? hive.capacity - hive.queue.length : 0;
  const flowers = PLANT_IDS.filter((id) => state.basket[id] > 0);
  const basket = flowers.length
    ? `<section><h2>🧺 Basket</h2>${flowers
        .map((id) => {
          const def = PLANTS[id];
          const n = state.basket[id];
          const feed = hive.kind === 'built'
            ? `<button data-action="feed" data-plant="${id}" data-qty="${Math.min(n, hiveRoom)}"${hiveRoom ? '' : ' disabled'}>
                 ${hiveRoom ? `Give ${Math.min(n, hiveRoom)} to bees` : 'Hive full'}</button>`
            : '';
          return `<div class="row">
            <span class="stack">${def.emoji} × ${n}<span class="muted">${def.sellPrice} 🪙 or ${def.honey} 🍯 each</span></span>
            <button data-action="sell-flowers" data-plant="${id}" data-qty="${n}">Sell · +${n * def.sellPrice} 🪙</button>
            ${feed}
          </div>`;
        })
        .join('')}</section>`
    : '';

  const hiveBody = (() => {
    switch (hive.kind) {
      case 'locked':
        return `<p class="muted">Unlocks after your first ${PLANTS[hive.unlockAfter].emoji} ${PLANTS[hive.unlockAfter].name} harvest.</p>`;
      case 'available':
        return `<div class="row"><span class="stack">Bees turn flowers into honey
            <span class="muted">builds in ${formatDuration(hive.buildMs)}</span></span>
          <button data-action="build-hive"${busy || state.coins < hive.cost ? ' disabled' : ''}>${busy ? 'Builder busy' : `Build · ${hive.cost} 🪙`}</button></div>`;
      case 'building':
        return `<p>Building…</p><div class="bar wide"><div class="bar-fill" style="width:${(hive.progress * 100).toFixed(1)}%"></div></div>
          <p class="muted">${formatDuration(hive.remainingMs)} left</p>`;
      case 'built': {
        const slots = Array.from({ length: hive.capacity }, (_, i) => (hive.queue[i] ? PLANTS[hive.queue[i]].emoji : '·')).join(' ');
        return `<p class="hive-slots">${slots}</p>
          <p class="muted">${hive.nextHoneyInMs === null ? 'Idle: give the bees some flowers.' : `Next 🍯 in ${formatDuration(hive.nextHoneyInMs)}`}</p>`;
      }
    }
  })();

  // Research (D20, D22): its own slot, paid in honey. Shown once the hive is unlocked.
  const research = researchStatus(state, now);
  const researchBody =
    hive.kind === 'locked'
      ? ''
      : `<section><h2>🔬 Research</h2>
        ${
          research.current
            ? `<p>${RESEARCH[research.current.id].emoji} ${RESEARCH[research.current.id].name}</p>
               <div class="bar wide"><div class="bar-fill" style="width:${(research.current.progress * 100).toFixed(1)}%"></div></div>
               <p class="muted">${formatDuration(research.current.remainingMs)} left</p>`
            : ''
        }
        ${research.items
          .filter((i) => i.status !== 'researching')
          .map(({ id, status }) => {
            const def = RESEARCH[id];
            const right =
              status === 'done'
                ? '<span class="muted">✓ Done</span>'
                : status === 'locked'
                  ? `<span class="muted">🔒 after ${def.after.map((a) => RESEARCH[a].name).join(' or ')}</span>`
                  : `<button data-action="research" data-research="${id}"${research.current || state.honey < def.cost ? ' disabled' : ''}>
                      ${research.current ? 'Researching…' : `Start · ${def.cost} 🍯`}</button>`;
            return `<div class="row${status === 'done' ? ' done' : ''}">
              <span class="stack">${def.emoji} ${def.name}
                <span class="muted">${def.description}${status === 'available' ? ` · ${formatDuration(def.durationMs)}` : ''}</span></span>
              ${right}
            </div>`;
          })
          .join('')}
        ${RESEARCH_COMING_LATER.map((t) => `<div class="row done"><span class="stack">${t}<span class="muted">Coming later</span></span></div>`).join('')}
      </section>`;

  const speedBtn = (s: number) =>
    `<button class="${ui.speed === s ? 'selected' : ''}" data-action="speed" data-speed="${s}">${s}×</button>`;

  return `
    <header>
      <h1>🌼 My Garden</h1>
      <div class="resources">
        <span class="res water" title="${waterTitle}">💧 <span class="num">${water.amount}/${water.capacity}</span>
          <span class="res-bar"><span style="width:${(waterProgress * 100).toFixed(1)}%"></span></span></span>
        <span class="res" title="Coins">🪙 <span class="num">${state.coins}</span></span>
        ${hive.kind !== 'locked' || state.honey > 0 ? `<span class="res" title="Honey">🍯 <span class="num">${state.honey}</span></span>` : ''}
      </div>
    </header>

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
        ${basket}
        <section><h2>🐝 Beehive</h2>${hiveBody}</section>
        ${researchBody}
        <section><h2>🛒 Seed shop</h2>${shop}</section>
      </aside>
    </main>

    <div class="dev${ui.devOpen ? ' open' : ''}">
      <button class="dev-toggle" data-action="dev-toggle">🛠️ Dev ${ui.devOpen ? '▾' : '▴'}</button>
      ${
        ui.devOpen
          ? `<div class="dev-row"><span class="muted">Speed</span>${[1, 60, 600].map(speedBtn).join('')}</div>
             <div class="dev-row"><span class="muted">Skip</span>
               ${[[10_000, '10s'], [60_000, '1m'], [5 * 60_000, '5m'], [60 * 60_000, '1h']].map(([ms, l]) => `<button data-action="skip" data-ms="${ms}">+${l}</button>`).join('')}</div>
             <div class="dev-row"><span class="muted">Give</span>
               <button data-action="give" data-coins="5">+5 🪙</button><button data-action="give" data-coins="50">+50 🪙</button>
               <button data-action="give" data-honey="5">+5 🍯</button><button data-action="give" data-honey="50">+50 🍯</button></div>
             <div class="dev-row"><button data-action="reset" class="danger">Reset game</button></div>`
          : ''
      }
    </div>
  `;
}
