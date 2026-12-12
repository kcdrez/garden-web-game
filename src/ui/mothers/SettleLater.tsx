import { useState } from 'react';
import { OPEN_HANDED, type Lean } from '../../game/content';
import { isOpenHanded } from '../../game/dew';
import type { Mother } from '../../game/mothers';
import type { Actions } from '../actions/types';

type SettleLaterProps = { unlocked: boolean; m: Mother; index: number; actions: Actions };

/** Open-handed friends only (once the lean is unlocked, never elders), once: "Settle later" opens a two-choice chooser in place (sun shares nectar, shade shares dew). */
export function SettleLater({ unlocked, m, index, actions }: SettleLaterProps) {
  const [open, setOpen] = useState(false);
  if (!unlocked || m.elder || !isOpenHanded(m)) return null;
  const settle = (lean: Lean) => { setOpen(false); actions.settleLean(index, lean); };
  if (!open) {
    return (
      <>
        <button className="wide" data-action="settle-later" data-mother={index} data-state="enabled" onClick={() => setOpen(true)}>{OPEN_HANDED.settleButton}</button>
        <p className="details-row muted">{OPEN_HANDED.settleHint}</p>
      </>
    );
  }
  return (
    <div className="gather-row" data-role="settle-chooser">
      <button data-action="settle-sun" data-mother={index} onClick={() => settle('sun')}>{OPEN_HANDED.sunChoice}</button>
      <button data-action="settle-shade" data-mother={index} onClick={() => settle('shade')}>{OPEN_HANDED.shadeChoice}</button>
      <button data-action="settle-cancel" onClick={() => setOpen(false)}>{OPEN_HANDED.cancel}</button>
    </div>
  );
}
