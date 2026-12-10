// The Seeds rail entry's status line (desktop B, D47): what a tap on an empty plot plants, so the
// pick stays in view while another place is open. Pure: game and pick in, words out.

import { PLANTS, type PlantDef } from '../../game/content';
import { pouchOf } from '../../game/lineSeeds';
import { seedCoinsShort } from '../../game/seeds';
import type { GameState } from '../../game/state';
import { waterAt } from '../../game/well';
import { moreCoins } from '../garden/needLines';
import { activeLine, type UiState } from '../uiState';

/** The plant part (`🫜 Radish`, `Pip's 🎃`), its detail (`· 3 left`) and the screen-reader sentence. */
export type SeedsPick = { plant: string; detail: string; words: string };

/** An empty pot to plant an herb in (D49). */
const hasEmptyPot = (s: GameState): boolean => s.pots.some((p) => p && !p.herb);

/** A picked line with seeds in her pouch: `Pip's 🎃 · 3 left`. */
function linePick(s: GameState, index: number): SeedsPick {
  const m = s.mothers![index];
  const def = PLANTS[m.plant];
  const left = pouchOf(m);
  return { plant: `${m.name}'s ${def.emoji}`, detail: `· ${left} left`, words: `Picked: ${m.name}'s ${def.name.toLowerCase()}, ${left} left.` };
}

/** The detail and the sentence's end for a shop seed, first match wins (desktop-fit "Seeds status line"). */
function seedDetail(s: GameState, def: PlantDef, now: number): { detail: string; words: string } {
  const coins = seedCoinsShort(s, def.id);
  if (def.waterCost > waterAt(s, now).capacity) return { detail: '· well too small', words: '; your well is too small.' };
  if (coins > 0) return { detail: `· need ${coins} 🪙`, words: `, need ${moreCoins(coins)}.` };
  if (def.kind === 'herb' && !hasEmptyPot(s)) return { detail: '· need a 🪴 pot', words: ', needs an empty pot.' };
  const owned = s.seeds[def.id];
  if (owned > 0) return { detail: `· ${owned} left`, words: `, ${owned} left.` };
  return { detail: `· −${def.seedPrice} 🪙`, words: `, ${def.seedPrice} coin${def.seedPrice === 1 ? '' : 's'} each.` };
}

/** What a plot tap plants now: the picked line while her pouch has seeds, else the picked seed. */
export function seedsPick(s: GameState, ui: Pick<UiState, 'selectedSeed' | 'selectedLine'>, now: number): SeedsPick {
  const line = activeLine(s, ui);
  if (line !== null) return linePick(s, line);
  const def = PLANTS[ui.selectedSeed];
  const { detail, words } = seedDetail(s, def, now);
  return { plant: `${def.emoji} ${def.name}`, detail, words: `Picked: ${def.name}${words}` };
}
