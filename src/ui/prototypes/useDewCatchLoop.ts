import { useEffect, type RefObject } from 'react';
import {
  BIG_DROP, CAN_FULL_AT, CATCH_FORGIVE, CATCH_WIDTH, DRIFT, EDGE_MARGIN, FALL_SPEED, FIRST_DROP_DELAY, FOLLOW_SPEED,
  FULL_PAUSE_MS, KEY_STEP, NEXT_DROP_DELAY, NORMAL_DROP, QUICK_DROP, REDUCED_MOTION_SPEED,
} from './dewCatchTuning';

/** What React is told (only when a drop is caught or the can empties, never per frame). */
export type DewReport = { caught: number; fill: number; full: boolean };

type Kind = 'normal' | 'big' | 'quick';
type Drop = { x: number; y: number; vx: number; vy: number; fill: number; half: number; passedRim: boolean };
type Sim = {
  w: number; h: number; left: number; canTop: number; rimY: number; groundY: number;
  canX: number; targetX: number; drop: Drop | null; nextAt: number; fullUntil: number;
  caught: number; fill: number; fx: number;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const restart = (el: Element, cls: string) => {
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
};
const place = (el: HTMLElement, x: number, y: number) => { el.style.transform = `translate3d(${x}px, ${y}px, 0)`; };

function pickKind(): { kind: Kind; speed: number; fill: number } {
  const roll = Math.random();
  if (roll < BIG_DROP.chance) return { kind: 'big', ...BIG_DROP };
  if (roll < BIG_DROP.chance + QUICK_DROP.chance) return { kind: 'quick', ...QUICK_DROP };
  return { kind: 'normal', ...NORMAL_DROP };
}

/**
 * The whole catch, in one requestAnimationFrame loop outside React: the drop and the can move with translate3d through
 * refs. React hears only `onReport`. Finds its parts in `area` by data attributes (data-can, data-drop, data-fx, data-ground).
 */
export function useDewCatchLoop(area: RefObject<HTMLDivElement | null>, onReport: (r: DewReport) => void) {
  useEffect(() => {
    const root = area.current;
    if (!root) return;
    const can = root.querySelector<HTMLElement>('[data-can]')!;
    const canBody = can.firstElementChild as HTMLElement;
    const dropEl = root.querySelector<HTMLElement>('[data-drop]')!;
    const ground = root.querySelector<HTMLElement>('[data-ground]')!;
    const fxEls = [...root.querySelectorAll<HTMLElement>('[data-fx]')];
    const motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? REDUCED_MOTION_SPEED : 1;
    const sim: Sim = { w: 0, h: 0, left: 0, canTop: 0, rimY: 0, groundY: 0, canX: 0, targetX: 0, drop: null, nextAt: 0, fullUntil: 0, caught: 0, fill: 0, fx: 0 };
    const report = (full: boolean) => onReport({ caught: sim.caught, fill: sim.fill, full });

    const measure = () => {
      const rect = root.getBoundingClientRect();
      const firstLayout = sim.w === 0;
      sim.w = rect.width; sim.h = rect.height; sim.left = rect.left;
      sim.canTop = sim.h - ground.offsetHeight - can.offsetHeight * 0.85;
      sim.rimY = sim.canTop + can.offsetHeight * 0.2;
      sim.groundY = sim.h - ground.offsetHeight * 0.7;
      if (firstLayout) sim.canX = sim.targetX = sim.w / 2;
      sim.targetX = Math.min(Math.max(sim.targetX, CATCH_WIDTH / 2), sim.w - CATCH_WIDTH / 2);
    };

    const burst = (x: number, y: number, kind: 'catch' | 'miss' | 'full') => {
      const el = fxEls[sim.fx++ % fxEls.length];
      place(el, x, y);
      el.dataset.kind = kind;
      restart(el, 'go');
    };

    const spawn = () => {
      const { kind, speed, fill } = pickKind();
      dropEl.dataset.kind = kind;
      dropEl.style.visibility = 'visible';
      const half = dropEl.offsetWidth / 2;
      const x = rand(EDGE_MARGIN, sim.w - EDGE_MARGIN);
      place(dropEl, x - half, -2 * half);
      sim.drop = { x, y: -2 * half, vx: rand(-DRIFT, DRIFT) * motion, vy: rand(...FALL_SPEED) * speed * motion, fill, half, passedRim: false };
    };

    const land = (d: Drop, caught: boolean) => {
      dropEl.style.visibility = 'hidden';
      sim.drop = null;
      sim.nextAt = performance.now() + rand(...NEXT_DROP_DELAY);
      if (!caught) return burst(d.x, sim.groundY, 'miss');
      sim.caught += 1;
      sim.fill = Math.min(CAN_FULL_AT, sim.fill + d.fill);
      restart(canBody, 'squash');
      const full = sim.fill >= CAN_FULL_AT;
      burst(sim.canX, sim.rimY, full ? 'full' : 'catch');
      if (full) { canBody.classList.add('happy'); sim.fullUntil = performance.now() + FULL_PAUSE_MS; }
      report(full);
    };

    const stepDrop = (d: Drop, dt: number) => {
      const prevY = d.y;
      d.y += d.vy * dt;
      d.x += d.vx * dt;
      if (d.x < EDGE_MARGIN || d.x > sim.w - EDGE_MARGIN) d.vx = -d.vx;
      place(dropEl, d.x - d.half, d.y);
      const nearEnough = Math.abs(d.x - sim.canX) <= CATCH_WIDTH / 2 + d.half * CATCH_FORGIVE;
      if (!d.passedRim && prevY < sim.rimY && d.y >= sim.rimY) {
        d.passedRim = true;
        if (nearEnough) return land(d, true);
      }
      if (d.y >= sim.groundY) land(d, false);
    };

    const endFull = () => {
      canBody.classList.remove('happy');
      sim.fill = 0; sim.fullUntil = 0; sim.nextAt = performance.now() + FIRST_DROP_DELAY;
      report(false);
    };

    let last = 0;
    let frame = 0;
    const loop = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      sim.canX += (sim.targetX - sim.canX) * Math.min(1, dt * FOLLOW_SPEED);
      place(can, sim.canX - CATCH_WIDTH / 2, sim.canTop);
      if (sim.fullUntil) { if (t >= sim.fullUntil) endFull(); }
      else if (sim.drop) stepDrop(sim.drop, dt);
      else if (t >= sim.nextAt) spawn();
      frame = requestAnimationFrame(loop);
    };

    const aim = (e: PointerEvent) => {
      sim.targetX = Math.min(Math.max(e.clientX - sim.left, CATCH_WIDTH / 2), sim.w - CATCH_WIDTH / 2);
    };
    const onDown = (e: PointerEvent) => { root.setPointerCapture(e.pointerId); aim(e); };
    const onKey = (e: KeyboardEvent) => {
      const step = e.key === 'ArrowLeft' ? -KEY_STEP : e.key === 'ArrowRight' ? KEY_STEP : 0;
      if (step) sim.targetX = Math.min(Math.max(sim.targetX + step, CATCH_WIDTH / 2), sim.w - CATCH_WIDTH / 2);
    };
    const noDefault = (e: Event) => e.preventDefault();

    measure();
    sim.nextAt = performance.now() + FIRST_DROP_DELAY;
    const resize = new ResizeObserver(measure);
    resize.observe(root);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', aim);
    root.addEventListener('contextmenu', noDefault);
    document.addEventListener('gesturestart', noDefault);
    window.addEventListener('keydown', onKey);
    frame = requestAnimationFrame((t) => { last = t; loop(t); });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', aim);
      root.removeEventListener('contextmenu', noDefault);
      document.removeEventListener('gesturestart', noDefault);
      window.removeEventListener('keydown', onKey);
    };
  }, [area, onReport]);
}
