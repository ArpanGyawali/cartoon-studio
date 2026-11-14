// Farmer: a generic WWI-veteran soldier settler (Case #001, W. Australia 1932). NOT a real person.
// Flat SVG rig, 8 parts: back arm, legs + boots, body (shirt, overall bib or best suit), medals,
// head (long sun-tanned face, big nose, bushy moustache, eyes, brows, mouth), slouch hat with the
// brim pinned up on one side (his old army hat), front arm, hand prop (hoe, tea cup, rifle, paper).
// Read at phone size: the hat, the moustache and the three medals on the bib are the silhouette.
// Poses: proud, leanHoe, worried, peer (at the letterbox), tea (cup rattles), aim, holdPaper.
import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, palette } from "../../theme";
import { add, ik2, pt, type Pt } from "../../lib/geometry";
import { blink, keyedBlend, lerp, type Key } from "../../lib/springs";
import { InkStroke, inked, RigFrame, type RigPlacement } from "../RigFrame";

export type FarmerPose = "proud" | "leanHoe" | "worried" | "peer" | "tea" | "aim" | "holdPaper";
export type FarmerEyes = "open" | "happy" | "wide" | "closed" | "wink";
export type FarmerBrows = "neutral" | "proud" | "worried" | "cross";
export type FarmerMouth = "smile" | "grin" | "worried" | "o" | "flat";

export const FARMER_COLORS = {
  denim: "#4F6D8F",
  denimDark: "#3C5573",
  shirt: "#E9DCC0",
  shirtCheck: "#C9573A",
  suit: "#5A4636",
  suitDark: "#44342A",
  hat: "#8A7650",
  hatDark: "#6B5A3C",
  hatBand: "#4A3C28",
  boots: "#3B2A1E",
  brass: "#E2B54A",
  hoeWood: "#A0784A",
  metal: "#6E6E6A",
};
const C = FARMER_COLORS;
const SKINS = ["#D69A70", "#E2AE86", "#C4885E"];
const TASHES = ["#7A5E48", "#9A8C7E", "#4A3A2E"];

const FRONT_SH = pt(-36, -478);
const BACK_SH = pt(70, -482);
const UP = 100;
const FORE = 98;

type P = {
  front: Pt;
  back: Pt;
  fb: 1 | -1;
  bb: 1 | -1;
  lean: number;
  tilt: number;
  eyes: FarmerEyes;
  brows: FarmerBrows;
  mouth: FarmerMouth;
  look: Pt;
};

const POSES: Record<FarmerPose, P> = {
  // chest out, hand on hip, the hoe held upright beside him like a rifle on parade
  proud: { front: pt(-56, 150), back: pt(86, 96), fb: 1, bb: 1, lean: -5, tilt: -6, eyes: "happy", brows: "proud", mouth: "grin", look: pt(0.4, 0) },
  // both hands stacked on the hoe handle, leaning on it, content
  leanHoe: { front: pt(196, 20), back: pt(98, 18), fb: 1, bb: 1, lean: 6, tilt: 4, eyes: "happy", brows: "neutral", mouth: "smile", look: pt(0.6, 0) },
  // fists up at the chin, leaning back
  worried: { front: pt(118, -40), back: pt(10, -36), fb: 1, bb: 1, lean: -6, tilt: 8, eyes: "wide", brows: "worried", mouth: "worried", look: pt(0.8, -0.2) },
  // bent forward, peering into the letterbox, holding its flap
  peer: { front: pt(196, 6), back: pt(-30, 150), fb: 1, bb: -1, lean: 18, tilt: 10, eyes: "wide", brows: "worried", mouth: "o", look: pt(1, 0.4) },
  // cup and saucer at the chest; the cup rattles
  tea: { front: pt(172, 52), back: pt(84, 100), fb: 1, bb: 1, lean: -4, tilt: -2, eyes: "wide", brows: "worried", mouth: "worried", look: pt(1, -0.3) },
  // rifle to the shoulder
  aim: { front: pt(186, 10), back: pt(50, 38), fb: 1, bb: 1, lean: 8, tilt: 8, eyes: "wink", brows: "cross", mouth: "flat", look: pt(1, 0) },
  // a sheet of paper held up to show someone
  holdPaper: { front: pt(178, 40), back: pt(76, 36), fb: 1, bb: 1, lean: 2, tilt: -4, eyes: "open", brows: "proud", mouth: "grin", look: pt(1, -0.2) },
};

