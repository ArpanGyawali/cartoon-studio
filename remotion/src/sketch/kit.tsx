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
  hair: "messy" | "short" | "bun" | "bob" | "quiff" | "bald" | "long" | "spiky";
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
  /** Sunglasses pushed up on the hair (eyes stay readable). */
  sunglassesUp?: boolean;
  /** Open cardigan over `top` (the cardigan colour; sleeves follow it unless `sleeve` is set). */
  cardigan?: string;
  /** Open shirt collar points in this colour, with a V of chest skin (try-hard look). */
  collar?: string;
  /** Neck chain colour (drawn in the open collar). */
  chain?: string;
  mustache?: string;
  /** Necktie colour (white collar points are drawn with it); `tieLoose` 0..1 slides the knot down and askew. */
  tie?: string;
  tieLoose?: number;
  /** Boxer shorts (colour) over bare legs, with a duck print. */
  shorts?: string;
  /** Glasses slid down the nose (head units): she looks over them. */
  glassesDy?: number;
  /** Glasses knocked askew (degrees). */
  glassesTilt?: number;
  /** Hair bow colour (Sketch #008): drawn on the top of the head. */
  bow?: string;
};

export type MouthKind =
  | "neutral" | "flat" | "grimace" | "smirk" | "smile" | "grin" | "open" | "o" | "wavy"
  | "frown" | "forced" | "tiny"
  /** Giddy, open-biased lip-sync shapes (Sketch #006 shot 2): beam (closed-ish consonants), cheer (open), whoop (widest). */
  | "beam" | "cheer" | "whoop"
  | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "X";

export type Expr = {
  lid: number; // 0 open .. 1 closed (top lid)
  eyeScale: number;
  pupilScale: number;
  look: Pt; // -1..1, x + = facing direction
  /** Optional separate look for the front eye (cross-eyed, wall-eyed). Defaults to `look`. */
  lookFront?: Pt;
  brows: [Pt, Pt]; // [inner, outer] raise in eye heights; [back eye, front eye]
  mouth: MouthKind;
  tilt: number;
  sweat?: boolean;
  tremble?: boolean;
  blush?: boolean;
  /** 0..1: sparkly eyes (a star glint replaces the round catchlight, plus a second small glint). */
  sparkle?: number;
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

/** A hand prop; `offset` (screen px in rig units, un-mirrored) moves it off the grip point. */
export type Prop = PropKind & { offset?: Pt };
type PropKind =
  | { kind: "phoneBack"; hand: "front" | "back"; angle?: number; glow?: boolean }
  | { kind: "phoneScreen"; hand: "front" | "back"; angle?: number; content: React.ReactNode }
  | { kind: "mug"; hand: "front" | "back"; steam?: boolean }
  // Props below are drawn with the grip at the hand; `angle` rotates them (screen space, un-mirrored).
  | { kind: "cologne"; hand: "front" | "back"; angle?: number; mist?: 1 | -1 }
  | { kind: "extinguisher"; hand: "front" | "back"; angle?: number; spray?: number; drip?: boolean; jet?: number; whip?: number; phase?: number; pfft?: boolean }
  | { kind: "hotWaterBottle"; hand: "front" | "back"; angle?: number }
  | { kind: "chocolate"; hand: "front" | "back"; angle?: number }
  | { kind: "hose"; hand: "front" | "back"; angle?: number; water?: "spray" | "dribble" }
  | { kind: "wateringCan"; hand: "front" | "back"; angle?: number; water?: boolean; foam?: boolean; pour?: number };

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
  /** Drawn in head space on top of the face (tilts with the head): foam splats, a phone at the ear. */
  headOverlay?: React.ReactNode;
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
      {e.sparkle && e.sparkle > 0.02 ? (
        <g fill="#FFFFFF">
          <path transform={`translate(${px + pr * 0.3} ${py - pr * 0.32}) scale(${pr * 0.78 * e.sparkle})`} d="M 0 -1 Q 0.14 -0.14 1 0 Q 0.14 0.14 0 1 Q -0.14 0.14 -1 0 Q -0.14 -0.14 0 -1 Z" />
          <circle cx={px - pr * 0.4} cy={py + pr * 0.42} r={Math.max(1.4, pr * 0.16 * e.sparkle)} />
        </g>
      ) : (
        <circle cx={px + pr * 0.35} cy={py - pr * 0.35} r={Math.max(1.6, pr * 0.28)} fill="#FFFFFF" />
      )}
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
    case "beam":
      return open(w * 0.56, -6, 42, true, true);
    case "cheer":
      return open(w * 0.58, -12, 62, true, true);
    case "whoop":
      return open(w * 0.62, -16, 80, true, true);
    case "open":
      return open(w * 0.3, -10, 34, false, true);
    case "o":
      return <ellipse cx={x} cy={y + 4} rx={w * 0.11} ry={w * 0.14} {...inked(MOUTH_IN, lw)} />;
    case "tiny":
      return <ellipse cx={x} cy={y + 6} rx={w * 0.055} ry={w * 0.07} {...inked(MOUTH_IN, 3.5)} />;
    case "frown":
      return <path d={`M ${x - w * 0.34} ${y + 12} Q ${x} ${y - 16} ${x + w * 0.34} ${y + 12}`} {...stroke(lw)} />;
    case "forced": {
      // a dying smile: wide, teeth clenched, corners still pinned up
      const hw = w * 0.56;
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d={`M ${-hw} -10 Q 0 12 ${hw} -10 Q 0 40 ${-hw} -10 Z`} {...inked("#FFFFFF", lw)} />
          <path d={`M ${-hw + 8} -5 Q 0 22 ${hw - 8} -5`} {...stroke(3)} />
          {[-0.5, -0.17, 0.17, 0.5].map((k) => <path key={k} d={`M ${k * hw} ${4 - Math.abs(k) * 12} L ${k * hw} ${22 - Math.abs(k) * 18}`} {...stroke(2.6)} />)}
          <path d={`M ${-hw - 4} -16 l -6 -6 M ${hw + 4} -16 l 6 -6`} {...stroke(3.5)} />
        </g>
      );
    }
    case "wavy":
    default:
      return <path d={`M ${x - w * 0.3} ${y} q ${w * 0.1} -7 ${w * 0.2} 0 t ${w * 0.2} 0 t ${w * 0.2} 0`} {...stroke(lw)} />;
  }
};

