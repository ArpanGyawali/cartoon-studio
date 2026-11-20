// Sketch kit (joke formats), chosen look 2026-11-20: house-style cast (big heads, pear bodies, block brows)
// on softened sitcom-style rooms. One parametric Character: stance, facing, arm targets, expression,
// props in hand. Faces are where the comedy lives: eyes, lids, pupils, brows, mouth, tilt, sweat.
// Lip sync: pass `mouth` as a Rhubarb shape (A-H, X) and it overrides the expression mouth.
import React from "react";
import { fonts } from "../theme";

// ---------- look tokens ----------
export const INK = "#1B1B1E";
export const LINE = 5;
const HEAD_RX = 118;
const HEAD_RY = 112;
const TORSO_H = 200;
const SHOULDER_W = 128;
const WAIST_W = 205;
const BULGE = 26;
const LEG = 190;
const LIMB_W = 30;
const HAND_R = 21;
const EYE_RX = 22;
const EYE_RY = 27;
const PUPIL = 9.5;
const EYE_SEP = 0.66;
const EYE_Y = -0.1;
const BROW_T = 15;
const MOUTH_W = 0.5;
const MOUTH_IN = "#6B2230";
const TONGUE = "#E77D7D";

export type Pt = [number, number];

export type Look = {
  skin: string;
  skinShade: string;
  hair: "messy" | "short" | "bun" | "bob";
  hairColor: string;
  hairStreak?: string;
  top: string;
  topTrim?: string;
  sleeve?: string;
  bottom: string;
  shoes: string;
  glasses?: boolean;
  bindi?: boolean;
  earrings?: string;
  sunglasses?: boolean;
  kurta?: boolean;
};

export type MouthKind =
  | "neutral" | "flat" | "grimace" | "smirk" | "smile" | "grin" | "open" | "o" | "wavy"
  | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "X";

export type Expr = {
  lid: number; // 0 open .. 1 closed (top lid)
  eyeScale: number;
  pupilScale: number;
  look: Pt; // -1..1, x + = facing direction
  brows: [Pt, Pt]; // [inner, outer] raise in eye heights; [back eye, front eye]
  mouth: MouthKind;
  tilt: number;
  sweat?: boolean;
  tremble?: boolean;
  blush?: boolean;
};

export const EXPR = {
  calm: { lid: 0.38, eyeScale: 1, pupilScale: 1, look: [0.5, 0.75], brows: [[0, 0.05], [0, 0.05]], mouth: "neutral", tilt: 4 },
  panic: { lid: 0, eyeScale: 1.22, pupilScale: 0.5, look: [0.6, 0.3], brows: [[0.8, 0.05], [0.8, 0.05]], mouth: "grimace", tilt: -3, sweat: true, tremble: true },
  smug: { lid: 0.45, eyeScale: 1, pupilScale: 1, look: [0.85, 0], brows: [[-0.05, 0.1], [0.3, 0.75]], mouth: "smirk", tilt: -6 },
  sinking: { lid: 0, eyeScale: 1.15, pupilScale: 0.55, look: [0.2, 0.85], brows: [[0.7, 0], [0.7, 0]], mouth: "o", tilt: 6, sweat: true },
  caught: { lid: 0, eyeScale: 1.2, pupilScale: 0.6, look: [-0.45, 0.05], brows: [[0.55, 0.1], [0.55, 0.1]], mouth: "wavy", tilt: 0, sweat: true },
  sip: { lid: 0.55, eyeScale: 1, pupilScale: 1, look: [0.6, 0.7], brows: [[0, 0.1], [0, 0.1]], mouth: "neutral", tilt: 6 },
} satisfies Record<string, Expr>;

export type Arms = { frontElbow: Pt; frontHand: Pt; backElbow: Pt; backHand: Pt; backHidden?: boolean; frontHidden?: boolean };