const BOUNDS: [number, number, number, number] = [-260, -820, 640, 840];
/** Ground to hat crown, rig units. */
export const FARMER_HEIGHT = 760;

export type FarmerProps = RigPlacement & {
  pose?: FarmerPose;
  poseKeys?: Key<FarmerPose>[];
  outfit?: "overalls" | "suit";
  /** Prop in the hands; defaults follow the pose (hoe for proud/leanHoe, cup for tea, rifle for aim). */
  holding?: "hoe" | "cup" | "rifle" | "paper" | "none";
  /** Content drawn on the held paper (rig units, centred on the sheet, ~220 x 170). */
  paperContent?: React.ReactNode;
  eyes?: FarmerEyes;
  brows?: FarmerBrows;
  mouth?: FarmerMouth;
  lookAt?: Pt;
  /** Picks skin tone and moustache colour. */
  seed?: string | number;
  /** 0..1 rattle of the tea cup (drawn as shake lines + ripples). */
  rattle?: number;
  /** Sweat drop at the temple. */
  sweat?: boolean;
};

const Arm: React.FC<{ sh: Pt; hand: Pt; bend: 1 | -1; skin: string; sleeve: string; rolled: boolean }> = ({ sh, hand, bend, skin, sleeve, rolled }) => {
  const { elbow, hand: h } = ik2(sh, add(sh, hand), UP, FORE, bend);
  const cuff = rolled ? elbow : pt(lerp(elbow.x, h.x, 0.8), lerp(elbow.y, h.y, 0.8));
  return (
    <g>
      <InkStroke d={`M ${sh.x} ${sh.y} L ${elbow.x} ${elbow.y} L ${h.x} ${h.y}`} width={30} color={skin} />
      <InkStroke d={rolled ? `M ${sh.x} ${sh.y} L ${cuff.x} ${cuff.y}` : `M ${sh.x} ${sh.y} L ${elbow.x} ${elbow.y} L ${cuff.x} ${cuff.y}`} width={38} color={sleeve} />
      {rolled ? <circle cx={cuff.x} cy={cuff.y} r={20} {...inked(sleeve)} /> : null}
      <circle cx={h.x} cy={h.y} r={21} {...inked(skin)} />
    </g>
  );
};

/** One medal: striped ribbon and a brass disc (generic, no real decoration copied). */
const Medal: React.FC<{ x: number; y: number; stripes: string[]; star?: boolean }> = ({ x, y, stripes, star }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-15} y={-20} width={30} height={30} {...inked(stripes[0], 3)} />
    <rect x={-5} y={-20} width={10} height={30} fill={stripes[1]} />
    <path d="M -15 -20 L 15 -20 L 15 10 L -15 10 Z" fill="none" stroke={palette.ink} strokeWidth={3} />
    <circle cx={0} cy={28} r={17} {...inked(C.brass, 3.5)} />
    {star ? (
      <path d="M 0 16 L 4 25 L 13 25 L 6 31 L 9 40 L 0 34 L -9 40 L -6 31 L -13 25 L -4 25 Z" fill="#B88A2E" />
    ) : (
      <circle cx={0} cy={28} r={8} fill="none" stroke="#B88A2E" strokeWidth={3} />
    )}
  </g>
);

