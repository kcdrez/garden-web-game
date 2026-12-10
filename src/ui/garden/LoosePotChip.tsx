import { loosePotWords } from './potLabels';

/**
 * The "pots waiting" chip under the bed (D52): only while you have a loose pot. A tap enters the 🪴 placing mode
 * (D147 item 6). It glows once as it arrives (CSS).
 */
export function LoosePotChip({ loose, onTap }: { loose: number; onTap(): void }) {
  if (loose < 1) return null;
  const words = loosePotWords(loose);
  return (
    <button className="pot-wait" data-action="pots-waiting" aria-label={words.label} onClick={onTap}>
      <span className="pot-wait-pot" aria-hidden="true" />
      <span aria-hidden="true">{words.text}</span>
    </button>
  );
}
