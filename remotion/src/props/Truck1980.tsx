// A 1980s touring semi-truck, side view, strung with running lights ("lit like a Christmas tree").
// Plain trailer: no logo, no lettering. (x, y) = ground under the rear bumper; it faces right.
import React from "react";
import { colors, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

const BULBS = [colors.lamp, "#F0822B", "#57A64A", colors.paper];

export const SemiTruck: React.FC<{ x: number; y: number; scale?: number; facing?: 1 | -1; color?: string; cab?: string; lights?: boolean; tilt?: number; doorsOpen?: boolean }> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  color = "#D9D2C0",
  cab = "#B5562B",
  lights = true,
  tilt = 0,
  doorsOpen = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
    {/* cab */}
    <path d="M 436 -196 L 520 -196 C 548 -196 566 -160 566 -120 L 566 -52 L 436 -52 Z" {...inked(cab)} />
    <path d="M 492 -176 L 520 -176 C 536 -176 546 -150 546 -124 L 492 -124 Z" {...inked("#BFE3F2", 3.5)} />
    <rect x={428} y={-250} width={16} height={70} rx={5} {...inked("#8C949A", 3.5)} />
    <rect x={556} y={-84} width={22} height={30} rx={5} {...inked("#8C949A", 3.5)} />
    {/* trailer (tilts up at the front when tipping) */}
    <g transform={`rotate(${tilt} 20 -52)`}>
      <rect x={0} y={-250} width={424} height={198} rx={8} {...inked(color)} />
      <path d="M 0 -150 L 424 -150" stroke={palette.ink} strokeWidth={3} opacity={0.35} />
      {doorsOpen ? <rect x={-6} y={-244} width={26} height={186} rx={4} {...inked(palette.ink)} /> : null}
      {lights
        ? Array.from({ length: 9 }).map((_, i) => (
            <g key={i}>
              <circle cx={24 + i * 47} cy={-250} r={11} fill={BULBS[i % 4]} stroke={palette.ink} strokeWidth={3} />
              <circle cx={24 + i * 47} cy={-52} r={9} fill={BULBS[(i + 2) % 4]} stroke={palette.ink} strokeWidth={3} />
            </g>
          ))
        : null}
    </g>
    {lights ? [0, 1, 2].map((i) => <circle key={i} cx={456 + i * 34} cy={-198} r={10} fill={BULBS[i % 4]} stroke={palette.ink} strokeWidth={3} />) : null}
    <rect x={-6} y={-56} width={580} height={14} rx={4} {...inked("#3A3F47", 3.5)} />
    {[46, 112, 390, 508].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-30} r={32} {...inked(palette.ink)} />
        <circle cx={cx} cy={-30} r={13} fill="#8C949A" />
      </g>
    ))}
  </g>
);
