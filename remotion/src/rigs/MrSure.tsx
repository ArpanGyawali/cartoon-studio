// Mr. Sure, the night clerk. Flat SVG rig, 8 parts: back arm, feet, pear body (cream shirt over
// brown trousers), tie, head (bald dome, side tuft, ear, glasses, nose, mouth), brows, curl + pen,
// front arm. Facing right in 3/4 view. Look follows the concept sketches in brand/concepts/ with the
// fixes in brand/characters.md (tan skin, brown trousers, thick low glasses, brows past the head
// outline, tie flipping out, bigger pen, elbows-wide tie adjust). Motion: brand/motion.md.
import React from "react";
import { interpolatePath } from "@remotion/paths";
import { noise2D } from "@remotion/noise";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fonts, palette } from "../theme";
import { add, ellipsePath, ik2, pt, sub, type Pt } from "../lib/geometry";
import { blink, follow, keyedBlend, lerp, type Key } from "../lib/springs";
import type { MouthShape } from "../lib/lipsync";
import { InkStroke, inked, RigFrame, type RigPlacement } from "./RigFrame";
import { GeneralHat } from "../props/GeneralHat";

export type SurePoseName = "resting" | "catchphrase" | "caughtOut" | "point" | "shrug" | "tieAdjust" | "count" | "sip" | "airGuitar" | "armsWide" | "present" | "armsFolded";
export type BrowShape = "neutral" | "raised" | "smug" | "worried" | "sure";
export type EyeShape = "open" | "half" | "wide" | "closed";

// ---------- geometry constants (rig units, ground at 0, y up = negative) ----------
const HIP = pt(0, -150);
const NECK = pt(14, -410);
const FRONT_SHOULDER = pt(-50, -370);
const BACK_SHOULDER = pt(62, -374);
const UPPER = 92;
const FORE = 88;
const KNOT = pt(46, -394);

type PoseDef = {
  lean: number; // deg, + = forward
  squash: number; // 1 = normal, volume-preserving
  headTilt: number; // deg, + = chin down/forward
  sink: number; // px the head drops into the shoulders
  frontHand: Pt; // relative to the front shoulder
  backHand: Pt; // relative to the back shoulder
  frontBend?: 1 | -1;
  backBend?: 1 | -1;
  /** Explicit elbows (relative to shoulder) for rubber-hose poses; otherwise two-bone IK. */
  frontElbow?: Pt;
  backElbow?: Pt;
  frontFinger: number; // 0 = fist, 1 = finger out
  backFinger: number;
  curlDroop: number; // deg, + = wilts
  tieFlip: number; // deg the tie swings OUT past the belly (negative = outwards)
  lid: number; // 0 open .. 1 shut
  eyeScale: number;
  brows: BrowShape;
  mouth: MouthShape;
  /** Extra tilt of the name badge (caught out: it hangs crooked). */
  badgeTilt?: number;
};

type SurePose = Omit<PoseDef, "frontBend" | "backBend" | "frontElbow" | "backElbow" | "badgeTilt"> & {
  frontElbow: Pt;
  backElbow: Pt;
  badgeTilt: number;
};

