// Film F01 (Mona Lisa): the period cast wrapper around the house-style kit Character (kit.tsx is
// imported, never edited). Layers, all in the kit's rig space (ground 0, y up negative):
//   back arm (+ back prop) -> kit Character (arms hidden, so we can dress it) -> costume overlays
//   (smock buttons, lapels, robes, stripes, belly) -> `between` (things clamped under the arm)
//   -> front arm (+ front prop). Hats, moustaches and beards ride in head space (headOverlay),
// so they tilt with the head.
import React from "react";
import { Character, Head, INK, LINE, inked, rig, type Arms, type Expr, type Look, type MouthKind, type Pt } from "../../../sketch/kit";
import { Hat, type HatKind, Stache, type StacheKind, Beard, type BeardKind, Fringe, type FringeKind } from "./costume";

export type Outfit = "plain" | "smock" | "suit" | "uniform" | "robe" | "stripes" | "waistcoat" | "overalls" | "dress" | "frock" | "apron";

export type CastMember = {
  look: Look;
  outfit?: Outfit;
  /** Second colour for the outfit (shirt under a suit, tie, trim). */
  shirt?: string;
  tie?: string;
  trim?: string;
  hat?: HatKind;
  hatColor?: string;
  stache?: StacheKind;
  stacheColor?: string;
  beard?: BeardKind;
  fringe?: FringeKind;
  /** Height factor (Peruggia is small: 0.84). */
  height?: number;
  /** Head scale on top of the kit head (Apollinaire's big round head). */
  headScale?: number;
  /** Heavy build: a belly drawn over the torso (0..1). */
  belly?: number;
  /** Long sleeves down the forearm (0 = kit short sleeve, 1 = to the wrist). */
  sleeve?: number;
  ears?: number;
  /** Adult face lines (cheek folds) so a short caricature never reads as a child. */
  lines?: boolean;
};

const SHOULDER_W = 128;
const WAIST_W = 205;
const BULGE = 26;
const TORSO_H = 200;
const LIMB_W = 30;
const HAND_R = 21;

