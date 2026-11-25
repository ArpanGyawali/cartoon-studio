// Act 3 local parts: camera aiming, small moves, and the act's own props (trunk, silk, icons, two-sided moustache...).
import React from "react";
import { INK, inked, rig, type Expr, type MouthKind } from "../../../../sketch/kit";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { newsFont, periodFont } from "../../../../sets/f01/common";
import { bump, clamp01, env, lerp, noise, ramp, wobble, type Move } from "../../../../rigs/moves";
import type { View } from "../../../../rigs/moves/camera";
import type { CastMember } from "../../cast/Person";

export type Pt = [number, number];
export const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

/** Head centre of a placed person (stage). */
export const headOf = (c: CastMember, x: number, y: number, s: number, f: 1 | -1 = 1, stance: "stand" | "sit" = "stand"): Pt => {
  const k = s * (c.height ?? 1);
  const h = rig(stance).head;
  return [x + f * h[0] * k, y + h[1] * k];
};
/** Camera view that puts stage point p at screen point (sx, sy) at this zoom. */
export const aim = (p: Pt, zoom: number, sx = 960, sy = 500): View => [p[0] - (sx - 960) / zoom, p[1] - (sy - 540) / zoom, zoom];

const FLAP: MouthKind[] = ["D", "B", "E", "C", "A", "D", "F", "C"];
/** Talking without a line (he tells the whole story under the narrator). */
export const chatter = (at: number, len: number): Move => (f) =>
  f < at || f >= at + len ? null : { mouth: FLAP[Math.floor((f - at) / 3) % FLAP.length], sink: 3 * Math.sin((f - at) * 0.5) };
/** Laughing shake. */
export const laughShake = (at: number, len: number): Move => (f) =>
  f < at || f >= at + len ? null : { dy: -5 * Math.abs(Math.sin((f - at) * 0.55)), tilt: 3 * Math.sin((f - at) * 0.55), mouth: Math.floor((f - at) / 4) % 2 ? "cheer" : "grin" };
/** Head shake "no". */
export const headShake = (at: number, len: number, amp = 9): Move => (f) =>
  f < at || f >= at + len ? null : { dx: amp * Math.sin(((f - at) / len) * Math.PI * 5) * (1 - (f - at) / len), tilt: 0.5 * amp * Math.sin(((f - at) / len) * Math.PI * 5) };
/** Hold hook for a custom channel bump. */
export const dip = (at: number, len: number, o: { lean?: number; sink?: number; dy?: number }): Move => (f) => {
  const b = bump(f, at, len);
  return b <= 0 ? null : { lean: (o.lean ?? 0) * b, sink: (o.sink ?? 0) * b, dy: (o.dy ?? 0) * b };
};

/** Placed pop: scale 0 -> 1 with overshoot from `at` (and back to 0 at `out`). */
export const pop = (f: number, at: number, out = 1e9) => ramp(f, at, at + 8, "pop") * (1 - ramp(f, out, out + 6, "in"));

/** The waxed moustache with each side's tip dropping on its own (0 = waxed up, 1 = hanging). */
export const StacheLR: React.FC<{ l: number; r: number; color?: string }> = ({ l, r, color = "#2A1C14" }) => {
  const wing = (t: number, sx: 1 | -1) => {
    const y = (a: number, b: number) => lerp(a, b, t);
    return `M ${4 * sx} -2 Q ${30 * sx} ${y(-14, -8)} ${lerp(62, 54, t) * sx} ${y(0, 22)} Q ${lerp(82, 64, t) * sx} ${y(-10, 44)} ${lerp(80, 62, t) * sx} ${y(-30, 66)} Q ${lerp(74, 54, t) * sx} ${y(-40, 78)} ${lerp(66, 48, t) * sx} ${y(-32, 64)} Q ${lerp(72, 46, t) * sx} ${y(-22, 44)} ${lerp(66, 42, t) * sx} ${y(-14, 34)} Q ${lerp(40, 28, t) * sx} ${y(6, 16)} ${4 * sx} 10 Z`;
  };
  return (
    <g transform="translate(52 38) scale(1.4)">
      <path d={wing(l, -1)} {...inked(color, 3.5)} />
      <path d={wing(r, 1)} {...inked(color, 3.5)} />
    </g>
  );
};

