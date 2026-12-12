import { MOVE_BUTTON } from './labels';

type MoveButtonProps = { block: string | null; onMove(): void };

/** Move a bloomed friend to the Garden (D283): one tap; blocked with its reason shown when the Garden is full. */
export function MoveButton({ block, onMove }: MoveButtonProps) {
  return (
    <div className="details-box" data-role="move">
      <button className="wide" data-action="move-to-garden" disabled={!!block} onClick={onMove}>{MOVE_BUTTON}</button>
      {block && <p className="details-row muted" data-role="move-block">{block}</p>}
    </div>
  );
}
