// Horse: a generic chestnut riding horse (side view, faces right) with saddle, halter and an optional
// swinging nameplate on the halter (`nameplate`, e.g. "CAT"; the text is counter-flipped so it reads
// with facing={-1}). Slots: `rider` and `passenger` are drawn in saddle space (origin = the seat,
// x forward). SVG-native (inside a <Layer>), ground point at (x, y).
// 7 parts: far legs, tail, body + saddle, near legs, neck + mane, head (+ halter, nameplate), slots.
import React from "react";
import { colors, fonts, palette } from "../../theme";
import { inked } from "../RigFrame";
import { AnimalLeg, gaitOffsets } from "./Sheep";

export type HorseProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: "stand" | "walk" | "run";
  t?: number;
  /** 0..1: the head turns toward the camera and lifts (the nameplate swings into view). */
  headTurn?: number;
  /** Text on the halter plate (omit for none). */
  nameplate?: string;
  /** Frames since the plate started swinging (drives a decaying swing). */
  plateSwing?: number;
  eye?: "open" | "half" | "wide" | "closed";
  rider?: React.ReactNode;
  passenger?: React.ReactNode;
  coat?: string;
  /** Extra body pitch, degrees (+ = rear up). */
  pitch?: number;
};

/** Saddle seat in rig units (ground = 0). */
export const HORSE_SEAT = { x: -10, y: -350 };