/** The white case. Back = raised lid + inside (draw behind him), Front = the box (draw over him). `lid` 0 shut .. 1 up. */
export const TrunkBack: React.FC<{ x: number; y: number; s?: number; lid?: number }> = ({ x, y, s = 1, lid = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -260 -150 L 260 -150 L ${260 - 30 * lid} ${-150 - 190 * lid} L ${-260 + 30 * lid} ${-150 - 190 * lid} Z`} {...inked("#F1EDE3")} />
    <path d={`M -236 ${-150 - 8 * lid} L 236 ${-150 - 8 * lid} L ${236 - 26 * lid} ${-150 - 172 * lid} L ${-236 + 26 * lid} ${-150 - 172 * lid} Z`} fill="#D8CFBA" />
    <rect x={-244} y={-158} width={488} height={40} fill="#3A332E" />
  </g>
);
export const TrunkFront: React.FC<{ x: number; y: number; s?: number; lid?: number }> = ({ x, y, s = 1, lid = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-134} width={520} height={134} rx={6} {...inked("#F1EDE3")} />
    <path d="M -260 -84 L 260 -84" {...st(3, "#C9C2B2")} />
    {[-200, 200].map((cx) => <rect key={cx} x={cx - 18} y={-144} width={36} height={24} rx={3} {...inked("#9AA0A8", 3)} />)}
    {lid < 0.05 ? <rect x={-264} y={-160} width={528} height={34} rx={6} {...inked("#F1EDE3")} /> : null}
  </g>
);

export const Saw: React.FC<{ a?: number }> = ({ a = 0 }) => (
  <g transform={`rotate(${a})`}>
    <path d="M 10 -20 L 300 -10 L 300 22 L 10 24 Z" {...inked("#C9CED4", 4)} />
    <path d={`M 20 24 ${Array.from({ length: 14 }).map(() => "l 10 10 l 10 -10").join(" ")}`} {...st(3)} />
    <rect x={-40} y={-28} width={56} height={56} rx={14} {...inked("#8A5A36", 4)} />
  </g>
);
export const Hammer: React.FC<{ a?: number }> = ({ a = 0 }) => (
  <g transform={`rotate(${a})`}>
    <path d="M 0 20 L 0 -120" {...st(20)} /><path d="M 0 20 L 0 -120" {...st(11, "#9A6A3A")} />
    <rect x={-46} y={-152} width={96} height={46} rx={8} {...inked("#6E747C", 4)} />
  </g>
);

/** Sealed letter with a big label. */
export const Envelope: React.FC<{ label: string; w?: number; stamp?: boolean; flap?: number }> = ({ label, w = 300, stamp, flap = 1 }) => (
  <g transform={`scale(${w / 300})`}>
    {flap < 1 ? <path d={`M -150 -85 L 0 ${-85 - 90 * (1 - flap)} L 150 -85 Z`} {...inked("#E2D6B6", 5)} /> : null}
    <rect x={-150} y={-85} width={300} height={170} {...inked("#EFE6CC", 5)} />
    {flap >= 1 ? <path d="M -150 -85 L 0 6 L 150 -85" {...st(4, "#A8987A")} /> : null}
    {stamp ? <g><rect x={92} y={-74} width={46} height={52} fill="#B5443A" stroke={INK} strokeWidth={3} /><circle cx={115} cy={-48} r={12} fill="#F3EAD3" /></g> : null}
    <text x={0} y={62} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={54} fill="#9A2E2A">{label}</text>
  </g>
);

/** Little string tag (origin = where the string is tied). */
export const PriceTag: React.FC<{ text: string; a?: number; s?: number }> = ({ text, a = 0, s = 1 }) => (
  <g transform={`scale(${s}) rotate(${a})`}>
    <path d="M 0 0 L 0 60" {...st(4)} />
    <path d="M -80 96 L 0 52 L 80 96 L 80 190 L -80 190 Z" {...inked("#F7E3A0", 5)} />
    <circle cx={0} cy={78} r={9} fill="#fff" stroke={INK} strokeWidth={3} />
    <text x={0} y={160} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={52} fill="#C8323B">{text}</text>
  </g>
);

/** Cloud panel for picture thoughts / pictured stories (no words). */
export const Cloud: React.FC<{ x: number; y: number; w: number; h: number; k: number; dots?: Pt[]; children?: React.ReactNode }> = ({ x, y, w, h, k, dots = [], children }) =>
  k <= 0.01 ? null : (
    <g>
      {dots.map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={(9 + i * 6) * clamp01(k * 1.4)} {...inked("#FFFFFF", 4)} />)}
      <g transform={`translate(${x} ${y}) scale(${k})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.34} {...inked("#FFFFFF", 5)} />
        {children}
      </g>
    </g>
  );

