// Shared bits for the Case #002 reel beats: slow pushes, impact shake, pops, Proof's paw.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { stampShake } from "../../../camera/Camera";
import { palette } from "../../../theme";
import { inked } from "../../../rigs/RigFrame";
import { ip, lin, sp } from "../../E001v2/reel/anim";

export { ip, lin, sp };
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixPt = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) });

/**
 * The shot's camera: a slow push from k0 to k1 over `len` frames about `origin`, optional snap
 * punch-ins ({ at, add, origin? }) and decaying shakes on impacts. Keeps talky shots alive without cuts.
 */
export const Shot: React.FC<{
  len: number;
  k0?: number;
  k1?: number;
  origin?: [number, number];
  punches?: { at: number; add: number; until?: number }[];
  shakes?: number[];
  amp?: number;
  bg?: string;
  children: React.ReactNode;
}> = ({ len, k0 = 1, k1 = 1.05, origin = [540, 960], punches = [], shakes = [], amp = 16, bg, children }) => {
  const f = useCurrentFrame();
  let k = lin(f, 0, len, k0, k1);
  for (const p of punches) k += p.add * (sp(f, p.at, "snap") - (p.until !== undefined ? sp(f, p.until, "snap") : 0));
  let sx = 0;
  let sy = 0;
  for (const h of shakes) {
    const o = stampShake(f, h, amp);
    sx += o.x;
    sy += o.y;
  }
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <AbsoluteFill style={{ transformOrigin: `${origin[0]}px ${origin[1]}px`, scale: String(k), translate: `${sx}px ${sy}px` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Children popping in at `at` (scale 0.6 -> 1 with overshoot), about (x, y); optionally gone after `until`. */
export const Pop: React.FC<{ at: number; x: number; y: number; until?: number; children: React.ReactNode }> = ({ at, x, y, until, children }) => {
  const f = useCurrentFrame();
  if (f < at || (until !== undefined && f >= until)) return null;
  const k = 0.5 + 0.5 * sp(f, at, "pop");
  return <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>{children}</g>;
};

/**
 * Proof's front leg reaching into a story-world frame: black fur, the white sock and the white paw
 * (Proof rig colours). It runs from `from` (off screen) to the paw at `to`; `holding` is drawn in
 * the paw's own space (rotated along the leg).
 */
export const ProofPaw: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; width?: number; holding?: React.ReactNode }> = ({ from, to, width = 54, holding }) => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const sock = Math.min(len * 0.35, 150);
  return (
    <g transform={`translate(${from.x} ${from.y}) rotate(${ang})`}>
      <path d={`M 0 ${-width / 2} L ${len} ${-width * 0.42} L ${len} ${width * 0.42} L 0 ${width / 2} Z`} {...inked(palette.fur, 6)} strokeLinejoin="round" />
      <path d={`M ${len - sock} ${-width * 0.44} L ${len} ${-width * 0.4} L ${len} ${width * 0.4} L ${len - sock} ${width * 0.44} Z`} fill={palette.paper} />
      <path d={`M ${len - sock} ${-width * 0.44} L ${len} ${-width * 0.4} M ${len - sock} ${width * 0.44} L ${len} ${width * 0.4}`} stroke={palette.ink} strokeWidth={5} />
      {holding ? <g transform={`translate(${len + 10} 0)`}>{holding}</g> : null}
      <ellipse cx={len + 6} cy={0} rx={width * 0.62} ry={width * 0.56} {...inked(palette.paper, 6)} />
      <path d={`M ${len + 22} ${-width * 0.22} L ${len + 36} ${-width * 0.26} M ${len + 26} ${width * 0.04} L ${len + 40} ${width * 0.04} M ${len + 22} ${width * 0.3} L ${len + 36} ${width * 0.34}`} stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};
