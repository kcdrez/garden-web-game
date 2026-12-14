import type { Garden } from './juggleTendGarden';
import { isNewToBook, previewChild } from './juggleTendBreed';
import { wantsHello } from './juggleTendLife';
import { bubbleLine, friendAction, isCool } from './juggleTendRules';
import { DAY_MS, NEED_EMOJI, NEED_WORD, PERSONALITIES, PERSONALITY_WORD, USE_ICON, cellKind, friendAt, friendById, same, type Friend } from './juggleTendWorld';
import type { Spot } from './walkTendWorld';

/** What a cell shows: its icon, accessible name, the call icon and bubble on top, and the classes that carry a personality or a glow. */
export type CellView = { icon: string; label: string; classes: string; call: string; bubble: string | null; bubbleMs: number; badge: string; ghost: GhostCard | null };
/** The preview of the child a press would make: faded face, one-word tag, name, and where it came from. */
export type GhostCard = { face: string; tag: string; name: string; line: string; fresh: boolean };
/** The ghost card for the friend under the gardener, and where the faded seedling would grow. */
export type Ghost = { friendId: string; card: GhostCard; seedlingAt: Spot | null };

/** [PLACEHOLDER: art] What the gardener carries: a tool and/or a friend's pollen. */
export function heldLabel(g: Garden): string {
  const uses = g.held ? USE_ICON[g.held].repeat(g.uses) : '';
  const tool = g.held === 'can' ? `🪣 water can ${uses}` : g.held === 'box' ? `📦 ladybugs ${uses}` : '';
  const pollen = g.pollen ? `🌼 ${friendById(g.friends, g.pollen).name}'s pollen` : '';
  const hello = g.hello ? `💬 ${friendById(g.friends, g.hello).name}'s hello` : '';
  return [tool, pollen, hello].filter(Boolean).join(' · ') || 'Hands empty';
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
  const wish = wantsHello(f) && !g.glowing.includes(f.id) ? ', wants to meet someone' : '';
  const label = (call ? `${f.name} ${NEED_WORD[call.need]}${cool ? ', turned cool' : ''}` : f.name) + glow + wish;
  return {
    icon: f.emoji, label, ghost: null, badge: g.glowing.includes(f.id) ? '🌼' : wantsHello(f) ? '💬' : '', call: call ? (cool ? '🥶' : NEED_EMOJI[call.need]) : '',
    bubble: call ? bubbleLine(g, call) : null, bubbleMs: PERSONALITIES[f.personality].bubbleMs,
    classes: `friend ${f.personality}${cool ? ' cool' : ''}${glowClass(g, f)}`,
  };
}

export function cellView(spot: Spot, g: Garden, ghost: Ghost | null = null): CellView {
  const kind = cellKind(spot, g.friends);
  const base = { call: '', bubble: null, bubbleMs: 0, badge: '', classes: kind, ghost: null };
  if (kind === 'well') return { ...base, icon: '⛲', label: 'Well: fill the water can' };
  if (kind === 'shed') return { ...base, icon: '🛖', label: 'Shed: take ladybugs' };
  if (kind === 'friend') {
    const f = friendAt(g.friends, spot)!;
    const view = friendView(g, f);
    return ghost?.friendId === f.id ? { ...view, bubble: null, ghost: ghost.card } : view;
  }
  if (ghost?.seedlingAt && same(ghost.seedlingAt, spot)) return { ...base, icon: ghost.card.face, label: 'A seedling would grow here', classes: 'grass seedling-ghost' };
  const sprout = g.sprouts.find((s) => same(s.at, spot));
  if (sprout) return { ...base, icon: sprout.inMs > 0 ? '🐝' : '🌱', label: sprout.inMs > 0 ? 'A bee is at work' : 'A seedling' };
  return { ...base, icon: '', label: 'Grass: walk here' };
}

/** [PLACEHOLDER: art] The ghost card while standing, still, at a friend the carried pollen can go to. */
export function ghostFor(g: Garden, at: Spot, moving: boolean): Ghost | null {
  const f = friendAt(g.friends, at);
  if (moving || g.phase !== 'day' || !f || friendAction(g, f) !== 'give') return null;
  const { child, at: seedlingAt } = previewChild(g, f.id);
  return { friendId: f.id, seedlingAt, card: { face: child.emoji, tag: PERSONALITY_WORD[child.personality], name: child.name, line: child.history ?? '', fresh: isNewToBook(g, child) } };
}

const friendHint = (g: Garden, f: Friend): string => {
  const call = g.calls.find((c) => c.plant === f.id);
  switch (friendAction(g, f)) {
    case 'help': return `Space or E: help ${f.name}`;
    case 'wait': return `Stay with ${f.name} a moment`;
    case 'give': return `Space or E: make Little ${friendById(g.friends, g.pollen!).name}`;
    case 'drop': return 'Space or E: set the pollen down';
    case 'hello': return `Space or E: carry ${f.name}'s hello`;
    case 'deliver': return `Space or E: say hello to ${f.name}`;
    case 'take': return `Space or E: carry ${f.name}'s pollen`;
    default: return call ? `${f.name} ${NEED_WORD[call.need]}` : '';
  }
};

/** One line for the fixed slot under the field: what a press does here (or nothing). Never changes the layout. */
export function hintText(g: Garden, at: Spot, moving: boolean): string {
  if (moving || g.phase !== 'day') return '';
  const kind = cellKind(at, g.friends);
  if (kind === 'well') return 'Space or E: fill the water can';
  if (kind === 'shed') return 'Space or E: take ladybugs';
  const f = friendAt(g.friends, at);
  return f ? friendHint(g, f) : g.pollen ? 'Space or E to put the pollen down' : '';
}