const Hoe: React.FC<{ from: Pt; to: Pt }> = ({ from, to }) => {
  // from = top of handle, to = the blade end on the ground
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const a = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <g>
      <InkStroke d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`} width={14} color={C.hoeWood} />
      <g transform={`translate(${to.x} ${to.y}) rotate(${a - 90})`}>
        <path d="M -6 -8 L -6 10 L 60 22 L 62 -2 Z" {...inked(C.metal, 4)} />
      </g>
    </g>
  );
};

export const Cup: React.FC<{ x: number; y: number; rattle?: number; frame?: number }> = ({ x, y, rattle = 0, frame = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(frame * 2.3) * 4 * rattle})`}>
    {/* enamel mug-cup, drawn big so the ripple reads */}
    <path d="M 46 -46 C 76 -46 76 -6 46 -8" fill="none" stroke={palette.ink} strokeWidth={18} />
    <path d="M 46 -46 C 76 -46 76 -6 46 -8" fill="none" stroke={colors.paper} strokeWidth={9} />
    <path d="M -50 -60 L 50 -60 L 42 6 Q 0 18 -42 6 Z" {...inked(colors.paper)} />
    <path d="M -48 -40 L 48 -40" stroke="#3E6E73" strokeWidth={6} />
    <ellipse cx={0} cy={-60} rx={50} ry={15} {...inked("#8A5A36")} />
    {/* ripples on the tea */}
    {rattle > 0 ? (
      <g fill="none" stroke="#C7955E" strokeWidth={3}>
        <ellipse cx={0} cy={-60} rx={10 + ((frame * 3) % 36)} ry={(10 + ((frame * 3) % 36)) * 0.27} opacity={1 - ((frame * 3) % 36) / 40} />
        <ellipse cx={0} cy={-60} rx={10 + ((frame * 3 + 18) % 36)} ry={(10 + ((frame * 3 + 18) % 36)) * 0.27} opacity={1 - ((frame * 3 + 18) % 36) / 40} />
      </g>
    ) : null}
    {rattle > 0 ? (
      <g stroke={palette.ink} strokeWidth={5} strokeLinecap="round" fill="none">
        <path d="M -78 -70 Q -86 -50 -78 -30" />
        <path d="M -96 -78 Q -106 -50 -96 -22" />
        <path d="M 92 -76 Q 100 -56 92 -36" />
        <path d="M 110 -84 Q 120 -56 110 -28" />
      </g>
    ) : null}
    {/* saucer */}
    <ellipse cx={0} cy={10} rx={74} ry={13} {...inked(colors.paper)} />
  </g>
);

const Rifle: React.FC<{ butt: Pt; dir: number }> = ({ butt, dir }) => (
  <g transform={`translate(${butt.x} ${butt.y}) rotate(${dir})`}>
    <path d="M -10 -14 L 70 -10 L 70 12 L -14 22 Z" {...inked(C.hoeWood)} />
    <path d="M 66 -8 L 230 -6 L 230 6 L 66 8 Z" {...inked(C.hoeWood)} />
    <rect x={120} y={-14} width={200} height={10} rx={3} {...inked("#3B3B3B", 3.5)} />
    <rect x={92} y={-18} width={30} height={12} rx={3} {...inked("#3B3B3B", 3)} />
  </g>
);

const EYE_N = pt(52, -612);
const EYE_F = pt(98, -614);

