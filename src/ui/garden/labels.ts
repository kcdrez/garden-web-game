// Words and small derived values for the garden views.

import { POT, PLANTS, researchName, type PlantDef, type PlantId } from '../../game/content';
import { harvestValue } from '../../game/harvest';
import { isFlower } from '../../game/hive';
import { formatDuration, herbText } from '../format';

/** The selected crop seed after its name: what you have, cost, water, time, what it sells for. */
export function cropSeedText(def: PlantDef, owned: number, wellCapacity: number): string {
  const honey = isFlower(def.id) ? ` or ${def.honey} 🍯` : '';
  const regrow = def.regrowMs ? `, then again every ${formatDuration(def.regrowMs)}` : '';
  const tooBig = def.waterCost > wellCapacity ? ' · needs a bigger well' : '';
  const basics = ` · You have ${owned} · ${def.seedPrice} 🪙 each · ${def.waterCost} 💧 · ${formatDuration(def.growMs)}`;
  return `${basics} · sells for ${harvestValue(def.id)} 🪙${honey}${regrow}${tooBig}`;
}

/** The selected herb seed after its name: what you have, cost, water, time, its help, pick and pot. */
export function herbSeedText(def: PlantDef, owned: number): string {
  const basics = ` · You have ${owned} · ${def.seedPrice} 🪙 · ${def.waterCost} 💧 · ${formatDuration(def.growMs)}`;
  return `${basics} · ${herbText(def)} · pick ${harvestValue(def.id)} 🪙 · pot ${POT.cost} 🪙`;
}

/** The herb seed info before Herb lore. */
export const HERBS_LOCKED_TEXT =
  `🔒 Study ${researchName('herbs1')} in the Almanac for herb pots: herbs on plot corners that help the plots around them.`;

/** An empty plot's label: `Plant 🥕` (herbs go in pots, so nothing). */
export const plantLabel = (def: PlantDef): string => (def.kind === 'herb' ? '' : `Plant ${def.emoji}`);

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

/** The herb a full pot shows; a growing one is a 🌱. */
export const potIcon = (plant: PlantId, full: boolean): string => (full ? PLANTS[plant].emoji : '🌱');
