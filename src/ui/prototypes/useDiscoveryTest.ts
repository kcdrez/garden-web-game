import { useCallback, useEffect, useRef, useState } from 'react';
import { getSpeed, gameNow, setSpeed } from '../../clock';
import { MAX_SEEDS_GROWING, dismissSeed, freshStore, growingCount, loadStore, logEvent, noteStagesSeen, pairUp, saveStore, skipSeed, type Store } from './discoveryTestStore';

const FAST = 60;

/** The discovery test's state: the store, the game time (redrawn twice a second), the two picked parents and the actions. */
export function useDiscoveryTest() {
  const [store, setStore] = useState<Store>(() => loadStore(gameNow()));
  const [now, setNow] = useState(gameNow);
  const [picked, setPicked] = useState<string[]>([]);
  const [fast, setFast] = useState(getSpeed() === FAST);
  const opened = useRef(false);

  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    setStore((s) => logEvent(s, 'session', { openedAt: Date.now() }, gameNow()));
  }, []);
  useEffect(() => {
    const id = setInterval(() => setNow(gameNow()), 500);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { setStore((s) => noteStagesSeen(s, now)); }, [now]);
  useEffect(() => saveStore(store), [store]);

  const pick = useCallback((id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 2 ? [...p, id] : [p[1], id])), []);
  const clearPicks = () => setPicked([]);
  const pair = () => {
    if (picked.length !== 2) return;
    setStore((s) => pairUp(s, picked[0], picked[1], gameNow(), Math.random));
    setPicked([]);
  };
  const toggleFast = () => { setSpeed(fast ? 1 : FAST); setFast(!fast); setNow(gameNow()); };
  const note = (text: string) => setStore((s) => logEvent(s, 'note', { text }, gameNow()));
  const shelfOpened = () => setStore((s) => logEvent(s, 'shelf-open', {}, gameNow()));
  const skip = (seedId: string) => setStore((s) => skipSeed(s, seedId, gameNow()));
  const dismiss = (seedId: string) => setStore((s) => dismissSeed(s, seedId));
  const reset = () => { setStore(freshStore(gameNow())); setPicked([]); };
  const copyLog = () => navigator.clipboard?.writeText(JSON.stringify(store.log, null, 1));
  const canPair = picked.length === 2 && growingCount(store, now) < MAX_SEEDS_GROWING;
  return { store, now, picked, fast, canPair, pick, clearPicks, pair, toggleFast, note, shelfOpened, skip, dismiss, reset, copyLog };
}