export const Head: React.FC<{ look: Look; expr: Expr; mouth?: MouthKind; overlay?: React.ReactNode }> = ({ look, expr: e, mouth, overlay }) => {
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
      {look.hair === "long" ? (
        <path
          d={`M ${-rx * 1.12} ${ry * 1.45} Q ${-rx * 1.38} ${-ry * 0.4} ${-rx * 0.4} ${-ry * 1.1} Q ${rx * 0.6} ${-ry * 1.3} ${rx * 1.08} ${-ry * 0.1} L ${rx * 0.9} ${ry * 0.3} L ${-rx * 0.2} ${ry * 1.4} Q ${-rx * 0.5} ${ry * 1.7} ${-rx * 0.7} ${ry * 1.5} Q ${-rx * 0.9} ${ry * 1.7} ${-rx * 1.12} ${ry * 1.45} Z`}
          {...inked(look.hairColor)}
        />
      ) : null}
      {look.hair === "bun" ? <circle cx={-rx * 0.5} cy={-ry * 0.9} r={rx * 0.36} {...inked(look.hairColor)} /> : null}
      <ellipse cx={0} cy={0} rx={rx} ry={ry} {...inked(look.skin)} />
      {e.blush ? <ellipse cx={e1 + rx * 0.05} cy={ry * 0.28} rx={rx * 0.14} ry={ry * 0.07} fill="#E98A7A" opacity={0.55} /> : null}
      {ear}
      {look.earrings ? <circle cx={-rx * 0.8} cy={ry * 0.36} r={7} {...inked(look.earrings, 3)} /> : null}
      {look.hair === "bald" ? (
        <g>
          <ellipse cx={-rx * 0.25} cy={-ry * 0.72} rx={rx * 0.3} ry={ry * 0.1} transform={`rotate(-18 ${-rx * 0.25} ${-ry * 0.72})`} fill="#FFFFFF" opacity={0.45} />
          <path
            d={`M ${-rx * 0.62} ${-ry * 0.42} q ${-rx * 0.28} ${-ry * 0.12} ${-rx * 0.4} ${ry * 0.08} q ${-rx * 0.16} ${ry * 0.12} ${-rx * 0.06} ${ry * 0.3} q ${-rx * 0.12} ${ry * 0.16} ${rx * 0.04} ${ry * 0.3} q ${rx * 0.12} ${ry * 0.02} ${rx * 0.2} ${-ry * 0.06} Z`}
            {...inked(look.hairColor, 4)}
          />
          <path d={`M ${-rx * 0.1} ${-ry * 0.98} q ${rx * 0.1} ${-ry * 0.28} ${rx * 0.26} ${-ry * 0.12} M ${rx * 0.02} ${-ry * 0.99} q ${rx * 0.16} ${-ry * 0.2} ${rx * 0.3} ${-ry * 0.02}`} {...stroke(4)} />
        </g>
      ) : null}
      {look.hair === "quiff" ? (
        <path
          d={`M ${-rx * 1.02} ${ry * 0.12} C ${-rx * 1.12} ${-ry * 1.2}, ${rx * 1.0} ${-ry * 1.36}, ${rx * 0.92} ${-ry * 0.8} C ${rx * 0.6} ${-ry * 0.98}, ${rx * 0.1} ${-ry * 0.94}, ${-rx * 0.28} ${-ry * 0.98} C ${-rx * 0.45} ${-ry * 0.6}, ${-rx * 0.62} ${-ry * 0.3}, ${-rx * 0.7} ${ry * 0.1} Z`}
          {...inked(look.hairColor)}
        />
      ) : null}
      {look.hair === "short" || look.hair === "messy" || look.hair === "spiky" ? (
        <path
          d={`M ${-rx * 1.02} ${ry * 0.12} C ${-rx * 1.12} ${-ry * 1.2}, ${rx * 1.02} ${-ry * 1.32}, ${rx * 0.97} ${-ry * 0.5} C ${rx * 0.6} ${-ry * 0.8}, ${rx * 0.1} ${-ry * 0.72}, ${-rx * 0.28} ${-ry * 0.86} C ${-rx * 0.45} ${-ry * 0.5}, ${-rx * 0.62} ${-ry * 0.3}, ${-rx * 0.7} ${ry * 0.1} Z`}
          {...inked(look.hairColor)}
        />
      ) : null}
      {look.hair === "spiky" ? (
        <g>
          <path
            d={`M ${-rx * 0.86} ${-ry * 0.5} L ${-rx * 0.98} ${-ry * 1.12} L ${-rx * 0.52} ${-ry * 0.86} L ${-rx * 0.46} ${-ry * 1.5} L ${-rx * 0.1} ${-ry * 0.98} L ${rx * 0.12} ${-ry * 1.62} L ${rx * 0.36} ${-ry * 0.98} L ${rx * 0.72} ${-ry * 1.48} L ${rx * 0.7} ${-ry * 0.84} L ${rx * 1.16} ${-ry * 1.06} L ${rx * 0.97} ${-ry * 0.5} Z`}
            {...inked(look.hairColor)}
          />
          <path d={`M ${-rx * 0.4} ${-ry * 1.3} L ${-rx * 0.3} ${-ry * 1.0} M ${rx * 0.14} ${-ry * 1.42} L ${rx * 0.2} ${-ry * 1.08} M ${rx * 0.66} ${-ry * 1.3} L ${rx * 0.6} ${-ry * 1.0}`} {...stroke(6, "#FFFFFF")} opacity={0.6} />
        </g>
      ) : null}
      {look.hair === "messy" ? (
        <path d={`M ${-rx * 0.2} ${-ry * 1.05} l ${rx * 0.05} ${-ry * 0.3} l ${rx * 0.14} ${ry * 0.24} l ${rx * 0.12} ${-ry * 0.28} l ${rx * 0.12} ${ry * 0.3} Z`} {...inked(look.hairColor)} />
      ) : null}
      {look.hair === "quiff" ? (
        <g>
          <path
            d={`M ${-rx * 0.42} ${-ry * 0.78} C ${-rx * 0.4} ${-ry * 1.5}, ${rx * 0.72} ${-ry * 1.68}, ${rx * 1.12} ${-ry * 1.0} C ${rx * 0.85} ${-ry * 1.08}, ${rx * 0.55} ${-ry * 0.98}, ${rx * 0.42} ${-ry * 0.7} C ${rx * 0.1} ${-ry * 0.8}, ${-rx * 0.2} ${-ry * 0.72}, ${-rx * 0.42} ${-ry * 0.78} Z`}
            {...inked(look.hairColor)}
          />
          <path d={`M ${-rx * 0.12} ${-ry * 1.12} C ${rx * 0.15} ${-ry * 1.38}, ${rx * 0.55} ${-ry * 1.42}, ${rx * 0.8} ${-ry * 1.18}`} {...stroke(6, "#FFFFFF")} opacity={0.55} />
        </g>
      ) : null}
      {look.hair === "bob" || look.hair === "bun" || look.hair === "long" ? (
        <path
          d={`M ${-rx * 0.98} ${ry * 0.05} C ${-rx * 1.0} ${-ry * 1.12}, ${rx * 0.98} ${-ry * 1.18}, ${rx * 1.0} ${-ry * 0.3} C ${rx * 0.62} ${-ry * 0.68}, ${rx * 0.15} ${-ry * 0.62}, ${-rx * 0.15} ${-ry * 0.82} C ${-rx * 0.42} ${-ry * 0.58}, ${-rx * 0.72} ${-ry * 0.4}, ${-rx * 0.98} ${ry * 0.05} Z`}
          {...inked(look.hairColor)}
        />
      ) : null}
      {look.bow ? (
        <g transform={`translate(${-rx * 0.45} ${-ry * 0.92}) rotate(-18)`}>
          <path d="M 0 0 L -54 -30 Q -66 0 -54 30 Z M 0 0 L 54 -30 Q 66 0 54 30 Z" {...inked(look.bow, 4.5)} />
          <circle cx={0} cy={0} r={13} {...inked(look.bow, 4.5)} />
        </g>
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
          <Eye look={look} e={e.lookFront ? { ...e, look: e.lookFront } : e} cx={e1} cy={ey} k={1} />
        </>
      )}
      {look.glasses ? (
        <g transform={look.glassesTilt || look.glassesDy ? `translate(0 ${look.glassesDy ?? 0}) rotate(${look.glassesTilt ?? 0} ${(e0 + e1) / 2} ${ey}) translate(0 ${Math.abs(look.glassesTilt ?? 0) * 0.5})` : undefined}>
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
      {look.sunglassesUp ? (
        <g transform={`translate(${fx} ${-ry * 0.8}) rotate(-6)`}>
          <path d={`M ${-sep / 2 - EYE_RX * 1.15} -4 L ${sep / 2 + EYE_RX * 1.2} -4`} {...stroke(6)} />
          <ellipse cx={-sep / 2} cy={4} rx={EYE_RX * 1.1} ry={EYE_RY * 0.62} {...inked(INK, 4)} />
          <ellipse cx={sep / 2} cy={4} rx={EYE_RX * 1.15} ry={EYE_RY * 0.65} {...inked(INK, 4)} />
          <path d={`M ${sep / 2 - 6} -2 l 14 0`} {...stroke(4, "#FFFFFF")} />
        </g>
      ) : null}
      {look.bindi ? <circle cx={(e0 + e1) / 2 + 6} cy={browTop - 6} r={6} fill="#C8323B" /> : null}
      <ellipse cx={e1 + rx * 0.2} cy={ry * 0.2} rx={rx * 0.15} ry={ry * 0.12} {...inked(look.skinShade, 4.5)} />
      <Mouth kind={mouth ?? e.mouth} x={fx + rx * 0.12} y={ry * 0.5} />
      {look.mustache ? (
        <path
          transform={`translate(${fx + rx * 0.14} ${ry * 0.37})`}
          d="M -44 12 Q -46 -10 -16 -10 Q -4 -12 0 -4 Q 6 -12 18 -10 Q 48 -10 46 12 Q 30 2 14 8 Q 4 10 0 4 Q -6 10 -16 8 Q -30 2 -44 12 Z"
          {...inked(look.mustache, 4)}
        />
      ) : null}
      {e.sweat ? <path transform={`translate(${-rx * 0.62} ${-ry * 0.42}) scale(1.05)`} d="M 0 -26 C 12 -8 17 6 0 18 C -17 6 -12 -8 0 -26 Z" {...inked("#9AD4EA", 4)} /> : null}
      {e.tremble ? (
        <g {...stroke(4)}>
          <path d={`M ${-rx * 1.2} ${-ry * 0.55} q ${-rx * 0.08} ${ry * 0.15} 0 ${ry * 0.3}`} />
          <path d={`M ${-rx * 1.34} ${-ry * 0.65} q ${-rx * 0.1} ${ry * 0.25} 0 ${ry * 0.5}`} />
          <path d={`M ${rx * 1.2} ${-ry * 0.75} q ${rx * 0.08} ${ry * 0.15} 0 ${ry * 0.3}`} />
        </g>
      ) : null}
      {overlay}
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

// Foam (the extinguisher pay-off): white blobs with a cool grey underside, inked like the cast.
const FOAM = "#FFFFFF";
const FOAM_SHADE = "#D5E1EA";
/** A puffy cloud of `n` bumps around an ellipse (rx, ry), centred on 0,0. */
export const foamPath = (rx: number, ry: number, n = 9, bump = 0.22, seed = 1) => {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = ((i + 1) / n) * Math.PI * 2;
    const am = (a0 + a1) / 2;
    const j = 1 + bump * (0.8 + 0.5 * Math.sin(seed * 7.3 + i * 2.1));
    const p0 = [rx * Math.cos(a0), ry * Math.sin(a0)];
    const p1 = [rx * Math.cos(a1), ry * Math.sin(a1)];
    const c = [rx * j * Math.cos(am), ry * j * Math.sin(am)];
    if (i === 0) pts.push(`M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)}`);
    pts.push(`Q ${(c[0] * 1.06).toFixed(1)} ${(c[1] * 1.06).toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`);
  }
  return pts.join(" ") + " Z";
};
const rnd = (k: number) => {
  const v = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
/** Small bubbles sitting on (and just inside) an ellipse edge: the foam texture. */
const Bubbles: React.FC<{ rx: number; ry: number; n: number; seed: number; size: number; lw?: number }> = ({ rx, ry, n, seed, size, lw = 2.5 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2 + rnd(seed + i) * 0.4;
      const k = 0.92 + rnd(seed * 3 + i) * 0.14;
      const r = size * (0.5 + rnd(seed * 7 + i));
      return <circle key={i} cx={rx * k * Math.cos(a)} cy={ry * k * Math.sin(a)} r={r} {...inked(FOAM, lw)} />;
    })}
    {Array.from({ length: Math.ceil(n / 2) }).map((_, i) => {
      const a = rnd(seed * 11 + i) * Math.PI * 2;
      const k = rnd(seed * 13 + i) * 0.7;
      return <circle key={`in${i}`} cx={rx * k * Math.cos(a)} cy={ry * k * Math.sin(a)} r={size * (0.35 + rnd(seed * 17 + i) * 0.5)} fill="none" stroke={FOAM_SHADE} strokeWidth={2.5} />;
    })}
  </g>
);
export const FoamBlob: React.FC<{ x: number; y: number; rx: number; ry: number; n?: number; seed?: number; lw?: number; plain?: boolean }> = ({ x, y, rx, ry, n = 9, seed = 1, lw = LINE, plain }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={foamPath(rx, ry, n, 0.22, seed)} {...inked(FOAM, lw)} />
    {plain ? null : <Bubbles rx={rx} ry={ry} n={Math.max(5, Math.round((rx + ry) / 14))} seed={seed} size={Math.max(4, Math.min(rx, ry) * 0.09)} lw={Math.max(2, lw * 0.55)} />}
  </g>
);

/** A messy foam splat: irregular arms, bubbly edge, thick drips running down, optional squash (pools). */
export const FoamSplat: React.FC<{ x: number; y: number; r: number; seed?: number; drips?: number; dripLen?: number; squash?: number; lw?: number; rot?: number }> = ({ x, y, r, seed = 1, drips = 3, dripLen = 1, squash = 1, lw = 4, rot = 0 }) => {
  // irregular, scalloped outline: uneven radii, every gap bulges out like a bubble
  const n = 21;
  const rad = (i: number) => r * (0.68 + rnd(seed * 5 + i) * 0.36 + (i % 5 === 0 ? 0.18 : 0));
  const pts = Array.from({ length: n }).map((_, i) => {
    const a = (i / n) * Math.PI * 2 + (rnd(seed + i) - 0.5) * 0.12;
    return [rad(i) * Math.cos(a), rad(i) * Math.sin(a) * squash] as Pt;
  });
  const d =
    `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} ` +
    pts.map((p, i) => {
      const q = pts[(i + 1) % n];
      const mx = (p[0] + q[0]) / 2;
      const my = (p[1] + q[1]) / 2;
      const len = Math.hypot(mx, my / Math.max(squash, 0.01)) || 1;
      const bulge = 1 + 0.16 + rnd(seed * 3 + i) * 0.12;
      return `Q ${(mx * bulge).toFixed(1)} ${(my * bulge).toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}` + (len < 0 ? "" : "");
    }).join(" ") + " Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {Array.from({ length: drips }).map((_, i) => {
        const dx = (drips === 1 ? 0 : -0.55 + (1.1 * i) / (drips - 1)) * r + (rnd(seed * 3 + i) - 0.5) * r * 0.2;
        const w = r * (0.2 + rnd(seed * 9 + i) * 0.12);
        const len = r * dripLen * (0.45 + rnd(seed * 4 + i) * 0.6);
        const top = r * 0.3 * squash;
        return (
          <path key={i} d={`M ${dx - w / 2} ${top} C ${dx - w * 0.35} ${top + len * 0.4}, ${dx - w * 0.15} ${top + len * 0.6}, ${dx - w * 0.42} ${top + len} A ${w * 0.5} ${w * 0.5} 0 1 0 ${dx + w * 0.42} ${top + len} C ${dx + w * 0.2} ${top + len * 0.6}, ${dx + w * 0.4} ${top + len * 0.4}, ${dx + w / 2} ${top} Z`} {...inked(FOAM, lw * 0.85)} />
        );
      })}
      <path d={d} {...inked(FOAM, lw)} />
      <Bubbles rx={r * 0.78} ry={r * 0.78 * squash} n={10} seed={seed} size={Math.max(4, r * 0.08)} lw={Math.max(2, lw * 0.6)} />
      <path d={`M ${-r * 0.3} ${-r * 0.2 * squash} q ${r * 0.15} ${-r * 0.12 * squash} ${r * 0.3} 0`} {...stroke(lw * 0.9, FOAM_SHADE)} />
    </g>
  );
};

