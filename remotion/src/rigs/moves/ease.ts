// Frame-driven curves for the funny-moves library and the camera. Every function is a pure function of the
// frame, so renders stay deterministic. Frames are whatever clock the caller uses (F01: global film frames).
import { Easing } from "remotion";

export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export type Pt2 = [number, number];
export const lerpPt = (a: Pt2, b: Pt2, t: number): Pt2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

export const EASE = {
  linear: (t: number) => t,
  smooth: Easing.inOut(Easing.cubic),
  soft: Easing.inOut(Easing.sin),
  out: Easing.out(Easing.cubic),
  in: Easing.in(Easing.cubic),
  /** Overshoots then settles: pops, takes. */
  pop: Easing.out(Easing.back(2.2)),
  /** Small overshoot: expression changes. */
  settle: Easing.out(Easing.back(1.2)),
  /** Very fast middle (whip pans). */
  whip: Easing.inOut(Easing.exp),
  /** Slow-in slow-out with a long tail (slow turn to camera). */
  slow: Easing.inOut(Easing.quad),
} as const;
export type EaseName = keyof typeof EASE;

/** 0 before a, 1 after b, eased between. */
export const ramp = (f: number, a: number, b: number, ease: EaseName | ((t: number) => number) = "smooth") => {
  const e = typeof ease === "function" ? ease : EASE[ease];
  if (b <= a) return f >= a ? 1 : 0;
  return e(clamp01((f - a) / (b - a)));
};

/**
 * Envelope: rises over `attack` from `at`, holds for `hold`, falls over `release`. 0 outside.
 * Rise uses `easeIn` (default out-back pop), fall uses smooth.
 */
export const env = (f: number, at: number, attack: number, hold: number, release: number, easeIn: EaseName = "out") => {
  if (f < at) return 0;
  if (f < at + attack) return ramp(f, at, at + attack, easeIn);
  if (f < at + attack + hold) return 1;
  if (f < at + attack + hold + release) return 1 - ramp(f, at + attack + hold, at + attack + hold + release, "smooth");
  return 0;
};

/** A smooth bump 0 -> 1 -> 0 over `len` frames starting at `at` (sin^2). */
export const bump = (f: number, at: number, len: number) => {
  const t = (f - at) / len;
  if (t <= 0 || t >= 1) return 0;
  const s = Math.sin(t * Math.PI);
  return s * s;
};

/** Damped oscillation after `at` (wobble / jiggle): amplitude 1 at `at`, decays over `len`. */
export const wobble = (f: number, at: number, len = 18, cycles = 2.5) => {
  const t = (f - at) / len;
  if (t < 0 || t > 1) return 0;
  return Math.sin(t * cycles * 2 * Math.PI) * (1 - t) * (1 - t);
};

/** Deterministic noise in -1..1 (sum of sines; seed shifts the phases). */
export const noise = (f: number, seed = 0, speed = 1) =>
  (Math.sin(f * 0.31 * speed + seed * 1.7) * 0.6 + Math.sin(f * 0.73 * speed + seed * 4.1) * 0.3 + Math.sin(f * 1.37 * speed + seed * 9.3) * 0.1);

/** Hash a string seed to a small number (for phases). */
export const seedNum = (s: string) => {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973;
  return h / 997;
};

/** A keyed value track: holds each key's value, then eases to the next over that key's `dur` starting at its `at`. */
export type TrackKey<T> = { at: number; v: T; dur?: number; ease?: EaseName };
export const track = <T>(f: number, keys: TrackKey<T>[], mix: (a: T, b: T, t: number) => T, defDur = 8): T => {
  if (keys.length === 0) throw new Error("track: no keys");
  let cur = keys[0].v;
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.at) break;
    const d = k.dur ?? defDur;
    const t = d <= 0 ? 1 : EASE[k.ease ?? "smooth"](clamp01((f - k.at) / d));
    cur = t >= 1 ? k.v : mix(cur, k.v, t);
  }
  return cur;
};
export const trackNum = (f: number, keys: TrackKey<number>[], defDur = 8) => track(f, keys, lerp, defDur);
