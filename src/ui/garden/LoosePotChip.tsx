import { loosePotWords } from './potLabels';

/**
 * The "pots waiting" chip under the bed (D52): only while you have a loose pot. A tap says where it
 * goes (a callout) and the ＋ corners that can take it glow once. It glows once as it arrives (CSS).
 */
export function LoosePotChip({ loose, onTap }: { loose: number; onTap(at: Element): void }) {
  if (loose < 1) return null;
  const words = loosePotWords(loose);
  return (
    <button className="pot-wait" data-action="pots-waiting" aria-label={words.label} onClick={(e) => onTap(e.currentTarget)}>
      <span className="pot-wait-pot" aria-hidden="true" />
      <span aria-hidden="true">{words.text}</span>
    </button>
  );
}
