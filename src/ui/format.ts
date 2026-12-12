import type { Currency, PlantDef } from '../game/content';

export function formatDuration(ms: number): string {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return m ? `${h}h ${m}m` : `${h}h`;
  if (m > 0) return sec ? `${m}m ${String(sec).padStart(2, '0')}s` : `${m}m`;
  return `${sec}s`;
}

/** A clock time on this device, 24-hour: `14:20`. */
export function formatClockTime(at: number): string {
  const d = new Date(at);
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** A time for a phone tag (helper chips, #44 / #67): no seconds once it's a minute or more ("9m", "1h 12m", "40s"). */
export function formatShortDuration(ms: number): string {
  const s = Math.ceil(ms / 1000);
  return s < 3600 && s >= 60 ? `${Math.floor(s / 60)}m` : formatDuration(ms);
}

/** What an herb does, in a few words (seed info and badges). */
export function herbText(def: PlantDef): string {
  const h = def.helps ?? {};
  if (h.faster) return `nearby plots grow ${h.faster}× faster`;
  if (h.water) return `planting nearby takes ${h.water === 0.5 ? 'half' : `${h.water}×`} the Water`;
  if (h.honey) return `nearby flowers give ${h.honey}× Honey`;
  return '';
}

export const CURRENCY_EMOJI: Record<Currency, string> = { coins: '🪙', honey: '🍯', notes: '📖' };

/** A banked amount as shown (B2, D130): honey keeps its fraction, the counter shows what you can spend. */
export const wholeAmount = (amount: number): number => Math.floor(amount);

/** One flower's honey as shown (D130): the nearest whole, .5 up (Rich comb L1: 🍀 1 → 2, 🌻 2 → 3, 🪻 3 → 5). */
export const flowerHoney = (honey: number): number => Math.round(honey);

/** A count in halves as said aloud: 1.5 → `1½`, 0.5 → `½`, 2 → `2`. */
export const formatHalves = (n: number): string => (Number.isInteger(n) ? `${n}` : `${Math.floor(n) || ''}½`);

/** A time for a screen reader: `20 seconds`, `4 minutes 10 seconds`, `1 hour`. */
export function spokenDuration(ms: number): string {
  const s = Math.ceil(ms / 1000);
  const unit = (n: number, word: string) => (n ? `${n} ${word}${n === 1 ? '' : 's'}` : '');
  const parts = [unit(Math.floor(s / 3600), 'hour'), unit(Math.floor((s % 3600) / 60), 'minute'), unit(s % 60, 'second')];
  return parts.filter(Boolean).join(' ') || '0 seconds';
}
