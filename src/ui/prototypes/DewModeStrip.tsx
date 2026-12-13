import { IconText } from '../common/IconText';
import { MODES, type Mode } from './dewCatchKinds';

/** The three ways to meet the need, and in plain words what the friend would get from the chosen one. */
export function DewModeStrip({ mode, onMode }: { mode: Mode; onMode(m: Mode): void }) {
  const chosen = MODES.find((m) => m.id === mode)!;
  return (
    <>
      <div className="dew-modes" role="group" aria-label="How to give the dew">
        {MODES.map((m) => (
          <button key={m.id} className={`dew-mode${m.id === mode ? ' selected' : ''}`} data-action={`dew-mode-${m.id}`}
            aria-pressed={m.id === mode} onClick={() => onMode(m.id)}>
            <span className="ic" aria-hidden="true">{m.icon}</span> {m.name}
          </button>
        ))}
      </div>
      <p className="dew-gives" data-gives><IconText text={chosen.gives} /></p>
    </>
  );
}