// ---------- the things that come out of the trunk (drawn round 0,0) ----------
export const Shoes: React.FC = () => (
  <g>
    {[-34, 30].map((x, i) => (
      <g key={x} transform={`translate(${x} ${i * 10}) rotate(${i ? 10 : -14})`}>
        <path d="M -52 20 L -50 -34 Q -34 -46 -14 -34 L -8 -14 Q 40 -14 56 8 L 56 22 Z" {...inked("#6B4428", 4.5)} />
        <path d="M -52 20 L 56 22 L 56 32 L -52 30 Z" {...inked("#3A2A20", 4)} />
        <path d="M 30 -8 L 46 -20 M 40 -2 L 58 -10" {...st(5)} />
        <ellipse cx={38} cy={4} rx={11} ry={8} fill="#E9B998" stroke={INK} strokeWidth={3.5} />
      </g>
    ))}
  </g>
);
export const MangledHat: React.FC = () => (
  <g>
    <path d="M -86 22 Q -100 4 -60 6 L -56 -24 Q -44 -64 -8 -44 Q 8 -70 34 -46 Q 62 -40 54 -8 L 60 8 Q 104 -2 92 24 Q 10 40 -86 22 Z" {...inked("#3A3634", 4.5)} />
    <path d="M -56 -8 Q 0 10 56 -6" {...st(9, "#171518")} />
    <path d="M -8 -44 L 4 -22 L 34 -46" {...st(4)} />
    <path d="M -40 24 l -8 14 M 40 26 l 10 12" {...st(4)} />
  </g>
);
export const PliersObj: React.FC = () => (
  <g transform="rotate(-18)">
    <path d="M -90 -24 Q -20 -24 0 0 M -90 24 Q -20 24 0 0" {...st(22)} /><path d="M -90 -24 Q -20 -24 0 0 M -90 24 Q -20 24 0 0" {...st(13, "#C8463A")} />
    <path d="M 0 0 Q 40 -24 72 -5 M 0 0 Q 40 24 72 5" {...st(20)} /><path d="M 0 0 Q 40 -24 72 -5 M 0 0 Q 40 24 72 5" {...st(11, "#AEB4BA")} />
    <circle r={14} {...inked("#8A9098", 4)} />
  </g>
);
export const Trowels: React.FC = () => (
  <g>
    <g transform="rotate(16)"><path d="M -70 -34 L 64 -34 L 64 18 L -70 18 Z" {...inked("#C2C8CE", 4.5)} /><rect x={-34} y={-66} width={72} height={24} rx={12} {...inked("#9A6A3A", 4)} /><path d="M 0 -42 L 0 -34" {...st(10)} /></g>
    <g transform="translate(30 26) rotate(-28)"><path d="M 0 0 L 90 -26 L 90 26 Z" {...inked("#B4BBC2", 4.5)} /><path d="M 0 0 L -60 0" {...st(20)} /><path d="M 0 0 L -60 0" {...st(12, "#8A5A36")} /></g>
    <circle cx={46} cy={-14} r={12} fill="#EFEAE0" stroke={INK} strokeWidth={3} />
  </g>
);
export const SmockHeap: React.FC = () => (
  <g>
    <path d="M -120 28 Q -126 -20 -70 -22 Q -50 -62 -6 -42 Q 30 -70 66 -34 Q 124 -30 120 26 Q 0 52 -120 28 Z" {...inked("#F3F0E8", 4.5)} />
    <path d="M -60 -18 Q -30 0 -40 26 M 10 -38 Q 24 -8 8 24 M 64 -28 Q 60 0 84 22" {...st(4, "#C9C2B2")} />
    {[-10, 8, 22].map((y) => <circle key={y} cx={-8} cy={y - 6} r={5} {...inked("#E9DCC6", 3)} />)}
  </g>
);
export const BrushBundle: React.FC = () => (
  <g>
    {[[-26, "#C8463A"], [0, "#3E6E9A"], [24, "#E0B850"]].map(([a, c]) => (
      <g key={String(a)} transform={`rotate(${a})`}>
        <path d="M -80 0 L 20 0" {...st(15)} /><path d="M -80 0 L 20 0" {...st(8, "#9A6A3A")} />
        <rect x={18} y={-14} width={24} height={28} {...inked("#B9BFC6", 3.5)} />
        <path d="M 42 -14 Q 84 -10 92 0 Q 84 10 42 14 Z" {...inked(c as string, 3.5)} />
      </g>
    ))}
  </g>
);

