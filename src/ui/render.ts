import { PLANTS, PLANT_IDS, PLOT_UNLOCKS, RESEARCH, REFILL_LEVELS, RESEARCH_COMING_LATER, START, WELL_LEVELS, type PlantId, type PlantKind, type ResearchId } from '../game/content';
import {
  harvestValue,
  seedUnlocked,
  hiveCapacity,
  hiveMsFor,
  hiveStatus,
  isBuilding,
  maxPlots,
  plotBuildStatus,
  plotStatus,
  refillStatus,
  researchStatus,
  settle,
  waterAt,
  wellStatus,
  type GameState,
} from '../game/state';

export type Tab = 'well' | 'bees' | 'research' | 'shop';

export interface UiState {
  selectedSeed: PlantId;
  speed: number;
  devOpen: boolean;
  tab: Tab;
  /** Which kind of seed the seed bar and shop show (sub-tabs). */
  kind: PlantKind;
}

const KINDS: { id: PlantKind; label: string }[] = [
  { id: 'veggie', label: '🥕 Veggies' },
  { id: 'flower', label: '🌸 Flowers' },
];
const kindTabs = (ui: UiState) =>
  `<span class="kinds">${KINDS.map((k) => `<button class="kind${ui.kind === k.id ? ' selected' : ''}" data-action="kind" data-kind="${k.id}">${k.label}</button>`).join('')}</span>`;

export function formatDuration(ms: number): string {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return m ? `${h}h ${m}m` : `${h}h`;
  if (m > 0) return sec ? `${m}m ${String(sec).padStart(2, '0')}s` : `${m}m`;
  return `${sec}s`;
}

const bar = (progress: number, cls = '') =>
  `<div class="bar ${cls}"><div class="bar-fill" style="width:${(progress * 100).toFixed(1)}%"></div></div>`;

const isFlower = (id: PlantId) => PLANTS[id].honey !== undefined;

function renderPlot(state: GameState, index: number, now: number, ui: UiState, hive: { built: boolean; capacity: number; queue: PlantId[] }): string {
  const status = plotStatus(state.plots[index], now);
  switch (status.kind) {
    case 'empty': {
      const def = PLANTS[ui.selectedSeed];
      return `<button class="plot empty" data-action="plant" data-plot="${index}">
        <span class="plot-label">Plant ${def.emoji}</span>
      </button>`;
    }
    case 'growing': {
      const def = PLANTS[status.plant];
      const icon = status.progress < 0.5 ? '🌱' : '🌿';
      return `<div class="plot growing">
        <span class="plot-icon">${icon}</span>
        <span class="plot-label">${def.name}</span>
        ${bar(status.progress)}
        <span class="plot-time">${formatDuration(status.remainingMs)}</span>
      </div>`;
    }
    case 'ready': {
      const def = PLANTS[status.plant];
      // The plot shows what you get. Flowers can go to the bees instead, once there's a hive
      // (KC, 2026-12-08; replaces the basket).
      if (!isFlower(def.id) || !hive.built) {
        return `<button class="plot ready" data-action="harvest" data-plot="${index}">
          <span class="plot-icon bounce">${def.emoji}</span>
          <span class="plot-label">+${harvestValue(def.id)} 🪙</span>
        </button>`;
      }
      const room = hive.capacity - hive.queue.length >= 1;
      return `<div class="plot ready">
        <span class="plot-icon bounce">${def.emoji}</span>
        <span class="harvest-choice">
          <button data-action="harvest" data-plot="${index}">+${harvestValue(def.id)} 🪙</button>
          <button data-action="harvest" data-use="bees" data-plot="${index}"${room ? '' : ' disabled title="The hive is full"'}>+${def.honey} 🍯</button>
        </span>
      </div>`;
    }
  }
}