/** A thick, wobbly foam jet from (0,0) along +x, `len` long, whipping `whip` px; ends in a splat. */
export const FoamJet: React.FC<{ len: number; whip?: number; phase?: number; width?: number; splat?: boolean; seed?: number }> = ({ len, whip = 20, phase = 0, width = 30, splat = true, seed = 3 }) => {
  const N = Math.max(6, Math.round(len / 22));
  const pts: Pt[] = Array.from({ length: N + 1 }).map((_, i) => {
    const t = i / N;
    return [len * t, whip * Math.sin(t * Math.PI * 1.7 + phase) * t + Math.sin(t * 23 + seed) * width * 0.08];
  });
  const mid = (p: Pt, q: Pt): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  let d = `M 0 0`;
  for (let i = 1; i < N; i++) {
    const m = mid(pts[i], pts[i + 1]);
    d += ` Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  const end = pts[N];
  d += ` L ${end[0].toFixed(1)} ${end[1].toFixed(1)}`;
  return (
    <g>
      <path d={d} {...stroke(width + 10)} />
      <path d={d} {...stroke(width, FOAM)} />
      <path d={d} {...stroke(width * 0.28, FOAM_SHADE)} transform={`translate(0 ${width * 0.22})`} />
      {pts.slice(1, N).map((p, i) => (i % 2 === 0 ? <circle key={i} cx={p[0] + (rnd(seed + i) - 0.5) * 10} cy={p[1] + (i % 4 === 0 ? -1 : 1) * width * 0.5} r={4 + rnd(seed * 2 + i) * 6} {...inked(FOAM, 2.5)} /> : null))}
      {splat ? <FoamSplat x={end[0]} y={end[1]} r={width * 1.9} seed={seed + 5} drips={2} dripLen={0.9} /> : null}
    </g>
  );
};

/** Foam splats over a face (head space; pass as `headOverlay`). Leaves the eyes clear. */
export const FoamFace: React.FC = () => {
  const rx = HEAD_RX;
  const ry = HEAD_RY;
  return (
    <g>
      <FoamBlob x={-rx * 0.15} y={-ry * 0.92} rx={rx * 0.62} ry={ry * 0.26} n={8} seed={2} lw={4.5} />
      <FoamBlob x={rx * 0.62} y={-ry * 0.78} rx={rx * 0.28} ry={ry * 0.18} n={6} seed={4} lw={4} />
      <FoamBlob x={-rx * 0.62} y={ry * 0.32} rx={rx * 0.3} ry={ry * 0.24} n={7} seed={5} lw={4} />
      <FoamBlob x={rx * 0.62} y={ry * 0.2} rx={rx * 0.17} ry={ry * 0.14} n={6} seed={6} lw={4} />
      <FoamBlob x={rx * 0.18} y={ry * 0.92} rx={rx * 0.38} ry={ry * 0.2} n={7} seed={7} lw={4} />
      <path d={`M ${rx * 0.06} ${ry * 1.05} q -6 30 4 46 q 10 -14 6 -46 Z`} {...inked(FOAM, 3.5)} />
    </g>
  );
};

/** Watering can, grip on the handle (origin), spout pointing +x. */
export const WateringCan: React.FC<{ water?: boolean; foam?: boolean; pour?: number; dribble?: boolean }> = ({ water, foam, pour, dribble }) => (
  <g>
    {water && pour === undefined ? [0, 1, 2].map((i) => <path key={i} transform={`translate(${172 + i * 5} ${26 + i * 40})`} d="M 0 -12 C 7 -2 9 6 0 12 C -9 6 -7 -2 0 -12 Z" {...inked("#9AD4EA", 3)} />) : null}
    {water && pour !== undefined && !dribble ? (
      <g>
        {/* animated pour: a wobbly stream off the rose plus drops falling (pour = frame counter) */}
        <path d={`M 172 0 C ${196 + Math.sin(pour * 0.9) * 6} 40 ${190 + Math.sin(pour * 0.7) * 10} 110 ${184 + Math.sin(pour * 1.3) * 8} 190`} fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" />
        <path d={`M 172 0 C ${196 + Math.sin(pour * 0.9) * 6} 40 ${190 + Math.sin(pour * 0.7) * 10} 110 ${184 + Math.sin(pour * 1.3) * 8} 190`} fill="none" stroke="#9AD4EA" strokeWidth={9} strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => {
          const k = ((pour * 0.09 + i / 5) % 1 + 1) % 1;
          return <path key={i} transform={`translate(${164 + i * 9 + k * 14} ${20 + k * 200})`} d="M 0 -10 C 6 -2 8 5 0 10 C -8 5 -6 -2 0 -10 Z" {...inked("#9AD4EA", 2.5)} />;
        })}
      </g>
    ) : null}
    {water && pour !== undefined && dribble ? (
      <g>
        {[0, 1].map((i) => {
          const k = ((pour * 0.05 + i / 2) % 1 + 1) % 1;
          return <path key={i} transform={`translate(${176} ${16 + k * 160}) scale(${1 - k * 0.3})`} d="M 0 -12 C 7 -2 9 6 0 12 C -9 6 -7 -2 0 -12 Z" {...inked("#9AD4EA", 3)} />;
        })}
      </g>
    ) : null}
    <path d="M 40 70 L 150 -10" {...stroke(22)} />
    <path d="M 40 70 L 150 -10" {...stroke(13, "#7FA0B4")} />
    <path d="M 140 -26 L 176 -2 L 160 14 L 132 -6 Z" {...inked("#7FA0B4", 4)} />
    <path d="M -50 10 L 60 10 L 70 140 Q 6 156 -60 140 Z" {...inked("#7FA0B4")} />
    <path d="M -40 40 L 58 40" {...stroke(4, "#9DBBCB")} />
    <path d="M -36 10 Q -30 -40 6 -40 Q 42 -40 46 10" {...stroke(18)} />
    <path d="M -36 10 Q -30 -40 6 -40 Q 42 -40 46 10" {...stroke(9, "#7FA0B4")} />
    {foam ? <FoamBlob x={10} y={14} rx={58} ry={20} n={7} seed={3} lw={4} /> : null}
  </g>
);

/** The neighbour after the extinguisher: a foam snowman, only his eyes (and what he held) showing. */
export const FoamSnowman: React.FC<{ x: number; y: number; s?: number; eyes?: Pt; lid?: number; brows?: number; hose?: boolean; can?: boolean; facing?: 1 | -1; capOff?: Pt; pour?: number }> = ({ x, y, s = 1, eyes = [0, 0], lid = 0.15, brows = 0, hose = false, can = false, facing = 1, capOff, pour }) => {
  const eye = (cx: number) => {
    const rx = 21;
    const ry = 25;
    const cut = -ry + 2 * ry * lid;
    const hw = rx * Math.sqrt(Math.max(0, 1 - (cut / ry) ** 2));
    return (
      <g transform={`translate(${cx} 0)`}>
        <ellipse rx={rx} ry={ry} fill="#FFFFFF" />
        <circle cx={eyes[0] * 11} cy={eyes[1] * 12 + lid * 6} r={9} fill={INK} />
        <circle cx={eyes[0] * 11 + 3} cy={eyes[1] * 12 + lid * 6 - 3} r={2.6} fill="#FFFFFF" />
        {lid > 0.02 ? <path d={`M ${-hw} ${cut} A ${rx} ${ry} 0 ${cut > 0 ? 1 : 0} 1 ${hw} ${cut} Z`} {...inked("#E2B48F", 3.5)} /> : null}
        <ellipse rx={rx} ry={ry} {...stroke(4)} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      {/* puddle */}
      <ellipse cx={10} cy={-4} rx={200} ry={26} fill="#BFD8E6" opacity={0.8} />
      <FoamBlob x={0} y={-110} rx={170} ry={120} n={11} seed={1} />
      <FoamBlob x={8} y={-300} rx={135} ry={105} n={10} seed={3} />
      {hose ? (
        <g>
          {/* hand + hose nozzle poking out of the foam, still dribbling */}
          <path d="M 120 -280 Q 260 -250 250 -60 Q 246 -20 300 -10" {...stroke(22)} />
          <path d="M 120 -280 Q 260 -250 250 -60 Q 246 -20 300 -10" {...stroke(13, "#4F9A55")} />
          <rect x={112} y={-312} width={70} height={30} rx={8} transform="rotate(14 147 -297)" {...inked("#E8B23A", 4)} />
          <circle cx={128} cy={-286} r={20} {...inked("#E8C9A6", 4)} />
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(${192 + i * 4} ${-262 + i * 46})`} d="M 0 -12 C 7 -2 9 6 0 12 C -9 6 -7 -2 0 -12 Z" {...inked("#9AD4EA", 3)} />)}
        </g>
      ) : null}
      {can ? (
        <g>
          <g transform="translate(150 -250) rotate(18)"><WateringCan water foam pour={pour} dribble={pour !== undefined} /></g>
          <circle cx={150} cy={-250} r={20} {...inked("#E8C9A6", 4)} />
          <FoamBlob x={128} y={-262} rx={34} ry={24} n={6} seed={11} lw={4} />
        </g>
      ) : null}
      <FoamBlob x={0} y={-470} rx={115} ry={98} n={9} seed={5} />
      {/* the gap the eyes look out of */}
      <ellipse cx={14} cy={-470} rx={78} ry={36} {...inked("#E8C9A6", 4)} />
      <g transform="translate(14 -470)">
        {eye(-30)}
        {eye(32)}
        {brows ? <path d={`M -56 ${-34 - brows * 10} L -10 -30 M 58 ${-34 - brows * 10} L 12 -30`} {...stroke(7, "#F2F2F2")} /> : null}
      </g>
      {capOff ? (
        <g>
          {/* his bald crown shows where the cap slid off */}
          <path d="M -70 -540 Q 10 -600 90 -536 Q 10 -520 -70 -540 Z" {...inked("#E8C9A6", 4)} />
          <path d="M -40 -560 q 30 -14 60 -4" {...stroke(5, "#FFFFFF")} opacity={0.6} />
        </g>
      ) : null}
      <g transform={capOff ? `translate(${capOff[0]} ${capOff[1]}) rotate(${capOff[0] * 0.25} -6 -552)` : undefined}>
        <FoamBlob x={-6} y={-552} rx={86} ry={36} n={7} seed={8} lw={4.5} />
        <FoamBlob x={40} y={-612} rx={30} ry={30} n={6} seed={9} lw={4} />
      </g>

    </g>
  );
};

