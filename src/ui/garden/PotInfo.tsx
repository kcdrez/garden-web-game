import { PLANTS } from '../../game/content';
import { cornerTiles } from '../../game/corners';
import { plotStatus } from '../../game/growth';
import { harvestValue, notesValue } from '../../game/harvest';
import { herbFullAt } from '../../game/herbs';
import { notesOpen } from '../../game/research';
import type { ViewProps } from '../viewProps';
import { potStateText } from './labels';
import { PickUpButton } from './PickUpButton';

/** The selected pot's state and buttons, under the garden (so nothing above it moves). */
export function PotInfo({ s, now, ui, actions }: ViewProps) {
  if (ui.selectedPot === null) return null;
  const pot = s.pots[ui.selectedPot];
  if (!pot) return null;
  const close = <button data-action="close-pot" title="Close" onClick={actions.closePot}>✕</button>;
  const pickUp = <PickUpButton herb={pot.herb?.plant ?? null} onPickUp={actions.pickUpPot} />;
  if (!pot.herb) return <p className="pot-info">Empty pot · choose an herb seed, then tap the pot to plant it. {pickUp} {close}</p>;
  const def = PLANTS[pot.herb.plant];
  const full = plotStatus(pot.herb, now).kind === 'ready';
  const helping = cornerTiles(ui.selectedPot).filter((t) => s.owned[t]).length;
  return (
    <p className="pot-info">
      <strong>{def.emoji} {def.name} pot</strong> ·{' '}
      {potStateText(full, helping, herbFullAt(pot.herb) - now)}
      {full && <button data-action="pick-herb" onClick={() => actions.pickHerb('sell')}>Pick +{harvestValue(def.id)} 🪙</button>}
      {full && notesOpen(s) && (
        <button data-action="pick-herb" data-use="notes" onClick={() => actions.pickHerb('notes')}>+{notesValue(def.id)} 📖</button>
      )}
      <button data-action="remove-herb" onClick={actions.removeHerb}>Dig up</button> {pickUp} {close}
    </p>
  );
}