const DEFS: Record<SurePoseName, PoseDef> = {
  // arms hanging, content little smile (concept pose 4)
  resting: {
    lean: 0, squash: 1, headTilt: 0, sink: 0,
    frontHand: pt(-14, 170), backHand: pt(10, 170), frontBend: 1, backBend: -1,
    frontFinger: 0, backFinger: 0, curlDroop: 0, tieFlip: 0, lid: 0.15, eyeScale: 1, brows: "neutral", mouth: "X",
  },
  // "Easy." leans back, chin up, finger raised, hand on hip, tie flips out (concept pose 1)
  catchphrase: {
    lean: -7, squash: 1.02, headTilt: -9, sink: 0,
    frontHand: pt(-40, 150), backHand: pt(84, -156), frontBend: 1, backBend: 1,
    frontFinger: 0, backFinger: 1, curlDroop: -10, tieFlip: -58, lid: 0.5, eyeScale: 1, brows: "smug", mouth: "X",
  },
  // deflated: squashed, head sunk, fists at chin, curl wilts, tie flaps out (concept pose 3)
  caughtOut: {
    lean: 6, squash: 0.9, headTilt: 6, sink: 18,
    frontHand: pt(82, -50), backHand: pt(46, -64), frontBend: 1, backBend: 1,
    frontFinger: 0, backFinger: 0, curlDroop: 78, tieFlip: -72, lid: 0, eyeScale: 1.18, brows: "worried", mouth: "F", badgeTilt: 16,
  },
  // back arm straight out to the right, front hand on hip, leans in
  point: {
    lean: 7, squash: 1, headTilt: 3, sink: 0,
    frontHand: pt(-40, 150), backHand: pt(186, -46), frontBend: 1, backBend: -1,
    frontFinger: 0, backFinger: 1, curlDroop: -6, tieFlip: -18, lid: 0.15, eyeScale: 1, brows: "sure", mouth: "C",
  },
  // forearms out, palms up, shoulders up
  shrug: {
    lean: -2, squash: 1.03, headTilt: 10, sink: 12,
    frontHand: pt(-130, 20), backHand: pt(126, 16), frontBend: -1, backBend: 1,
    frontFinger: 0, backFinger: 0, curlDroop: 18, tieFlip: 0, lid: 0.25, eyeScale: 1, brows: "raised", mouth: "A",
  },
  // counting on his fingers ("Ten bullets... per emu?"): one finger up, the other hand taps it
  count: {
    lean: 3, squash: 0.98, headTilt: 9, sink: 6,
    frontHand: pt(122, -6), backHand: pt(10, 170), frontBend: 1, backBend: -1,
    frontFinger: 1, backFinger: 0, curlDroop: 20, tieFlip: 0, lid: 0.3, eyeScale: 1.05, brows: "worried", mouth: "A",
  },
  // unbothered sip from the mug (Case #001 v2 "Three's plenty."): mug at the mouth, eyes shut, chin up
  sip: {
    lean: -5, squash: 1.01, headTilt: -8, sink: 0,
    frontHand: pt(112, -62), backHand: pt(10, 170), frontBend: 1, backBend: -1,
    frontFinger: 0, backFinger: 0, curlDroop: -4, tieFlip: 0, lid: 0.95, eyeScale: 1, brows: "smug", mouth: "A",
  },
  // both hands at the knot, ELBOWS WIDE, chin up, eyes shut: the anticipation before a wrong guess
  tieAdjust: {
    lean: -8, squash: 1.01, headTilt: -14, sink: 0,
    frontHand: pt(KNOT.x - FRONT_SHOULDER.x - 16, KNOT.y - FRONT_SHOULDER.y + 6),
    backHand: pt(KNOT.x - BACK_SHOULDER.x + 10, KNOT.y - BACK_SHOULDER.y + 4),
    frontElbow: pt(-86, -6),
    backElbow: pt(86, -16),
    frontFinger: 0, backFinger: 0, curlDroop: -4, tieFlip: 0, lid: 0.95, eyeScale: 1, brows: "raised", mouth: "A",
  },
  // air guitar (Case #002): leaning back, back hand out on the "neck", front hand strumming at the belly
  airGuitar: {
    lean: -10, squash: 1.02, headTilt: -12, sink: 0,
    frontHand: pt(78, 118), backHand: pt(150, -64), frontBend: -1, backBend: -1,
    frontFinger: 0, backFinger: 0, curlDroop: -14, tieFlip: -64, lid: 0.95, eyeScale: 1, brows: "raised", mouth: "D",
  },
  // "...fell through the floor!": both arms flung wide and high, eyes huge
  armsWide: {
    lean: -3, squash: 1.04, headTilt: -6, sink: 0,
    frontHand: pt(-150, -96), backHand: pt(160, -104), frontBend: 1, backBend: -1,
    frontFinger: 0, backFinger: 0, curlDroop: -8, tieFlip: -30, lid: 0, eyeScale: 1.22, brows: "raised", mouth: "D",
  },
  // hopefully holding something up beside his face (the tally board): back hand up at head height
  present: {
    lean: 3, squash: 1.01, headTilt: -4, sink: 0,
    frontHand: pt(-36, 150), backHand: pt(118, -30), frontBend: 1, backBend: -1,
    frontFinger: 0, backFinger: 0, curlDroop: -6, tieFlip: -10, lid: 0.05, eyeScale: 1.08, brows: "raised", mouth: "B",
  },
  // smug, arms folded across the chest, chin up (Case #005 "They'll forget in five seconds.")
  armsFolded: {
    lean: -5, squash: 1.01, headTilt: -8, sink: 0,
    frontHand: pt(142, 62), backHand: pt(-58, 72),
    frontElbow: pt(8, 96), backElbow: pt(52, 98),
    frontFinger: 0, backFinger: 0, curlDroop: -10, tieFlip: 0, lid: 0.5, eyeScale: 1, brows: "smug", mouth: "X",
  },
};

