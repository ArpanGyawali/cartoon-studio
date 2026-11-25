// Shared helpers for the F01 storyboard scenes.
import React from "react";
import { INK, inked } from "../../../sketch/kit";
import { MonaLisa } from "../../../sets/f01/Paintings";

export const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

/** Foreground table (scene space), drawn after the people so laps sit behind it. */
export const FgTable: React.FC<{ x: number; y: number; w: number; h?: number; color?: string; cloth?: string }> = ({ x, y, w, h = 500, color = "#8E6440", cloth }) => (
  <g>
    <path d={`M ${x + 40} ${y + 30} L ${x + 40} ${y + h} M ${x + w - 40} ${y + 30} L ${x + w - 40} ${y + h}`} {...st(30)} />
    <path d={`M ${x + 40} ${y + 30} L ${x + 40} ${y + h} M ${x + w - 40} ${y + 30} L ${x + w - 40} ${y + h}`} {...st(20, "#6E4A30")} />
    <rect x={x} y={y} width={w} height={34} rx={8} {...inked(cloth ?? color)} />
    <rect x={x + 10} y={y + 34} width={w - 20} height={26} {...inked("#6E4A30", 4)} />
  </g>
);

/** A chair (scene space) for a seated person; seat at (x, y). */
export const Chair: React.FC<{ x: number; y: number; s?: number; f?: 1 | -1 }> = ({ x, y, s = 1, f = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}>
    <path d="M -90 0 L -90 -260" {...st(26)} />
    <path d="M -90 0 L -90 -260" {...st(16, "#7A5236")} />
    <rect x={-110} y={-10} width={200} height={30} rx={6} {...inked("#8E6440", 4)} />
    <path d="M -90 20 L -90 230 M 70 20 L 70 230" {...st(18)} />
    <path d="M -90 20 L -90 230 M 70 20 L 70 230" {...st(10, "#7A5236")} />
  </g>
);

/** Her, flat on a table, under a cloth whose far edge has lifted: `reveal` = fraction showing. */
export const CoveredPainting: React.FC<{ cx: number; cy: number; w: number; fore?: number; reveal?: number; look?: [number, number]; cloth?: string }> = ({ cx, cy, w, fore = 0.62, reveal = 0.4, look = [-1, 0.3], cloth = "#ECE4D2" }) => {
  const h = w * 1.45;
  const rv = h * reveal;
  return (
    <g transform={`translate(${cx} ${cy}) scale(1 ${fore})`}>
      <g transform={`translate(0 ${-h / 2})`}>
        <MonaLisa cx={0} cy={h / 2} w={w} frame="none" look={look} />
      </g>
      {/* the cloth: covers all but the top strip; its lifted edge curls up */}
      <path d={`M ${-w / 2 - 30} ${-h / 2 + rv} Q ${-w * 0.2} ${-h / 2 + rv - 40} 0 ${-h / 2 + rv - 10} Q ${w * 0.25} ${-h / 2 + rv + 10} ${w / 2 + 30} ${-h / 2 + rv - 30} L ${w / 2 + 40} ${h / 2 + 30} L ${-w / 2 - 40} ${h / 2 + 30} Z`} {...inked(cloth, 5)} />
      <path d={`M ${-w / 2 - 30} ${-h / 2 + rv} Q ${-w * 0.2} ${-h / 2 + rv - 40} 0 ${-h / 2 + rv - 10} Q ${w * 0.25} ${-h / 2 + rv + 10} ${w / 2 + 30} ${-h / 2 + rv - 30} L ${w / 2 + 20} ${-h / 2 + rv + 30} Q 0 ${-h / 2 + rv + 40} ${-w / 2 - 20} ${-h / 2 + rv + 36} Z`} {...inked("#D8CEB8", 4)} />
      <path d={`M ${-w * 0.3} ${h * 0.1} Q 0 ${h * 0.18} ${w * 0.32} ${h * 0.06}`} {...st(4, "#C9BFA8")} />
    </g>
  );
};

/** Little emphasis puffs (a drop, a sweat burst). */
export const Puff: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 20 }) => (
  <g>{[0, 1, 2].map((i) => <circle key={i} cx={x + i * r * 0.9} cy={y - (i % 2) * r * 0.5} r={r * (1 - i * 0.2)} fill="#F4F1EA" stroke="#6B5A4C" strokeWidth={3} />)}</g>
);

/** Thought / rumour bubble with any content. */
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; tail?: [number, number]; children?: React.ReactNode; fill?: string }> = ({ x, y, w, h, tail, children, fill = "#FFFFFF" }) => (
  <g>
    {tail ? [0.35, 0.6, 0.82].map((t, i) => <circle key={i} cx={tail[0] + (x - tail[0]) * t * 0.7} cy={tail[1] + (y + h / 2 - tail[1]) * t * 0.7} r={8 + i * 5} {...inked(fill, 4)} />) : null}
    <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} {...inked(fill, 5)} />
    <g transform={`translate(${x} ${y})`}>{children}</g>
  </g>
);
