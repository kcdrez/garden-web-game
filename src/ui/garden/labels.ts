// Words and small derived values for the garden views.

import type { CSSProperties } from 'react';
import { CHAPTERS, GARDEN, PLANTS, POT, RESEARCH, type PlantDef, type PlantId, type PlantKind, type ResearchId } from '../../game/content';
import type { HarvestUse } from '../../game/harvest';
import type { HarvestChoice } from '../../game/harvestChoices';
import type { SeedShortfall } from '../../game/seeds';
import { formatDuration } from '../format';
import { moreCoins } from './needLines';

/** An empty plot's tag: `Plant` (the ghost shows which, #43), with chives' water `· 3 💧` (herbs go in pots, so nothing). */
export function emptyTagText(def: PlantDef, chivesWater: number | null): string {
  if (def.kind === 'herb') return '';
  return `Plant${chivesWater === null ? '' : ` · ${chivesWater} 💧`}`;
}

/** An empty plot's name for screen readers (the ghost is hidden): `Plant Radish`, `Plant Radish, 3 water`. */
export function emptyPlotLabel(def: PlantDef, chivesWater: number | null): string | undefined {
  if (def.kind === 'herb') return undefined;
  return `Plant ${def.name}${chivesWater === null ? '' : `, ${chivesWater} water`}`;
}

/** A growing plot's icon: a fruit plant regrowing is a 🌳; otherwise 🌱, then 🌿 past halfway. */
export function growingIcon(def: PlantDef, picks: number | undefined, progress: number): string {
  if (def.kind === 'fruit' && picks) return '🌳';
  return progress < 0.5 ? '🌱' : '🌿';
}

/** A pot's state in words: `fully grown, helping 2 plots` or `growing · helps in 5m`. */
export function potStateText(full: boolean, helping: number, msToFull: number): string {
  if (!full) return `growing · helps in ${formatDuration(msToFull)}`;
  return `fully grown, helping ${helping} plot${helping === 1 ? '' : 's'}`;
}

/** An empty corner's tip: its price, or why a pot can't go there (every plot beside it locked, KC #38). */
export const potSpotTip = (hasOpenPlot: boolean): string => (hasOpenPlot ? `Place a pot: ${POT.cost} 🪙` : 'No open plot beside it');

/** The herb a full pot shows; a growing one is a 🌱. */
export const potIcon = (plant: PlantId, full: boolean): string => (full ? PLANTS[plant].emoji : '🌱');

/** What one tap on a ready plot gives, on its tile: `+4 🪙`, `+3 🍯`, `+8 📖`. */
export const gainText = (amount: number, use: HarvestUse): string => `+${amount} ${USE_EMOJI[use]}`;

const USE_EMOJI: Record<HarvestUse, string> = { sell: '🪙', bees: '🍯', notes: '📖' };

/** The one guide line when a plot first has a new choice; the New pill goes before it (#77, D44). No links: you're mid-harvest. */
export const NEW_CHOICE_LINE: Record<HarvestChoice, string> = {
  sell: '',
  bees: 'Flowers can go to the 🐝 Hive for 🍯 honey.',
  notes: 'Any harvest can go into the Almanac as 📖 notes, instead of selling it.',
  stay: 'Now you can keep one as a friend.',
};

/** A ready crop's details title: `Radish is ready`. */
export const readyTitle = (def: PlantDef): string => `${def.name} is ready`;

/** Under a growing crop's name: `Growing`, or with basil's help. */
export const growingSubline = (boosted: boolean): string => (boosted ? 'Growing · 🌿 basil next to it helps' : 'Growing');

/** Dig up's subline: what comes back (KC, 2026-12-08, option B). */
export const digUpSubline = (seedBack: boolean): string => (seedBack ? 'the seed comes back, not the water' : DIG_UP_NOTHING_BACK);
export const DIG_UP_NOTHING_BACK = 'frees the plot · nothing comes back';

/** A packet's classes: selected; short (coins short or the well too small: dashed, still selectable, D36). */
export const packetClass = (selected: boolean, short: SeedShortfall | null): string =>
  `packet${selected ? ' selected' : ''}${short ? ' short' : ''}`;

/** A packet's name for screen readers, with what it's short of: `Turnip, 12 coins, need 3 more coins`. */
export function packetLabel(def: PlantDef, short: SeedShortfall | null): string {
  const base = `${def.name}, ${def.seedPrice} coins`;
  if (!short) return base;
  return `${base}, ${short.kind === 'coins' ? `need ${moreCoins(short.missing)}` : 'well too small'}`;
}

/** A line packet's name for screen readers: `Pip's pumpkin seeds, 3 left`. */
export const linePacketLabel = (name: string, kind: string, left: number): string => `${name}'s ${kind.toLowerCase()} seeds, ${left} left`;

/** The kind the tray shows: the picked tab, or the first kind with seeds if that one has none yet. */
export const trayKind = (picked: PlantKind, kinds: PlantKind[]): PlantKind => (kinds.includes(picked) ? picked : kinds[0] ?? picked);

/** How far you've saved toward a price, as a CSS width (`60.0%`). */
export const savedShare = (have: number, price: number): string => `${Math.min(100, (have / price) * 100).toFixed(1)}%`;

/** Where the locked meadow sits on the bed: the columns of the area 🌱 Soil 2 opens, every row. */
export function meadowArea(): CSSProperties {
  const cols = Array.from({ length: GARDEN.columns }, (_, c) => c).filter((c) => GARDEN.areaOf(c) !== 0);
  const rows = GARDEN.size / GARDEN.columns;
  return { gridColumn: `${cols[0] + 1} / ${cols[cols.length - 1] + 2}`, gridRow: `1 / span ${rows}` };
}

/** How many plots the fenced land adds (the tiles outside area 0): `6 more plots for the bed`. */
export function lockedLandSub(): string {
  const n = Array.from({ length: GARDEN.size }, (_, i) => i).filter((i) => GARDEN.areaOf(i) !== 0).length;
  return `${n} more plot${n === 1 ? '' : 's'} for the bed`;
}

/** The fenced land's name for screen readers: `More land, locked: opens with Soil 2. Show details.` */
export function lockedLandLabel(id: ResearchId): string {
  const level = RESEARCH[id];
  return `More land, locked: opens with ${CHAPTERS[level.chapter].name} ${level.level}. Show details.`;
}

/** The Clear plot button's subline: why not (`Need 88 more 🪙`, `Builder busy · 12m`), else its cost and time. */
export function clearButtonSub(short: number, busyMs: number | null, cost: number, buildMs: number): string {
  if (short > 0) return `Need ${short} more 🪙`;
  if (busyMs !== null) return `Builder busy · ${formatDuration(busyMs)}`;
  return `${cost} 🪙 · ${formatDuration(buildMs)}`;
}

/**
 * A plot to clear's tag, both forms (#69): `Clear · 500 🪙` and the cost alone, `−500 🪙`; the tile's
 * width picks one (CSS container query). No 🔨: busy shows in the builder chip and the details.
 */
export const clearTagText = (cost: number): { long: string; short: string } => ({ long: `Clear · ${cost} 🪙`, short: `−${cost} 🪙` });

/** A plot to clear, read out in full words whatever the tag shows (and, unlike the tag, that the builder is busy). */
export const clearTileLabel = (cost: number, busy: boolean): string =>
  `Clear this plot, ${cost} coins${busy ? ', builder busy' : ''}`;
