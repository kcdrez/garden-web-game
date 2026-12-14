import { useEffect, useState } from 'react';
import { getSpeed, gameNow, setSpeed } from '../../clock';
import { dawnDue, freshStore, loadStore, makeItMorning, move, runDawn, saveStore, seatChild, sendChild, sendFriend, type Store } from './companyStore';

const FAST = 60;

/** The company garden's state: the store, the game time (twice a second), the tapped seat and the actions. */
export function useCompanyGarden() {
  const [store, setStore] = useState<Store>(() => loadStore(gameNow()));
  const [now, setNow] = useState(gameNow);
  const [held, setHeld] = useState<number | null>(null);
  const [fast, setFast] = useState(getSpeed() === FAST);

  useEffect(() => {
    const id = setInterval(() => setNow(gameNow()), 500);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { if (dawnDue(store, now)) setStore((s) => (dawnDue(s, now) ? runDawn(s, now, Math.random) : s)); }, [store, now]);
  useEffect(() => saveStore(store), [store]);

  /** Tap a seat: pick up a friend, then tap another seat to put them there. */
  const tapSeat = (i: number) => {
    if (held === null) { if (store.seats[i]) setHeld(i); return; }
    setStore((s) => move(s, held, i));
    setHeld(null);
  };
  const drop = (from: number, to: number) => { setStore((s) => move(s, from, to)); setHeld(null); };
  const toggleFast = () => { setSpeed(fast ? 1 : FAST); setFast(!fast); setNow(gameNow()); };
  return {
    store, now, held, fast, tapSeat, drop, toggleFast,
    morning: () => setStore((s) => makeItMorning(s, gameNow())),
    seat: () => setStore((s) => seatChild(s, gameNow())),
    sendNew: () => setStore((s) => sendChild(s, gameNow())),
    sendOld: (i: number) => setStore((s) => sendFriend(s, i, gameNow())),
    reset: () => { setStore(freshStore(gameNow())); setHeld(null); },
  };
}
