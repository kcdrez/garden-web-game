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

/** [PLACEHOLDER: art] Where the sun sits on its arc (0 = morning, left; 1 = evening, right), in percent. No numbers shown. */
export function sunPosition(g: Garden): { left: string; top: string } {
  const f = g.phase === 'end' ? 1 : Math.min(1, g.elapsedMs / DAY_MS);
  return { left: `${f * 100}%`, top: `${(1 - Math.sin(Math.PI * f)) * 70}%` };
}

export const isDusk = (g: Garden) => g.phase === 'end' || g.elapsedMs / DAY_MS >= 0.8;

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

/** True when the gardener's cell has something to pick up or give (shows the action-key hint). */
export function canAct(spot: Spot, g: Garden): boolean {
  return g.phase === 'day' && (cellKind(spot, g.friends) !== 'grass');
}
