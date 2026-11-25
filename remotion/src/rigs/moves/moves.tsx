// The funny-moves library (production.md stage 7; logged in docs/production-playbook.md section 12).
// Each factory takes a start frame `at` and an `intensity` (1 = normal, 0.5 = subtle, 1.5 = big) and returns a
// Move: a pure function of the frame giving additive channels (types.ts). Timings follow brand/motion.md:
// anticipation 3-6 frames, overshoot-and-settle 6-10, squash 2-3, punchline holds 30-45.
// Geometry is in kit rig units (sketch/kit.tsx: head ellipse 118 x 112, face towards +x, mouth near (50, 56)).
import { INK, inked, type Arms, type Expr } from "../../sketch/kit";
import { bump, clamp01, env, noise, ramp, seedNum, wobble } from "./ease";
import type { Legs, Move, MoveOpts } from "./types";

const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

// ---------- arm targets (kit rig units, standing) ----------
export const MOVE_ARMS = {
  dangle: { frontElbow: [40, -250], frontHand: [70, -150], backElbow: [-34, -250], backHand: [-50, -150] },
  shrug: { frontElbow: [150, -320], frontHand: [210, -400], backElbow: [-130, -320], backHand: [-180, -400] },
  thumbBack: { frontElbow: [128, -300], frontHand: [76, -236], backElbow: [-175, -300], backHand: [-150, -440] },
  sneak: { frontElbow: [120, -270], frontHand: [150, -370], backElbow: [60, -280], backHand: [110, -380] },
  flail: { frontElbow: [150, -420], frontHand: [230, -540], backElbow: [-140, -420], backHand: [-220, -540] },
} satisfies Record<string, Arms>;

/** Walk/tiptoe legs for a step phase (radians). stride and lift in rig units. */
export const gaitLegs = (phase: number, stride = 34, lift = 22, toe = 0): Legs => {
  const s = Math.sin(phase);
  const lf = Math.max(0, Math.sin(phase + Math.PI / 2));
  const lb = Math.max(0, -Math.sin(phase + Math.PI / 2));
  return { front: [s * stride, lf * lift], back: [-s * stride, lb * lift], toe };
};

// ---------- 1. freeze of realisation ----------
/** Everything stops: eyes pop wide, pupils shrink, brows up, a 2-frame jolt, then the face holds. */
export const freeze = ({ at, intensity = 1, len = 30 }: MoveOpts & { len?: number }): Move => (f) => {
  if (f < at - 1 || f > at + len + 10) return null;
  const w = env(f, at, 2, len, 8, "out");
  return {
    dy: -10 * intensity * bump(f, at, 5),
    eye: 0.22 * intensity * w,
    pupil: 1 - 0.4 * intensity * w,
    brow: 0.45 * intensity * w,
    lid: -0.4 * w,
    expr: { lid: 0 },
    exprW: w,
    freeze: f >= at && f < at + len,
    hold: f >= at && f < at + len,
  };
};

// ---------- 2. double take ----------
/** A casual glance and nod, a beat, then the snap back: squash, jump, eyes and brows pop, hat lifts. */
export const doubleTake = ({ at, intensity = 1, beat = 10, len = 30 }: MoveOpts & { beat?: number; len?: number }): Move => (f) => {
  if (f < at || f > at + beat + len + 12) return null;
  const glance = bump(f, at, beat);
  const snap = at + beat;
  const pre = bump(f, snap, 5); // anticipation dip
  const w = env(f, snap + 3, 3, len, 10, "pop");
  const jump = bump(f, snap + 3, 12);
  return {
    sink: 8 * glance + 12 * pre,
    squash: 1 - 0.08 * pre * intensity + 0.1 * jump * intensity,
    dy: -46 * intensity * jump,
    tilt: 6 * wobble(f, snap + 3, 16, 2) * intensity,
    hatLift: 50 * intensity * env(f, snap + 3, 3, 6, 10, "pop"),
    eye: 0.34 * intensity * w,
    pupil: 1 - 0.45 * w,
    brow: 0.9 * intensity * w,
    lid: -0.5 * w,
    expr: { mouth: "o" },
    exprW: w,
    hold: f >= snap + 6 && f < snap + len,
  };
};

// ---------- 3. slow turn to camera ----------
/** Eyes slide round to us, the head straightens, deadpan lids: the "are you seeing this?" look. */
export const slowTurn = ({ at, intensity = 1, dur = 24, holdFor = 36, mouth = "flat" }: MoveOpts & { dur?: number; holdFor?: number; mouth?: Expr["mouth"] }): Move => (f) => {
  if (f < at || f > at + dur + holdFor + 10) return null;
  const t = ramp(f, at, at + dur, "slow");
  const out = 1 - ramp(f, at + dur + holdFor, at + dur + holdFor + 10);
  const w = t * out;
  return {
    expr: { look: [0, 0.05], tilt: 0, lid: 0.42, brows: [[0, 0.02], [0, 0.02]], mouth },
    exprW: w,
    scale: 1 + 0.025 * intensity * w,
    hold: f >= at + dur && f < at + dur + holdFor,
  };
};

