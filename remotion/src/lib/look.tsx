// "Look v2" (2026-11-27): camera grammar, scene light on the characters, cast shadows, depth blur and grade for our 2D
// SVG reels. The numbers are taken from the measured reference study in mromidev/claude-animated-shorts (MIT,
// references/reports/motion.md + lighting.md + depth.md), adapted to flat 2D:
// - camera: no 1-6 f snaps. Moves are smootherstep glides of 12-40 f; every hold creeps in (~0.12 %/f);
//   ONE deliberate snap zoom per reel at most; impact kicks flip sign every frame and decay over 7 f; no hand-held float.
// - sharpness: never draw a second copy of a character under a filter / clip-path / group opacity (Chrome then renders
//   the WHOLE frame ~30 % softer; found 2026-11-27). Character light/shade uses plain alpha; shadows are gradient blobs.
//   Full-frame Atmosphere/Paper blend modes were measured harmless. After any look change, compare edge sharpness
//   against the plain render (remotion/scripts/sharpness check in docs/production-playbook.md 1d).
// - frame: every component takes `frame` ({w,h}); default PORTRAIT 1080x1920, films pass LANDSCAPE 1920x1080.
// - light: a key side (warm or cool) and a coloured shade side (violet/blue, never brown or grey) across every
//   character; the character casts a soft shadow onto the set away from the key; no pure black anywhere.
// - depth: ONLY the far background blurs (9 px at 1080) and near foreground props (14 px bokeh). Mid props stay crisp:
//   a light 2-3 px blur reads as "low resolution", not depth (creator, 2026-11-27). Joke props are never blurred.
// - blinks: every 0.6-2.3 s, 4 frames (half/shut/shut/half), plus one on every expression swap.
import React from "react";
import { random } from "remotion";

export type LookVersion = "v1" | "v2" | "v2.1";
export type Frame = { w: number; h: number };
export const PORTRAIT: Frame = { w: 1080, h: 1920 };
export const LANDSCAPE: Frame = { w: 1920, h: 1080 };
/** A rect that covers the frame with margin (for overlays and filter regions). */
const cover = (fr: Frame, pad = 200) => ({ x: -pad, y: -pad, width: fr.w + 2 * pad, height: fr.h + 2 * pad });

// ---------- camera ----------
export const smoother = (t: number) => {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
};
/** Slow push-in during a hold: +rate per frame since `from`, capped at `max`. */
export const creep = (f: number, from: number, rate = 0.0012, max = 0.08) => 1 + Math.min(max, Math.max(0, f - from) * rate);
/** Impact kick: offset that flips sign every frame and decays to 0 over `frames`. */
export const kick = (f: number, at: number, amp = 10, frames = 7) => {
  const k = f - at;
  if (k < 0 || k >= frames) return 0;
  return (k % 2 ? -1 : 1) * amp * (1 - k / frames);
};

// ---------- blinks ----------
const BLINK_SHAPE = [0.5, 1, 1, 0.5];
/** v2 blink: every 0.6-2.3 s plus one starting on each frame in `swaps` (expression changes). Returns lid 0..1. */
export const blinkV2 = (f: number, seed: string, swaps: number[] = [], fps = 30) => {
  for (const s of swaps) if (f - s >= 0 && f - s < 4) return BLINK_SHAPE[f - s];
  let t = Math.round((0.3 + random(`${seed}-b0`) * 1.2) * fps);
  let i = 0;
  while (t + 4 <= f && i < 2000) {
    t += Math.round((0.6 + random(`${seed}-b${i}`) * 1.7) * fps);
    i++;
  }
  const k = f - t;
  return k >= 0 && k < 4 ? BLINK_SHAPE[k] : 0;
};

// ---------- light ----------
export type SceneLight = {
  /** Colour laid over the lit side (plain alpha). */
  key: string;
  /** Colour laid over the shade side (plain alpha): violet/blue, never brown or grey. */
  shade: string;
  /** Strengths 0..1. */
  keyAmt: number;
  shadeAmt: number;
  /** Cast shadow offset (px, away from the key), blur and opacity. */
  cast: { dx: number; dy: number; blur: number; opacity: number }; // blur: unused since blobs (kept for config compat)
};

