// Dialogue variety (2026-12-12, selection rule A2): which variant of a line a friend or bee says. Pure and stable: the
// same ids always give the same index, so a card that re-derives its line every time it opens never flickers.

/** A stable hash of ids (FNV-1a over their text), a non-negative integer. */
function hashIds(ids: readonly (string | number)[]): number {
  let h = 2166136261;
  for (const ch of ids.join('|')) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

/**
 * The index of the variant to say, among `count`: a hash of `ids` (the friend and the moment), moved on by `order`, how
 * many friends of the same personality came before, so consecutive ones don't repeat. Bees pass no order (the plain hash).
 */
export const variantIndex = (count: number, ids: readonly (string | number)[], order = 0): number => (hashIds(ids) + order) % count;