export const Horse: React.FC<HorseProps> = ({ x, y, scale = 1, facing = 1, pose = "stand", t = 0, headTurn = 0, nameplate, plateSwing = 99, eye = "open", rider, passenger, coat = "#A0552E", pitch = 0 }) => {
  const G = gaitOffsets(pose, t, 1.6);
  const bob = pose === "run" ? -Math.abs(Math.sin(t / 2.4)) * 22 : pose === "walk" ? -Math.abs(Math.sin(t / 5)) * 5 : 0;
  const dark = "#6E3A1E";
  const mane = "#3A2418";
  const legC = coat;
  const bodyY = -270;
  const hipY = bodyY + 40;
  const leg = (li: number, hipX: number, knee: number, near: boolean) => (
    <g key={li}>
      <AnimalLeg hip={[hipX, hipY]} foot={[hipX + G[li][0], -G[li][1]]} knee={knee} color={near ? legC : dark} w={30} hoof="#2E2420" />
      {near ? <path d={`M ${hipX + G[li][0] * 0.85 - 14} ${-G[li][1] - 40} L ${hipX + G[li][0] * 0.85 + 16} ${-G[li][1] - 40}`} stroke={colors.paper} strokeWidth={14} strokeLinecap="round" /> : null}
    </g>
  );
  // head: profile at turn 0; at 1 lifted and rotated toward camera (squashed width, plate front)
  const hx = 230 - headTurn * 18;
  const hy = -440 - headTurn * 26;
  const hRot = 30 - headTurn * 34;
  const swing = Math.sin(plateSwing * 0.55) * 34 * Math.exp(-plateSwing / 18);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      <g transform={`translate(0 ${bob}) rotate(${-pitch} -150 ${bodyY})`}>
        {leg(1, 140, 10, false)}
        {leg(3, -130, -14, false)}
        {/* tail */}
        <path d={`M -186 ${bodyY - 40} C -240 ${bodyY - 10 + Math.sin(t / 4) * 10} -236 ${bodyY + 80} -214 ${bodyY + 140}`} fill="none" stroke={palette.ink} strokeWidth={44} strokeLinecap="round" />
        <path d={`M -186 ${bodyY - 40} C -240 ${bodyY - 10 + Math.sin(t / 4) * 10} -236 ${bodyY + 80} -214 ${bodyY + 140}`} fill="none" stroke={mane} strokeWidth={34} strokeLinecap="round" />
        {/* body */}
        <path d={`M -196 ${bodyY - 20} C -200 ${bodyY - 80} -140 ${bodyY - 92} -60 ${bodyY - 82} C 10 ${bodyY - 74} 80 ${bodyY - 96} 150 ${bodyY - 80} C 206 ${bodyY - 66} 214 ${bodyY + 10} 190 ${bodyY + 50} C 160 ${bodyY + 84} 60 ${bodyY + 80} 0 ${bodyY + 78} C -80 ${bodyY + 80} -190 ${bodyY + 80} -196 ${bodyY - 20} Z`} {...inked(coat, 7)} />
        <path d={`M -150 ${bodyY - 70} C -60 ${bodyY - 62} 60 ${bodyY - 84} 150 ${bodyY - 70}`} fill="none" stroke="#B9683A" strokeWidth={14} strokeLinecap="round" />
        {/* saddle blanket + saddle */}
        <path d={`M -80 ${bodyY - 82} L 60 ${bodyY - 86} L 70 ${bodyY + 6} L -90 ${bodyY + 10} Z`} {...inked("#2F6E8C", 5)} />
        <path d={`M -64 ${bodyY - 84} C -60 ${bodyY - 112} -20 ${bodyY - 96} 0 ${bodyY - 94} C 20 ${bodyY - 96} 34 ${bodyY - 130} 50 ${bodyY - 120} L 54 ${bodyY - 60} L -62 ${bodyY - 56} Z`} {...inked("#6B3A22", 5)} />
        <path d={`M -4 ${bodyY - 58} L -4 ${bodyY + 70}`} stroke={palette.ink} strokeWidth={6} />
        <rect x={-20} y={bodyY + 66} width={32} height={16} rx={4} {...inked("#B9BEC6", 4)} />
        {/* passenger sits behind the seat, rider on it */}
        <g transform={`translate(${HORSE_SEAT.x} ${HORSE_SEAT.y - bodyY + bodyY})`}>{passenger}</g>
        {leg(0, 160, 10, true)}
        {leg(2, -110, -14, true)}
        {/* neck + mane */}
        <path d={`M 120 ${bodyY - 76} C 150 ${hy + 60} ${hx - 60} ${hy + 20} ${hx - 34} ${hy - 30} L ${hx + 20} ${hy + 30} C ${hx} ${hy + 80} 210 ${bodyY - 10} 196 ${bodyY + 30} Z`} {...inked(coat, 6)} />
        <path d={`M 118 ${bodyY - 80} C 140 ${hy + 50} ${hx - 70} ${hy + 6} ${hx - 44} ${hy - 34}`} fill="none" stroke={palette.ink} strokeWidth={34} strokeLinecap="round" />
        <path d={`M 118 ${bodyY - 80} C 140 ${hy + 50} ${hx - 70} ${hy + 6} ${hx - 44} ${hy - 34}`} fill="none" stroke={mane} strokeWidth={24} strokeLinecap="round" />
        <g transform={`translate(${hx} ${hy}) rotate(${hRot}) scale(${1 - headTurn * 0.25} 1)`}>
          {/* ears */}
          <path d="M -30 -40 L -24 -86 L -6 -46 Z" {...inked(coat, 4.5)} />
          <path d="M -6 -44 L 6 -88 L 16 -44 Z" {...inked(coat, 4.5)} />
          {/* head: long face */}
          <path d="M -40 -44 C -10 -64 30 -50 60 -10 C 86 26 112 70 104 96 C 96 120 60 124 40 104 C 10 70 -30 30 -46 -6 C -54 -24 -52 -36 -40 -44 Z" {...inked(coat, 6)} />
          {/* white blaze */}
          <path d="M 2 -40 C 24 -22 54 30 70 70 C 50 40 20 0 -6 -30 Z" fill={colors.paper} />
          <ellipse cx={90} cy={92} rx={8} ry={6} fill={palette.ink} />
          {/* forelock */}
          <path d="M -34 -46 C -20 -60 0 -56 10 -38 C -6 -40 -20 -34 -34 -26 Z" fill={mane} stroke={palette.ink} strokeWidth={3.5} />
          {/* eye */}
          {eye === "closed" ? (
            <path d="M 0 -6 Q 12 4 24 -6" fill="none" stroke={palette.ink} strokeWidth={5} strokeLinecap="round" />
          ) : (
            <g>
              <ellipse cx={12} cy={-6} rx={eye === "wide" ? 16 : 13} ry={eye === "wide" ? 16 : 13} fill={colors.paper} stroke={palette.ink} strokeWidth={4} />
              <circle cx={16 - headTurn * 8} cy={-4} r={7} fill={palette.ink} />
              {eye === "half" ? <path d="M -4 -22 L 30 -22 L 30 -6 Q 12 -2 -4 -6 Z" fill={coat} stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" /> : null}
            </g>
          )}
          {/* halter */}
          <path d="M -26 -30 L 50 92 M 30 40 L 96 60" fill="none" stroke={palette.ink} strokeWidth={13} strokeLinecap="round" />
          <path d="M -26 -30 L 50 92 M 30 40 L 96 60" fill="none" stroke={colors.stamp} strokeWidth={7} strokeLinecap="round" />
          {nameplate ? (
            <g transform={`translate(44 70) rotate(${swing - hRot * 0.6})`}>
              <path d="M 0 0 L 0 26" stroke={palette.ink} strokeWidth={5} />
              <g transform={`translate(0 70) scale(${facing * 1.5} 1.5)`}>
                <rect x={-58} y={-34} width={116} height={64} rx={12} {...inked(colors.lamp, 5)} />
                <rect x={-50} y={-26} width={100} height={48} rx={8} fill="none" stroke={palette.lampDeep} strokeWidth={3} />
                <text x={0} y={14} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={44} fill={palette.ink}>
                  {nameplate}
                </text>
              </g>
            </g>
          ) : null}
        </g>
        <g transform={`translate(${HORSE_SEAT.x} ${HORSE_SEAT.y})`}>{rider}</g>
      </g>
    </g>
  );
};
