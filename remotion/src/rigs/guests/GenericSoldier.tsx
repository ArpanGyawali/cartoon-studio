// GenericSoldier: a simple, non-identifiable 1930s Australian soldier (slouch hat, khaki tunic,
// puttees). NOT a depiction of any real person (Major Meredith is never shown). Two dot eyes only.
// Poses: stand, salute, aim (rifle), shrug. Facing right.
import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { palette } from "../../theme";
import { add, ik2, pt, type Pt } from "../../lib/geometry";
import { blink, keyedBlend, lerp, type Key } from "../../lib/springs";
import { InkStroke, inked, RigFrame, type RigPlacement } from "../RigFrame";

export type SoldierPose = "stand" | "salute" | "aim" | "shrug";

const C = {
  khaki: "#9A8A5E",
  khakiDark: "#7C6E48",
  hat: "#7C6B4A",
  hatBand: "#4F4430",
  boots: "#3B2A1E",
  rifleWood: "#8A6A44",
  metal: "#3B3B3B",
};
const SKINS = ["#E8B48E", "#D9A07A", "#C68A62", "#EBC3A0"];

const FRONT_SH = pt(-18, -300);
const BACK_SH = pt(22, -302);
const UP = 72;
const LO = 70;

type P = { front: Pt; back: Pt; fb: 1 | -1; bb: 1 | -1; lean: number; tilt: number; rifle: number };
const POSES: Record<SoldierPose, P> = {
  stand: { front: pt(-4, 136), back: pt(8, 136), fb: 1, bb: -1, lean: 0, tilt: 0, rifle: 0 },
  salute: { front: pt(66, -86), back: pt(6, 136), fb: 1, bb: -1, lean: -2, tilt: -4, rifle: 0 },
  aim: { front: pt(126, -18), back: pt(26, -12), fb: 1, bb: 1, lean: 7, tilt: 6, rifle: 1 },
  shrug: { front: pt(-96, 12), back: pt(96, 10), fb: -1, bb: 1, lean: -2, tilt: 10, rifle: 0 },
};

export const SOLDIER_HEIGHT = 440;
const BOUNDS: [number, number, number, number] = [-200, -470, 460, 490];

const Arm: React.FC<{ sh: Pt; hand: Pt; bend: 1 | -1; skin: string }> = ({ sh, hand, bend, skin }) => {
  const { elbow, hand: h } = ik2(sh, add(sh, hand), UP, LO, bend);
  return (
    <g>
      <InkStroke d={`M ${sh.x} ${sh.y} L ${elbow.x} ${elbow.y} L ${h.x} ${h.y}`} width={24} color={C.khaki} />
      <circle cx={h.x} cy={h.y} r={13} {...inked(skin, 3.5)} />
    </g>
  );
};

export type GenericSoldierProps = RigPlacement & {
  pose?: SoldierPose;
  poseKeys?: Key<SoldierPose>[];
  /** Picks a skin tone and blink timing. */
  seed?: string | number;
};

