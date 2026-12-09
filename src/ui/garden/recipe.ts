// The recipe strip's stickers (R2 #8, S1): what goes in → how long → what comes out.

import { POT, type PlantDef } from '../../game/content';
import { harvestValue } from '../../game/harvest';
import { isFlower } from '../../game/hive';
import type { GameState } from '../../game/state';
import { waterAt } from '../../game/well';
import { formatDuration, herbText } from '../format';

/** in: sunken · own: a seed you have (leaf) · time · get: what comes out (honey) · short: not enough water (dashed warning). */
export type StickerKind = 'in' | 'own' | 'time' | 'get' | 'short';
export type Sticker = { icon: string; text: string; kind: StickerKind; label: string };
export type Recipe = { inputs: Sticker[]; times: Sticker[]; outputs: Sticker[] };

/** The seed: one you own (`×1 yours`), or its price. */
function seedSticker(def: PlantDef, owned: number): Sticker {
  if (owned > 0) return { icon: def.emoji, text: `×${owned} yours`, kind: 'own', label: `${owned} ${def.name} seed${owned === 1 ? '' : 's'} yours` };
  return { icon: '🪙', text: `${def.seedPrice}`, kind: 'in', label: `costs ${def.seedPrice} coins` };
}

/** Its water; dashed warning when the well is short (`12 · have 8`) or too small (`12 · well 8`). */
function waterSticker(def: PlantDef, have: number, capacity: number): Sticker {
  const cost = def.waterCost;
  if (cost > capacity) return { icon: '💧', text: `${cost} · well ${capacity}`, kind: 'short', label: `needs ${cost} water, your well holds ${capacity}` };
  if (cost > have) return { icon: '💧', text: `${cost} · have ${have}`, kind: 'short', label: `needs ${cost} water, you have ${have}` };
  return { icon: '💧', text: `${cost}`, kind: 'in', label: `${cost} water` };
}

/** How long: the first harvest, then (a fruit plant) again every so often. [PLACEHOLDER: 🔁 for regrow] */
function timeStickers(def: PlantDef): Sticker[] {
  const grow: Sticker = { icon: '⏱️', text: formatDuration(def.growMs), kind: 'time', label: `grows in ${formatDuration(def.growMs)}` };
  if (!def.regrowMs) return [grow];
  const again = formatDuration(def.regrowMs);
  return [grow, { icon: '🔁', text: again, kind: 'time', label: `then again every ${again}` }];
}

/** What comes out: coins, a flower's honey too, or (an herb) its pick and the help it gives. */
function outputStickers(def: PlantDef): Sticker[] {
  const coins: Sticker = { icon: '🪙', text: `${harvestValue(def.id)}`, kind: 'get', label: `sells for ${harvestValue(def.id)} coins` };
  if (isFlower(def.id)) return [coins, { icon: '🍯', text: `${def.honey}`, kind: 'get', label: `or ${def.honey} honey` }];
  if (def.kind === 'herb') return [coins, { icon: def.emoji, text: herbText(def), kind: 'get', label: herbText(def) }];
  return [coins];
}

/** The selected seed's recipe. An herb also needs a pot on a corner. */
export function seedRecipe(s: GameState, def: PlantDef, now: number): Recipe {
  const w = waterAt(s, now);
  const inputs = [seedSticker(def, s.seeds[def.id]), waterSticker(def, Math.floor(w.amount), w.capacity)];
  if (def.kind === 'herb') inputs.push({ icon: '🪴', text: `${POT.cost} 🪙`, kind: 'in', label: `a pot costs ${POT.cost} coins` });
  return { inputs, times: timeStickers(def), outputs: outputStickers(def) };
}
