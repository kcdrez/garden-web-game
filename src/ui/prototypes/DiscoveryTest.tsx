import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { isHidden, shelfLine } from './discoveryTestRules';
import { plantById } from './discoveryTestStore';
import { DiscoveryTestSeed } from './DiscoveryTestSeed';
import { toCss } from './DiscoveryTestArt';
import { useDiscoveryTest } from './useDiscoveryTest';

/**
 * Discovery and breeding test (D326): a throwaway screen opened from the Dev panel. Pick two plants, a bee carries them off,
 * a seed reveals colour, shape and voice. Its own save key; nothing in the game's save.
 */
export function DiscoveryTest({ onClose }: { onClose(): void }) {
  const t = useDiscoveryTest();
  const [shelf, setShelf] = useState(false);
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
  const addNote = () => { if (text.trim()) { t.note(text.trim()); setText(''); } };
  return createPortal(
    <div className="dc-overlay" role="dialog" aria-modal="true" aria-label="Discovery test">
      <header className="dc-head">
        <span className="dc-tag">Discovery (test)</span>
        <button data-action="dc-fast" className={t.fast ? 'selected' : ''} onClick={t.toggleFast}>×60</button>
        <button data-action="dc-close" onClick={onClose} autoFocus>✕ Close</button>
      </header>
      <div className="dc-body">
        <h3>Pick two</h3>
        <div className="dc-picker">
          {visible.map((p) => (
            <button key={p.id} data-plant={p.id} className={t.picked.includes(p.id) ? 'selected' : ''} onClick={() => t.pick(p.id)}>
              <span className="dc-dot" style={{ background: toCss(p.colour) }} />{p.name}
            </button>
          ))}
        </div>
        <button data-action="dc-pair" disabled={!t.canPair} onClick={t.pair}>🐝 Send the bee</button>
        {store.seeds.filter((s) => !s.dismissed).map((s) => {
          const [a, b, child] = [plantById(store, s.parents[0]), plantById(store, s.parents[1]), plantById(store, s.childId)];
          return a && b && child && <DiscoveryTestSeed key={s.id} seed={s} child={child} a={a} b={b} now={now} onSkip={() => t.skip(s.id)} onDismiss={() => t.dismiss(s.id)} />;
        })}
        <button data-action="dc-shelf" onClick={openShelf}>Bred shelf {shelf ? '▾' : '▸'}</button>
        {shelf && (
          <ul className="dc-shelf">
            {children.map((c) => <li key={c.id}>{shelfLine(c, plantById(store, c.parents![0]), plantById(store, c.parents![1]))}</li>)}
          </ul>
        )}
      </div>
      <footer className="dc-foot">
        <input value={text} placeholder="Note" aria-label="Note" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addNote()} />
        <button data-action="dc-note" onClick={addNote}>Add</button>
        <button data-action="dc-copy" onClick={t.copyLog}>Copy log</button>
      </footer>
    </div>,
    document.body,
  );
}
