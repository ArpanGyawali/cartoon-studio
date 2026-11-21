// Crow chick (Case #005): a fluffy grey ball with a huge beak, yellow gape corners, big eyes and
// tiny furious eyebrows. Feet at (0, 0), facing right, ~130 units tall. Parts: fluff body (scalloped
// outline), belly, wing nubs, feet, eyes, brows, beak, head wisps.
//   pose  sit | scream (beak wide, nubs up, wisps up) | cling (perched on something round, feet out)
import React from "react";

const INK = "#1B1B1E";
const FLUFF = "#5A606E";
const BELLY = "#808796";
const GAPE = "#F2C14E";
const MOUTH = "#C9505A";

const ink = (fill: string, w = 4) => ({ fill, stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const line = (w: number, color = INK) => ({ fill: "none", stroke: color, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

const fluff = (cx: number, cy: number, rx: number, ry: number, n: number) => {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 1) / n) * Math.PI * 2;
    const am = (a0 + a1) / 2;
    const p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)];
    const p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)];
    const c = [cx + rx * 1.18 * Math.cos(am), cy + ry * 1.18 * Math.sin(am)];
    if (i === 0) pts.push(`M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)}`);
    pts.push(`Q ${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`);
  }
  return pts.join(" ") + " Z";
};

export type ChickPose = "sit" | "scream" | "cling";

export const CrowChick: React.FC<{
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: ChickPose;
  /** Pupil direction -1..1. */
  look?: [number, number];
  /** 0 closed .. 1 wide (default by pose). */
  beak?: number;
  /** Extra tilt (deg). */
  tilt?: number;
  flat?: string;
}> = ({ x, y, scale = 1, facing = 1, pose = "sit", look = [0.6, 0], beak, tilt = 0, flat }) => {
  const scream = pose === "scream";
  const open = beak ?? (scream ? 1 : 0);
  const f = (c: string) => flat ?? c;
  const B = { cx: 0, cy: -60, r: 50 };
  const eyeF = { cx: 20, cy: -74, rx: 14, ry: 16 };
  const eyeB = { cx: -6, cy: -75, rx: 11, ry: 15 };
  const base = { x: 40, y: -58 };
  const ang = open * 62;
  const eye = (e: typeof eyeF) => {
    if (flat) return null;
    const pr = 6.5;
    const px = e.cx + look[0] * (e.rx - pr) * 0.8;
    const py = e.cy + look[1] * (e.ry - pr) * 0.7;
    return (
      <g>
        <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} {...ink("#FFFFFF", 3)} />
        <circle cx={px} cy={py} r={pr} fill={INK} />
        <circle cx={px + 2} cy={py - 2.4} r={2} fill="#FFFFFF" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale}) rotate(${tilt} 0 -50)`}>
      {/* feet */}
      <path d={pose === "cling" ? "M -18 -14 L -30 2 M -30 2 l -10 2 M -30 2 l 0 10 M 18 -14 L 30 2 M 30 2 l 10 2 M 30 2 l 0 10" : "M -14 -12 L -16 0 M -26 0 L -4 0 M 14 -12 L 16 0 M 6 0 L 28 0"} {...line(9)} />
      <path d={pose === "cling" ? "M -18 -14 L -30 2 M -30 2 l -10 2 M -30 2 l 0 10 M 18 -14 L 30 2 M 30 2 l 10 2 M 30 2 l 0 10" : "M -14 -12 L -16 0 M -26 0 L -4 0 M 14 -12 L 16 0 M 6 0 L 28 0"} {...line(4.5, f("#3B3F49"))} />
      {/* wing nubs (behind when sitting, up when screaming) */}
      {scream ? (
        <g>
          <path d={fluff(-46, -96, 16, 22, 6)} transform="rotate(-30 -46 -96)" {...ink(f(FLUFF))} />
        </g>
      ) : null}
      <path d={fluff(B.cx, B.cy, B.r, B.r * 0.98, 15)} {...ink(f(FLUFF))} />
      {!flat ? <path d={fluff(6, -36, 28, 20, 8)} fill={BELLY} /> : null}
      {scream ? <path d={fluff(14, -96, 15, 20, 6)} transform="rotate(30 14 -96)" {...ink(f(FLUFF))} /> : <path d={fluff(-22, -52, 18, 14, 6)} {...ink(f(FLUFF), 3)} />}
      {/* head wisps */}
      <path d={scream ? "M -6 -116 q -6 -26 -20 -30 M 4 -116 q 2 -28 12 -34 M -14 -112 q -18 -14 -30 -12" : "M -6 -114 q -4 -18 -16 -22 M 2 -114 q 4 -18 14 -20"} {...line(4, f(FLUFF))} />
      {/* beak: big, gape corners yellow */}
      {open > 0.05 && !flat ? <path d={`M ${base.x - 2} ${base.y - 10} L ${base.x + 46} ${base.y} L ${base.x - 2} ${base.y + 12} Z`} transform={`rotate(${ang / 2} ${base.x} ${base.y})`} fill={MOUTH} /> : null}
      <g transform={`rotate(${ang * 0.65} ${base.x} ${base.y})`}>
        <path d={`M ${base.x - 6} ${base.y} Q ${base.x + 20} ${base.y} ${base.x + 40} ${base.y + 4} Q ${base.x + 18} ${base.y + 14} ${base.x - 6} ${base.y + 12} Z`} {...ink(f("#4E5361"), 3.5)} />
      </g>
      <g transform={`rotate(${-ang * 0.35} ${base.x} ${base.y})`}>
        <path d={`M ${base.x - 6} ${base.y - 12} Q ${base.x + 22} ${base.y - 16} ${base.x + 44} ${base.y - 2} Q ${base.x + 20} ${base.y + 2} ${base.x - 6} ${base.y + 2} Z`} {...ink(f("#4E5361"), 3.5)} />
      </g>
      {!flat ? <circle cx={base.x - 4} cy={base.y} r={7} {...ink(GAPE, 3)} /> : null}
      {eye(eyeB)}
      {eye(eyeF)}
      {/* tiny furious eyebrows */}
      {!flat ? (
        <g>
          <path d={`M ${eyeB.cx - 12} ${eyeB.cy - 24} L ${eyeB.cx + 10} ${eyeB.cy - 15} L ${eyeB.cx + 10} ${eyeB.cy - 22} L ${eyeB.cx - 12} ${eyeB.cy - 31} Z`} {...ink("#15171C", 2.5)} />
          <path d={`M ${eyeF.cx + 14} ${eyeF.cy - 26} L ${eyeF.cx - 10} ${eyeF.cy - 16} L ${eyeF.cx - 10} ${eyeF.cy - 23} L ${eyeF.cx + 14} ${eyeF.cy - 33} Z`} {...ink("#15171C", 2.5)} />
        </g>
      ) : null}
    </g>
  );
};