const resolve = (d: PoseDef): SurePose => {
  const { frontBend = 1, backBend = 1, frontElbow, backElbow, badgeTilt = 0, ...rest } = d;
  const o = pt(0, 0);
  const fik = ik2(o, d.frontHand, UPPER, FORE, frontBend);
  const bik = ik2(o, d.backHand, UPPER, FORE, backBend);
  return {
    ...rest,
    badgeTilt,
    frontHand: frontElbow ? d.frontHand : fik.hand,
    backHand: backElbow ? d.backHand : bik.hand,
    frontElbow: frontElbow ?? fik.elbow,
    backElbow: backElbow ?? bik.elbow,
  };
};

export const SURE_POSES: Record<SurePoseName, SurePose> = {
  resting: resolve(DEFS.resting),
  catchphrase: resolve(DEFS.catchphrase),
  caughtOut: resolve(DEFS.caughtOut),
  point: resolve(DEFS.point),
  shrug: resolve(DEFS.shrug),
  tieAdjust: resolve(DEFS.tieAdjust),
  count: resolve(DEFS.count),
  sip: resolve(DEFS.sip),
  airGuitar: resolve(DEFS.airGuitar),
  armsWide: resolve(DEFS.armsWide),
  present: resolve(DEFS.present),
  armsFolded: resolve(DEFS.armsFolded),
};

const lerpPt = (a: Pt, b: Pt, t: number) => pt(lerp(a.x, b.x, t), lerp(a.y, b.y, t));
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const blendPose = (a: SurePose, b: SurePose, t: number): SurePose => ({
  lean: lerp(a.lean, b.lean, t),
  squash: lerp(a.squash, b.squash, t),
  headTilt: lerp(a.headTilt, b.headTilt, t),
  sink: lerp(a.sink, b.sink, t),
  frontHand: lerpPt(a.frontHand, b.frontHand, t),
  backHand: lerpPt(a.backHand, b.backHand, t),
  frontElbow: lerpPt(a.frontElbow, b.frontElbow, t),
  backElbow: lerpPt(a.backElbow, b.backElbow, t),
  frontFinger: clamp01(lerp(a.frontFinger, b.frontFinger, t)),
  backFinger: clamp01(lerp(a.backFinger, b.backFinger, t)),
  curlDroop: lerp(a.curlDroop, b.curlDroop, t),
  tieFlip: lerp(a.tieFlip, b.tieFlip, t),
  lid: clamp01(lerp(a.lid, b.lid, t)),
  eyeScale: lerp(a.eyeScale, b.eyeScale, t),
  badgeTilt: lerp(a.badgeTilt, b.badgeTilt, t),
  brows: t < 0.5 ? a.brows : b.brows,
  mouth: t < 0.5 ? a.mouth : b.mouth,
});

const HEAD = ellipsePath(6, -520, 120, 114);
const TUFT = "M -114 -520 C -122 -566 -100 -604 -66 -612 C -84 -588 -88 -556 -82 -522 Z";
// pear: cream shirt on top, brown trousers below the waist line
const BODY =
  "M -22 -406 C -72 -402 -100 -374 -106 -322 C -118 -252 -126 -172 -112 -110 C -102 -70 -72 -42 -40 -38 L 62 -38 C 98 -42 126 -82 130 -132 C 134 -202 122 -292 102 -338 C 88 -380 52 -404 20 -406 Z";
const TROUSERS =
  "M -116 -244 Q 6 -228 126 -250 C 132 -206 134 -168 130 -132 C 126 -82 98 -42 62 -38 L -40 -38 C -72 -42 -102 -70 -112 -110 C -122 -150 -122 -196 -116 -244 Z";
const CURL = "M 4 -610 L 4 -664 C 4 -684 46 -690 46 -726 C 46 -758 22 -774 -2 -774 C -27 -774 -44 -757 -44 -735";
const TIE_BLADE = "M 24 -384 L 68 -386 L 54 -282 Q 47 -272 40 -282 Z";