// ---------- 4. collapse / slump ----------
/** A tiny stiffen, then the whole body gives up: sags, head drops, arms dangle, one tired bounce. */
export const collapse = ({ at, intensity = 1, dur = 12, stay = true, len = 40 }: MoveOpts & { dur?: number; stay?: boolean; len?: number }): Move => (f) => {
  if (f < at - 4) return null;
  if (!stay && f > at + dur + len + 12) return null;
  const pre = bump(f, at - 4, 6);
  const t = ramp(f, at, at + dur, "in") * (stay ? 1 : 1 - ramp(f, at + dur + len, at + dur + len + 12));
  const bounce = wobble(f, at + dur, 14, 1.5);
  return {
    squash: 1 + 0.04 * pre - 0.13 * intensity * t + 0.03 * bounce,
    sink: 30 * intensity * t,
    lean: 12 * intensity * t,
    dy: 10 * intensity * t,
    arms: MOVE_ARMS.dangle,
    armsW: t,
    expr: { lid: 0.6, brows: [[0.5, -0.3], [0.5, -0.3]], mouth: "frown", tilt: 10, look: [0.3, 0.8] },
    exprW: t,
  };
};

// ---------- 5. squash-and-stretch hop ----------
/** Crouch (squash), launch (stretch), parabola, land (squash), wobble back. */
export const hop = ({ at, intensity = 1, height = 70, air = 12 }: MoveOpts & { height?: number; air?: number }): Move => (f) => {
  if (f < at || f > at + air + 20) return null;
  const crouch = bump(f, at, 8); // anticipation
  const t0 = at + 4;
  const tAir = (f - t0) / air;
  const inAir = tAir > 0 && tAir < 1;
  const y = inAir ? -4 * tAir * (1 - tAir) * height * intensity : 0;
  const stretch = inAir ? 0.16 * (1 - tAir) * intensity : 0;
  const land = bump(f, t0 + air, 6);
  const settle = wobble(f, t0 + air + 3, 12, 1.5);
  const tuck = inAir ? Math.sin(tAir * Math.PI) * 26 : 0;
  return {
    dy: y,
    squash: 1 - 0.16 * crouch * intensity + stretch - 0.18 * land * intensity + 0.05 * settle,
    hatLift: inAir ? 18 * Math.sin(tAir * Math.PI) : 0,
    legs: inAir ? { front: [10, tuck], back: [-10, tuck] } : undefined,
    brow: 0.3 * (inAir ? 1 : 0),
  };
};

// ---------- 6. sweat drop ----------
/** One big comic drop forms on the back of the head, slides down, falls off. A gulp halfway. */
export const sweatDrop = ({ at, intensity = 1, len = 30 }: MoveOpts & { len?: number }): Move => (f) => {
  if (f < at || f > at + len + 12) return null;
  const grow = ramp(f, at, at + 6, "pop");
  const slide = ramp(f, at + 6, at + len, "in");
  const fall = clamp01((f - at - len) / 12);
  const x = -78 - 8 * slide;
  const y = -70 + 110 * slide + 140 * fall * fall;
  const s = 1.15 * intensity * grow * (1 + 0.25 * slide);
  const o = 1 - fall;
  return {
    sink: 7 * bump(f, at + Math.round(len * 0.45), 8),
    headFx: (
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
        <path d="M 0 -30 C 14 -10 20 6 0 20 C -20 6 -14 -10 0 -30 Z" {...inked("#9AD4EA", 4)} />
        <path d="M -6 0 Q -8 8 -2 12" {...st(3, "#FFFFFF")} />
      </g>
    ),
  };
};

