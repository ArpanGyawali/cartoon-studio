// Official: a generic 1930s government man in a dark suit (Case #001 v2: the Defence Minister and
// the official answering in Parliament). Deliberately NOT a caricature of anyone: round head, grey
// side hair, plain dot-ish eyes, clean-shaven, no signature features of a real person. Never voiced.
// 6 parts: back arm, legs, suit body (shirt, tie, lapels), head, front arm, hand prop (rubber stamp).
// Poses: stand, stamp (arm raised high with the APPROVED stamp), lectern (hands on the lectern).
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { colors, palette } from "../../theme";
import { add, ik2, pt, type Pt } from "../../lib/geometry";
import { blink, keyedBlend, lerp, type Key } from "../../lib/springs";
import { InkStroke, inked, RigFrame, type RigPlacement } from "../RigFrame";

export type OfficialPose = "stand" | "stamp" | "lectern";
export type OfficialMouth = "flat" | "smile" | "no" | "smug";

const C = {
  suit: "#3E4552",
  suitDark: "#2C313B",
  skin: "#EBC3A0",
  skinShade: "#D9A882",
  hair: "#B9B4AC",
  tie: "#7C2E22",
  shoes: "#1B1B1E",
};

const FRONT_SH = pt(-40, -440);
const BACK_SH = pt(64, -444);

const POSES: Record<OfficialPose, { front: Pt; back: Pt; fb: 1 | -1; bb: 1 | -1; lean: number; tilt: number }> = {
  stand: { front: pt(-10, 160), back: pt(10, 160), fb: 1, bb: -1, lean: 0, tilt: 0 },
  // leaning over the desk, bringing the stamp down on the paper in front of him
  stamp: { front: pt(60, 150), back: pt(176, 30), fb: 1, bb: 1, lean: 10, tilt: 8 },
  // both hands forward on the lectern top, chin up
  lectern: { front: pt(150, 70), back: pt(110, 74), fb: 1, bb: 1, lean: 4, tilt: -8 },
};

const BOUNDS: [number, number, number, number] = [-240, -760, 560, 780];
export const OFFICIAL_HEIGHT = 680;

export type OfficialProps = RigPlacement & {
  pose?: OfficialPose;
  /** Keyed pose timeline (frames relative to the enclosing Sequence), with anticipation. */
  poseKeys?: Key<OfficialPose>[];
  mouth?: OfficialMouth;
  /** Eyelid 0..1 (0.5 = bored half-lidded). */
  lid?: number;
  lookAt?: Pt;
  seed?: string;
};

const Arm: React.FC<{ sh: Pt; hand: Pt; bend: 1 | -1; stamp?: boolean }> = ({ sh, hand, bend, stamp }) => {
  const { elbow, hand: h } = ik2(sh, add(sh, hand), 96, 92, bend);
  return (
    <g>
      <InkStroke d={`M ${sh.x} ${sh.y} L ${elbow.x} ${elbow.y} L ${h.x} ${h.y}`} width={36} color={C.suit} />
      <circle cx={h.x} cy={h.y} r={8} fill={colors.paper} />
      {stamp ? (
        <g transform={`translate(${h.x} ${h.y}) rotate(-8)`}>
          <ellipse cx={0} cy={-30} rx={24} ry={18} {...inked("#7A4A32")} />
          <rect x={-8} y={-20} width={16} height={44} rx={6} {...inked("#5C3524")} />
          <rect x={-40} y={22} width={80} height={22} rx={4} {...inked(palette.stamp)} />
          <rect x={-46} y={42} width={92} height={12} rx={4} {...inked(palette.ink)} />
        </g>
      ) : null}
      <circle cx={h.x} cy={h.y} r={19} {...inked(C.skin)} />
    </g>
  );
};

