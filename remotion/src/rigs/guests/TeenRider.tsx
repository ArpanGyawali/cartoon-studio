// TeenRider: a generic young roper on horseback, BACK-LIT (golden hour behind her), so the figure is a
// warm dark silhouette with a lamp-coloured rim and NO face detail. Cowboy hat, ponytail, jeans,
// boots. Deliberately not a likeness of anyone; never voiced, never named.
// SVG-native, drawn in the Horse's `rider` slot: origin = the saddle seat, faces right.
// 6 parts: far leg, torso, head + ponytail, hat, near leg, arms (+ lasso).
import React from "react";
import { colors, palette } from "../../theme";
import { inked } from "../RigFrame";
import { RopePath } from "./Sheep";

export type TeenRiderProps = {
  /** "reins" = both hands forward; "swing" = lasso loop spinning overhead; "throw" = arm out, rope flying to `ropeTo`. */
  arm?: "reins" | "swing" | "throw" | "wave";
  /** Frame for the lasso spin. */
  t?: number;
  /** Where the thrown rope's loop is (saddle space). */
  ropeTo?: { x: number; y: number };
  /** 0..1 the loop is open and flying (1 = landed: tight line). */
  ropeTight?: number;
  /** Body lean, degrees (+ = forward). */
  lean?: number;
  /** Rider bounces up off the seat by this much (mounting / galloping). */
  lift?: number;
};

const SIL = "#3A2E3A";
const SIL2 = "#2C2430";
const RIM = colors.lamp;

export const TeenRider: React.FC<TeenRiderProps> = ({ arm = "reins", t = 0, ropeTo, ropeTight = 0, lean = 8, lift = 0 }) => {
  const sh = { x: 6, y: -150 };
  const hand =
    arm === "reins"
      ? { x: 96, y: -70 }
      : arm === "swing"
        ? { x: 30 + Math.cos(t / 2) * 20, y: -300 + Math.sin(t / 2) * 8 }
        : arm === "wave"
          ? { x: 70, y: -300 + Math.sin(t / 3) * 10 }
          : { x: 150, y: -190 };
  const loop = { x: hand.x + Math.cos(t / 2) * 50, y: hand.y - 40 };
  return (
    <g transform={`translate(0 ${-lift}) rotate(${lean})`}>
      {/* far arm on the reins */}
      <path d={`M ${sh.x - 8} ${sh.y + 14} L 70 -90 L 104 -84`} fill="none" stroke={palette.ink} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${sh.x - 8} ${sh.y + 14} L 70 -90 L 104 -84`} fill="none" stroke={SIL2} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      {/* torso */}
      <path d="M -36 6 C -42 -60 -36 -130 -20 -160 L 34 -160 C 46 -120 44 -50 34 6 Z" {...inked(SIL, 6)} />
      <path d="M -30 -10 C -36 -70 -30 -130 -16 -156" fill="none" stroke={RIM} strokeWidth={6} strokeLinecap="round" />
      {/* head (no face), ponytail bouncing */}
      <path d={`M -34 -206 C -60 ${-196 + Math.sin(t / 3) * 8} -70 ${-170 + Math.sin(t / 3) * 10} -62 ${-150 + Math.sin(t / 3) * 10}`} fill="none" stroke={palette.ink} strokeWidth={26} strokeLinecap="round" />
      <path d={`M -34 -206 C -60 ${-196 + Math.sin(t / 3) * 8} -70 ${-170 + Math.sin(t / 3) * 10} -62 ${-150 + Math.sin(t / 3) * 10}`} fill="none" stroke="#5A3A26" strokeWidth={17} strokeLinecap="round" />
      <ellipse cx={6} cy={-206} rx={38} ry={42} {...inked(SIL, 6)} />
      <path d="M -26 -226 C -34 -206 -32 -184 -22 -172" fill="none" stroke={RIM} strokeWidth={6} strokeLinecap="round" />
      {/* cowboy hat */}
      <path d="M -66 -232 C -40 -222 50 -222 82 -236 C 70 -214 -46 -208 -66 -232 Z" {...inked("#8A5A36", 5)} />
      <path d="M -30 -230 C -34 -270 -20 -284 6 -276 C 30 -284 46 -270 40 -230 Z" {...inked("#8A5A36", 5)} />
      <path d="M -30 -240 L 40 -240" stroke={colors.stamp} strokeWidth={8} />
      <path d="M -62 -230 C -40 -222 0 -220 30 -222" fill="none" stroke={RIM} strokeWidth={4} strokeLinecap="round" />
      {/* near leg: jeans, boot in the stirrup */}
      <path d="M 0 -6 L 40 40 L 22 130" fill="none" stroke={palette.ink} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 -6 L 40 40 L 22 130" fill="none" stroke="#2F4A6A" strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 4 124 L 56 124 C 60 140 52 150 40 150 L 2 150 Z" {...inked("#5A3A26", 5)} />
      {/* near arm */}
      <path d={`M ${sh.x + 10} ${sh.y + 10} Q ${(sh.x + hand.x) / 2 + 10} ${(sh.y + hand.y) / 2 + 20} ${hand.x} ${hand.y}`} fill="none" stroke={palette.ink} strokeWidth={30} strokeLinecap="round" />
      <path d={`M ${sh.x + 10} ${sh.y + 10} Q ${(sh.x + hand.x) / 2 + 10} ${(sh.y + hand.y) / 2 + 20} ${hand.x} ${hand.y}`} fill="none" stroke={SIL} strokeWidth={22} strokeLinecap="round" />
      <circle cx={hand.x} cy={hand.y} r={14} {...inked("#5A3A26", 4)} />
      {arm === "swing" ? (
        <g>
          <RopePath d={`M ${hand.x} ${hand.y} L ${loop.x} ${loop.y}`} w={6} />
          <g transform={`translate(${loop.x} ${loop.y - 10})`}>
            <ellipse cx={0} cy={0} rx={110 + Math.sin(t / 2) * 10} ry={30} fill="none" stroke={palette.ink} strokeWidth={13} />
            <ellipse cx={0} cy={0} rx={110 + Math.sin(t / 2) * 10} ry={30} fill="none" stroke="#D9B26A" strokeWidth={7} />
          </g>
          {/* spin lines */}
          <path d={`M ${loop.x - 140} ${loop.y - 60} q 30 -16 60 -14 M ${loop.x + 80} ${loop.y - 66} q 30 4 54 20`} fill="none" stroke={colors.paper} strokeWidth={6} strokeLinecap="round" />
        </g>
      ) : null}
      {arm === "throw" && ropeTo ? (
        <g>
          <RopePath d={`M ${hand.x} ${hand.y} Q ${(hand.x + ropeTo.x) / 2} ${Math.min(hand.y, ropeTo.y) - 140 * (1 - ropeTight)} ${ropeTo.x} ${ropeTo.y}`} w={6} />
          {ropeTight < 1 ? (
            <g transform={`translate(${ropeTo.x} ${ropeTo.y})`}>
              <ellipse cx={0} cy={0} rx={70 * (1 - ropeTight * 0.6)} ry={26} fill="none" stroke={palette.ink} strokeWidth={13} />
              <ellipse cx={0} cy={0} rx={70 * (1 - ropeTight * 0.6)} ry={26} fill="none" stroke="#D9B26A" strokeWidth={7} />
            </g>
          ) : null}
        </g>
      ) : null}
    </g>
  );
};
