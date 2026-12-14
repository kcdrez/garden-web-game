import type { Garden } from './juggleTendGarden';
import { bubbleLine, isCool } from './juggleTendRules';
import { DAY_MS, NEED_EMOJI, NEED_WORD, PERSONALITIES, cellKind, friendAt, friendById, same, type Friend } from './juggleTendWorld';
import type { Spot } from './walkTendWorld';

/** What a cell shows: its icon, accessible name, the call icon and bubble on top, and the classes that carry a personality or a glow. */
export type CellView = { icon: string; label: string; classes: string; call: string; bubble: string | null; bubbleMs: number; badge: string };

/** [PLACEHOLDER: art] What the gardener carries: a tool and/or a friend's pollen. */
export function heldLabel(g: Garden): string {
  const tool = g.held === 'can' ? '🪣 water can' : g.held === 'box' ? '📦 bee box' : '';
  const pollen = g.pollen ? `🌼 ${friendById(g.friends, g.pollen).name}'s pollen` : '';
  return [tool, pollen].filter(Boolean).join(' · ') || 'Hands empty';
}

/** [PLACEHOLDER: art] A quiet sun cue for the day clock: no numbers. */
export function skyView(g: Garden): { icon: string; label: string; dusk: boolean } {
  const f = g.elapsedMs / DAY_MS;
  if (g.phase === 'end') return { icon: '🌙', label: 'Night', dusk: true };
  if (f < 0.5) return { icon: '☀️', label: 'Daytime', dusk: false };
  return f < 0.8 ? { icon: '🌤️', label: 'Afternoon', dusk: false } : { icon: '🌇', label: 'Dusk', dusk: true };
}

function glowClass(g: Garden, f: Friend): string {
  if (!g.glowing.includes(f.id)) return '';
  return g.pollen && g.pollen !== f.id ? ' glow target' : ' glow';
}

function friendView(g: Garden, f: Friend): CellView {
  const call = g.calls.find((c) => c.plant === f.id);
  const cool = !!call && isCool(g, call);
  const glow = g.glowing.includes(f.id) ? ', glowing with pollen' : '';
  const label = (call ? `${f.name} ${NEED_WORD[call.need]}${cool ? ', turned cool' : ''}` : f.name) + glow;
  return {
    icon: f.emoji, label, badge: g.glowing.includes(f.id) ? '🌼' : '', call: call ? (cool ? '🥶' : NEED_EMOJI[call.need]) : '',
    bubble: call ? bubbleLine(g, call) : null, bubbleMs: PERSONALITIES[f.personality].bubbleMs,
    classes: `friend ${f.personality}${cool ? ' cool' : ''}${glowClass(g, f)}`,
  };
}

export function cellView(spot: Spot, g: Garden): CellView {
  const kind = cellKind(spot, g.friends);
  const base = { call: '', bubble: null, bubbleMs: 0, badge: '', classes: kind };
  if (kind === 'well') return { ...base, icon: '⛲', label: 'Well: fill the water can' };
  if (kind === 'shed') return { ...base, icon: '🛖', label: 'Shed: take a bee box' };
  if (kind === 'friend') return friendView(g, friendAt(g.friends, spot)!);
  const sprout = g.sprouts.find((s) => same(s.at, spot));
  if (sprout) return { ...base, icon: sprout.inMs > 0 ? '🐝' : '🌱', label: sprout.inMs > 0 ? 'A bee is at work' : 'A seedling' };
  return { ...base, icon: '', label: 'Grass: walk here' };
}