export function render(state: GameState, now: number, ui: UiState): string {
  const s = settle(state, now);
  const water = waterAt(s, now);
  const refill = refillStatus(s, now);
  const well = wellStatus(s, now);
  const hive = hiveStatus(s, now);
  const research = researchStatus(s, now);
  const busy = isBuilding(s);
  const hiveOpen = hive.kind !== 'locked';

  // ---------- Currency bar ----------
  // A thin bar under the water number shows progress to the next unit (no text, so nothing jumps).
  const waterProgress = water.nextInMs === null ? 1 : 1 - water.nextInMs / refill.msPerWater;
  const waterTip = `Water: each crop needs some. ${water.nextInMs === null ? 'The well is full.' : `+1 in ${formatDuration(water.nextInMs)}`}`;

  // ---------- Seed bar: pick a seed, then tap a plot (buys one if you have none) ----------
  const unlocked = (id: PlantId) => seedUnlocked(s, id);
  const ofKind = (id: PlantId) => PLANTS[id].kind === ui.kind;
  const seedBar = PLANT_IDS.filter((id) => ofKind(id) && (unlocked(id) || s.seeds[id] > 0))
    .map((id) => {
      const def = PLANTS[id];
      const owned = s.seeds[id];
      const tooBig = def.waterCost > water.capacity;
      const canGet = owned > 0 || (!tooBig && s.coins >= def.seedPrice);
      const cls = ['chip', id === ui.selectedSeed ? 'selected' : '', canGet ? '' : 'dim'].join(' ');
      // The price always shows; seeds you own are a badge on the corner (used before buying more).
      const tag = `<span class="price">${def.seedPrice} 🪙</span>${owned > 0 ? `<span class="badge corner">×${owned}</span>` : ''}`;
      return `<button class="${cls}" data-action="select" data-plant="${id}">${def.emoji}${tag}</button>`;
    })
    .join('');
  // The selected seed in words: what you have, what it costs, what it needs and makes.
  const sel = PLANTS[ui.selectedSeed];
  const seedInfo = `<p class="seed-info"><strong>${sel.emoji} ${sel.name}</strong> · You have ${s.seeds[sel.id]} · ${sel.seedPrice} 🪙 each ·
    ${sel.waterCost} 💧 · ${formatDuration(sel.growMs)} · sells for ${harvestValue(sel.id)} 🪙${isFlower(sel.id) ? ` or ${sel.honey} 🍯` : ''}${
      sel.waterCost > water.capacity ? ' · needs a bigger well' : ''
    }</p>`;

  // ---------- Plots ----------
  const plotBuild = plotBuildStatus(s, now);
  const lockedPlot =
    plotBuild.kind === 'building'
      ? `<div class="plot locked">
          <span class="plot-icon">🛠️</span>
          ${bar(plotBuild.progress)}
          <span class="plot-time">${formatDuration(plotBuild.remainingMs)}</span>
        </div>`
      : plotBuild.next === null
        ? plotBuild.needsResearch
          ? `<div class="plot locked"><span class="plot-icon">🔬</span>
              <span class="plot-label">${RESEARCH[plotBuild.needsResearch].name}</span></div>`
          : ''
        : `<button class="plot locked" data-action="unlock-plot"${busy || s.coins < plotBuild.next.cost ? ' disabled' : ''}>
          <span class="plot-icon">${busy ? '🔨' : '🔒'}</span>
          <span class="plot-label">${plotBuild.next.cost} 🪙</span>
          <span class="plot-time">${formatDuration(plotBuild.next.buildMs)}</span>
        </button>`;
  // Every later plot too, so you can see how big the garden can get. Ones past the research
  // gate show what unlocks them.
  const laterPlots = PLOT_UNLOCKS.slice(s.plots.length - START.plots + 1)
    .map((u, k) => {
      const n = s.plots.length + 1 + k;
      return `<div class="plot locked later" title="${n >= maxPlots(s) ? `Needs ${RESEARCH.biggerGarden.name}` : 'Unlock the plots before it first'}">
          <span class="plot-icon">${n >= maxPlots(s) ? '🔬' : '🔒'}</span>
          <span class="plot-label">${u.cost} 🪙</span></div>`;
    })
    .join('');

  // ---------- Tabs ----------
  // Every tab shows from the start so you can see what's coming. A locked tab is dimmed, and
  // opening it says how to unlock it.
  const tabs: { id: Tab; label: string; open: boolean }[] = [
    { id: 'well', label: '🪣 Well', open: true },
    { id: 'shop', label: '🛒 Shop', open: true },
    { id: 'bees', label: '🐝 Bees', open: hiveOpen },
    { id: 'research', label: '🔬 Research', open: hiveOpen },
  ];
  const tab = ui.tab;
  const tabBar = tabs
    .map((t) => `<button class="tab${t.id === tab ? ' selected' : ''}${t.open ? '' : ' locked'}" data-action="tab" data-tab="${t.id}">${t.label}</button>`)
    .join('');
  const lockedBody =
    hive.kind === 'locked'
      ? `<p class="unlock-hint">🔒 Unlocks after your first ${PLANTS[hive.unlockAfter].emoji} ${PLANTS[hive.unlockAfter].name} harvest.</p>`
      : '';

  const upgradeButton = (action: string, cost: string, affordable: boolean) =>
    `<button data-action="${action}"${busy || !affordable ? ' disabled' : ''}>${busy ? '🔨 Busy' : cost}</button>`;
  const upgrading = (progress: number, remainingMs: number) =>
    `${bar(progress, 'wide')}<span class="muted">🔨 ${formatDuration(remainingMs)}</span>`;

  const wellTab = () => {
    const size =
      well.kind === 'upgrading'
        ? `<div class="row"><span class="stack">Size: ${WELL_LEVELS[well.level].capacity} → ${WELL_LEVELS[well.level + 1].capacity} 💧
             ${upgrading(well.progress, well.remainingMs)}</span></div>`
        : well.next
          ? `<div class="row"><span class="stack">Size: ${WELL_LEVELS[well.level].capacity} 💧
               <span class="muted">→ ${WELL_LEVELS[well.next.level].capacity} 💧 · ${formatDuration(well.next.buildMs)}</span></span>
               ${upgradeButton('upgrade-well', `${well.next.cost} 🪙`, s.coins >= well.next.cost)}</div>`
          : `<div class="row"><span class="stack">Size: ${WELL_LEVELS[well.level].capacity} 💧 <span class="muted">max</span></span></div>`;
    // The refill path costs honey (D21): shown from the start, with how to get honey until then.
    const honeyHint =
      hive.kind === 'locked'
        ? `🔒 Needs 🍯: unlocks after your first ${PLANTS[hive.unlockAfter].emoji} ${PLANTS[hive.unlockAfter].name} harvest`
        : '🔒 Needs 🍯: build the beehive';
    const speed = !s.hive.built
      ? `<div class="row locked"><span class="stack">Refill: +1 💧 every ${formatDuration(refill.msPerWater)}
           <span class="muted">${honeyHint}</span></span></div>`
      : refill.kind === 'upgrading'
        ? `<div class="row"><span class="stack">Refill: every ${formatDuration(refill.msPerWater)} → ${formatDuration(REFILL_LEVELS[refill.level + 1].msPerWater)}
             ${upgrading(refill.progress, refill.remainingMs)}</span></div>`
        : refill.next
          ? `<div class="row"><span class="stack">Refill: +1 💧 every ${formatDuration(refill.msPerWater)}
               <span class="muted">→ every ${formatDuration(refill.next.msPerWater)} · ${formatDuration(refill.next.buildMs)}</span></span>
               ${upgradeButton('upgrade-refill', `${refill.next.cost} 🪙 ${refill.next.honey} 🍯`, s.coins >= refill.next.cost && s.honey >= refill.next.honey)}</div>`
          : `<div class="row"><span class="stack">Refill: +1 💧 every ${formatDuration(refill.msPerWater)} <span class="muted">max</span></span></div>`;
    return size + speed;
  };

  const beesTab = () => {
    switch (hive.kind) {
      case 'locked':
        return '';
      case 'available':
        return `<div class="row"><span class="stack">Beehive <span class="muted">Bees turn flowers into 🍯 · ${formatDuration(hive.buildMs)}</span></span>
          ${upgradeButton('build-hive', `${hive.cost} 🪙`, s.coins >= hive.cost)}</div>`;
      case 'building':
        return `<div class="row"><span class="stack">Beehive ${upgrading(hive.progress, hive.remainingMs)}</span></div>`;
      case 'built': {
        // One slot per flower the hive holds; the first is being turned into honey.
        const slots = Array.from({ length: hive.capacity }, (_, i) => {
          const id = hive.queue[i];
          if (!id) return `<span class="slot empty"></span>`;
          const working = i === 0 && hive.nextHoneyInMs !== null;
          const progress = working ? 1 - hive.nextHoneyInMs! / hiveMsFor(s, id) : 0;
          return `<span class="slot${working ? ' working' : ''}" title="${PLANTS[id].honey} 🍯 · ${formatDuration(hiveMsFor(s, id))}">${PLANTS[id].emoji}${working ? bar(progress) : ''}</span>`;
        }).join('');
        return `<div class="hive${hive.queue.length ? '' : ' idle'}"><span class="hive-icon">🐝</span>${slots}</div>`;
      }
    }
  };

  const researchTab = () => {
    const done = research.items.filter((i) => i.status === 'done');
    const current = research.current
      ? `<div class="row"><span class="stack">${RESEARCH[research.current.id].emoji} ${RESEARCH[research.current.id].name}
           ${bar(research.current.progress, 'wide')}<span class="muted">🔬 ${formatDuration(research.current.remainingMs)}</span></span></div>`
      : '';
    const available = research.items
      .filter((i) => i.status === 'available')
      .map(({ id }) => {
        const def = RESEARCH[id];
        return `<div class="row"><span class="stack">${def.emoji} ${def.name}
            <span class="muted">${def.description} · ${formatDuration(def.durationMs)}</span></span>
          <button data-action="research" data-research="${id}"${research.current || s.honey < def.cost ? ' disabled' : ''}>${def.cost} 🍯</button></div>`;
      })
      .join('');
    const locked = research.items
      .filter((i) => i.status === 'locked')
      .map(({ id }) => `<div class="row locked" title="After ${RESEARCH[id].after.map((a) => RESEARCH[a].name).join(' or ')}">🔒 ${RESEARCH[id].emoji} ${RESEARCH[id].name}</div>`)
      .join('');
    const later = RESEARCH_COMING_LATER.map((t) => `<div class="row locked">${t} <span class="muted">· later</span></div>`).join('');
    const doneLine = done.length
      ? `<div class="row locked" title="${done.map((i) => RESEARCH[i.id].name).join(', ')}">✓ ${done.map((i) => RESEARCH[i.id].emoji).join(' ')}</div>`
      : '';
    return current + available + locked + later + doneLine;
  };

  // Every seed shows; locked ones say what unlocks them.
  const lockHint = (id: PlantId) => {
    const u = PLANTS[id].unlock;
    return u === 'almanac' ? '🔒 Coming with the Almanac' : `🔒 Research ${RESEARCH[u as ResearchId].emoji} ${RESEARCH[u as ResearchId].name}`;
  };
  const shopTab = () =>
    kindTabs(ui) +
    PLANT_IDS.filter(ofKind).map((id) => {
        const def = PLANTS[id];
        const tooBig = def.waterCost > water.capacity;
        if (!unlocked(id) && s.seeds[id] === 0) {
          return `<div class="shop-row locked">
            <span class="shop-name">${def.emoji} ${def.name}</span>
            <span class="shop-buttons"></span>
            <span class="shop-stats muted">${lockHint(id)}</span>
          </div>`;
        }
        return `<div class="shop-row${tooBig ? ' locked' : ''}">
          <span class="shop-name">${def.emoji} ${def.name}${s.seeds[id] > 0 ? ` <span class="badge">${s.seeds[id]}</span>` : ''}</span>
          <span class="shop-buttons">
            ${s.seeds[id] > 0 ? `<button data-action="return" data-plant="${id}" title="Return a seed for a full refund">↩ +${def.seedPrice}</button>` : ''}
            <button data-action="buy" data-plant="${id}"${tooBig || s.coins < def.seedPrice ? ' disabled' : ''}>${def.seedPrice} 🪙</button>
          </span>
          <span class="shop-stats muted">${def.waterCost} 💧 · ${formatDuration(def.growMs)} · ${harvestValue(id)} 🪙${isFlower(id) ? ` or ${def.honey} 🍯 in ${formatDuration(hiveMsFor(s, id))}` : ''}${tooBig ? ' · needs a bigger well' : ''}</span>
        </div>`;
      })
      .join('');

  const tabBody = tabs.find((t) => t.id === tab)?.open === false ? lockedBody : { well: wellTab, bees: beesTab, research: researchTab, shop: shopTab }[tab]();

  const speedBtn = (x: number) =>
    `<button class="${ui.speed === x ? 'selected' : ''}" data-action="speed" data-speed="${x}">${x}×</button>`;

  return `
    <header>
      <h1>🌼 My Garden</h1>
      <div class="resources">
        <span class="res water" data-tip="${waterTip}">💧 <span class="num">${water.amount}/${water.capacity}</span>
          <span class="res-bar"><span style="width:${(waterProgress * 100).toFixed(1)}%"></span></span></span>
        <span class="res" data-tip="Coins: for seeds, plots and upgrades">🪙 <span class="num">${s.coins}</span></span>
        ${hiveOpen || s.honey > 0 ? `<span class="res" data-tip="Honey: from the bees, for research and a faster well">🍯 <span class="num">${s.honey}</span></span>` : ''}
      </div>
    </header>

    <main>
      <section class="garden">
        <div class="seed-row">${kindTabs(ui)}<div class="seeds" data-keep-scroll="seeds">${seedBar}</div></div>
        ${seedInfo}
        <div class="plots">${s.plots.map((_, i) => renderPlot(s, i, now, ui, { built: s.hive.built, capacity: hiveCapacity(s), queue: s.hive.queue })).join('')}${lockedPlot}${laterPlots}</div>
      </section>

      <aside>
        <nav class="tabs">${tabBar}</nav>
        <section class="tab-body">${tabBody}</section>
      </aside>
    </main>

    <div class="dev${ui.devOpen ? ' open' : ''}">
      ${
        ui.devOpen
          ? `<div class="dev-row"><span class="muted">Speed</span>${[1, 60, 600].map(speedBtn).join('')}</div>
             <div class="dev-row"><span class="muted">Skip</span>
               ${[[10_000, '10s'], [60_000, '1m'], [5 * 60_000, '5m'], [60 * 60_000, '1h']].map(([ms, l]) => `<button data-action="skip" data-ms="${ms}">+${l}</button>`).join('')}</div>
             <div class="dev-row"><span class="muted">Give</span>
               <button data-action="give" data-coins="5">+5 🪙</button><button data-action="give" data-coins="50">+50 🪙</button>
               <button data-action="give" data-honey="5">+5 🍯</button><button data-action="give" data-honey="50">+50 🍯</button></div>`
          : ''
      }
      <div class="dev-foot">
        ${ui.devOpen ? '<button data-action="reset" class="danger">Reset game</button>' : ''}
        <button class="dev-toggle" data-action="dev-toggle">🛠️ Dev ${ui.devOpen ? '▾' : '▴'}</button>
      </div>
    </div>
  `;
}