const Cologne: React.FC<{ mist?: 1 | -1 }> = ({ mist }) => (
  <g>
    {mist ? (
      <g>
        {[[46, -112, 22], [88, -126, 30], [140, -120, 34], [186, -134, 24]].map(([dx, dy, r], i) => (
          <circle key={i} cx={mist * dx} cy={dy} r={r} fill="#E8F1F8" stroke="#A9C3D6" strokeWidth={3} opacity={0.85} />
        ))}
        {[[60, -96], [110, -150], [160, -92], [206, -112], [128, -100]].map(([dx, dy], i) => <circle key={`d${i}`} cx={mist * dx} cy={dy} r={5} fill="#A9C3D6" />)}
        <path transform={`translate(${mist * 120} -170)`} d="M 0 -16 L 4 -4 L 16 0 L 4 4 L 0 16 L -4 4 L -16 0 L -4 -4 Z" {...inked("#FFE08A", 2.5)} />
        <path transform={`translate(${mist * 210} -160) scale(0.7)`} d="M 0 -16 L 4 -4 L 16 0 L 4 4 L 0 16 L -4 4 L -16 0 L -4 -4 Z" {...inked("#FFE08A", 2.5)} />
      </g>
    ) : null}
    <rect x={-10} y={-108} width={20} height={16} rx={4} {...inked("#C9A54A", 4)} />
    <rect x={-16} y={-94} width={32} height={18} rx={4} {...inked("#D7DCE0", 4)} />
    <path d="M -34 -66 Q -36 -78 -22 -78 L 22 -78 Q 36 -78 34 -66 L 30 16 Q 30 26 20 26 L -20 26 Q -30 26 -30 16 Z" {...inked("#BFE0EA")} />
    <path d="M -27 -36 L 27 -36 L 26 16 Q 26 20 20 20 L -20 20 Q -26 20 -26 16 Z" fill="#E8A84A" />
    <path d="M -14 -24 l 6 -10 l 8 8 l 8 -8 l 6 10 Z" {...inked("#C9A54A", 2.5)} />
    <path d="M -22 -70 L -22 -44" {...stroke(5, "#FFFFFF")} />
  </g>
);

