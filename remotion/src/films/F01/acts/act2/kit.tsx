// Act 2 helpers: newsreel shots, pop-ins, stamps, animated coffee pot / cloth, Mr. Sure's mouth, keys sugar.
import React from "react";
import { INK, inked, type Expr } from "../../../../sketch/kit";
import { Newsreel, } from "../../../../sets/f01/Inserts";
import { periodFont } from "../../../../sets/f01/common";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { camAt, camTransform, clamp01, EASE, lerp, noise, ramp, type CamFx, type CamKey } from "../../../../rigs/moves";
import { mouthAtTime, type MouthShape } from "../../../../lib/lipsync";
import { useFilmFrame } from "../../anim/clock";
import { MOUTHS } from "../../anim/mouths";
import type { ExprKey } from "../../anim/face";
import { Performer as BasePerformer, type PerformerProps } from "../../anim/Performer";
import type { Legs, Move } from "../../../../rigs/moves";
import { wordFrame } from "../../roughcut/anchors";
import { LINE } from "../../roughcut/timing";

export const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
/** Frame of a word in a line. */
export const wd = (line: string, word: number | string, n = 0) => wordFrame(line, word, n);
export const NEV = -1e9;
export const ek = (at: number, e: Expr, o: Partial<ExprKey> = {}): ExprKey => ({ at, e, ...o });
export const tk = (at: number, e: Expr, o: Partial<ExprKey> = {}): ExprKey => ({ at, e, take: true, ...o });

/** Frame render prop (global film frame). */
export const WithF: React.FC<{ children: (f: number) => React.ReactNode }> = ({ children }) => <>{children(useFilmFrame())}</>;
/** Visible on [from, to). */
export const Show: React.FC<{ from?: number; to?: number; children: React.ReactNode }> = ({ from = -1e9, to = 1e9, children }) => {
  const f = useFilmFrame();
  return f >= from && f < to ? <>{children}</> : null;
};
/** Pops in (scale with overshoot) at `at` about (x, y); pops out at `out`. Children drawn around 0,0. */
export const Pop: React.FC<{ at: number; x: number; y: number; out?: number; s?: number; rot?: number; dur?: number; children: React.ReactNode }> = ({ at, x, y, out, s = 1, rot = 0, dur = 8, children }) => {
  const f = useFilmFrame();
  if (f < at || (out !== undefined && f >= out + 6)) return null;
  const k = EASE.pop(clamp01((f - at) / dur)) * (out !== undefined ? 1 - ramp(f, out, out + 6, "in") : 1);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${Math.max(0.001, k * s)})`}>{children}</g>;
};
/** A rubber stamp that slams down at `at`. */
export const StampIn: React.FC<{ at: number; x: number; y: number; text: string; w?: number; size?: number; rot?: number; color?: string }> = ({ at, x, y, text, w = 300, size = 56, rot = -8, color = "#B3261E" }) => {
  const f = useFilmFrame();
  if (f < at) return null;
  const k = lerp(2.4, 1, EASE.out(clamp01((f - at) / 4)));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={clamp01((f - at + 1) / 2)}>
      <rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.35} rx={10} fill="#F6F0DE" opacity={0.6} />
      <rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.35} rx={10} {...st(8, color)} />
      <text x={0} y={size * 0.3} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={size} fill={color} letterSpacing={2}>{text}</text>
    </g>
  );
};

/** A newsreel shot: gate weave, flicker, a white flash on the cut. The film gate stays still, the stage moves. */
export const Reel: React.FC<{ from: number; to: number; cam: CamKey[]; camFx?: CamFx[]; caption?: string; overlay?: React.ReactNode; children: React.ReactNode }> = ({ from, to, cam, camFx = [], caption, overlay, children }) => {
  const f = useFilmFrame();
  if (f < from || f >= to) return null;
  const c = camAt(f, cam, camFx);
  const weave = [1.6 * noise(f, 3, 1.1), 1.2 * noise(f, 8, 0.9)];
  return (
    <g>
      <Newsreel caption={caption}>
        <rect width={1920} height={1080} fill="#D9CDB4" />
        <g transform={camTransform({ ...c, cx: c.cx + weave[0], cy: c.cy + weave[1] })}>{children}</g>
      </Newsreel>
      {overlay}
      <rect x={110} width={1700} height={1080} fill="#2A1E10" opacity={0.035 + 0.03 * Math.abs(noise(f, 1, 3.3))} />
      <rect x={110} width={1700} height={1080} fill="#FFFBEF" opacity={0.75 * (1 - clamp01((f - from) / 5))} />
    </g>
  );
};

/** Her, flat on the table under a cloth: the animated CoveredPainting (reveal 0..1, look, lids, flap). */
export const ClothedLisa: React.FC<{ cx: number; cy: number; w: number; fore?: number; reveal: number; look?: [number, number]; lids?: number; flap?: number }> = ({ cx, cy, w, fore = 0.5, reveal, look = [-1, 0.2], lids = 0.25, flap = 0 }) => {
  const h = w * 1.45;
  const rv = h * reveal;
  const curl = 40 + flap * 30;
  return (
    <g transform={`translate(${cx} ${cy}) scale(1 ${fore})`}>
      {reveal > 0.02 ? <MonaLisa cx={0} cy={0} w={w} frame="none" look={look} lids={lids} /> : null}
      <path d={`M ${-w / 2 - 30} ${-h / 2 + rv} Q ${-w * 0.2} ${-h / 2 + rv - curl} 0 ${-h / 2 + rv - 10} Q ${w * 0.25} ${-h / 2 + rv + 10} ${w / 2 + 30} ${-h / 2 + rv - 30} L ${w / 2 + 40} ${h / 2 + 30} L ${-w / 2 - 40} ${h / 2 + 30} Z`} {...inked("#ECE4D2", 5)} />
      <path d={`M ${-w / 2 - 30} ${-h / 2 + rv} Q ${-w * 0.2} ${-h / 2 + rv - curl} 0 ${-h / 2 + rv - 10} Q ${w * 0.25} ${-h / 2 + rv + 10} ${w / 2 + 30} ${-h / 2 + rv - 30} L ${w / 2 + 20} ${-h / 2 + rv + 30} Q 0 ${-h / 2 + rv + 40} ${-w / 2 - 20} ${-h / 2 + rv + 36} Z`} {...inked("#D8CEB8", 4)} />
      <path d={`M ${-w * 0.3} ${h * 0.1} Q 0 ${h * 0.18} ${w * 0.32} ${h * 0.06}`} {...st(4, "#C9BFA8")} />
    </g>
  );
};

/** Fixed coffee pot (SB29): a proper enamel pot, spout to the left, gripped at (0, 0) on the handle. tilt in deg (+ = pours left). */
export const EnamelPot: React.FC<{ x: number; y: number; tilt?: number; s?: number }> = ({ x, y, tilt = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${-tilt}) scale(${s})`}>
    <path d="M 0 -42 Q -78 -62 -70 8 Q -66 48 -84 52" {...st(16)} transform="translate(14 -2)" />
    <path d="M -80 -76 L -190 -76 L -222 70 L -56 70 Z" {...inked("#5E7A8A", 5)} transform="translate(8 8)" />
    <path d="M -204 34 Q -262 28 -286 -54 L -262 -62 Q -244 -8 -196 -10 Z" {...inked("#5E7A8A", 5)} transform="translate(8 8)" />
    <path d="M -86 -76 Q -135 -112 -184 -76 Z" {...inked("#4C6674", 5)} transform="translate(8 8)" />
    <circle cx={-127} cy={-96} r={11} {...inked("#2B2A30", 4)} />
    <path d="M -180 -34 L -198 44" {...st(8, "#86A2B0")} />
  </g>
);
/** Pot spout tip in stage space for a pot at (x, y), tilt, s. */
export const spoutOf = (x: number, y: number, tilt: number, s = 1): [number, number] => {
  const a = (-tilt * Math.PI) / 180;
  const px = -274 + 8;
  const py = -56 + 8;
  return [x + s * (px * Math.cos(a) - py * Math.sin(a)), y + s * (px * Math.sin(a) + py * Math.cos(a))];
};

