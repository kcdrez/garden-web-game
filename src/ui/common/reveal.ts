/** Once React has drawn, scroll an element into view and move focus to it (it must be focusable). */
export function revealLater(selector: string, block: ScrollLogicalPosition): void {
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>(selector);
    el?.scrollIntoView({ block });
    el?.focus({ preventScroll: true });
  });
}
