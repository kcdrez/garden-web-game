/** Play the one-time glow on an element (`[data-glow]`, `--dur-pulse`); the mark goes when it ends. */
function glowOnce(el: HTMLElement): void {
  el.removeAttribute('data-glow');
  void el.offsetWidth; // restart the CSS animation
  el.setAttribute('data-glow', '');
  el.addEventListener('animationend', () => el.removeAttribute('data-glow'), { once: true });
}

/** Once React has drawn, scroll an element into view and move focus to it (it must be focusable); `glow`: it glows once (a link went there, #51). */
export function revealLater(selector: string, block: ScrollLogicalPosition, glow = false): void {
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>(selector);
    el?.scrollIntoView({ block });
    el?.focus({ preventScroll: true });
    if (el && glow) glowOnce(el);
  });
}
