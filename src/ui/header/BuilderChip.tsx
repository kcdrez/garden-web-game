import { useState } from 'react';
import type { GameState } from '../../game/state';
import type { Actions } from '../actions/types';
import { builderJob, builderTarget } from '../common/builder';
import { DetailsPopover } from '../details/DetailsPopover';
import { builderWords } from './builderLabels';
import { HelperChip } from './HelperChip';
import { WhatToBuild } from './WhatToBuild';
import type { JobActions } from './BuildJobRow';

type BuilderChipProps = { s: GameState; now: number; actions: JobActions & Pick<Actions, 'openBuilderTarget'> };

/**
 * The one builder in the top bar (#44): asleep when free, hammering when busy. Busy, a tap opens the
 * job; free, it opens "What to build" (D45).
 */
export function BuilderChip({ s, now, actions }: BuilderChipProps) {
  const [open, setOpen] = useState(false);
  const target = builderTarget(s, now);
  const openChange = (o: boolean) => {
    if (target && o) actions.openBuilderTarget(target);
    else setOpen(o && !target);
  };
  return (
    <DetailsPopover open={open} onOpenChange={openChange} under="bar" trigger={<ChipButton s={s} now={now} />}>
      <WhatToBuild s={s} now={now} actions={actions} onGo={() => setOpen(false)} />
    </DetailsPopover>
  );
}

/** The chip itself (the popover's trigger passes its props and ref through). */
function ChipButton({ s, now, ...trigger }: { s: GameState; now: number }) {
  const job = builderJob(s, now);
  const busy = job.kind !== 'free';
  return (
    <HelperChip {...trigger} who="builder" words={builderWords(job)} progress={busy ? job.progress : null}
      sprite={<BuilderSprite busy={busy} />} />
  );
}

/** 👷 (placeholder until a sprite) with 💤 when free or 🔨 when busy; the 🔨 taps each time it mounts (CSS). */
const BuilderSprite = ({ busy }: { busy: boolean }) => (
  <span className="helper-who" aria-hidden="true">
    <span className="helper-body">👷</span>
    {busy ? <span key="tool" className="helper-badge tool">🔨</span> : <span key="zz" className="helper-badge zz">💤</span>}
  </span>
);
