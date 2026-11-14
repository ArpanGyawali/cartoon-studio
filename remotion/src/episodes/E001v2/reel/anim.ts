// Small motion helpers for the Case #001 v2 reel (all pure functions of the frame).
import { Easing, interpolate } from "remotion";
import { springAt, type SpringName } from "../../../lib/springs";

export const FPS = 30;
/** Preset spring starting at `at` (0 before). */
export const sp = (f: number, at: number, preset: SpringName = "pop", dur?: number) => springAt(f, FPS, at, preset, dur);
/** Clamped interpolation between two frames, eased in-out by default. */
export const ip = (f: number, a: number, b: number, x: number, y: number, ease: (t: number) => number = Easing.inOut(Easing.quad)) =>
  interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const lin = (f: number, a: number, b: number, x: number, y: number) => ip(f, a, b, x, y, (t) => t);
/** Hop arc: 0 on the ground, 1 at the top, period p frames. */
export const hop = (f: number, p: number, phase = 0) => Math.abs(Math.sin(((f + phase) / p) * Math.PI));
/** Point along a polyline at u in 0..1. */
export const along = (pts: [number, number][], u: number): [number, number] => {
  const seg = pts.length - 1;
  const x = Math.max(0, Math.min(0.9999, u)) * seg;
  const i = Math.floor(x);
  const k = x - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
};