// brows: block shapes built from (dy, rotation) per brow, morphed with interpolatePath
const BROW_PARAMS: Record<BrowShape, [number, number, number, number]> = {
  // nearDy, nearRot, farDy, farRot
  neutral: [0, 0, 0, 0],
  raised: [-56, -4, -50, 6],
  smug: [-52, -10, -4, 10],
  worried: [-30, -16, -28, 16],
  sure: [6, 14, 6, -14],
};
const browBlock = (cx: number, cy: number, w: number, h: number, rot: number) => {
  const r = (rot * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const P = (x: number, y: number) => `${(cx + x * c - y * s).toFixed(2)} ${(cy + x * s + y * c).toFixed(2)}`;
  const hw = w / 2;
  const hh = h / 2;
  return `M ${P(-hw, hh)} C ${P(-hw - 3, -hh * 0.2)} ${P(-hw + 4, -hh)} ${P(-hw + 10, -hh - 2)} L ${P(hw - 8, -hh)} C ${P(hw - 2, -hh)} ${P(hw + 3, -hh * 0.3)} ${P(hw, hh)} Z`;
};
const browPaths = (shape: BrowShape) => {
  const [nd, nr, fd, fr] = BROW_PARAMS[shape];
  return {
    near: browBlock(46, -576 + nd, 54, 19, nr),
    far: browBlock(104, -578 + fd, 44, 18, fr),
  };
};

// ---------- mouth shapes (Rhubarb A-F, X = rest) ----------
const Mouth: React.FC<{ shape: MouthShape }> = ({ shape }) => {
  const line = { fill: "none", stroke: palette.ink, strokeWidth: 5, strokeLinecap: "round" as const };
  const open = inked(palette.mouthIn, 4);
  switch (shape) {
    case "A":
      return <path d="M 62 -446 Q 84 -440 106 -447" {...line} strokeWidth={6} />;
    case "B":
      return (
        <g>
          <path d="M 62 -449 Q 84 -443 106 -450 Q 84 -428 62 -449 Z" {...open} />
          <path d="M 66 -447 Q 84 -442 102 -448 L 100 -442 Q 84 -438 68 -442 Z" fill={palette.paper} />
        </g>
      );
    case "C":
      return (
        <g>
          <path d="M 61 -453 Q 84 -447 107 -454 Q 86 -418 61 -453 Z" {...open} />
          <path d="M 68 -449 Q 84 -445 100 -450 L 98 -444 Q 84 -441 70 -444 Z" fill={palette.paper} />
        </g>
      );
    case "D":
      return (
        <g>
          <path d="M 57 -457 Q 84 -449 110 -458 Q 88 -402 57 -457 Z" {...open} />
          <path d="M 70 -425 Q 84 -437 98 -427 Q 86 -415 70 -425 Z" fill={palette.tongue} />
          <path d="M 64 -453 Q 84 -447 104 -454 L 102 -447 Q 84 -443 66 -447 Z" fill={palette.paper} />
        </g>
      );
    case "E":
      return <ellipse cx={84} cy={-442} rx={13} ry={16} {...open} />;
    case "F":
      return (
        <g>
          <ellipse cx={88} cy={-443} rx={11} ry={11} fill={palette.skinShade} stroke={palette.ink} strokeWidth={4} />
          <ellipse cx={88} cy={-443} rx={4.5} ry={5} fill={palette.mouthIn} />
        </g>
      );
    case "X":
    default:
      return (
        <g>
          <path d="M 58 -450 Q 84 -432 108 -455" {...line} />
          <path d="M 105 -459 Q 110 -455 109 -449" {...line} strokeWidth={4} />
        </g>
      );
  }
};

// ---------- eyes ----------
const Eye: React.FC<{ cx: number; cy: number; rx: number; ry: number; lid: number; look: Pt; scale: number }> = ({
  cx, cy, rx: rx0, ry: ry0, lid, look, scale,
}) => {
  const rx = rx0 * scale;
  const ry = ry0 * scale;
  if (lid >= 0.92) {
    return <path d={`M ${cx - rx} ${cy + 2} Q ${cx} ${cy + ry * 0.55} ${cx + rx} ${cy + 2}`} fill="none" stroke={palette.ink} strokeWidth={5} strokeLinecap="round" />;
  }
  const px = cx + look.x * rx * 0.42;
  const py = cy + look.y * ry * 0.38 + lid * ry * 0.25;
  const cut = cy - ry + 2 * ry * lid;
  const hw = rx * Math.sqrt(Math.max(0, 1 - ((cut - cy) / ry) ** 2));
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={palette.paper} />
      <circle cx={px} cy={py} r={9.5 * scale} fill={palette.ink} />
      <circle cx={px + 3.5} cy={py - 3.5} r={2.6} fill={palette.paper} />
      {lid > 0.02 ? (
        <path
          d={`M ${cx - hw} ${cut} A ${rx} ${ry} 0 ${cut > cy ? 1 : 0} 1 ${cx + hw} ${cut} Z`}
          fill={palette.skin}
          stroke={palette.ink}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      ) : null}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={palette.ink} strokeWidth={4} />
    </g>
  );
};