export const GenericSoldier: React.FC<GenericSoldierProps> = ({ pose = "stand", poseKeys, seed = "soldier", ...placement }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = SKINS[Math.floor(random(`${seed}-skin`) * SKINS.length)];
  const b = poseKeys && poseKeys.length ? keyedBlend(frame, fps, poseKeys) : { from: pose, to: pose, t: 1 };
  const A = POSES[b.from];
  const B = POSES[b.to];
  const t = b.t;
  const L = (k: "lean" | "tilt" | "rifle") => lerp(A[k], B[k], t);
  const lp = (a: Pt, c: Pt) => pt(lerp(a.x, c.x, t), lerp(a.y, c.y, t));
  const front = lp(A.front, B.front);
  const back = lp(A.back, B.back);
  const fb = t < 0.5 ? A.fb : B.fb;
  const bb = t < 0.5 ? A.bb : B.bb;
  const rifle = L("rifle");
  const shut = blink(frame, fps, `${seed}-blink`) > 0.5;
  const breath = Math.sin((frame / fps) * Math.PI * 2 * 0.3) * 1.5;

  return (
    <RigFrame {...placement} bounds={BOUNDS} name="GenericSoldier">
      <g>
        <g transform={`rotate(${L("lean")} 0 -170)`}>
          <Arm sh={BACK_SH} hand={back} bend={bb} skin={skin} />
        </g>
        {/* legs: trousers, puttees, boots */}
        <rect x={-34} y={-176} width={30} height={150} rx={10} {...inked(C.khakiDark)} />
        <rect x={4} y={-176} width={30} height={150} rx={10} {...inked(C.khaki)} />
        <rect x={-34} y={-86} width={30} height={60} rx={6} {...inked(C.khakiDark)} />
        <rect x={4} y={-86} width={30} height={60} rx={6} {...inked("#8C7D54")} />
        <path d="M -36 -26 L 2 -26 L 6 -4 L -38 -4 Z" {...inked(C.boots)} />
        <path d="M 2 -26 L 40 -26 L 50 -4 L 0 -4 Z" {...inked(C.boots)} />
        <g transform={`rotate(${L("lean")} 0 -170) translate(0 ${breath})`}>
          {/* tunic */}
          <path d="M -46 -308 C -54 -260 -52 -210 -46 -168 L 50 -168 C 56 -210 56 -262 46 -308 C 20 -322 -20 -322 -46 -308 Z" {...inked(C.khaki)} />
          <rect x={-48} y={-196} width={100} height={14} {...inked(C.hatBand, 3)} />
          <rect x={-24} y={-282} width={18} height={14} rx={3} {...inked(C.khakiDark, 3)} />
          <rect x={14} y={-282} width={18} height={14} rx={3} {...inked(C.khakiDark, 3)} />
          {/* head: plain, two dot eyes, nothing identifying */}
          <g transform={`rotate(${L("tilt")} 4 -326)`}>
            <ellipse cx={6} cy={-356} rx={30} ry={34} {...inked(skin)} />
            {shut ? (
              <g stroke={palette.ink} strokeWidth={3.5} strokeLinecap="round">
                <path d="M 14 -358 L 22 -358" />
                <path d="M 26 -358 L 32 -358" />
              </g>
            ) : (
              <g fill={palette.ink}>
                <circle cx={18} cy={-358} r={3.6} />
                <circle cx={30} cy={-358} r={3.2} />
              </g>
            )}
            {/* slouch hat: crown, band (puggaree), wide brim, left side pinned up */}
            <path d="M -26 -380 C -28 -414 -4 -424 10 -424 C 26 -424 44 -412 40 -380 Z" {...inked(C.hat)} />
            <rect x={-27} y={-392} width={68} height={12} {...inked(C.hatBand, 3)} />
            <ellipse cx={14} cy={-378} rx={62} ry={9} {...inked(C.hat)} />
            <path d="M -48 -380 C -54 -404 -50 -424 -40 -434 C -30 -420 -26 -398 -26 -380 Z" {...inked(C.hat)} />
            <circle cx={-40} cy={-406} r={5} {...inked("#D9C38A", 2.5)} />
          </g>
          {/* rifle (aim) */}
          {rifle > 0.5 ? (
            <g>
              <path d="M 0 -306 L 52 -312 L 210 -326" stroke={palette.ink} strokeWidth={14} strokeLinecap="round" />
              <path d="M 0 -306 L 52 -312 L 150 -320" stroke={C.rifleWood} strokeWidth={8} strokeLinecap="round" />
              <path d="M 150 -320 L 210 -326" stroke={C.metal} strokeWidth={6} strokeLinecap="round" />
            </g>
          ) : null}
        </g>
        <g transform={`rotate(${L("lean")} 0 -170) translate(0 ${breath})`}>
          <Arm sh={FRONT_SH} hand={front} bend={fb} skin={skin} />
        </g>
      </g>
    </RigFrame>
  );
};