const FarmerEye: React.FC<{ c: Pt; rx: number; ry: number; kind: FarmerEyes; look: Pt; shut: boolean; far: boolean; skin: string }> = ({ c, rx, ry, kind, look, shut, far, skin }) => {
  const line = { fill: "none", stroke: palette.ink, strokeWidth: 5.5, strokeLinecap: "round" as const };
  if (kind === "happy") return <path d={`M ${c.x - rx} ${c.y + 4} Q ${c.x} ${c.y - ry * 1.1} ${c.x + rx} ${c.y + 4}`} {...line} />;
  if (shut || kind === "closed" || (kind === "wink" && far)) return <path d={`M ${c.x - rx} ${c.y} Q ${c.x} ${c.y + ry * 0.6} ${c.x + rx} ${c.y}`} {...line} />;
  const s = kind === "wide" ? 1.22 : 1;
  const px = c.x + look.x * rx * 0.4;
  const py = c.y + look.y * ry * 0.35;
  return (
    <g>
      <ellipse cx={c.x} cy={c.y} rx={rx * s} ry={ry * s} fill={colors.paper} stroke={palette.ink} strokeWidth={4} />
      <circle cx={px} cy={py} r={8.5 * (kind === "wide" ? 0.85 : 1)} fill={palette.ink} />
      <circle cx={px + 3} cy={py - 3} r={2.4} fill={colors.paper} />
      {kind === "open" ? <path d={`M ${c.x - rx * 1.05} ${c.y - ry * 0.55} Q ${c.x} ${c.y - ry * 1.15} ${c.x + rx * 1.05} ${c.y - ry * 0.55} L ${c.x + rx} ${c.y - ry * 1.2} L ${c.x - rx} ${c.y - ry * 1.2} Z`} fill={skin} /> : null}
    </g>
  );
};

const BROWS: Record<FarmerBrows, [number, number, number, number]> = {
  // nearDy, nearRot, farDy, farRot
  neutral: [0, 0, 0, 0],
  proud: [-14, -6, -12, 6],
  worried: [-14, -18, -12, 18],
  cross: [6, 16, 6, -16],
};

const Mouth: React.FC<{ kind: FarmerMouth }> = ({ kind }) => {
  const line = { fill: "none", stroke: palette.ink, strokeWidth: 5.5, strokeLinecap: "round" as const };
  switch (kind) {
    case "grin":
      return (
        <g>
          <path d="M 58 -532 Q 88 -500 118 -536 Z" {...inked(palette.mouthIn, 4)} />
          <path d="M 64 -530 Q 88 -522 112 -533 L 110 -526 Q 88 -516 66 -524 Z" fill={colors.paper} />
        </g>
      );
    case "worried":
      return <path d="M 62 -520 Q 72 -530 82 -520 Q 92 -510 102 -520 Q 110 -528 116 -522" {...line} />;
    case "o":
      return <ellipse cx={88} cy={-520} rx={11} ry={14} {...inked(palette.mouthIn, 4)} />;
    case "flat":
      return <path d="M 66 -524 L 112 -526" {...line} />;
    case "smile":
    default:
      return <path d="M 62 -530 Q 88 -510 116 -532" {...line} />;
  }
};