// ---------- arms (chunky, short sleeves) ----------
const Arm: React.FC<{ shoulder: Pt; elbow: Pt; hand: Pt; finger: number }> = ({ shoulder, elbow: e, hand: h0, finger }) => {
  const elbow = add(shoulder, e);
  const h = add(shoulder, h0);
  const sleeveEnd = add(shoulder, { x: e.x * 0.62, y: e.y * 0.62 });
  const dir = sub(h, elbow);
  const dl = Math.hypot(dir.x, dir.y) || 1;
  const fTip = add(h, { x: (dir.x / dl) * 36 * finger, y: (dir.y / dl) * 36 * finger });
  return (
    <g>
      <InkStroke d={`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y} L ${h.x} ${h.y}`} width={30} color={palette.skin} />
      <InkStroke d={`M ${shoulder.x} ${shoulder.y} L ${sleeveEnd.x} ${sleeveEnd.y}`} width={42} color={palette.shirt} />
      {finger > 0.05 ? <InkStroke d={`M ${h.x} ${h.y} L ${fTip.x} ${fTip.y}`} width={12} color={palette.skin} /> : null}
      <circle cx={h.x} cy={h.y} r={22} {...inked(palette.skin)} />
      {finger > 0.05 ? <circle cx={h.x} cy={h.y} r={18} fill={palette.skin} /> : null}
    </g>
  );
};

export type MrSureProps = RigPlacement & {
  /** Static pose, or a keyed timeline (frames relative to the enclosing Sequence). */
  pose?: SurePoseName;
  poseKeys?: Key<SurePoseName>[];
  /** Pupil direction, each axis -1..1 (x + = towards facing direction). */
  lookAt?: Pt;
  brows?: BrowShape;
  /** Brow morph: [from, to, t] (interpolatePath). Overrides `brows`. */
  browMorph?: [BrowShape, BrowShape, number];
  mouth?: MouthShape;
  eyes?: EyeShape;
  /** Extra squash on top of the pose (1 = none). Volume-preserving. */
  squash?: number;
  /** Extra lean in degrees on top of the pose. */
  lean?: number;
  blinkSeed?: string | number;
  breathe?: boolean;
  /** Headwear. "general" = the tiny general's cap from his imagined version (Case #001). */
  hat?: "general";
  // ---- comedy controls (frames are relative to the enclosing Sequence) ----
  /** Impacts (stamp thuds): the curl boings, the body squashes. */
  hits?: number[];
  /** 0..1: the curl springs up tall and proud (on the catchphrase). */
  curlProud?: number;
  /** Extra curl droop in degrees (slow wilt). */
  curlWilt?: number;
  /** Windows in which the tie is flung up over his shoulder (e.g. by a stamp), until `to`. */
  tieDrape?: { from: number; to?: number }[];
  /** How far the glasses have slid down the nose, rig units (0-16). */
  glassesDrop?: number;
  /** Frame a sweat drop appears at the temple. */
  sweatAt?: number;
  /** 0..1: lens-flare sparkle on the glasses (heroic version). */
  glint?: number;
  /** Amplitude of a tapping bob on the back hand (counting on fingers). */
  handTap?: number;
  /** Something in the front hand. "mug" = his #1 mug (pairs with the "sip" pose). */
  holding?: "mug";
  /** The clip-on name badge on his chest ("MR. SURE / never wrong* / *so far"). On by default. */
  badge?: boolean;
  /** Tiny sunglasses over his glasses: 0 = pushed up on the brow, 1 = flipped down. Omit for none. */
  shades?: number;
  /** 0..1: the sunglasses knocked off (fly up and to the front, spinning). */
  shadesOff?: number;
  /** 0..1: coffee splashed on the sunglasses (drops and drips). */
  shadesDrip?: number;
};

/**
 * His name badge, in torso space: clipped to the shirt on the chest, left of the tie. The text is
 * big enough to read at phone size in the medium office shots. Swings from the clip on impacts.
 */
const NameBadge: React.FC<{ angle: number }> = ({ angle }) => (
  <g transform={`translate(-38 -362) rotate(${angle})`}>
    {/* red clip at the top, the pivot */}
    <rect x={-13} y={-12} width={26} height={18} rx={4} {...inked(palette.stamp, 3.5)} />
    <rect x={-6} y={-6} width={12} height={5} rx={2} fill={palette.paper} />
    <g transform="translate(0 6)">
      <rect x={-72} y={0} width={144} height={76} rx={10} {...inked(palette.paper, 4.5)} />
      <text x={0} y={30} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={30} fill={palette.ink} letterSpacing={-0.5}>
        MR. SURE
      </text>
      <path d="M -56 38 L 56 38" stroke={palette.stamp} strokeWidth={3} strokeLinecap="round" />
      <text x={0} y={57} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={16} fill={palette.ink}>
        never wrong*
      </text>
      <text x={0} y={71} textAnchor="middle" fontFamily={fonts.display} fontWeight={600} fontSize={8.5} fill={palette.ink} opacity={0.8}>
        *so far
      </text>
    </g>
  </g>
);

