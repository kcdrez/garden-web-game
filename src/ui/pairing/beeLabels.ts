import type { Knack } from '../../game/content';

/** Which of a knack's two icons is bright (the strength) and which dim (the weakness). [PLACEHOLDER: emoji until the art, D288] */
export const KNACK_ICONS: Record<Knack, { flight: { icon: string; bright: boolean }; rest: { icon: string; bright: boolean } }> = {
  quick: { flight: { icon: '💨', bright: true }, rest: { icon: '💤', bright: false } },
  steady: { flight: { icon: '💨', bright: false }, rest: { icon: '💤', bright: true } },
};

/** The knack in words, for screen readers. [PLACEHOLDER: words] */
export const knackSays = (knack: Knack): string => (knack === 'quick' ? 'Quick flights, then a nap' : 'Slow flights, never tired');

/** The pick-your-bee row's heading. [PLACEHOLDER: words] */
export const PICK_BEE = 'Which bee?';

/** The toast's start for a bee's pairing: `Pip is off` (D288). [PLACEHOLDER: words] */
export const beeOffText = (name: string): string => `${name} is off`;
