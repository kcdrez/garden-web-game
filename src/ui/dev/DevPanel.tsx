import { useCallback, useRef, useState } from 'react';
import { BPLUS_PACE_CHOICES, type BPlusPace, type BPlusTimer, type ChapterId } from '../../game/content';
import type { ResearchState } from '../../game/research';
import { getSpeed, setSpeed, skip } from '../../clock';
import { DEV_ROWS } from '../../mode';
import { loadDevOpen, saveDevOpen } from '../../storage';
import { JumpRow } from './JumpRow';
import { LearnRow } from './LearnRow';
import { MeadowRow, type MeadowDev } from './MeadowRow';
import type { Preset } from './presets';
import { paceLabel } from './paceDesign';
import { ResetDialog } from './ResetDialog';
import { DewCatchRow } from '../prototypes/DewCatchRow';
import { JuggleTendRow } from '../prototypes/JuggleTendRow';
import { CompanyGardenRow } from '../company/CompanyGardenRow';
import { DiscoveryTestRow } from '../prototypes/DiscoveryTestRow';
import { WalkTendRow } from '../prototypes/WalkTendRow';
import { useOutsideClose } from '../common/useOutsideClose';

const SPEEDS = [1, 60, 600];
const SKIPS = [[10_000, '10s'], [60_000, '1m'], [5 * 60_000, '5m'], [60 * 60_000, '1h'], [24 * 60 * 60_000, '1d']] as const;
const PACE_TIMERS = [['friendStages', 'Stages'], ['gifts', 'Gifts'], ['pairing', 'Pairing'], ['motherUpkeep', 'Upkeep']] as const;

/** What the dev Give row adds; missing currencies add nothing. */
export type DevGift = Partial<Record<'coins' | 'honey' | 'notes', number>>;

type DevProps = {
  pace: BPlusPace;
  research: ResearchState;
  onPace(pace: BPlusPace): void;
  onGive(gift: DevGift): void;
  onLearn(chapter: ChapterId): void;
  onReset(): void;
  onJump(preset: Preset): void;
  meadow: MeadowDev;
  /** The game clock moved (speed or skip): redraw now. */
  onClock(): void;
};

/**
 * The dev widget (bottom corner): clock speed and skips, B+ test pace, give, learn a level, jump to a preset,
 * reset (the rows this build shows, DEV_ROWS). A tap outside or Escape closes it (D116).
 */
export function DevPanel({ pace, research, onPace, onGive, onLearn, onReset, onJump, meadow, onClock }: DevProps) {
  const [open, setOpen] = useState(loadDevOpen);
  const [speed, setSpeedUi] = useState(getSpeed);
  const panel = useRef<HTMLDivElement>(null);
  const show = useCallback((next: boolean) => {
    saveDevOpen(next);
    setOpen(next);
  }, []);
  const close = useCallback(() => show(false), [show]);
  useOutsideClose(panel, open, close);
  const changeSpeed = (x: number) => {
    setSpeed(x);
    setSpeedUi(getSpeed());
    onClock();
  };
  // A reset or a jump restarts the clock at 1×.
  const reset = () => {
    onReset();
    setSpeedUi(getSpeed());
  };
  const jump = (preset: Preset) => {
    onJump(preset);
    setSpeedUi(getSpeed());
  };
  return (
    <div ref={panel} className={`dev${open ? ' open' : ''}`}>
      <DewCatchRow shown={open} />
      <WalkTendRow shown={open} />
      <JuggleTendRow shown={open} />
      <DiscoveryTestRow shown={open} />
      <CompanyGardenRow shown={open} />
      {open && (
        <>
          <SpeedRow speed={speed} onSpeed={changeSpeed} />
          <SkipRow onClock={onClock} />
          {DEV_ROWS.pace && PACE_TIMERS.map(([timer, label]) => <PaceRow key={timer} timer={timer} label={label} pace={pace} onPace={onPace} />)}
          {DEV_ROWS.give && <GiveRow onGive={onGive} />}
          {DEV_ROWS.learn && <LearnRow research={research} onLearn={onLearn} />}
          {DEV_ROWS.meadow && <MeadowRow meadow={meadow} />}
          {DEV_ROWS.jump && <JumpRow onJump={jump} />}
        </>
      )}
      <div className="dev-foot">
        {open && <ResetDialog onReset={reset} />}
        <button className="dev-toggle" data-action="dev-toggle" onClick={() => show(!open)}>🛠️ Dev {open ? '▾' : '▴'}</button>
      </div>
    </div>
  );
}

function SpeedRow({ speed, onSpeed }: { speed: number; onSpeed(x: number): void }) {
  return (
    <div className="dev-row">
      <span className="muted">Speed</span>
      {SPEEDS.map((x) => (
        <button key={x} className={speed === x ? 'selected' : ''} data-action="speed" data-speed={x} onClick={() => onSpeed(x)}>
          {x}×
        </button>
      ))}
    </div>
  );
}

function SkipRow({ onClock }: Pick<DevProps, 'onClock'>) {
  const skipBy = (ms: number) => {
    skip(ms);
    onClock();
  };
  return (
    <div className="dev-row">
      <span className="muted">Skip</span>
      {SKIPS.map(([ms, label]) => <button key={ms} data-action="skip" data-ms={ms} onClick={() => skipBy(ms)}>+{label}</button>)}
    </div>
  );
}

/** B+ test pace: each kind of B+ timer runs this many times faster than its design time (named first, D155 item 4). */
function PaceRow({ timer, label, pace, onPace }: { timer: BPlusTimer; label: string } & Pick<DevProps, 'pace' | 'onPace'>) {
  return (
    <div className="dev-row">
      <span className="muted">{paceLabel(label, timer)}</span>
      {BPLUS_PACE_CHOICES.map((d) => (
        <button key={d} className={pace[timer] === d ? 'selected' : ''} data-action="pace" data-timer={timer} data-divisor={d}
          onClick={() => onPace({ ...pace, [timer]: d })}>{d}×</button>
      ))}
    </div>
  );
}

function GiveRow({ onGive }: Pick<DevProps, 'onGive'>) {
  return (
    <div className="dev-row">
      <span className="muted">Give</span>
      <button data-action="give" data-coins="5" onClick={() => onGive({ coins: 5 })}>+5 🪙</button>
      <button data-action="give" data-coins="50" onClick={() => onGive({ coins: 50 })}>+50 🪙</button>
      <button data-action="give" data-honey="5" onClick={() => onGive({ honey: 5 })}>+5 🍯</button>
      <button data-action="give" data-honey="50" onClick={() => onGive({ honey: 50 })}>+50 🍯</button>
      <button data-action="give" data-notes="5" onClick={() => onGive({ notes: 5 })}>+5 📖</button>
      <button data-action="give" data-notes="50" onClick={() => onGive({ notes: 50 })}>+50 📖</button>
    </div>
  );
}