/** Her in red silk: two flaps + a top flap that open (0 wrapped .. 1 open). Centre (x, y), painting width w. */
export const SilkReveal: React.FC<{ x: number; y: number; w: number; open: number; look?: [number, number]; lids?: number; smile?: number; sway?: number }> = ({ x, y, w, open, look = [-0.4, 0.1], lids = 0.25, smile = 0.6, sway = 0 }) => {
  const h = w * 1.45;
  const W2 = w / 2;
  const H2 = h / 2;
  const o1 = clamp01(open * 1.5); // sides
  const o2 = clamp01(open * 1.5 - 0.5); // top
  const sx = lerp(1, -0.34, o1);
  const sy = lerp(1, -0.3, o2);
  const R1 = "#B8323A";
  const R2 = "#8A2028";
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway})`}>
      <path d={`M ${-W2 - 34} ${-H2 - 24} Q 0 ${-H2 - 44} ${W2 + 34} ${-H2 - 24} L ${W2 + 44} ${H2 + 26} Q ${W2 * 0.4} ${H2 + 66} 0 ${H2 + 30} Q ${-W2 * 0.5} ${H2 + 70} ${-W2 - 44} ${H2 + 26} Z`} {...inked(R1, 5)} />
      <MonaLisa cx={0} cy={0} w={w} frame="none" look={look} lids={lids} smile={smile} />
      {/* top flap (hinged on the top edge) */}
      <g transform={`translate(0 ${-H2 - 12}) scale(1 ${sy})`}>
        <path d={`M ${-W2 - 26} 0 L ${W2 + 26} 0 L ${W2 * 0.2} ${h * 0.62} Q 0 ${h * 0.68} ${-W2 * 0.2} ${h * 0.62} Z`} {...inked(sy > 0 ? "#C23C44" : R2, 5)} />
      </g>
      {/* side flaps (hinged on the side edges) */}
      {([-1, 1] as const).map((d) => (
        <g key={d} transform={`translate(${d * (W2 + 20)} 0) scale(${sx} 1)`}>
          <path d={`M 0 ${-H2 - 14} L ${-d * (W2 + 34)} ${-H2 + 40} Q ${-d * (W2 + 12)} 0 ${-d * (W2 + 30)} ${H2 - 6} L 0 ${H2 + 24} Z`} {...inked(sx > 0 ? R1 : R2, 5)} />
          <path d={`M ${-d * 18} ${-H2 + 30} Q ${-d * 50} 0 ${-d * 24} ${H2 - 20}`} {...st(4, sx > 0 ? R2 : "#6E181E")} />
        </g>
      ))}
    </g>
  );
};

/** The flat red-silk bundle (wrapped). */
export const RedBundle: React.FC<{ w?: number; h?: number; a?: number }> = ({ w = 170, h = 240, a = 0 }) => (
  <g transform={`rotate(${a})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} {...inked("#B8323A", 5)} />
    <path d={`M ${-w / 2} ${-h * 0.2} Q 0 ${-h * 0.05} ${w / 2} ${-h * 0.24} M ${-w / 2 + 6} ${h * 0.26} Q 0 ${h * 0.12} ${w / 2 - 6} ${h * 0.3}`} {...st(4, "#8A2028")} />
    <path d={`M -16 ${h / 2 - 6} L -6 ${h / 2 + 30} L 14 ${h / 2 - 4}`} {...inked("#B8323A", 4)} />
  </g>
);

