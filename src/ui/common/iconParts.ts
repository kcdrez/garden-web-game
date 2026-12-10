// Splits a line of text into words and emoji, so each emoji can get the inline-icon size (#150).

/** One emoji: a pictograph, with any variation selector or zero-width-joined pictographs (🧑‍🌾). */
const EMOJI = /\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*/gu;

export type IconPart = { text: string; icon: boolean };

/** `"+4 🪙"` → `[{ text: '+4 ', icon: false }, { text: '🪙', icon: true }]`. */
export function iconParts(text: string): IconPart[] {
  const parts: IconPart[] = [];
  let at = 0;
  for (const m of text.matchAll(EMOJI)) {
    if (m.index > at) parts.push({ text: text.slice(at, m.index), icon: false });
    parts.push({ text: m[0], icon: true });
    at = m.index + m[0].length;
  }
  if (at < text.length) parts.push({ text: text.slice(at), icon: false });
  return parts;
}

/**
 * A link's parts (audit item 5): the same split, with the spaces around each run of words dropped, so the underline
 * never runs under an icon or the space after it (the gap becomes a margin). `"🪣 Well"` → `🪣`, `Well`.
 */
export const linkParts = (text: string): IconPart[] =>
  iconParts(text).map((p) => (p.icon ? p : { ...p, text: p.text.trim() })).filter((p) => p.text !== '');
