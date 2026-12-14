import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { isHidden } from './discoveryTestRules';
import { plantById } from './discoveryTestStore';
import { DiscoveryTestSeed } from './DiscoveryTestSeed';
import { DiscoveryTestShelfRow } from './DiscoveryTestShelfRow';
import { DiscoveryTestPlant } from './DiscoveryTestPlant';
import { useDiscoveryTest } from './useDiscoveryTest';

/**
 * Discovery and breeding test (D326): a throwaway screen opened from the Dev panel. Pick two plants, a bee carries them off,
 * a seed reveals colour, shape and voice. Its own save key; nothing in the game's save.
 */
export function DiscoveryTest({ onClose }: { onClose(): void }) {
  const t = useDiscoveryTest();
  const [shelf, setShelf] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [text, setText] = useState('');
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);

  const { store, now } = t;
  const visible = store.plants.filter((p) => !isHidden(p, store.seeds, now));
  const children = visible.filter((p) => p.kind === 'child');
  const openShelf = () => { if (!shelf) t.shelfOpened(); setShelf(!shelf); };
  const doReset = () => { t.reset(); setConfirming(false); };
  const addNote = () => { if (text.trim()) { t.note(text.trim()); setText(''); } };
  return createPortal(
    <div className="dc-overlay" role="dialog" aria-modal="true" aria-label="Discovery test">
      <header className="dc-head">
        <span className="dc-tag">Discovery (test)</span>
        <button data-action="dc-fast" className={t.fast ? 'selected' : ''} onClick={t.toggleFast}>×60</button>
        <button data-action="dc-close" onClick={onClose} autoFocus>✕ Close</button>
      </header>
      <div className="dc-body">
        <h3>Pick two ({t.picked.length}/2)</h3>
        <div className="dc-picker">
          {visible.map((p) => <DiscoveryTestPlant key={p.id} plant={p} picked={t.picked.includes(p.id)} onPick={() => t.pick(p.id)} />)}
        </div>
        <button data-action="dc-pair" disabled={!t.canPair} onClick={t.pair}>🐝 Send the bee</button>
        {t.picked.length > 0 && <button data-action="dc-clear" onClick={t.clearPicks}>Clear picks</button>}
        {store.seeds.filter((s) => !s.dismissed).map((s) => {
          const [a, b, child] = [plantById(store, s.parents[0]), plantById(store, s.parents[1]), plantById(store, s.childId)];
          return a && b && child && <DiscoveryTestSeed key={s.id} seed={s} child={child} a={a} b={b} now={now} onSkip={() => t.skip(s.id)} onDismiss={() => t.dismiss(s.id)} />;
        })}
        <button data-action="dc-shelf" onClick={openShelf}>Bred shelf {shelf ? '▾' : '▸'}</button>
        {shelf && (
          <ul className="dc-shelf">
            {children.map((c) => <DiscoveryTestShelfRow key={c.id} plant={c} a={plantById(store, c.parents![0])} b={plantById(store, c.parents![1])} />)}
          </ul>
        )}
      </div>
      <footer className="dc-foot">
        <input value={text} placeholder="Note" aria-label="Note" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addNote()} />
        <button data-action="dc-note" onClick={addNote}>Add</button>
        <button data-action="dc-copy" onClick={t.copyLog}>Copy log</button>
        {confirming ? (
          <>
            <span>Start over?</span>
            <button data-action="dc-reset-yes" onClick={doReset}>Yes</button>
            <button data-action="dc-reset-no" onClick={() => setConfirming(false)}>No</button>
          </>
        ) : <button data-action="dc-reset" onClick={() => setConfirming(true)}>Start over</button>}
      </footer>
    </div>,
    document.body,
  );
}