// ---------- 7. jaw drop ----------
/** The jaw falls far below the chin (cartoon physics), bounces once, holds. Eyes go huge. */
export const jawDrop = ({ at, intensity = 1, len = 40 }: MoveOpts & { len?: number }): Move => (f, ctx) => {
  if (f < at || f > at + len + 10) return null;
  const drop = ramp(f, at, at + 5, "pop") * (1 - ramp(f, at + len, at + len + 8));
  const b = wobble(f, at + 5, 14, 1.5) * 0.15;
  const d = (150 * intensity) * (drop + b * drop);
  if (d < 2) return null;
  const mx = 50;
  const my = 52;
  const hw = 40 + 8 * intensity;
  return {
    eye: 0.3 * intensity * drop,
    pupil: 1 - 0.4 * drop,
    brow: 0.8 * intensity * drop,
    lid: -0.5 * drop,
    expr: { lid: 0 },
    exprW: drop,
    hold: f >= at + 5 && f < at + len,
    headFx: (
      <g>
        {/* the lowered chin: a skin shape that hangs below the head */}
        <path d={`M ${mx - hw - 14} ${my + 6} L ${mx - hw - 10} ${my + d} Q ${mx} ${my + d + 34} ${mx + hw + 10} ${my + d} L ${mx + hw + 14} ${my + 6} Z`} {...inked(ctx.skin)} />
        <path d={`M ${mx - hw} ${my} Q ${mx} ${my - 8} ${mx + hw} ${my} L ${mx + hw - 4} ${my + d - 6} Q ${mx} ${my + d + 14} ${mx - hw + 4} ${my + d - 6} Z`} {...inked("#6B2230", 4.5)} />
        <path d={`M ${mx - hw * 0.6} ${my + d - 10} Q ${mx} ${my + d - 34} ${mx + hw * 0.6} ${my + d - 10} Q ${mx} ${my + d + 4} ${mx - hw * 0.6} ${my + d - 10} Z`} fill="#E77D7D" />
        <path d={`M ${mx - hw + 6} ${my + 2} Q ${mx} ${my - 4} ${mx + hw - 6} ${my + 2} L ${mx + hw - 8} ${my + 14} Q ${mx} ${my + 8} ${mx - hw + 8} ${my + 14} Z`} fill="#FFFFFF" />
      </g>
    ),
  };
};

// ---------- 8. deflate ----------
/** The patriotic-balloon exit: a flutter, then the whole body shrinks and sags, and stays small. */
export const deflate = ({ at, intensity = 1, dur = 30, stay = true, len = 45 }: MoveOpts & { dur?: number; stay?: boolean; len?: number }): Move => (f, ctx) => {
  if (f < at) return null;
  if (!stay && f > at + dur + len + 14) return null;
  const t = ramp(f, at, at + dur, "out") * (stay ? 1 : 1 - ramp(f, at + dur + len, at + dur + len + 14));
  const flutter = (1 - clamp01((f - at) / dur)) * (f < at + dur ? 1 : 0);
  return {
    scale: 1 - 0.32 * intensity * t,
    squash: 1 - 0.1 * intensity * t,
    dx: 10 * flutter * noise(f, seedNum(ctx.seed), 3),
    rot: 3 * flutter * noise(f, seedNum(ctx.seed) + 3, 2.4),
    sink: 18 * intensity * t,
    lean: 6 * t,
    arms: MOVE_ARMS.dangle,
    armsW: t,
    expr: { lid: 0.55, brows: [[0.5, -0.3], [0.5, -0.3]], mouth: "o", tilt: 8 },
    exprW: t,
  };
};

// ---------- 9. shrug ----------
/** Shoulders up, palms out, head sinks between them, one brow higher. */
export const shrug = ({ at, intensity = 1, len = 22 }: MoveOpts & { len?: number }): Move => (f) => {
  if (f < at || f > at + len + 10) return null;
  const w = env(f, at, 5, len - 5, 8, "pop");
  return {
    arms: MOVE_ARMS.shrug,
    armsW: w,
    sink: 12 * intensity * w,
    dy: -8 * intensity * bump(f, at, 10),
    tilt: 7 * intensity * w,
    expr: { brows: [[0.2, 0.3], [0.7, 0.9]], mouth: "flat" },
    exprW: w,
  };
};

// ---------- 10. smug thumb-point ----------
/** Leans back, chin up, the thumb jerks back over the shoulder twice. Draws its own thumb fist. */
export const smugThumb = ({ at, intensity = 1, len = 40, jerks = 2 }: MoveOpts & { len?: number; jerks?: number }): Move => (f, ctx) => {
  if (f < at || f > at + len + 10) return null;
  const w = env(f, at, 6, len - 6, 8, "pop");
  let jerk = 0;
  for (let i = 0; i < jerks; i++) jerk += bump(f, at + 6 + i * 7, 7);
  const a = MOVE_ARMS.thumbBack;
  const arms: Arms = { ...a, backHand: [a.backHand[0] - 22 * jerk, a.backHand[1] + 6 * jerk] };
  return {
    arms,
    armsW: w,
    lean: -6 * intensity * w,
    tilt: -8 * intensity * w,
    expr: { lid: 0.5, brows: [[-0.05, 0.1], [0.3, 0.75]], mouth: "smirk", look: [0.85, 0] },
    exprW: w,
    handProp: w > 0.3 ? {
      hand: "back",
      over: true,
      node: (
        <g transform="rotate(-40) scale(1.25)">
          <path d="M -14 -14 L -18 -50" {...st(28)} /><path d="M -14 -14 L -18 -50" {...st(18, ctx.skin)} />
          <rect x={-26} y={-24} width={52} height={50} rx={16} {...inked(ctx.skin, 4)} />
          <path d="M 6 -10 L 26 -10 M 6 4 L 26 4 M 6 17 L 24 17" {...st(3)} />
        </g>
      ),
    } : undefined,
  };
};

