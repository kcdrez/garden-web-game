import { JARS, type JarId, type Lean } from '../../game/content';

export type MeadowDev = {
  onJar(jar: JarId, n: number): void;
  onNextStage(): void;
  onLean(lean: Lean): void;
  onUnlockAll(): void;
};

const JAR_IDS = Object.keys(JARS) as JarId[];

/** Dev Meadow rows: add to or fill the jars, move raising friends on a stage, set every friend's lean. */
export function MeadowRow({ meadow }: { meadow: MeadowDev }) {
  return (
    <>
      {JAR_IDS.map((jar) => (
        <div className="dev-row" key={jar}>
          <span className="muted">{JARS[jar].name}</span>
          <button data-action="dev-jar" data-jar={jar} onClick={() => meadow.onJar(jar, 10)}>+10</button>
          <button data-action="dev-jar" data-jar={jar} data-fill="1" onClick={() => meadow.onJar(jar, Infinity)}>Fill</button>
        </div>
      ))}
      <div className="dev-row">
        <span className="muted">Unlocks</span>
        <button data-action="dev-unlock-all" onClick={meadow.onUnlockAll}>Unlock all</button>
      </div>
      <div className="dev-row">
        <span className="muted">Friends</span>
        <button data-action="dev-stage" onClick={meadow.onNextStage}>Next stage</button>
        <button data-action="dev-lean" data-lean="sun" onClick={() => meadow.onLean('sun')}>☀️ Sun</button>
        <button data-action="dev-lean" data-lean="shade" onClick={() => meadow.onLean('shade')}>🌙 Shade</button>
      </div>
    </>
  );
}