/** Mr. Sure's lip-sync mouth for one line. */
export const sureMouth = (id: string, f: number): MouthShape | undefined => {
  const l = LINE[id];
  if (f < l.at || f >= l.at + l.fileFrames) return undefined;
  return mouthAtTime(MOUTHS[id].mouthCues, (f - l.at) / 30);
};

/** Comic little burst lines around a point for `len` frames. */
export const Burst: React.FC<{ at: number; x: number; y: number; r?: number; n?: number; len?: number; color?: string }> = ({ at, x, y, r = 60, n = 8, len = 10, color = INK }) => {
  const f = useFilmFrame();
  const t = (f - at) / len;
  if (t < 0 || t >= 1) return null;
  const a0 = r * (0.5 + 0.9 * EASE.out(t));
  const a1 = r * (0.8 + 1.0 * EASE.out(t));
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - t * t}>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.2;
        return <path key={i} d={`M ${Math.cos(a) * a0} ${Math.sin(a) * a0} L ${Math.cos(a) * a1} ${Math.sin(a) * a1}`} {...st(6, color)} />;
      })}
    </g>
  );
};
export const THUMB_ELLIPSES = [[30, 40], [21, 29], [12, 17]] as const;
/** A thumbprint (ink ellipses) centred on 0,0. */
export const Thumbprint: React.FC<{ s?: number; color?: string }> = ({ s = 1, color = "#3A3A6A" }) => (
  <g transform={`scale(${s})`}>
    {THUMB_ELLIPSES.map(([rx, ry], i) => <ellipse key={i} rx={rx} ry={ry} {...st(4.5, color)} strokeDasharray={i === 0 ? "60 8" : undefined} />)}
    <path d="M -4 -4 q 4 -8 8 0 l 0 12" {...st(3.5, color)} />
  </g>
);

// Performer with frame-driven legs (the shared Performer only takes legs from moves).
export const Performer: React.FC<PerformerProps & { legs?: Legs }> = ({ legs, moves = [], ...rest }) => {
  const m: Move[] = legs ? [...moves, () => ({ legs })] : moves;
  return <BasePerformer {...rest} moves={m} />;
};
