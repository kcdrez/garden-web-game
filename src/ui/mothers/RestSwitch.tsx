import type { Mother } from '../../game/mothers';

/** Her 💧/🌙 switch: drink from the well (when there's a seat) or rest. */
export function RestSwitch({ m, index, onWake, onRest }: { m: Mother; index: number; onWake(i: number): void; onRest(i: number): void }) {
  return (
    <span className="switch" role="group" aria-label={`${m.name}: drink or rest`}>
      <button className={m.resting ? '' : 'selected'} data-action="wake-mother" data-mother={index} aria-pressed={!m.resting}
        data-tip="Drinks from the well when there's a seat" onClick={() => m.resting && onWake(index)}>💧</button>
      <button className={m.resting ? 'selected' : ''} data-action="rest-mother" data-mother={index} aria-pressed={!!m.resting}
        data-tip="Rests: no water, no seat, her gift waits" onClick={() => !m.resting && onRest(index)}>🌙</button>
    </span>
  );
}