/** Shared SVG filter defs. Render once inside the <svg>. */
export const LookDefs: React.FC<{ id: string; far?: number; mid?: number; near?: number; frame?: Frame }> = ({ id, far = 9, mid = 2.5, near = 14, frame = PORTRAIT }) => (
  <defs>
    <filter id={`${id}-near`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={near} /></filter>
    <filter id={`${id}-mottle`} filterUnits="userSpaceOnUse" {...cover(frame)}>
      <feTurbulence type="fractalNoise" baseFrequency="0.011 0.018" numOctaves={3} seed={8} />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer><feFuncR type="linear" slope={1.8} intercept={-0.4} /><feFuncG type="linear" slope={1.8} intercept={-0.4} /><feFuncB type="linear" slope={1.8} intercept={-0.4} /><feFuncA type="linear" slope={0} intercept={1} /></feComponentTransfer>
    </filter>
    <filter id={`${id}-grain`} filterUnits="userSpaceOnUse" {...cover(frame)}>
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={1} seed={3} />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer><feFuncA type="linear" slope={0} intercept={1} /></feComponentTransfer>
    </filter>
    <filter id={`${id}-far`} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={far} /></filter>
    <filter id={`${id}-mid`} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={mid} /></filter>
    {/* grade: lift the darks off pure black, a touch more saturation */}
    <filter id={`${id}-grade`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="saturate" values="1.12" />
      <feComponentTransfer>
        <feFuncR type="linear" slope={0.98} intercept={0.008} />
        <feFuncG type="linear" slope={0.98} intercept={0.007} />
        <feFuncB type="linear" slope={0.97} intercept={0.016} />
      </feComponentTransfer>
    </filter>
  </defs>
);

/** Blurs a background layer (v2 only). */
export const Depth: React.FC<{ id: string; on: boolean; layer: "far" | "mid" | "near"; xf?: string; children: React.ReactNode }> = ({ id, on, layer, xf, children }) => (
  <g transform={xf}>{on ? <g filter={`url(#${id}-${layer})`}>{children}</g> : children}</g>
);

/**
 * Multiplane parallax (v2.1). The shot camera is `translate(cx+dx, cy) rotate(roll) scale(z) translate(-cx, -cy)` (see
 * zoomAround); a layer at depth factor k (sky 0.2-0.3, back wall 0.6, character 1, foreground 1.3-1.6) gets this inner
 * transform so it zooms by 1+(z-1)k and trucks by k*dx instead of z and dx.
 */
export const layerXf = (z: number, dx: number, roll: number, k: number, cx: number, cy: number) => {
  const s = (1 + (z - 1) * k) / z;
  const ex = (k - 1) * dx;
  const r = (-roll * Math.PI) / 180;
  const vx = (ex * Math.cos(r)) / z, vy = (ex * Math.sin(r)) / z;
  return `translate(${cx + vx} ${cy + vy}) scale(${s}) translate(${-cx} ${-cy})`;
};

/**
 * Whip pan across a cut at `at`: ONE continuous camera pan from the outgoing scene to the incoming one, which sits a
 * frame-width to the right (render both while `active`: outgoing at x = -p, incoming at x = W - p). Ease in-out over
 * 2n frames, so the speed (and the motion blur) peaks on the cut. No background is ever exposed.
 */
export const whipAt = (f: number, at: number, n = 5, W = PORTRAIT.w) => {
  const p = (q: number) => (q < at - n ? 0 : q >= at + n - 1 ? W : W * smoother((q - (at - n) + 1) / (2 * n)));
  const active = f >= at - n && f < at + n - 1;
  return { active, p: p(f), blur: active ? Math.min(70, Math.abs(p(f) - p(f - 1)) * 0.3) : 0 };
};

/** Painted-paper texture over a set (v2.1): low-frequency paint mottling + fine grain, static (no boil). */
export const Paper: React.FC<{ id: string; amt?: number; frame?: Frame }> = ({ id, amt = 1, frame = PORTRAIT }) => (
  <g style={{ pointerEvents: "none" }}>
    <rect {...cover(frame)} filter={`url(#${id}-mottle)`} opacity={0.22 * amt} style={{ mixBlendMode: "soft-light" }} />
    <rect {...cover(frame)} filter={`url(#${id}-grain)`} opacity={0.05 * amt} style={{ mixBlendMode: "soft-light" }} />
  </g>
);

export type Blob = { cx: number; cy: number; rx: number; ry: number };
/**
 * Lights a character: draws `children`, then a key->shade gradient over its fills (key side lighter, shade side violet;
 * ink and black hair excluded so outlines stay crisp), and a soft cast shadow behind it on the set: gradient BLOBS
 * (head/body/legs, in set px) offset away from the key, cut to the `castClip` surface by plain geometry.
 * Never render a second copy of the character under a filter, clip-path or group opacity: Chrome then rasterizes the
 * whole frame ~30 % softer (measured 2026-11-27; the creator saw it as "blur on the main character").
 */
export const Lit: React.FC<{
  id: string; on: boolean; light: SceneLight; from: [number, number]; to: [number, number]; children: React.ReactNode;
  /** Soft shadow shapes for this character (set px, before the light's dx/dy offset). */
  blobs?: Blob[];
  /** Surface the cast shadow may fall on, [x, y, w, h] in set px (a wall, a chair back); never the sky. */
  castClip?: [number, number, number, number];
  frame?: Frame;
}> = ({ id, on, light, from, to, children, blobs = [], castClip, frame = PORTRAIT }) => {
  if (!on) return <>{children}</>;
  const c = light.cast;
  const big = cover(frame, 500);
  castClip = castClip ?? [big.x, big.y, big.width, big.height];
  const [qx, qy, qw, qh] = castClip;
  return (
    <g>
      <defs>
        {/* Overlay mask = the character's fills only: luminance thresholded so ink lines and black hair (lum < ~0.15) get NO
            light/shade and stay crisp black (overlays on the ink turned it grey and read as blur/low-res, 2026-11-27). */}
        <filter id={`${id}-thr`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" />
          <feComponentTransfer><feFuncR type="linear" slope={8} intercept={-1.2} /><feFuncG type="linear" slope={8} intercept={-1.2} /><feFuncB type="linear" slope={8} intercept={-1.2} /></feComponentTransfer>
        </filter>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" {...big}>
          <g filter={`url(#${id}-thr)`}>{children}</g>
        </mask>
        {blobs.map((b, i) => (
          <radialGradient key={i} id={`${id}-b${i}`} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={1}
            gradientTransform={`translate(${b.cx + c.dx} ${b.cy + c.dy}) scale(${b.rx} ${b.ry})`}>
            <stop offset="0" stopColor={light.shade} stopOpacity={c.opacity} />
            <stop offset="0.6" stopColor={light.shade} stopOpacity={c.opacity * 0.75} />
            <stop offset="1" stopColor={light.shade} stopOpacity={0} />
          </radialGradient>
        ))}
        <linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}>
          <stop offset="0" stopColor={light.key} stopOpacity={light.keyAmt} />
          <stop offset="0.3" stopColor={light.key} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}-s`} gradientUnits="userSpaceOnUse" x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}>
          <stop offset="0.5" stopColor={light.shade} stopOpacity={0} />
          <stop offset="1" stopColor={light.shade} stopOpacity={light.shadeAmt} />
        </linearGradient>
      </defs>
      {/* cast shadow: gradient blobs, each drawn as the rect where its ellipse meets the surface (geometry clip, no clip-path) */}
      {blobs.map((b, i) => {
        const x0 = Math.max(qx, b.cx + c.dx - b.rx), x1 = Math.min(qx + qw, b.cx + c.dx + b.rx);
        const y0 = Math.max(qy, b.cy + c.dy - b.ry), y1 = Math.min(qy + qh, b.cy + c.dy + b.ry);
        return x1 > x0 && y1 > y0 ? <rect key={i} x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id}-b${i})`} /> : null;
      })}
      {children}
      <g mask={`url(#${id}-m)`}>
        <rect {...big} fill={`url(#${id}-s)`} />
        <rect {...big} fill={`url(#${id}-g)`} />
      </g>
    </g>
  );
};