export type Prop =
  | { kind: "phoneBack"; hand: "front" | "back"; angle?: number; glow?: boolean }
  | { kind: "phoneScreen"; hand: "front" | "back"; angle?: number; content: React.ReactNode }
  | { kind: "mug"; hand: "front" | "back"; steam?: boolean };

export type CharacterProps = {
  look: Look;
  expr: Expr;
  mouth?: MouthKind;
  stance?: "stand" | "sit";
  arms: Arms;
  props?: Prop[];
  x: number;
  y: number;
  scale: number;
  facing: 1 | -1;
  sink?: number;
  lean?: number;
};

// ---------- geometry (rig units, ground 0, y up negative) ----------
export const rig = (stance: "stand" | "sit" = "stand", sink = 0) => {
  const hipY = stance === "stand" ? -LEG : -250;
  const shY = hipY - TORSO_H;
  const tw = SHOULDER_W / 2;
  return {
    hipY,
    shY,
    head: [10, shY - HEAD_RY * 0.88 + sink] as Pt,
    frontShoulder: [tw * 0.35, shY + 26] as Pt,
    backShoulder: [-tw * 0.2, shY + 22] as Pt,
  };
};

/** Scene position of a rig point. */
export const toScene = (c: { x: number; y: number; scale: number; facing: 1 | -1 }, p: Pt): Pt => [c.x + c.facing * p[0] * c.scale, c.y + p[1] * c.scale];

const stroke = (w: number, color = INK) => ({ fill: "none", stroke: color, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
export const inked = (fill: string, w = LINE) => ({ fill, stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const });

const Limb: React.FC<{ d: string; w: number; color: string }> = ({ d, w, color }) => (
  <>
    <path d={d} {...stroke(w + LINE * 2)} />
    <path d={d} {...stroke(w, color)} />
  </>
);

// ---------- face ----------
const Eye: React.FC<{ look: Look; e: Expr; cx: number; cy: number; k: number }> = ({ look, e, cx, cy, k }) => {
  const rx = EYE_RX * e.eyeScale * k;
  const ry = EYE_RY * e.eyeScale * k;
  const lw = 4;
  if (e.lid >= 0.92) return <path d={`M ${cx - rx} ${cy} Q ${cx} ${cy + ry * 0.6} ${cx + rx} ${cy}`} {...stroke(lw + 1)} />;
  const pr = PUPIL * e.pupilScale * k;
  const px = cx + e.look[0] * (rx - pr) * 0.85;
  const py = cy + e.look[1] * (ry - pr) * 0.7 + e.lid * ry * 0.3;
  const cut = cy - ry + 2 * ry * e.lid;
  const hw = rx * Math.sqrt(Math.max(0, 1 - ((cut - cy) / ry) ** 2));
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFFFFF" />
      <circle cx={px} cy={py} r={pr} fill={INK} />
      <circle cx={px + pr * 0.35} cy={py - pr * 0.35} r={Math.max(1.6, pr * 0.28)} fill="#FFFFFF" />
      {e.lid > 0.02 ? <path d={`M ${cx - hw} ${cut} A ${rx} ${ry} 0 ${cut > cy ? 1 : 0} 1 ${cx + hw} ${cut} Z`} {...inked(look.skin, lw)} /> : null}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} {...stroke(lw)} />
    </g>
  );
};

const Brow: React.FC<{ color: string; ex: number; topY: number; innerDir: 1 | -1; raise: Pt; k: number }> = ({ color, ex, topY, innerDir, raise, k }) => {
  const w = EYE_RX * 1.7 * k;
  const ix = ex + innerDir * w * 0.5;
  const ox = ex - innerDir * w * 0.5;
  const iy = topY - raise[0] * EYE_RY;
  const oy = topY - raise[1] * EYE_RY;
  return <path d={`M ${ox} ${oy} L ${ix} ${iy} L ${ix} ${iy - BROW_T} L ${ox} ${oy - BROW_T * 0.9} Z`} {...inked(color, 4)} />;
};

