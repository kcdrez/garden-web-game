import { useRef } from 'react';
import { CATCH_WIDTH, DROPS_IN_AIR } from './dewCatchTuning';
import { useDewStageLoop, type DewEvent, type StageMode } from './useDewCatchLoop';

const FX_POOL = 3;
const DROP_POOL = DROPS_IN_AIR + 1;
const SPARKS = [0, 1, 2, 3, 4, 5];

/** A splash, ripple, sparkle or puff: one pooled element, moved and restarted by the loop. */
const Fx = () => (
  <div className="dew-fx" data-fx aria-hidden="true">
    <span className="ring" />
    <span className="ring two" />
    {SPARKS.map((i) => <span key={i} className="spark" style={{ '--a': `${i * 60 + 15}deg` } as React.CSSProperties} />)}
    <span className="puff" /><span className="puff b" /><span className="puff c" />
    <span className="wet" />
  </div>
);

/** One pooled drop: a teardrop body, and (in Pick) a tag under it naming the mark it gives. */
const Drop = () => (
  <div className="dew-drop" data-drop aria-hidden="true">
    <span className="dew-drop-body" />
    <span className="dew-drop-tag" data-tagline><span className="ic" /><span /></span>
  </div>
);

/** The play area for Catch and Pick: the sky, the drops, the can and the ground. The loop runs outside React. */
export function DewStage({ mode, onEvent }: { mode: StageMode; onEvent(e: DewEvent): void }) {
  const area = useRef<HTMLDivElement>(null);
  useDewStageLoop(area, mode, onEvent);
  return (
    <div className="dew-area" ref={area} data-stage={mode}>
      {Array.from({ length: DROP_POOL }, (_, i) => <Drop key={i} />)}
      <div className="dew-can" data-can style={{ '--catch-w': `${CATCH_WIDTH}px` } as React.CSSProperties} aria-hidden="true">
        <div className="dew-can-body"><span className="dew-can-glyph">🪣</span></div>
      </div>
      <div className="dew-ground" data-ground aria-hidden="true" />
      {Array.from({ length: FX_POOL }, (_, i) => <Fx key={i} />)}
    </div>
  );
}
