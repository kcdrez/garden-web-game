import { BITE } from '../../game/content';
import { formatDuration } from '../format';

type BiteButtonProps = { savesMs: number; block: string | undefined; onBite(): void };

/** The can (D268): both outcomes up front, the dew it costs and about what it saves; blocked with its reason shown when it can't be used. */
export function BiteButton({ savesMs, block, onBite }: BiteButtonProps) {
  const text = BITE.button.replace('{cost}', String(BITE.cost)).replace('{saves}', formatDuration(savesMs));
  return (
    <div className="details-box" data-role="bite">
      <button className="wide" data-action="bite" data-state={block ? 'disabled' : 'enabled'} disabled={!!block}
        aria-describedby={block ? 'bite-block' : undefined} onClick={onBite}>{text}</button>
      {block && <p className="details-row muted" id="bite-block" data-role="bite-block">{block}</p>}
    </div>
  );
}
