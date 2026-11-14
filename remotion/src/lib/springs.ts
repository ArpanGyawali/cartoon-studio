// Motion presets and helpers from brand/motion.md. All functions are pure functions of the frame,
// so every render is deterministic.
import { random, spring, type SpringConfig } from "remotion";

/** Spring presets (motion.md table). */
export const SPRINGS = {
  /** captions, props popping in */
  pop: { damping: 12, stiffness: 200, mass: 0.6 },
  /** pose changes */
  snap: { damping: 20, stiffness: 300, mass: 0.5 },
  /** camera (no bounce) */
  settle: { damping: 200, stiffness: 100, mass: 1 },
  /** tail, curl */
  jiggle: { damping: 6, stiffness: 150, mass: 1 },
} satisfies Record<string, Partial<SpringConfig>>;

export type SpringName = keyof typeof SPRINGS;

/** Frame table (motion.md), 30 fps. */
export const FRAMES = {
  anticipation: 4, // 3-6
  overshootSettle: 8, // 6-10
  squash: 3, // 2-3
  stretch: 3, // 2-4
  smear: 1,
  hold: 10, // 8-12
  blink: 5, // 4-6
  secondaryLag: 4, // 3-5
  punchIn: 5, // 4-6
  whip: 7, // 6-8
  stampShake: 7, // 6-8
  punchlineHold: 36, // 30-45
  caughtOutHold: 18, // 15-20
} as const;

/** A preset spring that starts at `at`. Returns 0 before `at`. */
export const springAt = (
  frame: number,
  fps: number,
  at: number,
  preset: SpringName = "snap",
  durationInFrames?: number,
) =>
  spring({
    frame: frame - at,
    fps,
    config: SPRINGS[preset],
    durationInFrames,
  });

/**
 * Anticipation into a pose change: dips opposite (to -amount) over `frames`, then snaps to 1 with the
 * preset's overshoot. Use the result as the blend factor between two poses; values outside 0..1 are
 * intentional (they extrapolate the pose into the anticipation and the overshoot).
 */
export const anticipation = (
  frame: number,
  fps: number,
  at: number,
  {
    frames = FRAMES.anticipation,
    amount = 0.14,
    preset = "snap" as SpringName,
  }: { frames?: number; amount?: number; preset?: SpringName } = {},
) => {
  const f = frame - at;
  if (f <= 0) return 0;
  if (f < frames) {
    // ease-out dip to -amount
    const p = f / frames;
    return -amount * Math.sin((p * Math.PI) / 2);
  }
  const s = spring({ frame: f - frames, fps, config: SPRINGS[preset] });
  return -amount + (1 + amount) * s;
};

/** Pop-in with overshoot (scale 0 -> 1, peaks above 1 then settles). */
export const overshoot = (
  frame: number,
  fps: number,
  at: number,
  { from = 0, to = 1, preset = "pop" as SpringName } = {},
) => from + (to - from) * springAt(frame, fps, at, preset);

/** Volume-preserving squash: scaleY = s, scaleX = 1/s (motion.md). */
export const squash = (s: number) => ({ scaleX: 1 / s, scaleY: s });

/**
 * Impact squash curve: 1 before the hit, drops to (1-depth) on the hit frame, recovers over
 * `frames` (2-3) with a small stretch past 1, then settles. Feed the result to `squash()`.
 */
export const impactSquash = (
  frame: number,
  hitFrame: number,
  { depth = 0.22, frames = FRAMES.squash }: { depth?: number; frames?: number } = {},
) => {
  const f = frame - hitFrame;
  if (f < 0) return 1;
  if (f < frames) return 1 - depth * (1 - f / frames);
  const g = f - frames;
  if (g < 6) return 1 + depth * 0.25 * Math.sin((g / 6) * Math.PI) * (1 - g / 6);
  return 1;
};

/**
 * Seeded blink, 0 = open, 1 = shut. Blinks every 2-5 s at random (seeded), each 5 frames
 * (2 closing, 1 shut, 2 opening).
 */
export const blink = (frame: number, fps: number, seed: string | number) => {
  let t = Math.round(random(`${seed}-first`) * 2 * fps) + Math.round(0.6 * fps);
  let i = 0;
  while (t + FRAMES.blink <= frame && i < 1000) {
    t += Math.round((2 + random(`${seed}-${i}`) * 3) * fps);
    i++;
  }
  const f = frame - t;
  if (f < 0 || f >= FRAMES.blink) return 0;
  return [0.55, 1, 1, 0.6, 0.2][f];
};

/** Slow, deliberate blink (Proof's "unimpressed" reaction): closes over `close`, holds, opens. */
export const slowBlink = (frame: number, at: number, close = 8, hold = 10, open = 8) => {
  const f = frame - at;
  if (f < 0) return 0;
  if (f < close) return f / close;
  if (f < close + hold) return 1;
  if (f < close + hold + open) return 1 - (f - close - hold) / open;
  return 0;
};

/**
 * Secondary motion: simulate a damped spring that follows `target(f)` and return how far it
 * trails behind (value - target) at `frame`. Deterministic: integrates from `frame - window`.
 * Used for Mr. Sure's curl and Proof's tail (jiggle preset, 3-5 frame lag).
 */
export const follow = (
  frame: number,
  fps: number,
  target: (f: number) => number,
  preset: SpringName = "jiggle",
  window = 75,
) => {
  const { damping, stiffness, mass } = SPRINGS[preset];
  const start = Math.max(0, frame - window);
  let x = target(start);
  let v = 0;
  const substeps = 4;
  const dt = 1 / fps / substeps;
  for (let f = start; f < frame; f++) {
    const a0 = target(f);
    const a1 = target(f + 1);
    for (let s = 0; s < substeps; s++) {
      const tgt = a0 + ((a1 - a0) * (s + 1)) / substeps;
      const acc = (-stiffness * (x - tgt) - damping * v) / mass;
      v += acc * dt;
      x += v * dt;
    }
  }
  return { lag: x - target(frame), value: x, velocity: v };
};

export type Key<T> = { at: number; value: T };

/**
 * Keyed timeline with anticipation and snap: returns the two neighbouring values and a blend
 * factor that dips before and overshoots after each key (motion.md: anticipation before every
 * pose change).
 */
export const keyedBlend = <T>(
  frame: number,
  fps: number,
  keys: Key<T>[],
  opts?: { frames?: number; amount?: number; preset?: SpringName },
): { from: T; to: T; t: number } => {
  if (keys.length === 0) throw new Error("keyedBlend needs at least one key");
  const sorted = [...keys].sort((a, b) => a.at - b.at);
  let idx = -1;
  for (let i = 0; i < sorted.length; i++) if (sorted[i].at <= frame) idx = i;
  if (idx <= 0) return { from: sorted[0].value, to: sorted[0].value, t: 1 };
  return {
    from: sorted[idx - 1].value,
    to: sorted[idx].value,
    t: anticipation(frame, fps, sorted[idx].at, opts),
  };
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
