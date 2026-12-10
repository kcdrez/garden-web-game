/** A length token from theme.css, in px (`--pop-align-offset: -48px` → -48); 0 if it isn't set. */
export const tokenPx = (token: string): number =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue(token)) || 0;