const strokeP = (w: number, color = INK) => ({ fill: "none", stroke: color, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
const Limb: React.FC<{ d: string; w: number; color: string; dash?: string; dashColor?: string }> = ({ d, w, color, dash, dashColor }) => (
  <>
    <path d={d} {...strokeP(w + LINE * 2)} />
    <path d={d} {...strokeP(w, color)} />
    {dash ? <path d={d} {...strokeP(w, dashColor ?? INK)} strokeLinecap="butt" strokeDasharray={dash} /> : null}
  </>
);

export const torsoPath = (stance: "stand" | "sit" = "stand") => {
  const { hipY, shY } = rig(stance);
  const tw = SHOULDER_W / 2;
  const ww = WAIST_W / 2;
  const r = 36;
  return `M ${-ww} ${hipY + 22} C ${-ww - BULGE} ${hipY - TORSO_H * 0.45}, ${-tw} ${shY + r * 1.3}, ${-tw} ${shY + r} Q ${-tw} ${shY} ${-tw + r} ${shY} L ${tw - r} ${shY} Q ${tw} ${shY} ${tw} ${shY + r} C ${tw} ${shY + r * 1.3}, ${ww + BULGE} ${hipY - TORSO_H * 0.45}, ${ww} ${hipY + 22} Z`;
};

let clipN = 0;

/** Costume overlay in rig space, drawn over the kit torso. */
const CostumeLayer: React.FC<{ c: CastMember; stance: "stand" | "sit" }> = ({ c, stance }) => {
  const { hipY, shY } = rig(stance);
  const tw = SHOULDER_W / 2;
  const top = c.look.top;
  const id = `f01t${clipN++}`;
  const belly = c.belly ? (
    <ellipse cx={30} cy={hipY - 60} rx={100 + c.belly * 30} ry={95 + c.belly * 20} {...inked(c.outfit === "waistcoat" || c.outfit === "suit" ? c.trim ?? top : top)} />
  ) : null;
  switch (c.outfit) {
    case "smock":
      return (
        <g>
          {belly}
          <path d={`M ${-tw * 0.42} ${shY + 2} L ${tw * 0.1} ${shY + 44} L ${tw * 0.5} ${shY + 2}`} {...inked(c.shirt ?? "#E4DED0", 4)} />
          {[shY + 60, shY + 104, shY + 148].map((y) => <circle key={y} cx={14} cy={y} r={5} {...inked("#E9E3D6", 3)} />)}
          <path d={`M -70 ${hipY - 40} l 56 0 l -4 46 l -48 0 Z`} fill="none" stroke="#B9B2A4" strokeWidth={3.5} strokeLinejoin="round" />
          <circle cx={58} cy={hipY - 20} r={6} fill="#9CB4C9" />
          <circle cx={-30} cy={shY + 90} r={4} fill="#D9B36A" />
        </g>
      );
    case "suit":
    case "frock":
      return (
        <g>
          <path d={`M ${-tw * 0.38} ${shY + 2} L ${tw * 0.16} ${shY + 96} L ${tw * 0.58} ${shY + 2} Z`} {...inked(c.shirt ?? "#F4F1EA", 4)} />
          <path d={`M ${tw * 0.1} ${shY + 10} L ${tw * 0.26} ${shY + 10} L ${tw * 0.3} ${shY + 74} L ${tw * 0.18} ${shY + 90} L ${tw * 0.06} ${shY + 74} Z`} {...inked(c.tie ?? "#7B2D35", 3.5)} />
          {belly}
          <path d={`M ${-tw * 0.4} ${shY + 2} L ${tw * 0.08} ${shY + 100} L ${-tw * 0.1} ${shY + 104} Z`} {...inked(top, 3.5)} />
          <path d={`M ${tw * 0.6} ${shY + 2} L ${tw * 0.22} ${shY + 100} L ${tw * 0.42} ${shY + 104} Z`} {...inked(top, 3.5)} />
          {[shY + 128, shY + 166].map((y) => <circle key={y} cx={20} cy={y} r={5} fill={INK} />)}
          {c.outfit === "frock" ? <path d={`M -100 ${hipY + 14} L -108 ${hipY + 120} L -40 ${hipY + 110} L -30 ${hipY + 20} Z`} {...inked(top, 4)} /> : null}
        </g>
      );
    case "waistcoat":
      return (
        <g>
          {belly}
          <path d={`M ${-tw * 0.7} ${shY + 20} L ${tw * 0.14} ${shY + 70} L ${tw * 0.85} ${shY + 20} L 78 ${hipY + 10} L -78 ${hipY + 10} Z`} {...inked(c.trim ?? "#6B4E3A", 4)} />
          <path d={`M ${-tw * 0.36} ${shY + 2} L ${tw * 0.14} ${shY + 66} L ${tw * 0.6} ${shY + 2}`} {...inked(top, 3.5)} />
          {[shY + 100, shY + 136, shY + 172].map((y) => <circle key={y} cx={14} cy={y} r={4.5} fill="#D9B36A" stroke={INK} strokeWidth={2} />)}
          <path d={`M 18 ${shY + 140} Q 50 ${shY + 168} 74 ${shY + 140}`} {...strokeP(3, "#D9B36A")} />
          {c.tie ? <path d={`M ${tw * 0.02} ${shY + 8} L ${tw * 0.3} ${shY + 8} L ${tw * 0.26} ${shY + 22} L ${tw * 0.06} ${shY + 22} Z`} {...inked(c.tie, 3)} /> : null}
        </g>
      );
    case "uniform":
      return (
        <g>
          {belly}
          <path d={`M ${-tw * 0.4} ${shY + 2} L ${tw * 0.6} ${shY + 2} L ${tw * 0.5} ${shY + 26} L ${-tw * 0.3} ${shY + 26} Z`} {...inked(c.trim ?? "#B83A3A", 3.5)} />
          {[shY + 56, shY + 96, shY + 136].map((y) => <circle key={y} cx={16} cy={y} r={6} {...inked("#E2B94B", 2.5)} />)}
          <rect x={-104} y={hipY - 46} width={212} height={22} {...inked("#2A2622", 3.5)} />
          <rect x={4} y={hipY - 50} width={26} height={30} rx={3} {...inked("#E2B94B", 3)} />
        </g>
      );
    case "robe":
      return (
        <g>
          <path d={`M -96 ${hipY + 10} L -112 -8 L 116 -8 L 100 ${hipY + 10} Z`} {...inked(top)} />
          {belly}
          <path d={`M -2 ${shY + 8} L 46 ${shY + 8} L 42 ${shY + 74} L 22 ${shY + 64} L 2 ${shY + 74} Z`} {...inked(c.shirt ?? "#F4F1EA", 3.5)} />
          <path d={`M -60 ${shY + 30} Q -70 ${hipY - 60} -64 ${hipY + 10} M 90 ${shY + 30} Q 98 ${hipY - 60} 94 ${hipY + 10}`} {...strokeP(3, "#3A3A44")} />
        </g>
      );
    case "stripes":
      return (
        <g>
          <clipPath id={id}><path d={torsoPath(stance)} /></clipPath>
          <g clipPath={`url(#${id})`}>
            {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-140} y={shY + 18 + i * 26} width={300} height={11} fill={c.trim ?? "#2C3E66"} />)}
          </g>
          <path d={torsoPath(stance)} {...strokeP(LINE)} />
        </g>
      );
    case "overalls":
      return (
        <g>
          {belly}
          <path d={`M -60 ${shY + 70} L 76 ${shY + 70} L 90 ${hipY + 22} L -80 ${hipY + 22} Z`} {...inked(c.trim ?? top, 4)} />
          <path d={`M -48 ${shY + 72} L -38 ${shY + 4} M 66 ${shY + 72} L 50 ${shY + 4}`} {...strokeP(12, INK)} />
          <path d={`M -48 ${shY + 72} L -38 ${shY + 4} M 66 ${shY + 72} L 50 ${shY + 4}`} {...strokeP(6, c.trim ?? top)} />
          <rect x={-20} y={shY + 92} width={52} height={40} rx={4} fill="none" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "dress":
      return (
        <g>
          <path d={`M -96 ${hipY} Q -150 ${hipY + 120} -150 -6 L 160 -6 Q 160 ${hipY + 120} 104 ${hipY} Z`} {...inked(top)} />
          <path d={`M -130 -40 Q 6 -20 140 -40`} {...strokeP(4, c.trim ?? "#F4F1EA")} />
          <path d={`M ${-tw * 0.34} ${shY + 3} Q 8 ${shY + 40} ${tw * 0.5} ${shY + 3}`} {...strokeP(6, c.trim ?? "#F4F1EA")} />
        </g>
      );
    case "apron":
      return (
        <g>
          <path d={`M -60 ${shY + 60} L 80 ${shY + 60} L 100 ${hipY + 100} L -80 ${hipY + 100} Z`} {...inked(c.trim ?? "#F4F1EA", 4)} />
          <path d={`M -60 ${shY + 60} L -40 ${shY + 4} M 80 ${shY + 60} L 56 ${shY + 4}`} {...strokeP(4)} />
        </g>
      );
    default:
      return belly;
  }
};

export type PersonProps = {
  c: CastMember;
  x: number;
  y: number;
  /** Base scale; multiplied by the member's height factor. */
  s: number;
  f?: 1 | -1;
  e: Expr;
  mouth?: MouthKind;
  stance?: "stand" | "sit";
  arms: Arms & { frontBehind?: boolean };
  frontProp?: React.ReactNode;
  backProp?: React.ReactNode;
  /** Draw the front prop over the hand (things held in front of the fist). */
  propOver?: boolean;
  backPropOver?: boolean;
  /** Drawn in rig space between the torso and the front arm (a bundle under the arm). */
  between?: React.ReactNode;
  /** Drawn in rig space before everything (behind the character). */
  behind?: React.ReactNode;
  lean?: number;
  sink?: number;
  headOverlay?: React.ReactNode;
  /** Hide the hat (indoors / knocked off). */
  noHat?: boolean;
  /** Extra hat lift/tilt (hat raised, hat flying). */
  hatLift?: number;
  /** Rotate the whole character (degrees) around the feet. */
  rot?: number;
  /** Uniform squash: x stretch, y squash. */
  squash?: number;
  /**
   * Animated legs (stand only; added for the F01 animation, off by default so the stills are unchanged):
   * [dx, lift] per leg in rig units, `toe` tilts the shoes (deg, tiptoe). When set, the kit's fixed legs are
   * clipped away below the hem and these are drawn instead.
   */
  legs?: { back: Pt; front: Pt; toe?: number };
};

/** Scene point of a rig point for a placed person. */
export const at = (p: { x: number; y: number; s: number; f?: 1 | -1; c: CastMember }, pt: Pt): Pt => {
  const k = p.s * (p.c.height ?? 1);
  return [p.x + (p.f ?? 1) * pt[0] * k, p.y + pt[1] * k];
};
/** Head centre in scene space. */
export const headAt = (p: { x: number; y: number; s: number; f?: 1 | -1; c: CastMember }, stance: "stand" | "sit" = "stand") => at(p, rig(stance).head);

export const Person: React.FC<PersonProps> = ({ c, x, y, s, f = 1, e, mouth, stance = "stand", arms, frontProp, backProp, propOver, backPropOver, between, behind, lean = 0, sink = 0, headOverlay, noHat, hatLift = 0, rot = 0, squash = 1, legs }) => {
  const legClip = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const k = s * (c.height ?? 1);
  const R = rig(stance, sink);
  const look: Look = { ...c.look, mustache: c.stache ? undefined : c.look.mustache };
  const hs = c.headScale ?? 1;
  const overlay = (
    <g>
      {c.ears ? <g><ellipse cx={-98} cy={8} rx={17.7 * c.ears} ry={23.5 * c.ears} {...inked(c.look.skin)} /><path d={`M -104 ${-14 * c.ears} Q ${-90} 6 -102 ${22 * c.ears}`} {...strokeP(3)} /></g> : null}
      {c.fringe ? <Fringe kind={c.fringe} color={c.look.hairColor} /> : null}
      {c.lines ? <path d="M 16 28 Q 6 56 22 80 M 92 24 Q 104 54 90 78" {...strokeP(3.5)} opacity={0.55} /> : null}
      {c.beard ? <Beard kind={c.beard} color={c.stacheColor ?? c.look.hairColor} /> : null}
      {c.stache ? <Stache kind={c.stache} color={c.stacheColor ?? c.look.hairColor} /> : null}
      {c.hat && !noHat ? <g transform={`translate(0 ${-hatLift}) rotate(${hatLift * 0.15})`}><Hat kind={c.hat} color={c.hatColor} /></g> : null}
      {headOverlay}
    </g>
  );
  const sleeveCol = c.look.sleeve ?? c.look.cardigan ?? c.look.top;
  const stripes = c.outfit === "stripes";
  const sleeveFrac = c.sleeve ?? (c.outfit && c.outfit !== "plain" && c.outfit !== "stripes" ? 0.75 : 0);
  const arm = (sh: Pt, el: Pt, ha: Pt, prop: React.ReactNode, over: boolean) => {
    const d = `M ${sh[0]} ${sh[1]} L ${el[0]} ${el[1]} L ${ha[0]} ${ha[1]}`;
    const upper: Pt = [sh[0] + (el[0] - sh[0]) * 0.68, sh[1] + (el[1] - sh[1]) * 0.68];
    const fore: Pt = [el[0] + (ha[0] - el[0]) * sleeveFrac, el[1] + (ha[1] - el[1]) * sleeveFrac];
    const sd = sleeveFrac > 0 ? `M ${sh[0]} ${sh[1]} L ${el[0]} ${el[1]} L ${fore[0]} ${fore[1]}` : `M ${sh[0]} ${sh[1]} L ${upper[0]} ${upper[1]}`;
    const propG = prop ? <g transform={`translate(${ha[0]} ${ha[1]}) scale(${f} 1)`}>{prop}</g> : null;
    return (
      <g>
        <Limb d={d} w={LIMB_W * 0.72} color={c.look.skin} />
        <Limb d={sd} w={LIMB_W} color={sleeveCol} dash={stripes ? "11 15" : undefined} dashColor={c.trim ?? "#2C3E66"} />
        {!over ? propG : null}
        <circle cx={ha[0]} cy={ha[1]} r={HAND_R} {...inked(c.look.skin)} />
        {over ? propG : null}
      </g>
    );
  };
  const frontArm = !arms.frontHidden ? arm(R.frontShoulder, arms.frontElbow, arms.frontHand, frontProp, !!propOver) : null;
  const ownLegs = legs && stance === "stand" ? legs : undefined;
  const ownLeg = (ox: number, l: Pt, back: boolean) => {
    // hip -> knee -> foot; a lifted foot bends the knee forward
    const hip: Pt = [ox, R.hipY + 10];
    const foot: Pt = [ox + 6 + l[0], -14 - l[1]];
    const knee: Pt = [(hip[0] + foot[0]) / 2 + l[1] * 0.55, (hip[1] + foot[1]) / 2];
    return (
      <g opacity={back ? 0.95 : 1}>
        <Limb d={`M ${hip[0]} ${hip[1]} Q ${knee[0]} ${knee[1]} ${foot[0]} ${foot[1]}`} w={LIMB_W * 1.25} color={c.look.bottom} />
        <ellipse cx={foot[0] + 20} cy={foot[1] + 4} rx={34} ry={16} transform={`rotate(${ownLegs?.toe ?? 0} ${foot[0]} ${foot[1]})`} {...inked(c.look.shoes)} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${f * k * (2 - squash)} ${k * squash})`}>
      <g transform={`rotate(${lean} 0 ${R.hipY})`}>
        {behind}
        {!arms.backHidden ? arm(R.backShoulder, arms.backElbow, arms.backHand, backProp, !!backPropOver) : null}
        {arms.frontBehind ? frontArm : null}
      </g>
      {ownLegs ? (
        <g>
          <g transform={`rotate(${lean} 0 ${R.hipY})`}>
            {ownLeg(-26, ownLegs.back, true)}
            {ownLeg(16, ownLegs.front, false)}
          </g>
          <clipPath id={`pl${legClip}`}>
            <rect x={-3000} y={-6000} width={6000} height={6000 + R.hipY + 22} transform={`rotate(${lean} 0 ${R.hipY})`} />
            {c.look.kurta ? <path d={`M -112 ${R.hipY + 20} L -110 ${R.hipY + 120} Q 0 ${R.hipY + 136} 110 ${R.hipY + 120} L 112 ${R.hipY + 20} Z`} transform={`rotate(${lean} 0 ${R.hipY})`} /> : null}
          </clipPath>
        </g>
      ) : null}
      <g clipPath={ownLegs ? `url(#pl${legClip})` : undefined}>
        <Character look={look} expr={e} mouth={mouth} stance={stance} arms={{ ...arms, frontHidden: true, backHidden: true }} x={0} y={0} scale={1} facing={1} sink={sink} lean={lean} headOverlay={hs === 1 ? overlay : undefined} />
      </g>
      <g transform={`rotate(${lean} 0 ${R.hipY})`}>
        <CostumeLayer c={c} stance={stance} />
        {hs !== 1 ? (
          <g transform={`translate(${R.head[0]} ${R.head[1] + 30 * (hs - 1)}) scale(${hs})`}>
            <Head look={look} expr={e} mouth={mouth} overlay={overlay} />
          </g>
        ) : null}
        {between}
        {!arms.frontBehind ? frontArm : null}
      </g>
    </g>
  );
};

// ---------- arm presets (stand; rig units) ----------
export const ARMS = {
  down: { frontElbow: [52, -280], frontHand: [70, -196], backElbow: [-46, -282], backHand: [-56, -198] },
  hips: { frontElbow: [128, -300], frontHand: [76, -236], backElbow: [-108, -300], backHand: [-74, -236] },
  shrug: { frontElbow: [140, -330], frontHand: [200, -410], backElbow: [-120, -330], backHand: [-170, -410] },
  heart: { frontElbow: [110, -260], frontHand: [56, -320], backElbow: [-46, -282], backHand: [-56, -198] },
  point: { frontElbow: [150, -380], frontHand: [270, -400], backElbow: [-46, -282], backHand: [-56, -198] },
  pointUp: { frontElbow: [120, -440], frontHand: [170, -560], backElbow: [-46, -282], backHand: [-56, -198] },
  thumbBack: { frontElbow: [120, -320], frontHand: [60, -430], backElbow: [-46, -282], backHand: [-56, -198] },
  behindBack: { frontElbow: [10, -270], frontHand: [-50, -240], backElbow: [-40, -280], backHand: [-70, -240], frontBehind: true },
  holdFront: { frontElbow: [110, -270], frontHand: [170, -320], backElbow: [60, -280], backHand: [150, -330] },
  holdUp: { frontElbow: [130, -340], frontHand: [180, -440], backElbow: [70, -340], backHand: [150, -450] },
  wave: { frontElbow: [150, -380], frontHand: [170, -500], backElbow: [-46, -282], backHand: [-56, -198] },
  armsFolded: { frontElbow: [110, -270], frontHand: [-30, -300], backElbow: [100, -300], backHand: [20, -330] },
  chin: { frontElbow: [120, -280], frontHand: [110, -420], backElbow: [60, -260], backHand: [120, -280] },
  writing: { frontElbow: [130, -260], frontHand: [200, -270], backElbow: [80, -270], backHand: [180, -260] },
  cheer: { frontElbow: [120, -460], frontHand: [150, -580], backElbow: [-110, -460], backHand: [-140, -580] },
} satisfies Record<string, Arms & { frontBehind?: boolean }>;

// ---------- expressions ----------
export const X = {
  neutral: { lid: 0.2, eyeScale: 1, pupilScale: 1, look: [0.5, 0.1], brows: [[0, 0.05], [0, 0.05]], mouth: "neutral", tilt: 0 },
  beam: { lid: 0.88, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.35, 0.5], [0.35, 0.5]], mouth: "beam", tilt: -6, blush: true },
  kind: { lid: 0.3, eyeScale: 1.05, pupilScale: 1.05, look: [0.6, 0.1], brows: [[0.4, 0.45], [0.4, 0.45]], mouth: "grin", tilt: -5, blush: true },
  smile: { lid: 0.25, eyeScale: 1, pupilScale: 1, look: [0.6, 0.1], brows: [[0.2, 0.3], [0.2, 0.3]], mouth: "smile", tilt: -3 },
  panic: { lid: 0, eyeScale: 1.25, pupilScale: 0.5, look: [0.6, 0.2], brows: [[0.85, 0.05], [0.85, 0.05]], mouth: "grimace", tilt: -3, sweat: true, tremble: true },
  casual: { lid: 0.3, eyeScale: 1.12, pupilScale: 0.6, look: [-0.8, -0.2], brows: [[0.55, 0.2], [0.55, 0.2]], mouth: "forced", tilt: 6, sweat: true },
  sidelong: { lid: 0.35, eyeScale: 1.08, pupilScale: 0.75, look: [1, 0.1], brows: [[0.3, 0.1], [0.3, 0.1]], mouth: "tiny", tilt: 4, sweat: true },
  proud: { lid: 0.55, eyeScale: 1, pupilScale: 1, look: [0.6, -0.3], brows: [[0.1, 0.5], [0.1, 0.5]], mouth: "smirk", tilt: -10 },
  smug: { lid: 0.5, eyeScale: 1, pupilScale: 1, look: [0.8, 0], brows: [[-0.05, 0.1], [0.3, 0.75]], mouth: "smirk", tilt: -6 },
  bored: { lid: 0.6, eyeScale: 1, pupilScale: 0.9, look: [-0.6, 0.1], brows: [[0, 0], [0.1, 0.2]], mouth: "flat", tilt: 4 },
  sinking: { lid: 0, eyeScale: 1.15, pupilScale: 0.55, look: [0.2, 0.8], brows: [[0.7, 0], [0.7, 0]], mouth: "o", tilt: 6, sweat: true },
  shocked: { lid: 0, eyeScale: 1.3, pupilScale: 0.45, look: [0.5, 0], brows: [[0.9, 0.8], [0.9, 0.8]], mouth: "D", tilt: -2 },
  jawDrop: { lid: 0, eyeScale: 1.25, pupilScale: 0.5, look: [0.9, 0], brows: [[0.9, 0.6], [0.9, 0.6]], mouth: "whoop", tilt: 0 },
  pale: { lid: 0.3, eyeScale: 1.1, pupilScale: 0.5, look: [0.6, 0.2], brows: [[0.6, -0.05], [0.6, -0.05]], mouth: "wavy", tilt: 3, sweat: true },
  hurt: { lid: 0.25, eyeScale: 1.1, pupilScale: 0.8, look: [0.4, 0.6], brows: [[0.7, -0.1], [0.7, -0.1]], mouth: "frown", tilt: 6, blush: true },
  laugh: { lid: 1, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.4, 0.6], [0.4, 0.6]], mouth: "cheer", tilt: -10 },
  chuckle: { lid: 1, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.3, 0.4], [0.3, 0.4]], mouth: "grin", tilt: -6 },
  admire: { lid: 0.5, eyeScale: 1, pupilScale: 1.1, look: [0.7, -0.4], brows: [[0.4, 0.5], [0.4, 0.5]], mouth: "smile", tilt: -6, blush: true },
  focused: { lid: 0.35, eyeScale: 1, pupilScale: 0.8, look: [1, 0.3], brows: [[-0.3, 0.2], [-0.3, 0.2]], mouth: "flat", tilt: 4 },
  strain: { lid: 0.7, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[-0.4, 0.3], [-0.4, 0.3]], mouth: "grimace", tilt: 10, sweat: true, tremble: true },
  deflated: { lid: 0.55, eyeScale: 1, pupilScale: 0.6, look: [0.3, 0.6], brows: [[0.5, -0.3], [0.5, -0.3]], mouth: "frown", tilt: 8 },
  blank: { lid: 0.1, eyeScale: 1.15, pupilScale: 0.35, look: [0.2, 0], brows: [[0.2, 0.2], [0.2, 0.2]], mouth: "flat", tilt: 0 },
  unblinking: { lid: 0, eyeScale: 1.1, pupilScale: 0.55, look: [1, 0], brows: [[0, 0], [0, 0]], mouth: "flat", tilt: 0 },
  eyebrow: { lid: 0.2, eyeScale: 1.05, pupilScale: 0.7, look: [1, 0.3], brows: [[-0.2, -0.1], [1.6, 2.2]], mouth: "flat", tilt: -4 },
  dreamy: { lid: 0.85, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.5, 0.4], [0.5, 0.4]], mouth: "beam", tilt: -10, blush: true },
  wonder: { lid: 0, eyeScale: 1.2, pupilScale: 1.2, look: [0.8, 0.3], brows: [[0.6, 0.5], [0.6, 0.5]], mouth: "o", tilt: 0, sparkle: 1 },
  triumph: { lid: 0.3, eyeScale: 1.05, pupilScale: 0.9, look: [0.9, -0.2], brows: [[0.3, 0.7], [0.3, 0.7]], mouth: "grin", tilt: -8 },
  evasive: { lid: 0.2, eyeScale: 1.1, pupilScale: 0.6, look: [-0.2, -1], brows: [[0.5, 0.2], [0.5, 0.2]], mouth: "flat", tilt: -12, sweat: true },
  polite: { lid: 0.45, eyeScale: 1, pupilScale: 0.9, look: [0.8, 0.1], brows: [[0.3, 0.35], [0.3, 0.35]], mouth: "smile", tilt: 5 },
  weep: { lid: 1, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.9, -0.2], [0.9, -0.2]], mouth: "cheer", tilt: 10 },
  stern: { lid: 0.4, eyeScale: 1, pupilScale: 0.8, look: [0.9, 0], brows: [[-0.35, 0.2], [-0.35, 0.2]], mouth: "flat", tilt: 0 },
  tired: { lid: 0.92, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.3, -0.2], [0.3, -0.2]], mouth: "wavy", tilt: 8 },
  offended: { lid: 0.1, eyeScale: 1.2, pupilScale: 0.5, look: [-1, 0], brows: [[0.9, 0.3], [0.9, 0.3]], mouth: "o", tilt: -12 },
  confused: { lid: 0.15, eyeScale: 1.05, pupilScale: 0.7, look: [1, -0.1], brows: [[-0.2, 0.3], [0.9, 1.1]], mouth: "wavy", tilt: -8 },
} satisfies Record<string, Expr>;

export const xp = (base: Expr, over: Partial<Expr>): Expr => ({ ...base, ...over });