const Extinguisher: React.FC<{ spray?: number; drip?: boolean; jet?: number; whip?: number; phase?: number; pfft?: boolean }> = ({ spray = 0, drip, jet = 0, whip = 30, phase = 0, pfft }) => {
  const len = spray * 640;
  return (
    <g>
      {jet > 0 ? <g transform="translate(170 43)"><FoamJet len={jet} whip={whip} phase={phase} width={30} /></g> : null}
      {pfft ? (
        <g>
          <FoamBlob x={190} y={54} rx={22} ry={16} n={6} seed={7} lw={3.5} />
          <path d="M 196 72 q 4 40 -6 70" {...stroke(10)} />
          <path d="M 196 72 q 4 40 -6 70" {...stroke(5, FOAM)} />
        </g>
      ) : null}
      {len > 0 ? (
        <g>
          <path d={`M 170 30 L ${170 + len} ${30 - len * 0.22} L ${170 + len} ${56 + len * 0.22} L 170 56 Z`} fill="#F4F8FB" opacity={0.85} />
          {Array.from({ length: 9 }).map((_, i) => {
            const t = (i + 1) / 9;
            const r = 18 + t * 52;
            return <FoamBlob key={i} x={170 + len * t} y={43 + Math.sin(i * 2.3) * len * 0.08 * t} rx={r} ry={r * 0.8} n={7} seed={i + 2} lw={4} />;
          })}
        </g>
      ) : null}
      {drip ? (
        <g>
          <FoamBlob x={178} y={48} rx={20} ry={16} n={6} seed={4} lw={3.5} />
          <path d="M 176 60 q -6 26 2 40 q 8 -14 4 -40 Z" {...inked(FOAM, 3)} />
        </g>
      ) : null}
      {/* body lies along +x, the hand grips the lever on top (origin) */}
      <rect x={-130} y={8} width={230} height={76} rx={36} {...inked("#D93A30")} />
      <rect x={-70} y={8} width={70} height={76} fill="#F3EEE4" />
      <rect x={-70} y={8} width={70} height={76} {...stroke(3)} />
      <path d="M -60 34 L -10 34 M -60 50 L -22 50" {...stroke(5)} />
      <path d="M -112 20 L 70 20" {...stroke(5, "#F07A6E")} />
      <rect x={96} y={18} width={34} height={56} rx={8} {...inked("#2B2D33", 4)} />
      <circle cx={100} cy={-4} r={14} {...inked("#F3EEE4", 3.5)} />
      <path d="M 100 -4 L 108 -10" {...stroke(3, "#D93A30")} />
      <path d="M 128 40 L 168 32 L 170 56 L 128 52 Z" {...inked("#2B2D33", 4)} />
      <path d="M 120 18 L 70 -14 L -10 -18" {...stroke(14)} />
      <path d="M 120 18 L 70 -14 L -10 -18" {...stroke(6, "#A9AFB6")} />
    </g>
  );
};

