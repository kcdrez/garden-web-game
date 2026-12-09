import type { Mother } from '../../game/mothers';

type RestSwitchProps = { m: Mother; index: number; onDrink(i: number): void; onRest(i: number): void };

/** Her switch, two labelled halves: 💧 Drink (when there's a cup) | 🌙 Rest. ✓ on the chosen one. */
export function RestSwitch({ m, index, onDrink, onRest }: RestSwitchProps) {
  return (
    <div className="rest-switch" role="group" aria-label={`${m.name}: drink or rest`}>
      <button className={m.resting ? '' : 'chosen'} data-action="wake-mother" data-mother={index} aria-pressed={!m.resting}
        onClick={() => m.resting && onDrink(index)}>💧 Drink</button>
      <button className={m.resting ? 'chosen rest' : ''} data-action="rest-mother" data-mother={index} aria-pressed={!!m.resting}
        onClick={() => !m.resting && onRest(index)}>🌙 Rest</button>
    </div>
  );
}
