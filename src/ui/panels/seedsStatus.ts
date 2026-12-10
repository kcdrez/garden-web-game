// The Seeds rail entry's status line (desktop B, D47): what a tap on an empty plot plants, so the
// pick stays in view while another place is open. Pure: game and pick in, words out.

import { PLANTS, type PlantDef } from '../../game/content';
import { pouchOf } from '../../game/lineSeeds';
import { hasEmptyPot } from '../../game/pots';
import { seedCoinsShort } from '../../game/seeds';
import type { GameState } from '../../game/state';
import { waterAt } from '../../game/well';
import { moreCoins } from '../garden/needLines';
import { parentNames } from '../pairing/labels';
import { activeLine, activeSeedling, type UiState } from '../uiState';

/** The plant part (`🫜 Radish`, `Pip's 🎃`), its detail (`Need 3 🪙`, shown on line 2; empty for none) and the screen-reader sentence. */
export type SeedsPick = { plant: string; detail: string; words: string };


/** A picked line with seeds in her pouch: `Pip's 🎃`; only the sentence counts them (D91). */
function linePick(s: GameState, index: number): SeedsPick {
  const m = s.mothers![index];
  const def = PLANTS[m.plant];
  const left = pouchOf(m);
  return { plant: `${m.name}'s ${def.emoji}`, detail: '', words: `Picked: ${m.name}'s ${def.name.toLowerCase()}, ${left} left.` };
}

/** A picked seedling (test 2): `Pip and Moss's 🌱`. */
function seedlingPick(s: GameState, index: number): SeedsPick {
  const parents = parentNames(s, s.seedlings[index].parents).join(' and ');
  return { plant: `${parents}'s 🌱`, detail: '', words: `Picked: ${parents}'s seedling.` };
}

/** The detail and the sentence's end for a shop seed, first match wins (desktop-fit "Seeds status line"); one you can pay for has none (D84), nor one you own (the sentence counts them, D91). */
function seedDetail(s: GameState, def: PlantDef, now: number): { detail: string; words: string } {
  const coins = seedCoinsShort(s, def.id);
  if (def.waterCost > waterAt(s, now).capacity) return { detail: 'Well too small', words: '; your Well is too small.' };
  if (coins > 0) return { detail: `Need ${coins} 🪙`, words: `, need ${moreCoins(coins)}.` };
  if (def.kind === 'herb' && !hasEmptyPot(s)) return { detail: 'Need a 🪴 pot', words: ', needs an empty pot.' };
  const owned = s.seeds[def.id];
  if (owned > 0) return { detail: '', words: `, ${owned} left.` };
  return { detail: '', words: '.' };
}

/** What a plot tap plants now: the picked seedling, the picked line while her pouch has seeds, else the picked seed. */
export function seedsPick(s: GameState, ui: Pick<UiState, 'selectedSeed' | 'picked'>, now: number): SeedsPick {
  const seedling = activeSeedling(s, ui);
  if (seedling !== null) return seedlingPick(s, seedling);
  const line = activeLine(s, ui);
  if (line !== null) return linePick(s, line);
  const def = PLANTS[ui.selectedSeed];
  const { detail, words } = seedDetail(s, def, now);
  return { plant: `${def.emoji} ${def.name}`, detail, words: `Picked: ${def.name}${words}` };
}