export const HotWaterBottle: React.FC = () => (
  <g transform="rotate(8)">
    <rect x={-20} y={-136} width={40} height={30} rx={6} {...inked("#E67A8E")} />
    <rect x={-26} y={-150} width={52} height={20} rx={8} {...inked("#F2F2F2", 4)} />
    <path d="M -70 -110 Q -80 -118 -60 -118 L 60 -118 Q 80 -118 70 -110 L 78 50 Q 80 74 56 74 L -56 74 Q -80 74 -78 50 Z" {...inked("#E67A8E")} />
    {[-80, -60, -40].map((y) => <path key={y} d={`M -54 ${y} L 54 ${y}`} {...stroke(3, "#C85A70")} />)}
    <path d="M 0 30 C -44 -2 -26 -40 0 -16 C 26 -40 44 -2 0 30 Z" {...inked("#FFFFFF", 4)} />
  </g>
);

export const ChocolateBar: React.FC = () => (
  <g transform="translate(0 -60) rotate(-6)">
    <path d="M 140 -70 L 196 -70 L 196 70 L 140 70 Z" fill="#6B3B22" />
    {[-35, 0, 35].map((y) => <path key={y} d={`M 140 ${y} L 196 ${y}`} {...stroke(3, "#4E2814")} />)}
    <path d="M 168 -70 L 168 70" {...stroke(3, "#4E2814")} />
    <path d="M 140 -70 L 196 -70 L 196 70 L 140 70" {...stroke(LINE)} />
    <path d="M 140 -74 L 160 -88 L 150 -50 L 168 -20 L 146 10 L 162 40 L 140 76 Z" {...inked("#D7DCE0", 4)} />
    <rect x={-200} y={-74} width={346} height={148} rx={10} {...inked("#6D2E8C")} />
    <rect x={-200} y={-30} width={346} height={60} fill="#FFC857" />
    <path d="M -200 -30 L 146 -30 M -200 30 L 146 30" {...stroke(4)} />
    <text x={12} y={13} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={36} fill="#6D2E8C">FAMILY SIZE</text>
    <path d="M -180 -56 L -40 -56" {...stroke(5, "#FFFFFF")} opacity={0.6} />
  </g>
);

