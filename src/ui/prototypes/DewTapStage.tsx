/** Tap: one tap on the friend gives the dew. No loop, no motion needed. */
export function DewTapStage({ onTap, done }: { onTap(): void; done: boolean }) {
  return (
    <div className="dew-area dew-tap" data-stage="tap">
      <button className="dew-friend" data-action="dew-tap" onClick={onTap} disabled={done} aria-label="Give them dew">
        <span className="dew-friend-glyph" aria-hidden="true">🌱</span>
      </button>
      <div className="dew-ground" aria-hidden="true" />
    </div>
  );
}
