// Drone: a small generic quadcopter (3/4 side view), SVG-native. Rotors blur on `t`; a red tally light
// blinks; `tilt` banks it into a chase; `crashed` lays it in the grass with one rotor bent and a
// little smoke-free "bonk" look (nothing broken or dangerous). Origin = body centre.
import React from "react";
import { colors, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

export const Drone: React.FC<{ x: number; y: number; scale?: number; t?: number; tilt?: number; crashed?: boolean; eye?: boolean }> = ({ x, y, scale = 1, t = 0, tilt = 0, crashed = false, eye = true }) => {
  const arms = [-1, 1];
  const blink = Math.floor(t / 6) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${crashed ? 160 : tilt}) scale(${scale})`}>
      {arms.map((s) => (
        <g key={s}>
          <path d={`M 0 0 L ${s * 110} -20`} stroke={palette.ink} strokeWidth={16} strokeLinecap="round" />
          <path d={`M 0 0 L ${s * 110} -20`} stroke="#5A6068" strokeWidth={9} strokeLinecap="round" />
          <rect x={s * 110 - 10} y={-38} width={20} height={20} rx={4} {...inked("#3A3F47", 4)} />
          {crashed && s === 1 ? (
            <path d="M 100 -40 L 150 -70" stroke={palette.ink} strokeWidth={6} strokeLinecap="round" />
          ) : (
            <ellipse cx={s * 110} cy={-42} rx={crashed ? 50 : 62 + Math.sin(t * 2.3 + s) * 6} ry={crashed ? 6 : 9} fill={crashed ? "#8A9098" : "#C9D4DA"} opacity={crashed ? 1 : 0.75} stroke={palette.ink} strokeWidth={crashed ? 3 : 2} />
          )}
        </g>
      ))}
      <path d="M -56 -22 C -50 -46 50 -46 56 -22 L 46 14 C 30 26 -30 26 -46 14 Z" {...inked("#E9EDF0", 6)} />
      <rect x={-20} y={14} width={40} height={24} rx={8} {...inked("#3A3F47", 4)} />
      <circle cx={0} cy={26} r={8} fill={eye ? "#3C7DD9" : "#555"} stroke={palette.ink} strokeWidth={3} />
      <circle cx={34} cy={-20} r={6} fill={blink && !crashed ? colors.stamp : "#7A3A30"} stroke={palette.ink} strokeWidth={2} />
    </g>
  );
};