const Hose: React.FC<{ water?: "spray" | "dribble" }> = ({ water }) => (
  <g>
    {water === "spray" ? (
      <g>
        <path d="M 74 -14 Q 220 -110 330 120" {...stroke(10, "#9AD4EA")} />
        <path d="M 74 -4 Q 200 -80 300 130" {...stroke(5, "#BFE6F4")} />
        {[[260, 40], [300, 90], [230, 10]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={6} fill="#9AD4EA" />)}
      </g>
    ) : null}
    {water === "dribble"
      ? [0, 1, 2].map((i) => <path key={i} transform={`translate(${80 + i * 3} ${18 + i * 44})`} d="M 0 -12 C 7 -2 9 6 0 12 C -9 6 -7 -2 0 -12 Z" {...inked("#9AD4EA", 3)} />)
      : null}
    <path d="M -6 20 Q -30 180 -160 240" {...stroke(26)} />
    <path d="M -6 20 Q -30 180 -160 240" {...stroke(16, "#4F9A55")} />
    <path d="M -20 -26 L 60 -26 L 74 -18 L 74 -4 L 60 4 L 14 4 L 8 30 L -16 30 Z" {...inked("#E8B23A", 4)} />
  </g>
);

/** Scene-space prop: a pillar candle on a saucer, lit or just blown out (smoke curl). */
export const Candle: React.FC<{ x: number; y: number; s?: number; lit?: boolean; smoke?: boolean }> = ({ x, y, s = 1, lit = true, smoke }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {lit ? <ellipse cx={0} cy={-150} rx={60} ry={70} fill="#FFD98A" opacity={0.22} /> : null}
    <ellipse cx={0} cy={-6} rx={58} ry={14} {...inked("#E9DCC6", 4)} />
    <path d="M -32 -8 L -32 -110 Q 0 -122 32 -110 L 32 -8 Q 0 2 -32 -8 Z" {...inked("#F6E9D2", 4.5)} />
    <path d="M -32 -110 Q -24 -92 -18 -100 Q -16 -80 -10 -104 M 14 -108 Q 20 -86 26 -106" {...stroke(4)} />
    <path d="M 0 -116 L 0 -132" {...stroke(4)} />
    {lit ? (
      <g>
        <path d="M 0 -180 C 16 -156 18 -138 0 -128 C -18 -138 -16 -156 0 -180 Z" {...inked("#FFB547", 4)} />
        <path d="M 0 -162 C 7 -150 8 -140 0 -134 C -8 -140 -7 -150 0 -162 Z" fill="#FFF3B0" />
      </g>
    ) : null}
    {smoke ? <path d="M 0 -134 C -26 -160 22 -186 -2 -214 C -24 -240 24 -262 4 -296 C -8 -318 14 -330 22 -326" fill="none" stroke="#8C8C94" strokeWidth={8} strokeLinecap="round" opacity={0.85} /> : null}
  </g>
);

/** Scene-space prop: a red fire extinguisher on its wall bracket (the plant). */
export const WallExtinguisher: React.FC<{ x: number; y: number; s?: number; gleam?: boolean; empty?: boolean }> = ({ x, y, s = 1, gleam, empty }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-58} y={-210} width={116} height={250} rx={10} fill="#F2EBDD" stroke="#6B5A4C" strokeWidth={3} />
    <path d="M -30 -60 L 30 -60 M -30 10 L 30 10" stroke="#8B8F96" strokeWidth={10} strokeLinecap="round" />
    {!empty ? (
      <g>
        <rect x={-36} y={-150} width={72} height={190} rx={30} {...inked("#D93A30")} />
        <rect x={-36} y={-90} width={72} height={60} fill="#F3EEE4" />
        <rect x={-36} y={-90} width={72} height={60} {...stroke(3)} />
        <path d="M -22 -70 L 20 -70 M -22 -54 L 8 -54" {...stroke(5)} />
        <path d="M -24 -136 L -24 26" {...stroke(5, "#F07A6E")} />
        <rect x={-18} y={-182} width={36} height={36} rx={6} {...inked("#2B2D33", 4)} />
        <path d="M -16 -182 L -40 -196 L 20 -200" {...stroke(10)} />
        <path d="M -16 -182 L -40 -196 L 20 -200" {...stroke(4, "#A9AFB6")} />
        <path d="M 18 -170 Q 64 -150 52 -60 L 48 -20" {...stroke(10)} />
        <path d="M 40 -24 L 58 -24 L 56 6 L 42 6 Z" {...inked("#2B2D33", 3.5)} />
      </g>
    ) : (
      <text x={0} y={-60} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={40} fill="#B0A898">?</text>
    )}
    {gleam ? (
      <g>
        <path transform="translate(-48 -150)" d="M 0 -34 L 8 -8 L 34 0 L 8 8 L 0 34 L -8 8 L -34 0 L -8 -8 Z" {...inked("#FFF6C9", 3.5)} />
        <path transform="translate(44 -120) scale(0.55)" d="M 0 -34 L 8 -8 L 34 0 L 8 8 L 0 34 L -8 8 L -34 0 L -8 -8 Z" {...inked("#FFF6C9", 3.5)} />
      </g>
    ) : null}
  </g>
);

/** Scene-space prop: her small generic hatchback, side view, facing right (+1) or left (-1). Ground at y. */
export const Car: React.FC<{ x: number; y: number; s?: number; facing?: 1 | -1; color?: string; doorOpen?: boolean }> = ({ x, y, s = 1, facing = 1, color = "#F2B84B", doorOpen }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
    <ellipse cx={0} cy={-6} rx={330} ry={18} fill="#000000" opacity={0.15} />
    <path d="M -320 -60 Q -330 -150 -270 -168 L -170 -180 Q -110 -300 10 -300 L 120 -296 Q 200 -290 250 -190 L 300 -178 Q 340 -168 336 -110 L 330 -60 Z" {...inked(color)} />
    <path d="M -150 -186 Q -100 -280 -10 -280 L -10 -186 Z" {...inked("#BFE0EA", 4)} />
    <path d="M 10 -186 L 10 -280 L 110 -278 Q 180 -272 222 -190 Z" {...inked("#BFE0EA", 4)} />
    <path d="M -120 -200 L -60 -262 M 40 -200 L 90 -262" {...stroke(6, "#FFFFFF")} opacity={0.7} />
    <path d="M 0 -186 L 0 -70" {...stroke(4)} />
    {doorOpen ? <path d="M 4 -186 L 120 -230 L 130 -90 L 4 -72 Z" {...inked(color, 4)} /> : null}
    <rect x={30} y={-150} width={40} height={10} rx={4} fill="#3A3D46" />
    <path d="M 300 -150 L 334 -146 L 334 -120 L 306 -122 Z" {...inked("#FFF3B0", 4)} />
    <path d="M -326 -140 L -306 -140 L -306 -112 L -326 -112 Z" {...inked("#E4572E", 4)} />
    <path d="M -330 -86 L 334 -86" {...stroke(4)} />
    {[-200, 200].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-56} r={58} {...inked("#2B2D33")} />
        <circle cx={cx} cy={-56} r={26} {...inked("#C9CED4", 4)} />
      </g>
    ))}
  </g>
);

