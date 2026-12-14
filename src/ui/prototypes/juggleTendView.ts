import { bubbleLine, isCool, type Garden, type Held } from './juggleTendRules';
import { NEED_EMOJI, NEED_WORD, BREW_MS, cellKind, plantAt, type Personality } from './juggleTendWorld';
import type { Spot } from './walkTendWorld';

/** What a cell shows: its icon, accessible name, the call icon and bubble on top, and the classes that carry a personality. */
export type CellView = { icon: string; label: string; classes: string; call: string; bubble: string | null; bubbleMs: number; mark: string };

/** [PLACEHOLDER: art] What the gardener carries. */
export function heldLabel(held: Held): string {
  if (!held) return 'Hands empty';
  if (held.kind === 'can') return '🪣 water can';
  if (held.kind === 'box') return '📦 bee box';
  if (held.kind === 'sprig') return '🌱 sprig';
  return `🌰 ${held.tint} seed`;
}

const SEEDLING_ICON = { lush: '🌱', hardy: '🌿' } as const;

function nurseryView(g: Garden): Pick<CellView, 'icon' | 'label'> {
  const { sprigs, brewMs } = g.nursery;
  if (brewMs === null) return { icon: `🪴${sprigs.length ? ` ${sprigs.length}/2` : ''}`, label: `Nursery: ${sprigs.length} of 2 sprigs` };
  return brewMs < BREW_MS ? { icon: '🐝', label: 'Nursery: the bee is working' } : { icon: '🌰', label: 'Nursery: a seed is ready' };
}

function plotView(g: Garden): Pick<CellView, 'icon' | 'label'> {
  if (!g.seedling) return { icon: '', label: 'Plot: empty' };
  const { tint, dry } = g.seedling;
  return { icon: SEEDLING_ICON[tint], label: `Plot: a ${tint} seedling${dry ? ' that leans dry' : ''}` };
}

function plantView(spot: Spot, g: Garden): Pick<CellView, 'icon' | 'label' | 'call' | 'bubble' | 'bubbleMs'> & { personality: Personality; cool: boolean } {
  const plant = plantAt(spot)!;
  const call = g.calls.find((c) => c.plant === plant.id);
  const cool = !!call && isCool(call);
  const need = call ? `${plant.name} ${NEED_WORD[call.need]}${cool ? ', turned cool' : ''}` : plant.name;
  return { icon: plant.emoji, label: need, call: call ? (cool ? '🥶' : NEED_EMOJI[call.need]) : '', bubble: call ? bubbleLine(call) : null, bubbleMs: plant.bubbleMs, personality: plant.personality, cool };
}

export function cellView(spot: Spot, g: Garden): CellView {
  const kind = cellKind(spot);
  const base = { call: '', bubble: null, bubbleMs: 0, mark: '', classes: kind };
  if (kind === 'well') return { ...base, icon: '⛲', label: 'Well: fill the water can' };
  if (kind === 'shed') return { ...base, icon: '🛖', label: 'Shed: take a bee box' };
  if (kind === 'nursery') return { ...base, ...nurseryView(g) };
  if (kind === 'plot') return { ...base, ...plotView(g), mark: g.seedling?.tint ?? '' };
  if (kind === 'grass') return { ...base, icon: '', label: 'Grass: walk here' };
  const { personality, cool, ...plant } = plantView(spot, g);
  return { ...base, ...plant, classes: `plant ${personality}${cool ? ' cool' : ''}` };
}