export const Official: React.FC<OfficialProps> = ({ pose = "stand", poseKeys, mouth = "flat", lid = 0.35, lookAt = { x: 0.5, y: 0 }, seed = "official", ...placement }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kb = poseKeys && poseKeys.length ? keyedBlend(frame, fps, poseKeys) : { from: pose, to: pose, t: 1 };
  const A = POSES[kb.from];
  const Bp = POSES[kb.to];
  const lp = (a: Pt, c: Pt) => pt(lerp(a.x, c.x, kb.t), lerp(a.y, c.y, kb.t));
  const p = { front: lp(A.front, Bp.front), back: lp(A.back, Bp.back), fb: kb.t < 0.5 ? A.fb : Bp.fb, bb: kb.t < 0.5 ? A.bb : Bp.bb, lean: lerp(A.lean, Bp.lean, kb.t), tilt: lerp(A.tilt, Bp.tilt, kb.t) };
  const stampOn = (kb.t < 0.5 ? kb.from : kb.to) === "stamp" || pose === "stamp";
  const shut = blink(frame, fps, `${seed}-blink`) > 0.5;
  const eye = (cx: number, cy: number, rx: number, ry: number) => {
    if (shut) return <path d={`M ${cx - rx} ${cy} Q ${cx} ${cy + 6} ${cx + rx} ${cy}`} fill="none" stroke={palette.ink} strokeWidth={5} strokeLinecap="round" />;
    const cut = cy - ry + 2 * ry * lid;
    return (
      <g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={colors.paper} stroke={palette.ink} strokeWidth={4} />
        <circle cx={cx + lookAt.x * rx * 0.4} cy={cy + lookAt.y * ry * 0.3 + lid * 4} r={7} fill={palette.ink} />
        {lid > 0.05 ? <path d={`M ${cx - rx} ${cut} L ${cx + rx} ${cut} L ${cx + rx} ${cy - ry - 2} L ${cx - rx} ${cy - ry - 2} Z`} fill={C.skin} stroke={palette.ink} strokeWidth={4} /> : null}
      </g>
    );
  };
  const line = { fill: "none", stroke: palette.ink, strokeWidth: 5, strokeLinecap: "round" as const };
  return (
    <RigFrame {...placement} bounds={BOUNDS} name="Official">
      <g>
        <g transform={`rotate(${p.lean} 0 -260)`}>
          <Arm sh={BACK_SH} hand={p.back} bend={p.bb} stamp={stampOn} />
        </g>
        <path d="M -50 -270 L -46 -36 L -6 -36 L 0 -260 Z" {...inked(C.suitDark)} />
        <path d="M 6 -260 L 12 -36 L 56 -36 L 62 -270 Z" {...inked(C.suit)} />
        <ellipse cx={-26} cy={-22} rx={34} ry={14} {...inked(C.shoes)} />
        <ellipse cx={42} cy={-22} rx={38} ry={14} {...inked(C.shoes)} />
        <g transform={`rotate(${p.lean} 0 -260)`}>
          {/* suit body, a bit of a paunch */}
          <path d="M -70 -452 C -96 -380 -96 -300 -76 -246 L 98 -246 C 118 -300 116 -390 92 -452 C 50 -470 -30 -470 -70 -452 Z" {...inked(C.suit)} />
          <path d="M -2 -462 L 28 -360 L 58 -462 Z" {...inked(colors.paper, 3.5)} />
          <path d="M 22 -440 L 36 -440 L 40 -372 L 28 -358 L 18 -372 Z" {...inked(C.tie, 3.5)} />
          <path d="M -8 -462 L 26 -352 L -14 -420 Z" {...inked(C.suitDark, 3.5)} />
          <path d="M 64 -462 L 30 -352 L 70 -420 Z" {...inked(C.suitDark, 3.5)} />
          <circle cx={30} cy={-306} r={6} fill={palette.ink} />
          <circle cx={30} cy={-276} r={6} fill={palette.ink} />
          {/* pocket square */}
          <path d="M -50 -400 L -24 -400 L -30 -384 L -44 -384 Z" fill={colors.paper} stroke={palette.ink} strokeWidth={3} />
          {/* head */}
          <g transform={`rotate(${p.tilt} 20 -470)`}>
            <path d="M -50 -560 C -50 -630 -10 -660 30 -660 C 80 -660 108 -628 106 -560 C 104 -510 72 -480 28 -480 C -14 -480 -50 -510 -50 -560 Z" {...inked(C.skin)} />
            {/* double chin */}
            <path d="M 10 -490 Q 40 -478 70 -494" {...line} strokeWidth={4} />
            {/* grey side hair, bald top */}
            <path d="M -50 -580 C -54 -612 -40 -632 -24 -638 C -30 -610 -28 -584 -22 -556 L -46 -540 Z" {...inked(C.hair, 3.5)} />
            <ellipse cx={-48} cy={-560} rx={16} ry={22} {...inked(C.skin)} />
            {eye(48, -580, 13, 15)}
            {eye(90, -582, 11, 14)}
            <path d="M 32 -608 L 62 -610" {...line} strokeWidth={8} stroke={C.hair} />
            <path d="M 80 -610 L 102 -608" {...line} strokeWidth={8} stroke={C.hair} />
            <ellipse cx={104} cy={-548} rx={16} ry={14} {...inked(C.skinShade)} />
            {mouth === "no" ? (
              <ellipse cx={74} cy={-516} rx={10} ry={13} {...inked(palette.mouthIn, 4)} />
            ) : mouth === "smile" ? (
              <path d="M 52 -522 Q 74 -504 98 -524" {...line} />
            ) : mouth === "smug" ? (
              <path d="M 52 -516 Q 80 -510 98 -528" {...line} />
            ) : (
              <path d="M 56 -516 L 94 -518" {...line} />
            )}
          </g>
        </g>
        <g transform={`rotate(${p.lean} 0 -260)`}>
          <Arm sh={FRONT_SH} hand={p.front} bend={p.fb} />
        </g>
      </g>
    </RigFrame>
  );
};