const BOUNDS: [number, number, number, number] = [-320, -820, 640, 850];
/** Height of Mr. Sure in rig units (ground to top of curl), for sizing. */
export const MR_SURE_HEIGHT = 790;

export const MrSure: React.FC<MrSureProps> = ({
  pose = "resting",
  poseKeys,
  lookAt = { x: 0.4, y: 0 },
  brows,
  browMorph,
  mouth,
  eyes,
  squash: extraSquash = 1,
  lean: extraLean = 0,
  blinkSeed = "mr-sure",
  breathe = true,
  hat,
  hits = [],
  curlProud = 0,
  curlWilt = 0,
  tieDrape = [],
  glassesDrop = 0,
  sweatAt,
  glint = 0,
  handTap = 0,
  holding,
  badge = true,
  shades,
  shadesOff = 0,
  shadesDrip = 0,
  ...placement
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const poseAt = (f: number): SurePose => {
    if (!poseKeys || poseKeys.length === 0) return SURE_POSES[pose];
    const b = keyedBlend(f, fps, poseKeys);
    return blendPose(SURE_POSES[b.from], SURE_POSES[b.to], b.t);
  };
  const p = poseAt(frame);

  const breath = breathe ? Math.sin((frame / fps) * Math.PI * 2 * 0.33) : 0;
  const lean = p.lean + extraLean;
  const s = p.squash * extraSquash * (1 + breath * 0.008);

  // curl and tie: jiggle springs trailing the head/body motion, plus slow noise sway at rest
  const headDrive = (f: number) => {
    const q = poseAt(f);
    return q.lean + q.headTilt + q.sink * 0.6 + q.squash * 40;
  };
  const { lag } = follow(frame, fps, headDrive, "jiggle", 60);
  let boing = 0;
  let hitSquash = 1;
  for (const h of hits) {
    const t = frame - h;
    if (t >= 0 && t < 40) boing += 26 * Math.exp(-t / 7) * Math.sin(t * 1.15);
    if (t >= 0 && t < 3) hitSquash *= 1 - 0.07 * (1 - t / 3);
    else if (t >= 3 && t < 9) hitSquash *= 1 + 0.03 * Math.sin(((t - 3) / 6) * Math.PI);
  }
  const curlAngle = p.curlDroop - lag * 1.6 + noise2D(`${blinkSeed}-curl`, frame / 45, 0) * 4 + boing - curlProud * 14 + curlWilt;
  const curlScale = 1 + curlProud * 0.16;
  let drape = 0;
  for (const d of tieDrape) {
    const a = frame - d.from;
    if (a < 0) continue;
    const up = Math.min(1, a / 3) + Math.sin(Math.min(1, a / 10) * Math.PI) * 0.12;
    const down = d.to !== undefined && frame >= d.to ? Math.min(1, (frame - d.to) / 6) : 0;
    drape = Math.max(drape, up * (1 - down));
  }
  const tieAngle = (p.tieFlip + lag * 0.8 + noise2D(`${blinkSeed}-tie`, frame / 50, 0) * 1.5) * (1 - Math.min(1, drape)) + 94 * drape;

  const blinkAmt = blink(frame, fps, blinkSeed);
  const eyeLid =
    eyes === "closed" ? 1 : eyes === "half" ? 0.5 : eyes === "wide" ? 0 : eyes === "open" ? 0.08 : p.lid;
  const lid = Math.max(eyeLid, blinkAmt);
  const eyeScale = eyes === "wide" ? 1.18 : eyes ? 1 : p.eyeScale;

  let near: string;
  let far: string;
  if (browMorph) {
    const a = browPaths(browMorph[0]);
    const b = browPaths(browMorph[1]);
    const t = clamp01(browMorph[2]);
    near = interpolatePath(t, a.near, b.near);
    far = interpolatePath(t, a.far, b.far);
  } else {
    const bp = browPaths(brows ?? p.brows);
    near = bp.near;
    far = bp.far;
  }

  const headY = p.sink - breath * 2;

  return (
    <RigFrame {...placement} bounds={BOUNDS} name="MrSure">
      <g transform={`scale(${1 / (s * hitSquash)} ${s * hitSquash})`}>
        <g transform={`rotate(${lean} ${HIP.x} ${HIP.y})`}>
          <Arm shoulder={BACK_SHOULDER} elbow={p.backElbow} hand={p.backHand} finger={p.backFinger} />
        </g>
        {/* feet (short trouser cuffs and dark shoes) */}
        <g>
          <rect x={-60} y={-64} width={50} height={52} rx={14} {...inked(palette.trousersDark)} />
          <rect x={10} y={-64} width={52} height={52} rx={14} {...inked(palette.trousersDark)} />
          <ellipse cx={-28} cy={-13} rx={40} ry={16} {...inked(palette.shoes)} />
          <ellipse cx={46} cy={-13} rx={46} ry={17} {...inked(palette.shoes)} />
          <ellipse cx={58} cy={-21} rx={14} ry={5} fill="#3A3A40" />
        </g>
        <g transform={`rotate(${lean} ${HIP.x} ${HIP.y})`}>
          {/* pear body: cream shirt over brown trousers */}
          <path d={BODY} {...inked(palette.shirt)} />
          <path d={TROUSERS} {...inked(palette.trousers)} />
          <path d="M 12 -150 Q 14 -90 10 -40" fill="none" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
          <path d="M -70 -226 Q -60 -196 -80 -170" fill="none" stroke={palette.trousersDark} strokeWidth={4} strokeLinecap="round" />
          <path d="M 92 -232 Q 82 -202 100 -176" fill="none" stroke={palette.trousersDark} strokeWidth={4} strokeLinecap="round" />
          <g transform={`translate(0 ${headY * 0.4})`}>
            {/* collar */}
            <path d="M 10 -408 L 34 -372 L 44 -401 Z" {...inked(palette.shirt)} />
            <path d="M 48 -402 L 60 -373 L 84 -398 Z" {...inked(palette.shirt)} />
            {/* the tie: short, wide; swings out past the belly in the big poses */}
            <g transform={`rotate(${tieAngle} ${KNOT.x} ${KNOT.y})`}>
              <path d={TIE_BLADE} {...inked(palette.stamp)} />
              <path d="M 36 -322 L 58 -330" stroke="#B9401F" strokeWidth={5} strokeLinecap="round" />
            </g>
            <path d="M 34 -404 L 58 -404 L 55 -384 L 37 -383 Z" {...inked(palette.stamp)} />
          </g>

          {/* head group */}
          <g transform={`translate(0 ${headY}) rotate(${p.headTilt} ${NECK.x} ${NECK.y})`}>
            {/* the question-mark curl (the head is the dot) */}
            <g transform={`rotate(${curlAngle} 4 -626) translate(4 -626) scale(${curlScale}) translate(-4 626)`}>
              <InkStroke d={CURL} width={26} color={palette.hair} />
            </g>
            <path d={HEAD} {...inked(palette.skin)} />
            <path d={TUFT} {...inked(palette.hair)} />
            {/* pen behind the ear, big, angled out past the head outline */}
            <g transform="translate(-128 -566) rotate(38)">
              <rect x={-78} y={-13} width={128} height={26} rx={11} {...inked(palette.pen)} />
              <rect x={-78} y={-13} width={32} height={26} rx={11} {...inked(palette.ink)} />
              <path d="M 50 -13 L 76 0 L 50 13 Z" {...inked(palette.paper)} />
              <circle cx={72} cy={0} r={4} fill={palette.ink} />
            </g>
            {/* ear, breaking the outline */}
            <ellipse cx={-110} cy={-500} rx={22} ry={28} {...inked(palette.skin)} />
            <path d="M -114 -514 Q -100 -502 -112 -486" fill="none" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
            {/* eyes */}
            <Eye cx={46} cy={-532} rx={19} ry={23} lid={lid} look={lookAt} scale={eyeScale} />
            <Eye cx={102} cy={-534} rx={16} ry={22} lid={lid} look={lookAt} scale={eyeScale} />
            {/* nose, round, breaks the face outline */}
            <ellipse cx={126} cy={-478} rx={22} ry={19} {...inked(palette.skinShade)} />
            {/* glasses: tiny, round, THICK frame, low on the nose (and sliding further on a stamp) */}
            <g transform={`translate(${glassesDrop * 0.35} ${glassesDrop}) rotate(${glassesDrop * 0.4} 74 -485)`}>
              <path d="M 28 -484 L -96 -500" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" />
              <circle cx={46} cy={-484} r={17} fill={palette.lens} stroke={palette.ink} strokeWidth={9} />
              <circle cx={100} cy={-485} r={15} fill={palette.lens} stroke={palette.ink} strokeWidth={9} />
              <path d="M 63 -487 Q 74 -493 85 -487" fill="none" stroke={palette.ink} strokeWidth={7} />
              {glint > 0.02 ? (
                <g transform={`translate(52 -492) rotate(${frame * 6}) scale(${glint * (0.8 + 0.3 * Math.sin(frame / 2))})`}>
                  <path d="M 0 -34 L 6 -6 L 34 0 L 6 6 L 0 34 L -6 6 L -34 0 L -6 -6 Z" fill="#FFFFFF" stroke={palette.ink} strokeWidth={2.5} />
                </g>
              ) : null}
            </g>
            {shades !== undefined && shadesOff < 1 ? (
              <g transform={`translate(${glassesDrop * 0.35 + shadesOff * 260} ${glassesDrop - shadesOff * 300 + shadesOff * shadesOff * 120}) rotate(${shadesOff * 320} 74 -505)`}>
                {/* tiny sunglasses: hinge on the brow line, flipped down over the glasses */}
                <g transform={`translate(0 -505) scale(1 ${-0.55 + 1.55 * clamp01(shades)}) translate(0 505)`}>
                  <path d="M 26 -500 L -92 -512" stroke={palette.ink} strokeWidth={6} strokeLinecap="round" />
                  <path d="M 24 -503 L 68 -503 Q 70 -470 46 -466 Q 22 -468 24 -503 Z" fill={palette.ink} stroke={palette.ink} strokeWidth={5} strokeLinejoin="round" />
                  <path d="M 80 -504 L 122 -504 Q 124 -472 101 -468 Q 78 -470 80 -504 Z" fill={palette.ink} stroke={palette.ink} strokeWidth={5} strokeLinejoin="round" />
                  <path d="M 66 -503 L 82 -503" stroke={palette.ink} strokeWidth={6} />
                  <path d="M 32 -496 L 44 -496 M 88 -497 L 98 -497" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity={0.75} />
                </g>
                {shadesDrip > 0.01 ? (
                  <g opacity={clamp01(shadesDrip * 3)}>
                    <circle cx={40} cy={-490} r={9 * shadesDrip} fill="#8A5A36" stroke={palette.ink} strokeWidth={2.5} />
                    <circle cx={104} cy={-484} r={7 * shadesDrip} fill="#8A5A36" stroke={palette.ink} strokeWidth={2.5} />
                    <path d={`M 40 -482 L 40 ${-482 + 26 * shadesDrip}`} stroke="#8A5A36" strokeWidth={6} strokeLinecap="round" />
                    <path d={`M 110 -478 L 110 ${-478 + 18 * shadesDrip}`} stroke="#8A5A36" strokeWidth={5} strokeLinecap="round" />
                    <circle cx={60} cy={-478} r={5 * shadesDrip} fill="#8A5A36" />
                  </g>
                ) : null}
              </g>
            ) : null}
            <Mouth shape={mouth ?? p.mouth} />
            {/* brows: thick blocks that rise past the head outline */}
            <path d={near} {...inked(palette.hair)} />
            <path d={far} {...inked(palette.hair)} />
            {hat === "general" ? <GeneralHat /> : null}
            {sweatAt !== undefined && frame >= sweatAt ? (
              <g transform={`translate(${-36 + Math.min(1, (frame - sweatAt) / 30) * 4} ${-588 + Math.min(1, (frame - sweatAt) / 30) * 34}) scale(${Math.min(1, (frame - sweatAt) / 4)})`}>
                <path d="M 0 -22 C 10 -6 14 4 0 14 C -14 4 -10 -6 0 -22 Z" fill="#BFE3F2" stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" />
                <circle cx={-3} cy={2} r={3} fill="#FFFFFF" />
              </g>
            ) : null}
          </g>

          <Arm shoulder={FRONT_SHOULDER} elbow={p.frontElbow} hand={pt(p.frontHand.x, p.frontHand.y - Math.abs(Math.sin(frame * 0.45)) * handTap)} finger={p.frontFinger} />
          {/* name badge: over the arm so it always reads; swings from its clip with the tie and curl */}
          {badge ? <NameBadge angle={-6 + p.badgeTilt + boing * 0.55 + lag * 0.5} /> : null}
          {holding === "mug" ? (
            <g transform={`translate(${FRONT_SHOULDER.x + p.frontHand.x} ${FRONT_SHOULDER.y + p.frontHand.y}) rotate(-14)`}>
              <path d="M -4 -40 C -40 -40 -40 4 -4 4" fill="none" stroke={palette.ink} strokeWidth={20} />
              <path d="M -4 -40 C -40 -40 -40 4 -4 4" fill="none" stroke={palette.paper} strokeWidth={10} />
              <path d="M -6 -66 L 74 -66 L 70 22 Q 34 30 -2 22 Z" {...inked(palette.paper)} />
              <ellipse cx={34} cy={-66} rx={40} ry={10} {...inked(palette.desk)} />
              <text x={34} y={-6} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={30} fill={palette.stamp}>
                #1
              </text>
              <circle cx={0} cy={-12} r={22} {...inked(palette.skin)} />
            </g>
          ) : null}
        </g>
      </g>
    </RigFrame>
  );
};
