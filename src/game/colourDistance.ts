// How different two colours look (#58): CIEDE2000 ΔE, the eye's "a different colour", rather than
// a luminance ratio (a deep red radish and brown soil have almost the same luminance). And the one place a luminance
// ratio is the right test: a pattern drawn on a body (the Looks slice's 3:1 rule, Arthur's spec §3).

import { PATTERN_CONTRAST } from './content';
import type { PlantColour } from './colour';

/** Red, green and blue, 0–255. */
export type Rgb = [r: number, g: number, b: number];

/** CIE L*a*b* (D65). */
export interface Lab {
  l: number;
  a: number;
  b: number;
}

/** `#7A4E2E` → [122, 78, 46]. */
export const hexToRgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;

/** A plant colour (hue, saturation, brightness) as the screen shows it; the same maths as the UI's CSS colour. */
export function plantRgb({ hue, saturation, brightness }: PlantColour): Rgb {
  const s = saturation / 100;
  const v = brightness / 100;
  const channel = (n: number) => {
    const k = (n + hue / 60) % 6;
    return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))));
  };
  return [channel(5), channel(3), channel(1)];
}

const toLinear = (c: number) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4);
const labF = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);

/** sRGB → L*a*b* (D65 white). */
export function toLab(rgb: Rgb): Lab {
  const [r, g, b] = rgb.map(toLinear);
  const x = labF((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047);
  const y = labF(0.2126729 * r + 0.7151522 * g + 0.072175 * b);
  const z = labF((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883);
  return { l: 116 * y - 16, a: 500 * (x - y), b: 200 * (y - z) };
}

const rad = (deg: number) => (deg * Math.PI) / 180;
/** CIEDE2000's chroma weight: near 1 for vivid colours, 0 for grey. */
const chromaWeight = (c: number) => Math.sqrt(c ** 7 / (c ** 7 + 25 ** 7));

/** Lightness, chroma and hue (degrees) after CIEDE2000's a* stretch `g`. */
function toLch({ l, a, b }: Lab, g: number) {
  const a2 = a * (1 + g);
  const h = a2 === 0 && b === 0 ? 0 : (Math.atan2(b, a2) * 180) / Math.PI;
  return { l, c: Math.hypot(a2, b), h: h < 0 ? h + 360 : h };
}

type Lch = ReturnType<typeof toLch>;

/** The signed hue step from p to q, the short way round (0 when either is grey). */
function hueStep(p: Lch, q: Lch): number {
  if (p.c * q.c === 0) return 0;
  const d = q.h - p.h;
  return d > 180 ? d - 360 : d < -180 ? d + 360 : d;
}

/** The mean hue, the short way round. */
function meanHue(p: Lch, q: Lch): number {
  if (p.c * q.c === 0) return p.h + q.h;
  if (Math.abs(p.h - q.h) <= 180) return (p.h + q.h) / 2;
  return (p.h + q.h + (p.h + q.h < 360 ? 360 : -360)) / 2;
}

/** CIEDE2000 colour difference (Sharma, Wu & Dalal 2005). */
export function deltaE2000(x: Lab, y: Lab): number {
  const g = 0.5 * (1 - chromaWeight((Math.hypot(x.a, x.b) + Math.hypot(y.a, y.b)) / 2));
  const [p, q] = [toLch(x, g), toLch(y, g)];
  const [lBar, cBar, hBar] = [(p.l + q.l) / 2, (p.c + q.c) / 2, meanHue(p, q)];
  const t = 1 - 0.17 * Math.cos(rad(hBar - 30)) + 0.24 * Math.cos(rad(2 * hBar))
    + 0.32 * Math.cos(rad(3 * hBar + 6)) - 0.2 * Math.cos(rad(4 * hBar - 63));
  const dL = (q.l - p.l) / (1 + (0.015 * (lBar - 50) ** 2) / Math.sqrt(20 + (lBar - 50) ** 2));
  const dC = (q.c - p.c) / (1 + 0.045 * cBar);
  const dH = (2 * Math.sqrt(p.c * q.c) * Math.sin(rad(hueStep(p, q) / 2))) / (1 + 0.015 * cBar * t);
  const rotation = -2 * chromaWeight(cBar) * Math.sin(rad(60 * Math.exp(-(((hBar - 275) / 25) ** 2))));
  return Math.sqrt(dL ** 2 + dC ** 2 + dH ** 2 + rotation * dC * dH);
}

/** How different two screen colours look, as CIEDE2000 ΔE. */
export const colourDistance = (a: Rgb, b: Rgb): number => deltaE2000(toLab(a), toLab(b));

/** WCAG relative luminance of a plant colour as the screen shows it (0 black – 1 white). */
export function luminance(c: PlantColour): number {
  const [r, g, b] = plantRgb(c).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two plant colours (1–21). */
export function contrastRatio(a: PlantColour, b: PlantColour): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Below this luminance a body counts as deep, so its pattern goes paler; at or above it, the pattern goes deeper. */
const DEEP_BODY = 0.18;

/** Step `colour` by `step` until it reads at 3:1 on `body` or `done` says stop. */
function stepUntilReads(body: PlantColour, colour: PlantColour, step: (c: PlantColour) => PlantColour, done: (c: PlantColour) => boolean) {
  let c = colour;
  while (contrastRatio(c, body) < PATTERN_CONTRAST && !done(c)) c = step(c);
  return c;
}

/**
 * The colour a pattern is drawn in on this body (Arthur's spec §3): as bred if it already reads at 3:1; on a light body
 * deeper (brightness down by 2), on a deep one paler (brightness 100, then saturation down by 2), until it does. The hue
 * never changes, so neither does its name.
 */
export function patternInk(body: PlantColour, pattern: PlantColour): PlantColour {
  if (contrastRatio(pattern, body) >= PATTERN_CONTRAST) return pattern;
  if (luminance(body) >= DEEP_BODY) {
    return stepUntilReads(body, pattern, (c) => ({ ...c, brightness: Math.max(0, c.brightness - 2) }), (c) => c.brightness === 0);
  }
  return stepUntilReads(body, { ...pattern, brightness: 100 }, (c) => ({ ...c, saturation: Math.max(0, c.saturation - 2) }), (c) => c.saturation === 0);
}
