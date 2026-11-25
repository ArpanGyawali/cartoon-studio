// Animated versions of storyboard props/sets used by the acts (the storyboard originals stay untouched).
import React from "react";
import { INK, inked } from "../../../sketch/kit";
import { L } from "../../../sets/f01/common";
import { MonaLisa } from "../../../sets/f01/Paintings";
import { STAIR, ServiceStair } from "../../../sets/f01/ServiceStair";

const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

/**
 * The flat bundle (props.tsx Bundle) with an animated peek: `open` 0..1 = how far the smock has slipped (0 = shut,
 * 1 = the storyboard's peek strip), `look` / `lids` drive her eyes. Same drawing as Bundle at open = 1.
 */
export const PeekBundle: React.FC<{ w?: number; h?: number; a?: number; open?: number; look?: [number, number]; lids?: number; color?: string; id?: string }> = ({ w = 200, h = 290, a = 0, open = 0, look = [1, 0], lids = 0.25, color = "#F1EDE3", id = "pk" }) => {
  const strip = 70 * Math.max(0, Math.min(1.1, open));
  const top = -h / 2 + 40;
  return (
    <g transform={`rotate(${a})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} {...inked(color)} />
      {strip > 1 ? (
        <g>
          <clipPath id={`peek${id}`}><rect x={-w / 2 + 6} y={top} width={w - 12} height={strip} /></clipPath>
          <g clipPath={`url(#peek${id})`}><MonaLisa cx={0} cy={top + 112} w={w * 1.6} frame="none" look={look} lids={lids} /></g>
          <path d={`M ${-w / 2} ${top} Q 0 ${top - 10} ${w / 2} ${top}`} {...st(4)} />
          <path d={`M ${-w / 2} ${top + strip} Q 0 ${top + strip + 14} ${w / 2} ${top + strip - 4}`} {...inked(color, 4)} />
          <rect x={-w / 2} y={top + strip} width={w} height={h / 2 - top - strip} rx={12} {...inked(color)} />
        </g>
      ) : null}
      <path d={`M ${-w / 2 + 10} ${h * 0.12} Q 0 ${h * 0.2} ${w / 2 - 10} ${h * 0.08}`} {...st(3.5, "#C9C2B2")} />
      <path d={`M ${-w * 0.2} ${h / 2 - 6} L ${-w * 0.1} ${h / 2 + 40} L ${w * 0.05} ${h / 2 - 4}`} {...inked(color, 4)} />
    </g>
  );
};

/** Free edge of the stairwell door (set space) for swing t: 0 = shut, 1 = the set's open position. */
export const doorEdge = (t: number) => {
  const d = STAIR.door;
  const phi = t * Math.PI;
  const c = Math.cos(phi);
  const x = c >= 0 ? d.x + d.w - d.w * c : d.x + d.w - 150 * c;
  const grow = 40 * (1 - c) / 2;
  return { x, top: d.y - grow, bottom: d.y + d.h + grow };
};

/** The service stairwell with the door part-way open (swing 0..1; handle=false: the hole where it was). */
export const StairWithDoor: React.FC<{ swing: number; handle?: boolean }> = ({ swing, handle = false }) => {
  const d = STAIR.door;
  if (swing <= 0.001) return <ServiceStair door="shut" handle={handle} />;
  if (swing >= 0.999 && swing <= 1.001) return <ServiceStair door="open" />;
  const e = doorEdge(swing);
  const hx = d.x + d.w;
  return (
    <g>
      <ServiceStair door="shut" handle={handle} />
      {/* the gallery behind the door, revealed as it swings (the open set, clipped to the doorway) */}
      <clipPath id="doorway"><rect x={d.x} y={d.y} width={d.w} height={d.h} /></clipPath>
      <g clipPath="url(#doorway)"><ServiceStair door="open" /></g>
      <path d={`M ${hx} ${d.y} L ${e.x} ${e.top} L ${e.x} ${e.bottom} L ${hx} ${d.y + d.h} Z`} fill="#8A6A48" {...L} />
      <path d={`M ${hx} ${d.y} L ${e.x} ${e.top} L ${e.x} ${e.bottom} L ${hx} ${d.y + d.h} Z`} fill="#F1E6D2" opacity={0.16} />
      <path d={`M ${e.x} ${e.top + 6} L ${e.x} ${e.bottom - 6}`} stroke="#5E4630" strokeWidth={8} />
    </g>
  );
};