/** Mouth at (x, y) in head space. Rhubarb shapes A-H, X plus expression shapes. */
export const Mouth: React.FC<{ kind: MouthKind; x: number; y: number }> = ({ kind, x, y }) => {
  const w = HEAD_RX * MOUTH_W;
  const lw = 4.5;
  const open = (hw: number, top: number, bot: number, teeth = true, tongue = false) => (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M ${-hw} 0 Q 0 ${top} ${hw} 0 Q 0 ${bot} ${-hw} 0 Z`} {...inked(MOUTH_IN, lw)} />
      {tongue ? <path d={`M ${-hw * 0.45} ${bot * 0.62} Q 0 ${bot * 0.35} ${hw * 0.45} ${bot * 0.62} Q 0 ${bot * 0.95} ${-hw * 0.45} ${bot * 0.62} Z`} fill={TONGUE} /> : null}
      {teeth ? <path d={`M ${-hw * 0.78} ${top * 0.25} Q 0 ${top * 0.85} ${hw * 0.78} ${top * 0.25} L ${hw * 0.7} ${top * 0.1 + 6} Q 0 ${top * 0.4 + 7} ${-hw * 0.7} ${top * 0.1 + 6} Z`} fill="#FFFFFF" /> : null}
    </g>
  );
  switch (kind) {
    // Rhubarb (https://github.com/DanielSWolf/rhubarb-lip-sync#mouth-shapes)
    case "A": // M B P: closed, lips pressed
      return <path d={`M ${x - w * 0.3} ${y} Q ${x} ${y + 3} ${x + w * 0.3} ${y}`} {...stroke(lw + 1.5)} />;
    case "B": // most consonants: slightly open, teeth
      return open(w * 0.32, -6, 14);
    case "C": // EH AE: open
      return open(w * 0.36, -9, 26);
    case "D": // AA: wide open
      return open(w * 0.42, -12, 42, true, true);
    case "E": // AO ER: rounded
      return <ellipse cx={x} cy={y + 4} rx={w * 0.2} ry={w * 0.26} {...inked(MOUTH_IN, lw)} />;
    case "F": // UW OW W: puckered
      return (
        <g>
          <ellipse cx={x} cy={y + 2} rx={w * 0.15} ry={w * 0.16} {...inked(MOUTH_IN, lw)} />
          <path d={`M ${x - w * 0.2} ${y - 6} Q ${x - w * 0.24} ${y + 2} ${x - w * 0.2} ${y + 10}`} {...stroke(3)} />
        </g>
      );
    case "G": // F V: upper teeth on lower lip
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d={`M ${-w * 0.3} -2 Q 0 -6 ${w * 0.3} -2 Q 0 14 ${-w * 0.3} -2 Z`} {...inked(MOUTH_IN, lw)} />
          <rect x={-w * 0.2} y={-4} width={w * 0.4} height={8} rx={2} fill="#FFFFFF" />
        </g>
      );
    case "H": // L: tongue up behind teeth
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d={`M ${-w * 0.33} 0 Q 0 -8 ${w * 0.33} 0 Q 0 28 ${-w * 0.33} 0 Z`} {...inked(MOUTH_IN, lw)} />
          <path d={`M ${-w * 0.14} 4 Q 0 -2 ${w * 0.14} 4 L ${w * 0.1} 14 Q 0 18 ${-w * 0.1} 14 Z`} fill={TONGUE} />
        </g>
      );
    case "X":
    case "neutral":
      return <path d={`M ${x - w * 0.28} ${y} Q ${x} ${y + 5} ${x + w * 0.28} ${y - 1}`} {...stroke(lw)} />;
    case "flat":
      return <path d={`M ${x - w * 0.3} ${y + 2} Q ${x} ${y - 3} ${x + w * 0.3} ${y + 5}`} {...stroke(lw)} />;
    case "grimace": {
      const hw = w * 0.5;
      const h = w * 0.42;
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x={-hw} y={-h / 2} width={hw * 2} height={h} rx={h * 0.42} {...inked("#FFFFFF", lw)} />
          <path d={`M ${-hw + 2} 0 L ${hw - 2} 0`} {...stroke(3.2)} />
          {[-hw / 2, 0, hw / 2].map((dx) => <path key={dx} d={`M ${dx} ${-h / 2 + 2} L ${dx} ${h / 2 - 2}`} {...stroke(2.8)} />)}
        </g>
      );
    }
    case "smirk":
      return <path d={`M ${x - w * 0.32} ${y + 4} Q ${x + w * 0.05} ${y + 10} ${x + w * 0.38} ${y - 12}`} {...stroke(lw)} />;
    case "smile":
      return <path d={`M ${x - w * 0.38} ${y - 4} Q ${x} ${y + w * 0.34} ${x + w * 0.38} ${y - 4}`} {...stroke(lw)} />;
    case "grin":
      return open(w * 0.45, -4, 34, true, true);
    case "open":
      return open(w * 0.3, -10, 34, false, true);
    case "o":
      return <ellipse cx={x} cy={y + 4} rx={w * 0.11} ry={w * 0.14} {...inked(MOUTH_IN, lw)} />;
    case "wavy":
    default:
      return <path d={`M ${x - w * 0.3} ${y} q ${w * 0.1} -7 ${w * 0.2} 0 t ${w * 0.2} 0 t ${w * 0.2} 0`} {...stroke(lw)} />;
  }
};

export const Head: React.FC<{ look: Look; expr: Expr; mouth?: MouthKind }> = ({ look, expr: e, mouth }) => {
  const rx = HEAD_RX;
  const ry = HEAD_RY;
  const fx = rx * 0.3;
  const sep = EYE_SEP * rx;
  const ey = EYE_Y * ry;
  const e0 = fx - sep / 2;
  const e1 = fx + sep / 2;
  const browTop = ey - EYE_RY * e.eyeScale - EYE_RY * 0.3;
  const ear = (
    <>
      <ellipse cx={-rx * 0.8} cy={ry * 0.08} rx={rx * 0.15} ry={ry * 0.21} {...inked(look.skin)} />
      <path d={`M ${-rx * 0.83} ${ry * 0.0} Q ${-rx * 0.74} ${ry * 0.08} ${-rx * 0.82} ${ry * 0.18}`} {...stroke(3)} />
    </>
  );
  return (
    <g transform={`rotate(${e.tilt})`}>
      {look.hair === "bob" ? <path d={`M ${-rx * 1.16} ${ry * 0.72} A ${rx * 1.17} ${ry * 1.14} 0 1 1 ${rx * 1.1} ${ry * 0.62} L ${rx * 0.7} ${ry * 0.66} L ${-rx * 0.6} ${ry * 0.8} Z`} {...inked(look.hairColor)} /> : null}
      {look.hair === "bun" ? <circle cx={-rx * 0.5} cy={-ry * 0.9} r={rx * 0.36} {...inked(look.hairColor)} /> : null}
      <ellipse cx={0} cy={0} rx={rx} ry={ry} {...inked(look.skin)} />
      {e.blush ? <ellipse cx={e1 + rx * 0.05} cy={ry * 0.28} rx={rx * 0.14} ry={ry * 0.07} fill="#E98A7A" opacity={0.55} /> : null}
      {ear}
      {look.earrings ? <circle cx={-rx * 0.8} cy={ry * 0.36} r={7} {...inked(look.earrings, 3)} /> : null}
      {look.hair === "short" || look.hair === "messy" ? (
        <path
          d={`M ${-rx * 1.02} ${ry * 0.12} C ${-rx * 1.12} ${-ry * 1.2}, ${rx * 1.02} ${-ry * 1.32}, ${rx * 0.97} ${-ry * 0.5} C ${rx * 0.6} ${-ry * 0.8}, ${rx * 0.1} ${-ry * 0.72}, ${-rx * 0.28} ${-ry * 0.86} C ${-rx * 0.45} ${-ry * 0.5}, ${-rx * 0.62} ${-ry * 0.3}, ${-rx * 0.7} ${ry * 0.1} Z`}
          {...inked(look.hairColor)}
        />
      ) : null}
      {look.hair === "messy" ? (
        <path d={`M ${-rx * 0.2} ${-ry * 1.05} l ${rx * 0.05} ${-ry * 0.3} l ${rx * 0.14} ${ry * 0.24} l ${rx * 0.12} ${-ry * 0.28} l ${rx * 0.12} ${ry * 0.3} Z`} {...inked(look.hairColor)} />
      ) : null}
      {look.hair === "bob" || look.hair === "bun" ? (
        <path
          d={`M ${-rx * 0.98} ${ry * 0.05} C ${-rx * 1.0} ${-ry * 1.12}, ${rx * 0.98} ${-ry * 1.18}, ${rx * 1.0} ${-ry * 0.3} C ${rx * 0.62} ${-ry * 0.68}, ${rx * 0.15} ${-ry * 0.62}, ${-rx * 0.15} ${-ry * 0.82} C ${-rx * 0.42} ${-ry * 0.58}, ${-rx * 0.72} ${-ry * 0.4}, ${-rx * 0.98} ${ry * 0.05} Z`}
          {...inked(look.hairColor)}
        />
      ) : null}
      {look.hairStreak ? <path d={`M ${-rx * 0.1} ${-ry * 0.99} C ${-rx * 0.2} ${-ry * 0.8}, ${-rx * 0.35} ${-ry * 0.62}, ${-rx * 0.5} ${-ry * 0.5}`} {...stroke(9, look.hairStreak)} /> : null}
      {look.sunglasses ? (
        <g>
          <path d={`M ${e0 - EYE_RX * 1.2} ${ey - EYE_RY * 0.8} L ${e1 + EYE_RX * 1.25} ${ey - EYE_RY * 0.8} L ${e1 + EYE_RX * 1.1} ${ey + EYE_RY * 0.7} Q ${e1} ${ey + EYE_RY * 0.95} ${(e0 + e1) / 2 + 4} ${ey + EYE_RY * 0.2} Q ${e0} ${ey + EYE_RY * 0.95} ${e0 - EYE_RX * 1.05} ${ey + EYE_RY * 0.6} Z`} {...inked(INK)} />
          <path d={`M ${e1 - 4} ${ey - EYE_RY * 0.5} l 14 0`} {...stroke(5, "#FFFFFF")} />
        </g>
      ) : (
        <>
          <Eye look={look} e={e} cx={e0} cy={ey} k={0.92} />
          <Eye look={look} e={e} cx={e1} cy={ey} k={1} />
        </>
      )}
      {look.glasses ? (
        <g>
          <circle cx={e0} cy={ey + 2} r={EYE_RX * 1.35 * 0.92} {...stroke(4.5)} fill="#CFE6E3" fillOpacity={0.25} />
          <circle cx={e1} cy={ey + 2} r={EYE_RX * 1.35} {...stroke(4.5)} fill="#CFE6E3" fillOpacity={0.25} />
          <path d={`M ${e0 + EYE_RX * 1.22} ${ey} Q ${(e0 + e1) / 2} ${ey - 8} ${e1 - EYE_RX * 1.32} ${ey}`} {...stroke(4.5)} />
          <path d={`M ${e0 - EYE_RX * 1.24} ${ey - 2} L ${-rx * 0.72} ${ey - 6}`} {...stroke(4)} />
        </g>
      ) : null}
      {!look.sunglasses ? (
        <>
          <Brow color={look.hairColor} ex={e0} topY={browTop - (look.glasses ? 8 : 0)} innerDir={1} raise={e.brows[0]} k={0.92} />
          <Brow color={look.hairColor} ex={e1} topY={browTop - (look.glasses ? 8 : 0)} innerDir={-1} raise={e.brows[1]} k={1} />
        </>
      ) : null}
      {look.bindi ? <circle cx={(e0 + e1) / 2 + 6} cy={browTop - 6} r={6} fill="#C8323B" /> : null}
      <ellipse cx={e1 + rx * 0.2} cy={ry * 0.2} rx={rx * 0.15} ry={ry * 0.12} {...inked(look.skinShade, 4.5)} />
      <Mouth kind={mouth ?? e.mouth} x={fx + rx * 0.12} y={ry * 0.5} />
      {e.sweat ? <path transform={`translate(${-rx * 0.62} ${-ry * 0.42}) scale(1.05)`} d="M 0 -26 C 12 -8 17 6 0 18 C -17 6 -12 -8 0 -26 Z" {...inked("#9AD4EA", 4)} /> : null}
      {e.tremble ? (
        <g {...stroke(4)}>
          <path d={`M ${-rx * 1.2} ${-ry * 0.55} q ${-rx * 0.08} ${ry * 0.15} 0 ${ry * 0.3}`} />
          <path d={`M ${-rx * 1.34} ${-ry * 0.65} q ${-rx * 0.1} ${ry * 0.25} 0 ${ry * 0.5}`} />
          <path d={`M ${rx * 1.2} ${-ry * 0.75} q ${rx * 0.08} ${ry * 0.15} 0 ${ry * 0.3}`} />
        </g>
      ) : null}
    </g>
  );
};

// ---------- props ----------
export const PhoneScreen: React.FC<{ w: number; h: number; children?: React.ReactNode; glow?: boolean }> = ({ w, h, children, glow }) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.14} {...inked("#24262B", 4.5)} />
    <rect x={-w / 2 + 7} y={-h / 2 + 9} width={w - 14} height={h - 18} rx={w * 0.09} fill={glow ? "#FFFDF4" : "#F4F6F8"} />
    {children}
  </g>
);

const PhoneBack: React.FC<{ glow?: boolean }> = ({ glow }) => (
  <g>
    {glow ? <ellipse cx={0} cy={-40} rx={120} ry={90} fill="#FFF6C9" opacity={0.35} /> : null}
    <rect x={-48} y={-82} width={96} height={164} rx={14} {...inked("#3A3D46", 4.5)} />
    <rect x={-34} y={-68} width={30} height={42} rx={9} fill="#24262B" />
    <circle cx={-26} cy={-58} r={6} fill="#5A5F6B" />
    <circle cx={-12} cy={-40} r={6} fill="#5A5F6B" />
  </g>
);

const Mug: React.FC<{ steam?: boolean }> = ({ steam }) => (
  <g>
    {steam ? <path d="M -10 -70 q -14 -16 0 -30 t 0 -30 M 14 -64 q -12 -14 0 -26 t 0 -26" {...stroke(4, "#B8AFA3")} /> : null}
    <path d="M 30 -30 q 26 2 24 22 q -2 18 -26 16" {...stroke(9)} />
    <path d="M 30 -30 q 26 2 24 22 q -2 18 -26 16" {...stroke(4, "#F3EAD3")} />
    <path d="M -34 -48 L 34 -48 L 28 26 Q 0 36 -28 26 Z" {...inked("#F3EAD3")} />
    <path d="M -32 -30 L 32 -30" {...stroke(5, "#E4572E")} />
    <ellipse cx={0} cy={-48} rx={34} ry={9} {...inked("#A0673F", 4)} />
  </g>
);

// ---------- character ----------
export const Character: React.FC<CharacterProps> = ({ look, expr, mouth, stance = "stand", arms, props = [], x, y, scale, facing, sink = 0, lean = 0 }) => {
  const R = rig(stance, sink);
  const tw = SHOULDER_W / 2;
  const ww = WAIST_W / 2;
  const r = 36;
  const { hipY, shY } = R;
  const torso = `M ${-ww} ${hipY + 22} C ${-ww - BULGE} ${hipY - TORSO_H * 0.45}, ${-tw} ${shY + r * 1.3}, ${-tw} ${shY + r} Q ${-tw} ${shY} ${-tw + r} ${shY} L ${tw - r} ${shY} Q ${tw} ${shY} ${tw} ${shY + r} C ${tw} ${shY + r * 1.3}, ${ww + BULGE} ${hipY - TORSO_H * 0.45}, ${ww} ${hipY + 22} Z`;
  const leg = (ox: number, back: boolean) => {
    if (stance === "stand") {
      const d = `M ${ox} ${hipY + 10} L ${ox + 6} -14`;
      return (
        <g opacity={back ? 0.95 : 1}>
          <Limb d={d} w={LIMB_W * 1.25} color={look.bottom} />
          <ellipse cx={ox + 26} cy={-10} rx={34} ry={16} {...inked(look.shoes)} />
        </g>
      );
    }
    const d = `M ${ox - 10} ${hipY} L ${140 + ox} ${hipY - 6} L ${154 + ox} -16`;
    return (
      <g>
        <Limb d={d} w={LIMB_W * 1.15} color={look.bottom} />
        <ellipse cx={154 + ox + 18} cy={-10} rx={30} ry={14} {...inked(look.shoes)} />
      </g>
    );
  };
  const propFor = (hand: "front" | "back") => props.filter((p) => p.hand === hand);
  const drawProps = (hand: "front" | "back", at: Pt) =>
    propFor(hand).map((p, i) => {
      // props are drawn un-mirrored so phone screens and text read correctly
      const angle = "angle" in p && p.angle !== undefined ? p.angle : 0;
      const inner =
        p.kind === "phoneBack" ? <PhoneBack glow={p.glow} /> : p.kind === "mug" ? <Mug steam={p.steam} /> : <PhoneScreen w={120} h={210}>{p.content}</PhoneScreen>;
      const lift = p.kind === "mug" ? -10 : -60;
      return (
        <g key={i} transform={`translate(${at[0]} ${at[1]}) scale(${facing} 1) rotate(${angle}) translate(0 ${lift})`}>
          {inner}
        </g>
      );
    });
  const arm = (sh: Pt, el: Pt, ha: Pt, hand: "front" | "back") => {
    const d = `M ${sh[0]} ${sh[1]} L ${el[0]} ${el[1]} L ${ha[0]} ${ha[1]}`;
    const sleeveEnd: Pt = [sh[0] + (el[0] - sh[0]) * 0.68, sh[1] + (el[1] - sh[1]) * 0.68];
    const hasProp = propFor(hand).length > 0;
    return (
      <g>
        <Limb d={d} w={LIMB_W * 0.72} color={look.skin} />
        <Limb d={`M ${sh[0]} ${sh[1]} L ${sleeveEnd[0]} ${sleeveEnd[1]}`} w={LIMB_W} color={look.sleeve ?? look.top} />
        {drawProps(hand, ha)}
        <circle cx={ha[0]} cy={ha[1]} r={HAND_R} {...inked(look.skin)} />
        {hasProp ? <path d={`M ${ha[0] - 8} ${ha[1] - 12} q 10 -4 16 4`} {...stroke(3)} /> : null}
      </g>
    );
  };
  const kurtaHem = look.kurta ? `M ${-ww - 6} ${hipY + 22} L ${-ww - 2} ${hipY + 120} Q 0 ${hipY + 134} ${ww + 2} ${hipY + 120} L ${ww + 6} ${hipY + 22} Z` : null;
  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        {!arms.backHidden ? arm(R.backShoulder, arms.backElbow, arms.backHand, "back") : null}
        {leg(-26, true)}
        {leg(16, false)}
        {kurtaHem ? <path d={kurtaHem} {...inked(look.top)} /> : null}
        <path d={torso} {...inked(look.top)} />
        {look.topTrim ? <path d={`M ${-tw * 0.4} ${shY + 3} Q 0 ${shY + 34} ${tw * 0.4} ${shY + 3}`} {...stroke(10, look.topTrim)} /> : null}
        <path d={`M ${-tw * 0.32} ${shY + 3} Q 0 ${shY + 26} ${tw * 0.32} ${shY + 3}`} {...stroke(4)} />
        <g transform={`translate(${R.head[0]} ${R.head[1]})`}>
          <Head look={look} expr={expr} mouth={mouth} />
        </g>
        {!arms.frontHidden ? arm(R.frontShoulder, arms.frontElbow, arms.frontHand, "front") : null}
      </g>
    </g>
  );
};

// ---------- small drawn emoji (no emoji font on the render nodes) ----------
export const Emoji: React.FC<{ kind: "smile" | "laugh" | "skull" | "sick" | "thumb" | "cool"; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => {
  const face = (children: React.ReactNode, fill = "#FFC94A") => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={20} fill={fill} stroke="#C98A12" strokeWidth={2} />
      {children}
    </g>
  );
  switch (kind) {
    case "smile":
      return face(<><circle cx={-7} cy={-5} r={2.6} fill={INK} /><circle cx={7} cy={-5} r={2.6} fill={INK} /><path d="M -9 5 Q 0 12 9 5" {...stroke(2.6)} /></>);
    case "laugh":
      return face(<><path d="M -11 -5 q 4 -5 8 0 M 3 -5 q 4 -5 8 0" {...stroke(2.4)} /><path d="M -11 3 Q 0 18 11 3 Z" fill={MOUTH_IN} /><path d="M -15 -1 q -6 6 -2 12 M 15 -1 q 6 6 2 12" {...stroke(3, "#5BB5E8")} /></>);
    case "skull":
      return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M -18 -2 A 18 18 0 1 1 18 -2 L 12 12 L -12 12 Z" {...inked("#F2F2F2", 2.4)} />
          <circle cx={-7} cy={-3} r={5} fill={INK} /><circle cx={7} cy={-3} r={5} fill={INK} />
          <path d="M -6 12 L -6 18 M 0 12 L 0 18 M 6 12 L 6 18" {...stroke(2.4)} />
        </g>
      );
    case "sick":
      return face(<><path d="M -10 -6 l 6 0 M 4 -6 l 6 0" {...stroke(2.4)} /><path d="M -4 8 L 14 2" {...stroke(4, "#D9534F")} /><circle cx={-4} cy={8} r={3} fill="#D9534F" /></>, "#FFD66B");
    case "cool":
      return face(<><path d="M -15 -8 L 15 -8 L 13 0 Q 7 4 2 -2 L -2 -2 Q -7 4 -13 0 Z" fill={INK} /><path d="M -8 7 Q 0 12 8 7" {...stroke(2.6)} /></>);
    case "thumb":
    default:
      return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M -14 -2 L -6 -2 L -6 18 L -14 18 Z" {...inked("#E8A245", 2.2)} />
          <path d="M -6 -2 L 0 -16 Q 4 -22 7 -14 L 5 -4 L 15 -4 Q 20 -3 18 3 L 15 15 Q 13 19 8 19 L -6 18 Z" {...inked("#FFC94A", 2.2)} />
        </g>
      );
  }
};

/** Spoken-caption pill for storyboards (the reel uses the TikTok-style caption component). */
export const CaptionPillSB: React.FC<{ x: number; y: number; words: { t: string; hot?: boolean }[]; size?: number }> = ({ x, y, words, size = 60 }) => {
  const text = words.map((w) => w.t).join(" ");
  const width = Math.max(260, text.length * size * 0.5 + 80);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-width / 2} y={-size * 0.95} width={width} height={size * 1.75} rx={size * 0.87} fill="#F7F3E9" stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.33} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size} fill={INK}>
        {words.map((w, i) => (
          <tspan key={i} fill={w.hot ? "#E4572E" : INK}>{(i ? " " : "") + w.t}</tspan>
        ))}
      </text>
    </g>
  );
};
