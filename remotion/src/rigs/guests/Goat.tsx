// Goat: a generic white/grey goat for story worlds (the "it's a goat!" mix-up, the lure goat).
// Goat reading against the Sheep rig: upright tail, chin beard, small backswept horns, upright ears,
// rectangular pupils, bony straight back. SVG-native (inside a <Layer>), ground point at (x, y),
// faces right. 6 parts: far legs, body + tail, near legs, neck, head (beard, horns, ears, eye), extras.
import React from "react";
import { colors, palette } from "../../theme";
import { inked } from "../RigFrame";
import { AnimalLeg, gaitOffsets } from "./Sheep";

export type GoatProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: "stand" | "walk";
  t?: number;
  /** 0..1 head down (grazing / chewing a banner). */
  headDown?: number;
  eye?: "open" | "half" | "wide";
  /** 0..1 jaw chewing. */
  chew?: number;
  coat?: string;
};

export const Goat: React.FC<GoatProps> = ({ x, y, scale = 1, facing = 1, pose = "stand", t = 0, headDown = 0, eye = "half", chew = 0, coat = "#E9E4DA" }) => {
  const G = gaitOffsets(pose, t);
  const legC = "#CFC7B8";
  const bodyY = -170;
  const hipY = bodyY + 34;
  const hx = 156;
  const hy = -262 + headDown * 140;
  const leg = (li: number, hipX: number, knee: number) => <AnimalLeg key={li} hip={[hipX, hipY]} foot={[hipX + G[li][0], -G[li][1]]} knee={knee} color={legC} w={18} hoof="#5A5048" />;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      {leg(1, 70, 8)}
      {leg(3, -96, -8)}
      {/* upright tail */}
      <path d={`M -118 ${bodyY - 34} Q -136 ${bodyY - 70} -124 ${bodyY - 86}`} fill="none" stroke={palette.ink} strokeWidth={22} strokeLinecap="round" />
      <path d={`M -118 ${bodyY - 34} Q -136 ${bodyY - 70} -124 ${bodyY - 86}`} fill="none" stroke={coat} strokeWidth={13} strokeLinecap="round" />
      {/* body: boxy, straight back */}
      <path d={`M -126 ${bodyY - 10} C -128 ${bodyY - 52} -100 ${bodyY - 58} -40 ${bodyY - 56} L 90 ${bodyY - 60} C 128 ${bodyY - 58} 136 ${bodyY - 20} 126 ${bodyY + 20} C 116 ${bodyY + 54} 60 ${bodyY + 52} 0 ${bodyY + 50} C -60 ${bodyY + 52} -122 ${bodyY + 46} -126 ${bodyY - 10} Z`} {...inked(coat, 6)} />
      <path d={`M -60 ${bodyY + 30} C -20 ${bodyY + 40} 40 ${bodyY + 40} 80 ${bodyY + 28}`} fill="none" stroke="#CFC7B8" strokeWidth={6} strokeLinecap="round" />
      {leg(0, 92, 8)}
      {leg(2, -76, -8)}
      {/* neck */}
      <path d={`M 80 ${bodyY - 54} C 96 ${hy + 40} ${hx - 40} ${hy + 10} ${hx - 20} ${hy - 16} L ${hx + 10} ${hy + 20} C ${hx - 10} ${hy + 50} 130 ${bodyY - 20} 124 ${bodyY + 10} Z`} {...inked(coat, 5)} />
      <g transform={`translate(${hx} ${hy}) rotate(${headDown * 35})`}>
        {/* horns, swept back */}
        <path d="M -6 -40 C -20 -78 -50 -88 -66 -78 C -46 -70 -30 -56 -20 -36 Z" {...inked("#A99A84", 4)} />
        {/* upright ear */}
        <path d="M -16 -30 C -46 -58 -70 -60 -78 -50 C -62 -34 -40 -24 -18 -20 Z" {...inked(coat, 4.5)} />
        {/* head: long, straight nose */}
        <path d="M -24 -40 C 0 -58 40 -50 70 -26 C 92 -8 100 14 92 26 C 82 38 56 34 30 26 C 0 18 -28 4 -32 -14 C -34 -26 -30 -34 -24 -40 Z" {...inked(coat, 5)} />
        <ellipse cx={86} cy={10} rx={5} ry={4} fill={palette.ink} />
        <path d={`M 66 ${28 + chew * 6} Q 78 ${34 + chew * 8} 90 ${26 + chew * 4}`} fill="none" stroke="#8E8473" strokeWidth={4} strokeLinecap="round" />
        {/* chin beard */}
        <path d={`M 44 ${30 + chew * 4} C 46 ${60 + chew * 4} 54 ${78 + chew * 4} 62 ${84 + chew * 4} C 66 ${64 + chew * 4} 66 ${44 + chew * 4} 64 ${32 + chew * 4} Z`} {...inked("#D8CFBF", 4)} />
        {/* eye: rectangular pupil */}
        <ellipse cx={22} cy={-18} rx={17} ry={14} fill={colors.lamp} stroke={palette.ink} strokeWidth={4.5} />
        <rect x={13} y={-21} width={eye === "wide" ? 14 : 18} height={6} rx={2} fill={palette.ink} />
        {eye === "half" ? <path d="M 2 -32 L 42 -32 L 42 -18 Q 22 -14 2 -18 Z" fill={coat} stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" /> : null}
      </g>
    </g>
  );
};