// ---------- character ----------
export const Character: React.FC<CharacterProps> = ({ look, expr, mouth, stance = "stand", arms, props = [], x, y, scale, facing, sink = 0, lean = 0, headOverlay }) => {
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
          <Limb d={d} w={LIMB_W * (look.shorts ? 0.8 : 1.25)} color={look.shorts ? look.skin : look.bottom} />
          {look.shorts ? <Limb d={`M ${ox} ${hipY + 10} L ${ox + 3} ${hipY + 84}`} w={LIMB_W * 2.1} color={look.shorts} /> : null}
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
        p.kind === "phoneBack" ? <PhoneBack glow={p.glow} />
        : p.kind === "mug" ? <Mug steam={p.steam} />
        : p.kind === "phoneScreen" ? <PhoneScreen w={120} h={210}>{p.content}</PhoneScreen>
        : p.kind === "cologne" ? <Cologne mist={p.mist} />
        : p.kind === "extinguisher" ? <Extinguisher spray={p.spray} drip={p.drip} jet={p.jet} whip={p.whip} phase={p.phase} pfft={p.pfft} />
        : p.kind === "hotWaterBottle" ? <HotWaterBottle />
        : p.kind === "chocolate" ? <ChocolateBar />
        : p.kind === "wateringCan" ? <WateringCan water={p.water} foam={p.foam} pour={p.pour} />
        : <Hose water={p.water} />;
      const lift = p.kind === "mug" ? -10 : p.kind === "phoneBack" || p.kind === "phoneScreen" ? -60 : 0;
      return (
        <g key={i} transform={`translate(${at[0]} ${at[1]}) scale(${facing} 1) translate(${p.offset?.[0] ?? 0} ${p.offset?.[1] ?? 0}) rotate(${angle}) translate(0 ${lift})`}>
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
        <Limb d={`M ${sh[0]} ${sh[1]} L ${sleeveEnd[0]} ${sleeveEnd[1]}`} w={LIMB_W} color={look.sleeve ?? look.cardigan ?? look.top} />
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
        {look.shorts ? (
          <g>
            <path d={`M ${-ww - 4} ${hipY - 8} L ${-ww + 18} ${hipY + 76} L ${ww - 18} ${hipY + 76} L ${ww + 4} ${hipY - 8} Z`} {...inked(look.shorts)} />
            {[[-62, 52], [-12, 46], [40, 54], [70, 34]].map(([dx, dy], i) => (
              <g key={i} transform={`translate(${dx} ${hipY + dy}) scale(1.15)`}>
                <path d="M -13 2 Q -12 13 0 13 Q 13 13 13 0 Q 8 4 3 1 Q 8 -10 -1 -12 Q -10 -11 -7 0 Z" fill="#FFC857" stroke={INK} strokeWidth={2} />
                <path d="M -9 -6 l -8 2 l 7 3 Z" fill="#E4572E" />
              </g>
            ))}
          </g>
        ) : null}
        {kurtaHem ? <path d={kurtaHem} {...inked(look.top)} /> : null}
        <path d={torso} {...inked(look.cardigan ?? look.top)} />
        {look.cardigan ? (
          <g>
            <path d={`M ${-tw * 0.36} ${shY + 2} L 0 ${shY + 112} L ${tw * 0.36} ${shY + 2} Z`} {...inked(look.top, 4)} />
            <path d={`M 0 ${shY + 112} L 0 ${hipY + 26}`} {...stroke(4)} />
            {[shY + 132, shY + 168, hipY - 6].map((by) => <circle key={by} cx={9} cy={by} r={6} {...inked("#E9DCC6", 3)} />)}
          </g>
        ) : null}
        {look.topTrim ? <path d={`M ${-tw * 0.4} ${shY + 3} Q 0 ${shY + 34} ${tw * 0.4} ${shY + 3}`} {...stroke(10, look.topTrim)} /> : null}
        {look.collar ? (
          <g>
            <path d={`M ${-tw * 0.34} ${shY + 2} L 0 ${shY + 74} L ${tw * 0.34} ${shY + 2} Z`} {...inked(look.skin, 4)} />
            {look.chain ? <path d={`M ${-tw * 0.28} ${shY + 6} Q 0 ${shY + 62} ${tw * 0.28} ${shY + 6}`} {...stroke(6, look.chain)} /> : null}
            <path d={`M ${-tw * 0.36} ${shY - 2} L ${-tw * 0.82} ${shY + 44} L ${-tw * 0.1} ${shY + 50} Z`} {...inked(look.collar, 4)} />
            <path d={`M ${tw * 0.36} ${shY - 2} L ${tw * 0.82} ${shY + 44} L ${tw * 0.1} ${shY + 50} Z`} {...inked(look.collar, 4)} />
          </g>
        ) : look.tie ? (
          <g>
            <g transform={`translate(0 ${(look.tieLoose ?? 0) * 34}) rotate(${(look.tieLoose ?? 0) * 14} 0 ${shY})`}>
              <path d={`M -13 ${shY + 8} L 13 ${shY + 8} L 9 ${shY + 34} L -9 ${shY + 34} Z`} {...inked(look.tie, 4)} />
              <path d={`M -9 ${shY + 34} L 9 ${shY + 34} L 22 ${shY + 128} L 0 ${shY + 154} L -22 ${shY + 128} Z`} {...inked(look.tie, 4)} />
            </g>
            <path d={`M ${-tw * 0.42} ${shY - 2} L ${-tw * 0.62} ${shY + 30} L -8 ${shY + 34} Z`} {...inked("#FFFFFF", 4)} />
            <path d={`M ${tw * 0.42} ${shY - 2} L ${tw * 0.62} ${shY + 30} L 8 ${shY + 34} Z`} {...inked("#FFFFFF", 4)} />
          </g>
        ) : (
          <path d={`M ${-tw * 0.32} ${shY + 3} Q 0 ${shY + 26} ${tw * 0.32} ${shY + 3}`} {...stroke(4)} />
        )}
        <g transform={`translate(${R.head[0]} ${R.head[1]})`}>
          <Head look={look} expr={expr} mouth={mouth} overlay={headOverlay} />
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
