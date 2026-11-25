// The FlorenceHotel front's wall stops at x 1550 but its street window runs to 1640: extend the wall round the window
// (set space, drawn over the set; colours are the set's under its veil).
import React from "react";
import { Cam } from "../../../../sets/f01/common";

const E = 1720;
export const WallPatch: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => (
  <Cam cx={cx} cy={cy} zoom={z}>
    <g fill="#E4C899">
      <rect x={1551} y={41.5} width={E - 1551} height={357} />
      <rect x={1641.5} y={398} width={E - 1641.5} height={368} />
      <rect x={1661.5} y={765} width={E - 1661.5} height={32} />
      <rect x={1546} y={797.5} width={E - 1546} height={81} />
      <rect x={1546} y={132} width={6} height={266} />
    </g>
    <path d={`M 1546 40 L ${E} 40 L ${E} 880`} fill="none" stroke="#81705F" strokeWidth={3} />
  </Cam>
);