/** The crack we compare: a polyline in painting units. */
export const CRACK = "M -230 40 L -150 -10 L -100 22 L -40 -46 L 0 -16 L 60 -60 L 110 -10 L 170 -30 L 240 30 M -40 -46 L -60 -120 M 110 -10 L 130 70 M -100 22 L -120 90";

/** Comic landing marks. */
export const LandMarks: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
  const t = (f - at) / 9;
  if (t < 0 || t > 1) return null;
  const r0 = 70 + 40 * t;
  return (
    <g opacity={1 - t}>
      {[-160, -125, -55, -20].map((a) => {
        const r = (a * Math.PI) / 180;
        return <path key={a} d={`M ${x + Math.cos(r) * r0} ${y + Math.sin(r) * r0} L ${x + Math.cos(r) * (r0 + 34)} ${y + Math.sin(r) * (r0 + 34)}`} {...st(6)} />;
      })}
    </g>
  );
};

export const FR_FLAG = ["#3E5C9A", "#F6F3EC", "#B5443A"];
export const IT_FLAG = ["#4E8A5A", "#F6F3EC", "#B5443A"];
export const Flag: React.FC<{ c: string[]; w?: number; h?: number }> = ({ c, w = 120, h = 78 }) => (
  <g>{c.map((k, i) => <rect key={i} x={-w / 2 + (i * w) / 3} y={-h / 2} width={w / 3} height={h} fill={k} />)}<rect x={-w / 2} y={-h / 2} width={w} height={h} {...st(4)} /></g>
);

/** A tiny hit of floating sparkles round a point. */
export const Sparkles: React.FC<{ f: number; at: number; len?: number; x: number; y: number; r?: number }> = ({ f, at, len = 36, x, y, r = 170 }) => {
  const w = env(f, at, 5, len - 15, 10, "pop");
  if (w <= 0.01) return null;
  return (
    <g>
      {[[-0.9, -0.8], [0.95, -0.7], [-1.15, 0.1], [1.2, 0.05], [0.2, -1.2]].map(([dx, dy], i) => {
        const k = w * (0.7 + 0.35 * Math.sin((f - at) * 0.3 + i * 2));
        return <path key={i} transform={`translate(${x + dx * r} ${y + dy * r}) scale(${k})`} d="M 0 -26 Q 4 -4 26 0 Q 4 4 0 26 Q -4 4 -26 0 Q -4 -4 0 -26 Z" fill="#FFE9A0" stroke={INK} strokeWidth={3} />;
      })}
    </g>
  );
};

export const smallShake = (f: number, at: number, len = 10, amp = 6) => (f < at || f > at + len ? 0 : amp * (1 - (f - at) / len) * noise(f, at, 5));
export { bump, clamp01, env, lerp, ramp, wobble };
export type { Expr };
