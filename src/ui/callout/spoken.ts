/** A callout as screen readers hear it: `Title. Sub`, with no second full stop when the title already ends a sentence. */
export function calloutSpoken(title: string, sub?: string): string {
  const ended = /[.!?…]$/.test(title.trim());
  const head = ended ? title.trim() : `${title.trim()}.`;
  return sub ? `${head} ${sub}` : head;
}