// ---------- 11. nervous tiptoe ----------
/**
 * High careful steps on the toes, hunched, hands up, eyes darting. Moves the legs and body only: the travel
 * (x path) comes from the performer's `path`. `len` frames; `steps` per second.
 */
export const tiptoe = ({ at, intensity = 1, len, steps = 2.2, dart = true, hands = true }: MoveOpts & { len: number; steps?: number; dart?: boolean; hands?: boolean }): Move => (f) => {
  if (f < at || f > at + len + 8) return null;
  const w = env(f, at, 5, len - 5, 8, "out");
  const ph = ((f - at) / 30) * steps * Math.PI;
  const legs = gaitLegs(ph, 22 * intensity, 46 * intensity * w, -22 * w);
  return {
    legs,
    dy: (-14 - 8 * Math.abs(Math.sin(ph))) * w * intensity,
    sink: 10 * w,
    lean: 7 * w * intensity,
    arms: hands ? MOVE_ARMS.sneak : undefined,
    armsW: hands ? w : 0,
    expr: dart ? { look: [Math.sin(((f - at) / 30) * 2.4 * Math.PI) > 0 ? 1 : -0.9, -0.1], brows: [[0.7, 0.1], [0.7, 0.1]] } : { brows: [[0.7, 0.1], [0.7, 0.1]] },
    exprW: w,
  };
};

// ---------- walk cycle ----------
/** Legs, bob and waddle for `len` frames (for performers moved frame by frame; Performer `path` does this itself). */
export const walkCycle = ({ at, intensity = 1, len, steps = 2.4 }: MoveOpts & { len: number; steps?: number }): Move => (f) => {
  if (f < at || f >= at + len) return null;
  const w = Math.min(1, (f - at) / 4, (at + len - f) / 4);
  const ph = ((f - at) / 30) * steps * Math.PI;
  return {
    legs: gaitLegs(ph, 30 * intensity * w, 26 * intensity * w),
    dy: -9 * Math.abs(Math.sin(ph)) * w * intensity,
    rot: 2.2 * Math.sin(ph) * w * intensity,
    lean: 4 * w,
  };
};

// ---------- 12. held punchline expression ----------
/** Locks a face for 30-45 frames: no blinks, no idle, a slow 3% push so the hold breathes. */
export const punchlineHold = ({ at, intensity = 1, len = 36, expr }: MoveOpts & { len?: number; expr?: Partial<Expr> }): Move => (f) => {
  if (f < at || f >= at + len + 6) return null;
  const inHold = f < at + len;
  const w = expr ? ramp(f, at, at + 4, "pop") * (1 - ramp(f, at + len, at + len + 6)) : 0;
  return {
    scale: 1 + 0.03 * intensity * ramp(f, at, at + len, "soft") * (inHold ? 1 : 1 - (f - at - len) / 6),
    expr,
    exprW: w,
    hold: inHold,
  };
};

// ---------- helpers for act builders ----------
/** A nod (head dips and comes back) at `at`. */
export const nod = ({ at, intensity = 1, len = 10 }: MoveOpts & { len?: number }): Move => (f) =>
  f < at || f > at + len ? null : { sink: 14 * intensity * bump(f, at, len), tilt: 2 * intensity * bump(f, at, len) };
/** A head tilt held for `len`. */
export const headTilt = ({ at, intensity = 1, deg = 10, len = 30 }: MoveOpts & { deg?: number; len?: number }): Move => (f) =>
  f < at || f > at + len + 10 ? null : { tilt: deg * intensity * env(f, at, 6, len, 10, "settle") };
/** A one-off squash on an impact (stamp, door, slap). */
export const impact = ({ at, intensity = 1 }: MoveOpts): Move => (f) =>
  f < at || f > at + 16 ? null : { squash: 1 - 0.18 * intensity * bump(f, at, 6) + 0.05 * wobble(f, at + 4, 12, 1.5) };
/** Shiver/tremble for `len` frames. */
export const tremble = ({ at, intensity = 1, len = 30 }: MoveOpts & { len?: number }): Move => (f, ctx) =>
  f < at || f > at + len ? null : { dx: 3 * intensity * noise(f, seedNum(ctx.seed), 6), tilt: 1.5 * intensity * noise(f, seedNum(ctx.seed) + 2, 5) };

export const MOVES = { freeze, doubleTake, slowTurn, collapse, hop, sweatDrop, jawDrop, deflate, shrug, smugThumb, tiptoe, punchlineHold, walkCycle, nod, headTilt, impact, tremble };
