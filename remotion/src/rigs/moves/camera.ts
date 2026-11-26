// Camera helper for 16:9 film shots: one camera over a whole "stage" (set + cast laid out in 1920x1080 stage
// coordinates, like a storyboard still). A view is [cx, cy, zoom]: the stage point at screen centre and the
// zoom (1 = the whole 1920x1080 stage), the same convention as roughcut/framing.ts, so views can be copied
// from the rough cut. Moves are frame-driven and eased; effects (punch-in, whip, shake) stack on top.
import { getInputProps } from "remotion";
import { EASE, clamp01, noise, type EaseName } from "./ease";

// Look v2.1 camera grammar (2026-11-27, brand/motion.md "Camera"): smootherstep glides of at least 18 f, holds creep in
// (+0.08 %/f, cap 6 %, reset at every hard cut), punch-ins become 18-24 f glides unless flagged `snap` (one per act),
// shakes become 7 f sign-flipping kicks, no hand-held drift. Render the old v7 camera with --props '{"look":"v1"}'.
const LOOK = String((getInputProps() as { look?: string }).look ?? "v2.1");
export const CAM_V2 = LOOK !== "v1";
const smoother = (t: number) => {
  const x = clamp01(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const MIN_GLIDE = 18;
const CREEP_RATE = 0.0008;
const CREEP_MAX = 0.06;
const creepV = (v: View, held: number): View => [v[0], v[1], v[2] * (1 + Math.min(CREEP_MAX, Math.max(0, held) * CREEP_RATE))];

export type View = [number, number, number];

/**
 * Camera key: from `at`, move to `view` over `dur` frames (0 = hard cut) with `ease`. Between keys the camera
 * holds. Push-in = a long dur with a higher zoom; pan = a long dur with a new cx/cy.
 */
export type CamKey = { at: number; view: View; dur?: number; ease?: EaseName };

/** Camera effects layered on the keyed camera. */
export type CamFx =
  /** Fast zoom towards `focus` (stage point; default the current centre) by `amount`x in `inF` frames, holds `hold`, eases back in `outF` (omit outF to stay). */
  | { kind: "punchIn"; at: number; amount?: number; focus?: [number, number]; inF?: number; hold?: number; outF?: number; snap?: boolean }
  /** Whip pan: a fast eased move from the current view to `to` in `frames` (6-8) with horizontal motion blur. */
  | { kind: "whip"; at: number; to: View; frames?: number }
  /** Small shake (stage px at zoom 1) that decays over `frames`. */
  | { kind: "shake"; at: number; amp?: number; frames?: number; speed?: number }
  /** Slow handheld drift (very small), for long holds. */
  | { kind: "drift"; from: number; to: number; amp?: number };

export type CamState = { cx: number; cy: number; zoom: number; rot: number; blur: number };

const mixView = (a: View, b: View, t: number): View => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  // zoom in log space so push-ins feel even
  Math.exp(Math.log(a[2]) + (Math.log(b[2]) - Math.log(a[2])) * t),
];

/** The keyed view at frame f. */
export const viewAt = (f: number, keys: CamKey[], v2 = CAM_V2): View => {
  if (keys.length === 0) return [960, 540, 1];
  const ks = [...keys].sort((x, y) => x.at - y.at);
  if (v2) return viewAtV2(f, ks);
  let v = ks[0].view;
  for (let i = 1; i < ks.length; i++) {
    const k = ks[i];
    if (f < k.at) break;
    const d = k.dur ?? 0;
    const t = d <= 0 ? 1 : EASE[k.ease ?? "smooth"](clamp01((f - k.at) / d));
    v = t >= 1 ? k.view : mixView(v, k.view, t);
  }
  return v;
};

/** v2.1: smootherstep glides (>= 18 f), and every hold creeps in from where the last move (or hard cut) settled. */
const viewAtV2 = (f: number, ks: CamKey[]): View => {
  let v = ks[0].view;
  let settled = ks[0].at;
  let moving = false;
  for (let i = 1; i < ks.length; i++) {
    const k = ks[i];
    if (f < k.at) break;
    const d0 = k.dur ?? 0;
    if (d0 <= 0) {
      v = k.view;
      settled = k.at;
      moving = false;
      continue;
    }
    const d = Math.max(MIN_GLIDE, d0);
    const start = moving ? v : creepV(v, k.at - settled);
    const t = smoother((f - k.at) / d);
    if (t >= 1) {
      // arrived: the hold creeps in from here (creepV(v, 0) = v, so no step)
      v = k.view;
      settled = k.at + d;
      moving = false;
    } else {
      v = mixView(start, k.view, t);
      moving = true;
    }
  }
  return moving ? v : creepV(v, f - settled);
};

/** Full camera state: keys + effects. */
export const camAt = (f: number, keys: CamKey[], fx: CamFx[] = [], v2 = CAM_V2): CamState => {
  let v = viewAt(f, keys, v2);
  let rot = 0;
  let blur = 0;
  let sx = 0;
  let sy = 0;
  for (const e of fx) {
    if (e.kind === "whip" && f >= e.at) {
      const n = e.frames ?? 7;
      const t = clamp01((f - e.at) / n);
      v = mixView(v, e.to, v2 ? smoother(t) : EASE.whip(t));
      blur += 26 * Math.sin(t * Math.PI);
    }
  }
  for (const e of fx) {
    if (e.kind === "punchIn" && f >= e.at) {
      // v2: only the act's one `snap` stays a 5 f pop; every other punch-in is an 18-24 f glide (bigger = longer)
      const glide = v2 && !e.snap;
      const inF = glide ? Math.round(18 + 6 * clamp01(((e.amount ?? 1.3) - 1.05) / 0.4)) : e.inF ?? 5;
      const tin = glide ? smoother((f - e.at) / inF) : EASE.pop(clamp01((f - e.at) / inF));
      const outStart = e.at + inF + (e.hold ?? 1e9);
      const tout = e.outF ? (v2 ? smoother((f - outStart) / Math.max(MIN_GLIDE, e.outF)) : EASE.smooth(clamp01((f - outStart) / e.outF))) : 0;
      const t = tin * (1 - tout);
      const amt = e.amount ?? 1.3;
      const fo = e.focus ?? [v[0], v[1]];
      v = [v[0] + (fo[0] - v[0]) * t, v[1] + (fo[1] - v[1]) * t, v[2] * (1 + (amt - 1) * t)];
    }
    if (e.kind === "shake" && f >= e.at && v2) {
      // v2 kick: flips sign every frame, decays to 0 over 7 f, no roll
      const k = f - e.at;
      if (k < 7) {
        const a = (e.amp ?? 10) * 0.8 * (1 - k / 7) * (k % 2 ? -1 : 1);
        sx += a;
        sy += a * 0.35;
      }
    }
    if (e.kind === "shake" && f >= e.at && !v2) {
      const n = e.frames ?? 8;
      if (f < e.at + n) {
        const k = 1 - (f - e.at) / n;
        const a = (e.amp ?? 10) * k;
        sx += a * noise(f, e.at, e.speed ?? 6);
        sy += a * noise(f, e.at + 5, (e.speed ?? 6) * 1.1);
        rot += 0.4 * k * noise(f, e.at + 9, 5);
      }
    }
    if (e.kind === "drift" && f >= e.from && f < e.to && !v2) {
      const a = e.amp ?? 4;
      sx += a * noise(f, 2, 0.08);
      sy += a * 0.6 * noise(f, 7, 0.07);
    }
  }
  return { cx: v[0] + sx / v[2], cy: v[1] + sy / v[2], zoom: v[2], rot, blur };
};

/** Keep the stage filling the frame (no edges showing) for zoom >= 1. */
export const clampView = (c: CamState, stageW = 1920, stageH = 1080): CamState => {
  const z = Math.max(1, c.zoom);
  const hw = 960 / z;
  const hh = 540 / z;
  return { ...c, zoom: z, cx: Math.min(stageW - hw, Math.max(hw, c.cx)), cy: Math.min(stageH - hh, Math.max(hh, c.cy)) };
};

/** SVG transform for a camera state (apply to the stage group). */
export const camTransform = (c: CamState) =>
  `translate(960 540) rotate(${c.rot}) scale(${c.zoom}) translate(${-c.cx} ${-c.cy})`;

/** Screen position of a stage point under a view. */
export const toScreen = (v: View, p: [number, number]): [number, number] => [960 + (p[0] - v[0]) * v[2], 540 + (p[1] - v[1]) * v[2]];

/**
 * Match cut: the view for shot B (zoom zB) that puts stage-B point pB exactly where stage-A point pA sat on
 * screen under view vA. Cut on it and the eye stays on the same spot.
 */
export const matchView = (vA: View, pA: [number, number], pB: [number, number], zB = vA[2]): View => {
  const s = toScreen(vA, pA);
  return [pB[0] - (s[0] - 960) / zB, pB[1] - (s[1] - 540) / zB, zB];
};

/** Shorthand keys. */
export const cut = (at: number, view: View): CamKey => ({ at, view, dur: 0 });
export const push = (at: number, dur: number, view: View, ease: EaseName = "soft"): CamKey => ({ at, view, dur, ease });
export const pan = push;
export const punchIn = (at: number, amount = 1.3, focus?: [number, number], hold?: number, outF?: number): CamFx => ({ kind: "punchIn", at, amount, focus, hold, outF });
/** The act's ONE deliberate snap zoom (look v2.1): stays a 5 f pop with a kick; every other punchIn glides. */
export const snapIn = (at: number, amount = 1.3, focus?: [number, number], hold?: number, outF?: number): CamFx => ({ kind: "punchIn", at, amount, focus, hold, outF, snap: true });
export const whip = (at: number, to: View, frames = 7): CamFx => ({ kind: "whip", at, to, frames });
export const shake = (at: number, amp = 10, frames = 8): CamFx => ({ kind: "shake", at, amp, frames });
export const drift = (from: number, to: number, amp = 4): CamFx => ({ kind: "drift", from, to, amp });