/** Full-frame light pools and a coloured vignette, drawn over the set + cast (under captions). */
export const Atmosphere: React.FC<{
  on: boolean; pools?: { x: number; y: number; r: number; color: string; amt: number }[]; vignette?: { color: string; amt: number };
  id: string; frame?: Frame;
}> = ({ on, pools = [], vignette, id, frame = PORTRAIT }) => {
  if (!on) return null;
  return (
    <g style={{ pointerEvents: "none" }}>
      <defs>
        {pools.map((p, i) => (
          <radialGradient key={i} id={`${id}-pool${i}`} gradientUnits="userSpaceOnUse" cx={p.x} cy={p.y} r={p.r}>
            <stop offset="0" stopColor={p.color} stopOpacity={p.amt} />
            <stop offset="1" stopColor={p.color} stopOpacity={0} />
          </radialGradient>
        ))}
        {vignette ? (
          <radialGradient id={`${id}-vig`} gradientUnits="userSpaceOnUse" cx={frame.w / 2} cy={frame.h * 0.47} r={Math.max(frame.w, frame.h) * 0.65}>
            <stop offset="0.55" stopColor={vignette.color} stopOpacity={0} />
            <stop offset="1" stopColor={vignette.color} stopOpacity={vignette.amt} />
          </radialGradient>
        ) : null}
      </defs>
      {pools.map((_, i) => <rect key={i} {...cover(frame)} fill={`url(#${id}-pool${i})`} style={{ mixBlendMode: "screen" }} />)}
      {vignette ? <rect {...cover(frame)} fill={`url(#${id}-vig)`} style={{ mixBlendMode: "multiply" }} /> : null}
    </g>
  );
};
