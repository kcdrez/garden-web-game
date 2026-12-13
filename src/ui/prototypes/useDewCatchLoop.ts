import { useEffect, type RefObject } from 'react';
import { dropTag, type DropKind } from './dewCatchKinds';
import {
  BRIGHT_SHARE, CATCH_FORGIVE, CATCH_WIDTH, DRIFT, DROP_KINDS, DROPS_IN_AIR, EDGE_MARGIN, FALL_SPEED, FAST_DROP_CROSS,
  FAST_DROP_DELAY, FAST_DROP_Y_SHARE, FIRST_DROP_DELAY, FOLLOW_SPEED, HANG_BOB, HANG_Y_SHARE, KEY_STEP, MIN_SPREAD,
  PICK_FALL_SPEED, PICK_TOUCH_RADIUS, REDUCED_MOTION_SPEED, SINK_DEPTH, SINK_MS, SINK_SHRINK, SPAWN_GAP,
} from './dewCatchTuning';

/** What React is told (only when something is decided, never per frame). */
export type DewEvent = { type: 'done'; kind: DropKind } | { type: 'miss' } | { type: 'find' };
export type StageMode = 'catch' | 'pick';

type Phase = 'idle' | 'hang' | 'fall' | 'fast' | 'sink';
type Drop = {
  el: HTMLElement; kind: DropKind; phase: Phase; fast: boolean; x: number; y: number; vx: number; vy: number;
  half: number; passedRim: boolean; sinkT: number; sinkX: number; sinkY: number; bobAt: number; baseY: number;
};
type Sim = {
  w: number; h: number; left: number; top: number; canTop: number; canH: number; rimY: number; groundY: number;
  canX: number; targetX: number; nextAt: number; fastAt: number; fx: number; finished: boolean;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const restart = (el: Element, cls: string) => {
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
};
const place = (el: HTMLElement, x: number, y: number, scale = 1) => {
  el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
};
const shuffled = <T,>(items: T[]) => items.map((v) => [Math.random(), v] as const).sort((a, b) => a[0] - b[0]).map((p) => p[1]);

/** Dress a pooled drop element as a kind (size, and in Pick the tag under it); it stays hidden until placed. */
function dress(d: Drop, kind: DropKind, tagged: boolean) {
  d.kind = kind;
  d.el.dataset.kind = kind;
  d.el.dataset.state = '';
  d.el.dataset.tag = tagged ? 'on' : 'off';
  d.el.style.setProperty('--drop-size', `${DROP_KINDS[kind].size}px`);
  d.half = DROP_KINDS[kind].size / 2;
  const mark = dropTag(kind);
  const [icon, word] = d.el.querySelectorAll<HTMLElement>('[data-tagline] > span');
  icon.textContent = mark.icon;
  word.textContent = mark.name;
  d.el.style.visibility = 'visible';
}

/**
 * The whole stage (Catch and Pick), in one requestAnimationFrame loop outside React: drops and the can move with
 * translate3d through refs. React hears only `onEvent`. Finds its parts in `area` by data attributes
 * (data-can, data-drop, data-tagline, data-fx, data-ground).
 */
export function useDewStageLoop(area: RefObject<HTMLDivElement | null>, mode: StageMode, onEvent: (e: DewEvent) => void) {
  useEffect(() => {
    const root = area.current;
    if (!root) return;
    const can = root.querySelector<HTMLElement>('[data-can]')!;
    const canBody = can.firstElementChild as HTMLElement;
    const ground = root.querySelector<HTMLElement>('[data-ground]')!;
    const fxEls = [...root.querySelectorAll<HTMLElement>('[data-fx]')];
    const motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? REDUCED_MOTION_SPEED : 1;
    const sinkMs = SINK_MS / motion;
    const drops: Drop[] = [...root.querySelectorAll<HTMLElement>('[data-drop]')].map((el) => ({
      el, kind: 'plain', phase: 'idle', fast: false, x: 0, y: 0, vx: 0, vy: 0, half: 0, passedRim: false,
      sinkT: 0, sinkX: 0, sinkY: 0, bobAt: 0, baseY: 0,
    }));
    const sim: Sim = { w: 0, h: 0, left: 0, top: 0, canTop: 0, canH: 0, rimY: 0, groundY: 0, canX: 0, targetX: 0, nextAt: 0, fastAt: 0, fx: 0, finished: false };
    const halfCan = CATCH_WIDTH / 2;

    const measure = () => {
      const rect = root.getBoundingClientRect();
      const firstLayout = sim.w === 0;
      sim.w = rect.width; sim.h = rect.height; sim.left = rect.left; sim.top = rect.top;
      sim.canH = can.offsetHeight;
      sim.canTop = sim.h - ground.offsetHeight - sim.canH * 0.85;
      sim.rimY = sim.canTop + sim.canH * 0.2;
      sim.groundY = sim.h - ground.offsetHeight * 0.7;
      if (firstLayout) sim.canX = sim.targetX = sim.w / 2;
      sim.targetX = clamp(sim.targetX, halfCan, sim.w - halfCan);
    };

    const burst = (x: number, y: number, kind: 'catch' | 'miss') => {
      const el = fxEls[sim.fx++ % fxEls.length];
      place(el, x, y);
      el.dataset.kind = kind;
      restart(el, 'go');
    };

    const retire = (d: Drop) => { d.phase = 'idle'; d.el.style.visibility = 'hidden'; };
    const active = () => drops.filter((d) => d.phase !== 'idle');

    /** The others melt away once the visit is decided. */
    const clearOthers = (keep: Drop) => {
      sim.finished = true;
      drops.forEach((d) => { if (d !== keep && d.phase !== 'idle') { d.el.dataset.state = 'away'; d.phase = 'idle'; } });
    };

    const spawnX = () => {
      const near = drops.filter((d) => d.phase === 'fall' && d.y < 150).map((d) => d.x);
      for (let i = 0; i < 8; i++) {
        const x = rand(EDGE_MARGIN, sim.w - EDGE_MARGIN);
        if (near.every((n) => Math.abs(n - x) >= MIN_SPREAD)) return x;
      }
      return rand(EDGE_MARGIN, sim.w - EDGE_MARGIN);
    };

    const spawn = (d: Drop) => {
      const kind: DropKind = Math.random() < BRIGHT_SHARE ? 'bright' : 'cool';
      const k = DROP_KINDS[kind];
      dress(d, kind, false);
      d.phase = 'fall'; d.fast = false; d.passedRim = false;
      d.x = spawnX(); d.y = -2 * d.half;
      d.vx = rand(-DRIFT, DRIFT) * k.drift * motion;
      d.vy = rand(...FALL_SPEED) * k.speed * motion;
      place(d.el, d.x, d.y);
    };

    const startSink = (d: Drop) => {
      d.phase = 'sink'; d.sinkT = 0; d.sinkX = d.x; d.sinkY = d.y;
    };

    const endSink = (d: Drop) => {
      retire(d);
      restart(canBody, 'squash');
      burst(sim.canX, sim.rimY, 'catch');
      if (d.fast) return onEvent({ type: 'find' });
      clearOthers(d);
      onEvent({ type: 'done', kind: d.kind });
    };

    const stepSink = (d: Drop, dt: number) => {
      d.sinkT += dt * 1000;
      const p = Math.min(1, d.sinkT / sinkMs);
      const e = 1 - (1 - p) * (1 - p);
      const x = lerp(d.sinkX, sim.canX, e);
      const y = lerp(d.sinkY, sim.rimY + sim.canH * SINK_DEPTH, e);
      place(d.el, x, y, lerp(1, SINK_SHRINK, e));
      if (p >= 1) endSink(d);
    };

    const stepFall = (d: Drop, dt: number) => {
      const prevY = d.y;
      d.y += d.vy * dt;
      d.x += d.vx * dt;
      if (d.x < EDGE_MARGIN || d.x > sim.w - EDGE_MARGIN) d.vx = -d.vx;
      place(d.el, d.x, d.y);
      const forced = mode === 'pick';
      const near = Math.abs(d.x - sim.canX) <= halfCan + d.half * CATCH_FORGIVE;
      if (!d.passedRim && prevY < sim.rimY && d.y >= sim.rimY) {
        d.passedRim = true;
        if (forced || near) return startSink(d);
      }
      if (d.y >= sim.groundY) {
        retire(d);
        burst(d.x, sim.groundY, 'miss');
        onEvent({ type: 'miss' });
      }
    };

    const stepFast = (d: Drop, dt: number, t: number) => {
      d.x += d.vx * dt;
      d.y = d.baseY + Math.sin(t / 220) * 6;
      place(d.el, d.x, d.y);
      if (d.x < -40 || d.x > sim.w + 40) retire(d);
    };

    const stepHang = (d: Drop, t: number) => {
      d.y = d.baseY + Math.sin(t / 600 + d.bobAt) * HANG_BOB;
      place(d.el, d.x, d.y);
    };

    const spawnFast = (d: Drop) => {
      dress(d, 'bright', false);
      const fromLeft = Math.random() < 0.5;
      d.phase = 'fast'; d.fast = true;
      d.x = fromLeft ? -30 : sim.w + 30;
      d.baseY = d.y = sim.h * FAST_DROP_Y_SHARE;
      d.vx = ((sim.w + 60) / (FAST_DROP_CROSS / 1000)) * (fromLeft ? 1 : -1) * motion;
    };

    const hangPickDrops = () => {
      const kinds = shuffled<DropKind>(['cool', 'plain', 'bright']);
      kinds.forEach((kind, i) => {
        const d = drops[i];
        dress(d, kind, true);
        d.phase = 'hang'; d.fast = false;
        d.x = (sim.w * (i + 0.5)) / kinds.length;
        d.baseY = d.y = Math.max(70, sim.h * HANG_Y_SHARE);
        d.bobAt = i * 2;
        place(d.el, d.x, d.y);
      });
      sim.fastAt = performance.now() + FAST_DROP_DELAY / motion;
    };

    const takeDrop = (d: Drop) => {
      d.phase = 'fall'; d.passedRim = false; d.vx = 0; d.vy = PICK_FALL_SPEED * motion;
      d.el.dataset.tag = 'off';
      sim.targetX = clamp(d.x, halfCan, sim.w - halfCan);
      if (!d.fast) drops.forEach((o) => { if (o !== d && o.phase === 'hang') o.el.dataset.state = 'dim'; });
    };

    const pickAt = (px: number, py: number) => {
      if (sim.finished || drops.some((d) => d.phase === 'fall' || d.phase === 'sink')) return;
      const reach = PICK_TOUCH_RADIUS;
      const hit = drops
        .filter((d) => d.phase === 'hang' || d.phase === 'fast')
        .map((d) => ({ d, dist: Math.hypot(d.x - px, d.y - py) }))
        .filter((h) => h.dist <= reach + h.d.half)
        .sort((a, b) => a.dist - b.dist)[0];
      if (hit) takeDrop(hit.d);
    };

    let last = 0;
    let frame = 0;
    const loop = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      sim.canX += (sim.targetX - sim.canX) * Math.min(1, dt * FOLLOW_SPEED);
      place(can, sim.canX - halfCan, sim.canTop);
      for (const d of active()) {
        if (d.phase === 'fall') stepFall(d, dt);
        else if (d.phase === 'sink') stepSink(d, dt);
        else if (d.phase === 'fast') stepFast(d, dt, t);
        else if (d.phase === 'hang') stepHang(d, t);
      }
      if (!sim.finished) feed(t);
      frame = requestAnimationFrame(loop);
    };

    const feed = (t: number) => {
      const free = drops.find((d) => d.phase === 'idle');
      if (mode === 'catch') {
        const inAir = drops.filter((d) => d.phase === 'fall' || d.phase === 'sink').length;
        if (free && inAir < DROPS_IN_AIR && t >= sim.nextAt) { spawn(free); sim.nextAt = t + rand(...SPAWN_GAP); }
      } else if (sim.fastAt && t >= sim.fastAt && free) {
        sim.fastAt = 0;
        spawnFast(free);
      }
    };

    const rel = (e: PointerEvent) => ({ x: e.clientX - sim.left, y: e.clientY - sim.top });
    const aim = (e: PointerEvent) => { sim.targetX = clamp(rel(e).x, halfCan, sim.w - halfCan); };
    const onDown = (e: PointerEvent) => {
      root.setPointerCapture(e.pointerId);
      if (mode === 'catch') aim(e); else pickAt(rel(e).x, rel(e).y);
    };
    const onMove = (e: PointerEvent) => { if (mode === 'catch') aim(e); };
    const onKey = (e: KeyboardEvent) => {
      const step = e.key === 'ArrowLeft' ? -KEY_STEP : e.key === 'ArrowRight' ? KEY_STEP : 0;
      if (step && mode === 'catch') sim.targetX = clamp(sim.targetX + step, halfCan, sim.w - halfCan);
    };
    const noDefault = (e: Event) => e.preventDefault();

    drops.forEach((d) => { d.el.style.visibility = 'hidden'; });
    measure();
    if (mode === 'pick') hangPickDrops();
    else sim.nextAt = performance.now() + FIRST_DROP_DELAY;
    const resize = new ResizeObserver(measure);
    resize.observe(root);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('contextmenu', noDefault);
    document.addEventListener('gesturestart', noDefault);
    window.addEventListener('keydown', onKey);
    frame = requestAnimationFrame((t) => { last = t; loop(t); });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('contextmenu', noDefault);
      document.removeEventListener('gesturestart', noDefault);
      window.removeEventListener('keydown', onKey);
    };
  }, [area, mode, onEvent]);
}