export const Farmer: React.FC<FarmerProps> = ({
  pose = "proud",
  poseKeys,
  outfit = "overalls",
  holding,
  paperContent,
  eyes,
  brows,
  mouth,
  lookAt,
  seed = "farmer",
  rattle = 0,
  sweat = false,
  ...placement
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = SKINS[Math.floor(random(`${seed}-skin`) * SKINS.length)];
  const tash = TASHES[Math.floor(random(`${seed}-tash`) * TASHES.length)];
  const b = poseKeys && poseKeys.length ? keyedBlend(frame, fps, poseKeys) : { from: pose, to: pose, t: 1 };
  const A = POSES[b.from];
  const B = POSES[b.to];
  const t = b.t;
  const lp = (a: Pt, c: Pt) => pt(lerp(a.x, c.x, t), lerp(a.y, c.y, t));
  const cur = t < 0.5 ? A : B;
  const front = lp(A.front, B.front);
  const back = lp(A.back, B.back);
  const lean = lerp(A.lean, B.lean, t);
  const tilt = lerp(A.tilt, B.tilt, t);
  const look = lookAt ?? lp(A.look, B.look);
  const eyeKind = eyes ?? cur.eyes;
  const browKind = brows ?? cur.brows;
  const mouthKind = mouth ?? cur.mouth;
  const shut = blink(frame, fps, `${seed}-blink`) > 0.5 && eyeKind !== "happy";
  const breath = Math.sin((frame / fps) * Math.PI * 2 * 0.3) * 2;
  const suit = outfit === "suit";
  const top = suit ? C.suit : C.shirt;
  const sleeve = suit ? C.suit : C.shirt;
  const thing = holding ?? (cur === POSES.proud || cur === POSES.leanHoe ? "hoe" : cur === POSES.tea ? "cup" : cur === POSES.aim ? "rifle" : cur === POSES.holdPaper ? "paper" : "none");
  const fh = add(FRONT_SH, front);
  const bh = add(BACK_SH, back);
  const [nd, nr, fd, fr] = BROWS[browKind];

  const leaning = cur === POSES.leanHoe;
  const hoeFrom = leaning ? pt(bh.x + 30, bh.y - 46) : pt(bh.x + 6, bh.y - 300);
  const hoeToX = leaning ? bh.x + 150 : bh.x + 10;

  return (
    <RigFrame {...placement} bounds={BOUNDS} name="Farmer">
      <g>
        {/* hoe behind the body in proud / leanHoe (drawn in world space: the blade sits on the ground) */}
        {thing === "hoe" ? (
          <g transform={`rotate(${lean} 0 -300)`}>
            <Hoe from={hoeFrom} to={pt(hoeToX, -10)} />
          </g>
        ) : null}
        <g transform={`rotate(${lean} 0 -300)`}>
          <Arm sh={BACK_SH} hand={back} bend={cur.bb} skin={skin} sleeve={sleeve} rolled={!suit} />
        </g>
        {/* legs */}
        <path d="M -54 -310 L -50 -40 L -6 -40 L 0 -300 Z" {...inked(suit ? C.suitDark : C.denimDark)} />
        <path d="M 6 -300 L 14 -40 L 62 -40 L 66 -310 Z" {...inked(suit ? C.suit : C.denim)} />
        {suit ? null : (
          <g fill="none" stroke={C.denimDark} strokeWidth={4} strokeLinecap="round">
            <path d="M 18 -200 L 56 -200" />
            <path d="M 20 -120 Q 40 -112 58 -122" />
          </g>
        )}
        <path d="M -58 -44 L -2 -44 L 4 -4 L -64 -4 Z" {...inked(C.boots)} />
        <path d="M 10 -44 L 64 -44 L 92 -4 L 6 -4 Z" {...inked(C.boots)} />
        <g transform={`rotate(${lean} 0 -300) translate(0 ${breath})`}>
          {/* torso */}
          <path d="M -70 -488 C -86 -420 -84 -350 -70 -292 L 92 -292 C 104 -350 104 -420 90 -488 C 50 -506 -30 -506 -70 -488 Z" {...inked(top)} />
          {suit ? (
            <g>
              {/* shirt front, collar and tie under the jacket */}
              <path d="M 0 -500 L 28 -420 L 56 -500 Z" {...inked(colors.paper, 3.5)} />
              <path d="M 22 -470 L 36 -470 L 40 -400 L 28 -386 L 18 -400 Z" {...inked("#7C2E22", 3.5)} />
              <path d="M -4 -500 L 26 -404 L -10 -460 Z" {...inked(C.suitDark, 3.5)} />
              <path d="M 60 -500 L 30 -404 L 66 -460 Z" {...inked(C.suitDark, 3.5)} />
              <circle cx={30} cy={-350} r={6} fill={palette.ink} />
              <circle cx={30} cy={-320} r={6} fill={palette.ink} />
            </g>
          ) : (
            <g>
              {/* checked shirt peeking above the bib */}
              <path d="M -40 -486 L -36 -460 M 0 -496 L 2 -470 M 50 -496 L 48 -470" stroke={C.shirtCheck} strokeWidth={5} />
              {/* collar */}
              <path d="M -2 -506 L 22 -476 L 30 -504 Z" {...inked(C.shirt, 3.5)} />
              <path d="M 34 -504 L 46 -476 L 66 -500 Z" {...inked(C.shirt, 3.5)} />
              {/* overall bib + straps */}
              <path d="M -56 -452 L 82 -452 L 90 -292 L -66 -292 Z" {...inked(C.denim)} />
              <path d="M -56 -452 L -64 -500" stroke={palette.ink} strokeWidth={22} strokeLinecap="round" />
              <path d="M -56 -452 L -64 -500" stroke={C.denim} strokeWidth={13} strokeLinecap="round" />
              <path d="M 80 -452 L 74 -502" stroke={palette.ink} strokeWidth={22} strokeLinecap="round" />
              <path d="M 80 -452 L 74 -502" stroke={C.denim} strokeWidth={13} strokeLinecap="round" />
              <circle cx={-52} cy={-440} r={8} {...inked(C.brass, 3)} />
              <circle cx={78} cy={-440} r={8} {...inked(C.brass, 3)} />
              {/* bib pocket */}
              <path d="M 40 -414 L 76 -414 L 74 -372 L 42 -372 Z" fill="none" stroke={C.denimDark} strokeWidth={4} />
            </g>
          )}
          {/* the medals: pinned proudly on the bib / lapel */}
          <Medal x={suit ? -40 : 2} y={suit ? -430 : -416} stripes={["#B23A2E", "#E9DCC0"]} star />
          <Medal x={suit ? -8 : 36} y={suit ? -426 : -412} stripes={["#2E5E8F", "#E2B54A"]} />
          <Medal x={suit ? 70 : 70} y={suit ? -430 : -416} stripes={["#5E7F3A", "#B23A2E"]} />

          {/* head */}
          <g transform={`rotate(${tilt} 20 -500)`}>
            {/* neck */}
            <rect x={6} y={-536} width={44} height={44} {...inked(skin)} />
            {/* face: long, sun-tanned */}
            <path d="M -54 -600 C -56 -660 -20 -690 30 -690 C 88 -690 118 -650 116 -590 C 114 -536 82 -500 34 -500 C -16 -500 -52 -540 -54 -600 Z" {...inked(skin)} />
            {/* grey sideburn and ear */}
            <path d="M -50 -620 L -34 -620 L -36 -560 L -52 -572 Z" fill={tash} />
            <ellipse cx={-50} cy={-590} rx={18} ry={24} {...inked(skin)} />
            <path d="M -54 -600 Q -42 -590 -52 -578" fill="none" stroke={palette.ink} strokeWidth={3.5} />
            {/* eyes */}
            <FarmerEye c={EYE_N} rx={14} ry={17} kind={eyeKind} look={look} shut={shut} far={false} skin={skin} />
            <FarmerEye c={EYE_F} rx={12} ry={16} kind={eyeKind} look={look} shut={shut} far skin={skin} />
            {/* brows: bushy */}
            <g transform={`translate(0 ${nd}) rotate(${nr} ${EYE_N.x} ${EYE_N.y - 32})`}>
              <rect x={EYE_N.x - 22} y={EYE_N.y - 42} width={44} height={14} rx={6} {...inked(tash, 3.5)} />
            </g>
            <g transform={`translate(0 ${fd}) rotate(${fr} ${EYE_F.x} ${EYE_F.y - 32})`}>
              <rect x={EYE_F.x - 18} y={EYE_F.y - 40} width={36} height={13} rx={6} {...inked(tash, 3.5)} />
            </g>
            {/* big sunburnt nose */}
            <ellipse cx={106} cy={-574} rx={26} ry={22} {...inked("#C9785A")} />
            <Mouth kind={mouthKind} />
            {/* bushy moustache over the mouth */}
            <path d="M 54 -548 C 62 -568 92 -566 104 -552 C 118 -566 146 -560 146 -540 C 132 -534 116 -536 104 -544 C 88 -532 66 -532 54 -548 Z" {...inked(tash, 4)} />
            {/* the slouch hat: crown with a dent, band, wide brim, left side pinned up with a plain badge */}
            <path d="M -40 -664 C -44 -718 -6 -744 34 -744 C 72 -744 104 -722 102 -664 Z" {...inked(C.hat)} />
            <path d="M 12 -730 Q 34 -716 56 -730" fill="none" stroke={C.hatDark} strokeWidth={5} strokeLinecap="round" />
            <rect x={-42} y={-684} width={146} height={20} {...inked(C.hatBand, 3.5)} />
            <ellipse cx={34} cy={-664} rx={132} ry={17} {...inked(C.hat)} />
            <path d="M -96 -664 C -108 -700 -102 -736 -84 -756 C -66 -736 -58 -700 -58 -664 Z" {...inked(C.hat)} />
            <circle cx={-82} cy={-712} r={11} {...inked(C.brass, 3)} />
            {sweat ? (
              <g transform="translate(-12 -640)">
                <path d="M 0 -22 C 10 -6 14 4 0 14 C -14 4 -10 -6 0 -22 Z" fill="#BFE3F2" stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" />
              </g>
            ) : null}
          </g>

          {/* things held in front */}
          {thing === "rifle" ? <Rifle butt={pt(BACK_SH.x - 20, BACK_SH.y + 30)} dir={-6} /> : null}
          {thing === "paper" ? (
            <g transform={`translate(${(fh.x + bh.x) / 2 + 90} ${(fh.y + bh.y) / 2 + 20}) rotate(-4)`}>
              <rect x={-130} y={-100} width={260} height={200} rx={6} {...inked(colors.paper)} />
              {paperContent}
            </g>
          ) : null}
          {thing === "cup" ? <Cup x={fh.x + 20} y={fh.y - 4} rattle={rattle} frame={frame} /> : null}
        </g>
        <g transform={`rotate(${lean} 0 -300) translate(0 ${breath})`}>
          <Arm sh={FRONT_SH} hand={front} bend={cur.fb} skin={skin} sleeve={sleeve} rolled={!suit} />
        </g>
      </g>
    </RigFrame>
  );
};

/** A child-like crayon drawing of a machine gun (for the paper in holdPaper). Rig units. */
export const CrayonGun: React.FC = () => (
  <g stroke="#3A5BA8" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M -96 6 L -40 0 L -40 -22 L 70 -26 L 70 -6 L 104 -8" />
    <path d="M -40 0 L 70 -6" />
    <path d="M -40 2 L -54 50 L -36 52 L -24 4" />
    <path d="M -2 -24 L -6 -44 L 26 -46 L 22 -26" stroke="#C9573A" />
    <path d="M 108 -22 L 128 -32 M 110 -8 L 134 -8 M 108 6 L 128 16" stroke="#E2A23A" />
    <path d="M -80 60 Q -60 74 -40 60" stroke="#5E9F3A" />
    <text x={20} y={78} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={30} fill="#C9573A" stroke="none" transform="rotate(-6 20 78)">
      PLEASE!
    </text>
  </g>
);

/** The ammunition invoice (for the paper in holdPaper). Rig units. */
export const InvoiceSheet: React.FC = () => (
  <g>
    <text x={0} y={-56} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={34} fill={palette.ink}>
      INVOICE
    </text>
    <path d="M -100 -40 L 100 -40" stroke={palette.ink} strokeWidth={3} />
    <text x={0} y={2} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={24} fill={palette.ink}>
      AMMUNITION:
    </text>
    <text x={0} y={58} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={52} fill={colors.stamp} stroke={palette.ink} strokeWidth={2} paintOrder="stroke">
      YOU PAY
    </text>
  </g>
);
