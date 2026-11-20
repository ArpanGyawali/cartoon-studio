// Style board for the joke formats (2026-11-20): three candidate 2D looks for talking-head sketches,
// shown on the J03 "Who's Jessica?" moment. Each still = a two-shot plus a close-up of each face.
// One parametric Person drives all three looks, so the chosen style is directly the start of the
// face kit (eyes, lids, brows, mouth, head tilt are all props; lip-sync shapes plug in later).
import React from "react";
import { fonts } from "../theme";

export type StyleId = "A" | "B" | "C" | "D";

type StyleDef = {
  name: string;
  blurb: string;
  ink: string;
  line: number;
  headRx: number;
  headRy: number;
  jaw: boolean;
  neck: number;
  neckKind: "stick" | "solid" | "none";
  torsoH: number;
  shoulderW: number;
  waistW: number;
  bulge: number;
  thigh: number;
  limb: "noodle" | "sleeve";
  limbW: number;
  hand: number;
  eyeRx: number;
  eyeRy: number;
  pupil: number;
  eyeSep: number;
  eyeY: number;
  nose: "none" | "line" | "bump";
  ears: boolean;
  brow: "line" | "block";
  browW: number;
  mouthW: number;
  scale: number;
};

type CharDef = {
  skin: string;
  skinShade: string;
  hair: "bald" | "short" | "bob" | "bun";
  hairColor: string;
  shirt: string;
  shirtShade: string;
  trousers: string;
  shoes: string;
  cardigan?: boolean;
};

type Expr = {
  lid: number;
  eyeScale: number;
  pupilScale: number;
  look: [number, number];
  /** [inner, outer] raise per brow, in eye heights. Index 0 = back eye, 1 = front eye. */
  brows: [[number, number], [number, number]];
  mouth: "flat" | "grimace" | "smirk" | "smile" | "open";
  tilt: number;
  sweat?: boolean;
  tremble?: boolean;
};

type Pose = { sink: number; frontHand: [number, number]; frontElbow: [number, number]; backHand: [number, number]; backElbow: [number, number] };

const STYLES = {
  A: {
    name: "A · Simple & bold",
    blurb: "Round heads, thick ink, huge eyes. Fastest to animate, faces read from across the room.",
    ink: "#1B1B1E", line: 9, headRx: 128, headRy: 122, jaw: false, neck: 34, neckKind: "stick",
    torsoH: 185, shoulderW: 118, waistW: 138, bulge: 6, thigh: 125, limb: "noodle", limbW: 11, hand: 15,
    eyeRx: 31, eyeRy: 38, pupil: 13, eyeSep: 0.6, eyeY: -0.04, nose: "none", ears: false, brow: "line", browW: 10,
    mouthW: 0.56, scale: 0.95,
  },
  B: {
    name: "B · Sitcom",
    blurb: "Human proportions, skin tones, noses, ears. Like TV sitcoms; more work per character.",
    ink: "#2A2522", line: 4.5, headRx: 74, headRy: 92, jaw: true, neck: 34, neckKind: "solid",
    torsoH: 250, shoulderW: 176, waistW: 150, bulge: 0, thigh: 165, limb: "sleeve", limbW: 38, hand: 17,
    eyeRx: 15, eyeRy: 19, pupil: 6, eyeSep: 0.66, eyeY: -0.08, nose: "line", ears: true, brow: "line", browW: 6,
    mouthW: 0.5, scale: 0.92,
  },
  C: {
    name: "C · Our house style",
    blurb: "Big heads, pear bodies, channel palette. Feels like the same show as Mr. Sure.",
    ink: "#1B1B1E", line: 5, headRx: 118, headRy: 112, jaw: false, neck: 0, neckKind: "none",
    torsoH: 200, shoulderW: 128, waistW: 205, bulge: 26, thigh: 140, limb: "sleeve", limbW: 30, hand: 21,
    eyeRx: 22, eyeRy: 27, pupil: 9.5, eyeSep: 0.66, eyeY: -0.1, nose: "bump", ears: true, brow: "block", browW: 15,
    mouthW: 0.5, scale: 0.95,
  },
} as Record<StyleId, StyleDef>;

STYLES.D = { ...STYLES.C, name: "C + B · Chosen look", blurb: "House-style cast for big expressions, on a real sitcom room. Characters stay the focus." };

const CAST = {
  A: {
    him: { skin: "#FFFFFF", skinShade: "#E9E9E9", hair: "bald", hairColor: "#1B1B1E", shirt: "#F2B441", shirtShade: "#D99A2B", trousers: "#1B1B1E", shoes: "#1B1B1E" },
    her: { skin: "#FFFFFF", skinShade: "#E9E9E9", hair: "bob", hairColor: "#3A3A40", shirt: "#3E9C95", shirtShade: "#2F7E78", trousers: "#1B1B1E", shoes: "#1B1B1E" },
  },
  B: {
    him: { skin: "#C98C5E", skinShade: "#B17549", hair: "short", hairColor: "#2A1D17", shirt: "#8DA7C4", shirtShade: "#7590AE", trousers: "#4B5563", shoes: "#3A2A20" },
    her: { skin: "#F0C7A0", skinShade: "#DDAE84", hair: "bob", hairColor: "#6B3E26", shirt: "#B97A8E", shirtShade: "#A16677", trousers: "#2F3542", shoes: "#2A2522" },
  },
  C: {
    him: { skin: "#C68A5A", skinShade: "#AD7347", hair: "short", hairColor: "#2B211C", shirt: "#F3EAD3", shirtShade: "#DDD2B8", trousers: "#7A5236", shoes: "#1B1B1E", cardigan: true },
    her: { skin: "#F2C29B", skinShade: "#DBA77D", hair: "bun", hairColor: "#3B2A22", shirt: "#E4572E", shirtShade: "#C4441F", trousers: "#2B211C", shoes: "#1B1B1E" },
  },
} as Record<StyleId, { him: CharDef; her: CharDef }>;

// J03 beat: "...My Uber driver." He is frozen, eyes darting away; she is flat and unconvinced.
const PANIC: Expr = { lid: 0, eyeScale: 1.18, pupilScale: 0.55, look: [-0.85, 0.1], brows: [[0.75, 0.05], [0.75, 0.05]], mouth: "grimace", tilt: -4, sweat: true, tremble: true };
const FLAT: Expr = { lid: 0.48, eyeScale: 1, pupilScale: 1, look: [0.9, 0.05], brows: [[-0.1, 0.05], [0.25, 0.75]], mouth: "flat", tilt: 5 };

// Targets are absolute rig points (ground at 0). He grips his knees, hunched; she holds his phone up at him.
const himPose = (S: StyleDef): Pose => ({
  sink: 16,
  frontHand: [S.thigh * 0.8, HIP_Y - 16],
  frontElbow: [S.thigh * 0.3, HIP_Y - S.torsoH * 0.3],
  backHand: [S.thigh * 0.62, HIP_Y - 22],
  backElbow: [S.thigh * 0.15, HIP_Y - S.torsoH * 0.32],
});
const herPose = (S: StyleDef): Pose => ({
  sink: 0,
  frontHand: [S.headRx * (S.jaw ? 1.25 : 1.55) + 40, HIP_Y - S.torsoH - S.neck - S.headRy * 0.2],
  frontElbow: [S.shoulderW * 0.45 + 30, HIP_Y - S.torsoH * 0.35],
  backHand: [S.thigh * 0.55, HIP_Y - 18],
  backElbow: [S.thigh * 0.05, HIP_Y - S.torsoH * 0.3],
});

const MOUTH_IN = "#6B2230";
const HIM_X = 335;
const HER_X = 745;

CAST.D = CAST.C;

// ---------- geometry ----------
const HIP_Y = -250;
const geom = (S: StyleDef, pose: Pose) => {
  const shY = HIP_Y - S.torsoH;
  return { shY, hx: 10, hy: shY - S.neck - S.headRy * 0.88 + pose.sink };
};

const stroke = (S: StyleDef, w: number) => ({ fill: "none", stroke: S.ink, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
const inked = (S: StyleDef, fill: string, w = S.line) => ({ fill, stroke: S.ink, strokeWidth: w, strokeLinejoin: "round" as const });

const Limb: React.FC<{ S: StyleDef; d: string; w: number; color: string }> = ({ S, d, w, color }) => (
  <>
    <path d={d} {...stroke(S, w + S.line * 2)} />
    <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

// ---------- face ----------
const Eye: React.FC<{ S: StyleDef; C: CharDef; E: Expr; cx: number; cy: number; k: number }> = ({ S, C, E, cx, cy, k }) => {
  const rx = S.eyeRx * E.eyeScale * k;
  const ry = S.eyeRy * E.eyeScale * k;
  const lw = Math.max(3, S.line * 0.75);
  if (E.lid >= 0.92) return <path d={`M ${cx - rx} ${cy} Q ${cx} ${cy + ry * 0.6} ${cx + rx} ${cy}`} {...stroke(S, lw)} />;
  const pr = S.pupil * E.pupilScale * k;
  const px = cx + E.look[0] * (rx - pr) * 0.85;
  const py = cy + E.look[1] * (ry - pr) * 0.6 + E.lid * ry * 0.3;
  const cut = cy - ry + 2 * ry * E.lid;
  const hw = rx * Math.sqrt(Math.max(0, 1 - ((cut - cy) / ry) ** 2));
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFFFFF" />
      <circle cx={px} cy={py} r={pr} fill={S.ink} />
      <circle cx={px + pr * 0.35} cy={py - pr * 0.35} r={Math.max(1.5, pr * 0.28)} fill="#FFFFFF" />
      {E.lid > 0.02 ? (
        <path d={`M ${cx - hw} ${cut} A ${rx} ${ry} 0 ${cut > cy ? 1 : 0} 1 ${cx + hw} ${cut} Z`} {...inked(S, C.skin, lw)} />
      ) : null}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} {...stroke(S, lw)} />
    </g>
  );
};

const Brow: React.FC<{ S: StyleDef; C: CharDef; ex: number; topY: number; innerDir: 1 | -1; raise: [number, number]; k: number }> = ({ S, C, ex, topY, innerDir, raise, k }) => {
  const w = S.eyeRx * 1.7 * k;
  const ix = ex + innerDir * w * 0.5;
  const ox = ex - innerDir * w * 0.5;
  const iy = topY - raise[0] * S.eyeRy;
  const oy = topY - raise[1] * S.eyeRy;
  const color = S.brow === "block" ? C.hairColor : S.ink;
  if (S.brow === "block") {
    const t = S.browW;
    return <path d={`M ${ox} ${oy} L ${ix} ${iy} L ${ix} ${iy - t} L ${ox} ${oy - t * 0.9} Z`} {...inked(S, color, S.line * 0.8)} />;
  }
  const mx = (ix + ox) / 2;
  const my = Math.min(iy, oy) - S.eyeRy * 0.18;
  return <path d={`M ${ox} ${oy} Q ${mx} ${my} ${ix} ${iy}`} {...stroke(S, S.browW)} stroke={S.brow === "line" && S.line < 6 ? C.hairColor : S.ink} />;
};

const Mouth: React.FC<{ S: StyleDef; E: Expr; x: number; y: number }> = ({ S, E, x, y }) => {
  const w = S.headRx * S.mouthW;
  const lw = Math.max(3.5, S.line * 0.85);
  switch (E.mouth) {
    case "grimace": {
      const h = w * 0.42;
      const xs = [-w / 4, 0, w / 4];
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.42} {...inked(S, "#FFFFFF", lw)} />
          <path d={`M ${-w / 2 + 2} 0 L ${w / 2 - 2} 0`} {...stroke(S, lw * 0.7)} />
          {xs.map((dx) => (
            <path key={dx} d={`M ${dx} ${-h / 2 + 2} L ${dx} ${h / 2 - 2}`} {...stroke(S, lw * 0.6)} />
          ))}
        </g>
      );
    }
    case "flat":
      return <path d={`M ${x - w * 0.32} ${y + 2} Q ${x} ${y - 3} ${x + w * 0.32} ${y + 5}`} {...stroke(S, lw)} />;
    case "smirk":
      return <path d={`M ${x - w * 0.35} ${y + 2} Q ${x + w * 0.1} ${y + 8} ${x + w * 0.4} ${y - 10}`} {...stroke(S, lw)} />;
    case "smile":
      return <path d={`M ${x - w * 0.4} ${y - 4} Q ${x} ${y + w * 0.35} ${x + w * 0.4} ${y - 4}`} {...stroke(S, lw)} />;
    case "open":
    default:
      return <ellipse cx={x} cy={y} rx={w * 0.22} ry={w * 0.28} {...inked(S, MOUTH_IN, lw)} />;
  }
};

const Head: React.FC<{ S: StyleDef; C: CharDef; E: Expr }> = ({ S, C, E }) => {
  const rx = S.headRx;
  const ry = S.headRy;
  const L = S.line;
  const shape = S.jaw
    ? `M ${-rx} ${-ry * 0.05} A ${rx} ${ry * 0.95} 0 0 1 ${rx} ${-ry * 0.05} C ${rx} ${ry * 0.55}, ${rx * 0.55} ${ry * 1.0}, ${rx * 0.1} ${ry * 1.0} C ${-rx * 0.45} ${ry * 1.0}, ${-rx} ${ry * 0.6}, ${-rx} ${-ry * 0.05} Z`
    : "";
  const fx = rx * (S.jaw || S.ears ? 0.3 : 0.2);
  const sep = S.eyeSep * rx;
  const ey = S.eyeY * ry;
  const e0 = fx - sep / 2;
  const e1 = fx + sep / 2;
  const browTop = ey - S.eyeRy * E.eyeScale - S.eyeRy * (S.brow === "block" ? 0.3 : 0.4);
  return (
    <g transform={`rotate(${E.tilt})`}>
      {/* hair behind the head */}
      {C.hair === "bob" ? (
        <path d={`M ${-rx * 1.16} ${ry * 0.72} A ${rx * 1.17} ${ry * 1.14} 0 1 1 ${rx * 1.1} ${ry * 0.62} L ${rx * 0.7} ${ry * 0.66} L ${-rx * 0.6} ${ry * 0.8} Z`} {...inked(S, C.hairColor)} />
      ) : null}
      {C.hair === "bun" ? <circle cx={-rx * 0.38} cy={-ry * 1.02} r={rx * 0.36} {...inked(S, C.hairColor)} /> : null}
      {S.ears ? <ellipse cx={-rx * 0.8} cy={ry * 0.08} rx={rx * 0.15} ry={ry * 0.21} {...inked(S, C.skin)} /> : null}
      {S.jaw ? <path d={shape} {...inked(S, C.skin)} /> : <ellipse cx={0} cy={0} rx={rx} ry={ry} {...inked(S, C.skin)} />}
      {S.ears ? (
        <>
          <ellipse cx={-rx * 0.8} cy={ry * 0.08} rx={rx * 0.15} ry={ry * 0.21} {...inked(S, C.skin)} />
          <path d={`M ${-rx * 0.83} ${ry * 0.0} Q ${-rx * 0.74} ${ry * 0.08} ${-rx * 0.82} ${ry * 0.18}`} {...stroke(S, L * 0.6)} />
        </>
      ) : null}
      {/* hair in front */}
      {C.hair === "short" ? (
        <path
          d={`M ${-rx * 1.02} ${ry * 0.12} C ${-rx * 1.12} ${-ry * 1.2}, ${rx * 1.02} ${-ry * 1.32}, ${rx * 0.97} ${-ry * 0.5} C ${rx * 0.6} ${-ry * 0.8}, ${rx * 0.1} ${-ry * 0.72}, ${-rx * 0.28} ${-ry * 0.86} C ${-rx * 0.45} ${-ry * 0.5}, ${-rx * 0.62} ${-ry * 0.3}, ${-rx * 0.7} ${ry * 0.1} Z`}
          {...inked(S, C.hairColor)}
        />
      ) : null}
      {C.hair === "bob" || C.hair === "bun" ? (
        <path
          d={`M ${-rx * 0.98} ${ry * 0.05} C ${-rx * 1.0} ${-ry * 1.12}, ${rx * 0.98} ${-ry * 1.18}, ${rx * 1.0} ${-ry * 0.3} C ${rx * 0.62} ${-ry * 0.68}, ${rx * 0.15} ${-ry * 0.62}, ${-rx * 0.15} ${-ry * 0.82} C ${-rx * 0.42} ${-ry * 0.58}, ${-rx * 0.72} ${-ry * 0.4}, ${-rx * 0.98} ${ry * 0.05} Z`}
          {...inked(S, C.hairColor)}
        />
      ) : null}
      {C.hair === "bald" ? (
        <g>
          <path d={`M ${-rx * 0.15} ${-ry * 0.98} q ${rx * 0.06} ${-ry * 0.22} ${rx * 0.2} ${-ry * 0.18}`} {...stroke(S, L * 0.7)} />
          <path d={`M ${rx * 0.06} ${-ry * 1.0} q ${rx * 0.1} ${-ry * 0.2} ${rx * 0.24} ${-ry * 0.1}`} {...stroke(S, L * 0.7)} />
        </g>
      ) : null}
      {/* eyes and brows */}
      <Eye S={S} C={C} E={E} cx={e0} cy={ey} k={0.92} />
      <Eye S={S} C={C} E={E} cx={e1} cy={ey} k={1} />
      <Brow S={S} C={C} ex={e0} topY={browTop} innerDir={1} raise={E.brows[0]} k={0.92} />
      <Brow S={S} C={C} ex={e1} topY={browTop} innerDir={-1} raise={E.brows[1]} k={1} />
      {/* nose */}
      {S.nose === "line" ? (
        <path d={`M ${e1 + rx * 0.06} ${ey + ry * 0.12} Q ${e1 + rx * 0.3} ${ry * 0.32} ${e1 + rx * 0.02} ${ry * 0.36}`} {...stroke(S, L * 0.85)} />
      ) : null}
      {S.nose === "bump" ? <ellipse cx={e1 + rx * 0.2} cy={ry * 0.2} rx={rx * 0.15} ry={ry * 0.12} {...inked(S, C.skinShade, L * 0.9)} /> : null}
      <Mouth S={S} E={E} x={fx + rx * 0.12} y={ry * (S.jaw ? 0.62 : 0.5)} />
      {E.sweat ? (
        <path
          transform={`translate(${-rx * 0.62} ${-ry * 0.45}) scale(${rx / 110})`}
          d="M 0 -26 C 12 -8 17 6 0 18 C -17 6 -12 -8 0 -26 Z"
          {...inked(S, "#9AD4EA", Math.max(3, L * 0.7))}
        />
      ) : null}
      {E.tremble ? (
        <g {...stroke(S, Math.max(3, L * 0.6))}>
          <path d={`M ${-rx * 1.2} ${-ry * 0.55} q ${-rx * 0.08} ${ry * 0.15} 0 ${ry * 0.3}`} />
          <path d={`M ${-rx * 1.34} ${-ry * 0.65} q ${-rx * 0.1} ${ry * 0.25} 0 ${ry * 0.5}`} />
          <path d={`M ${rx * 1.2} ${-ry * 0.75} q ${rx * 0.08} ${ry * 0.15} 0 ${ry * 0.3}`} />
        </g>
      ) : null}
    </g>
  );
};

// ---------- body ----------
const Person: React.FC<{ S: StyleDef; C: CharDef; E: Expr; pose: Pose; x: number; y: number; facing: 1 | -1 }> = ({ S, C, E, pose, x, y, facing }) => {
  const { shY, hx, hy } = geom(S, pose);
  const tw = S.shoulderW / 2;
  const ww = S.waistW / 2;
  const r = Math.min(40, tw * 0.6);
  const torso = `M ${-ww} ${HIP_Y + 22} C ${-ww - S.bulge} ${HIP_Y - S.torsoH * 0.45}, ${-tw} ${shY + r * 1.3}, ${-tw} ${shY + r} Q ${-tw} ${shY} ${-tw + r} ${shY} L ${tw - r} ${shY} Q ${tw} ${shY} ${tw} ${shY + r} C ${tw} ${shY + r * 1.3}, ${ww + S.bulge} ${HIP_Y - S.torsoH * 0.45}, ${ww} ${HIP_Y + 22} Z`;
  const leg = (ox: number, oy: number, back: boolean) => {
    const H = [ox - 10, HIP_Y + oy];
    const K = [S.thigh + ox, HIP_Y - 6 + oy];
    const F = [S.thigh + 14 + ox, -16 + oy * 0.2];
    const d = `M ${H[0]} ${H[1]} L ${K[0]} ${K[1]} L ${F[0]} ${F[1]}`;
    const shoeRx = S.limb === "noodle" ? 22 : 30;
    return (
      <g opacity={back ? 0.92 : 1}>
        {S.limb === "noodle" ? <path d={d} {...stroke(S, S.limbW)} /> : <Limb S={S} d={d} w={S.limbW * 1.15} color={C.trousers} />}
        <ellipse cx={F[0] + shoeRx * 0.55} cy={-10 + oy * 0.2} rx={shoeRx} ry={shoeRx * 0.48} {...inked(S, C.shoes)} />
      </g>
    );
  };
  const arm = (sh: [number, number], el: [number, number], ha: [number, number]) => {
    // el and ha arrive as absolute rig points
    const S0 = sh;
    const El: [number, number] = el;
    const Ha: [number, number] = ha;
    el = [el[0] - sh[0], el[1] - sh[1]];
    const d = `M ${S0[0]} ${S0[1]} L ${El[0]} ${El[1]} L ${Ha[0]} ${Ha[1]}`;
    if (S.limb === "noodle") {
      return (
        <g>
          <path d={d} {...stroke(S, S.limbW)} />
          <circle cx={Ha[0]} cy={Ha[1]} r={S.hand} {...inked(S, C.skin, S.line * 0.8)} />
        </g>
      );
    }
    const sleeve: [number, number] = [S0[0] + el[0] * 0.65, S0[1] + el[1] * 0.65];
    return (
      <g>
        <Limb S={S} d={d} w={S.limbW * 0.72} color={C.skin} />
        <Limb S={S} d={`M ${S0[0]} ${S0[1]} L ${sleeve[0]} ${sleeve[1]}`} w={S.limbW} color={C.cardigan ? "#4E8C84" : C.shirt} />
        <circle cx={Ha[0]} cy={Ha[1]} r={S.hand} {...inked(S, C.skin)} />
      </g>
    );
  };
  const frontSh: [number, number] = [tw * 0.35, shY + 26];
  const backSh: [number, number] = [-tw * 0.2, shY + 22];
  return (
    <g transform={`translate(${x} ${y}) scale(${facing * S.scale} ${S.scale})`}>
      {arm(backSh, pose.backElbow, pose.backHand)}
      {leg(-26, -10, true)}
      <path d={torso} {...inked(S, C.shirt)} />
      {C.cardigan ? (
        <path d={`${torso}`} fill="#4E8C84" stroke={S.ink} strokeWidth={S.line} clipPath="none" opacity={1} />
      ) : null}
      {C.cardigan ? (
        <path d={`M ${tw * 0.1} ${shY + 6} L ${tw * 0.42} ${shY + 6} L ${ww * 0.55} ${HIP_Y + 18} L ${ww * 0.15} ${HIP_Y + 18} Z`} {...inked(S, C.shirt)} />
      ) : null}
      <path d={`M ${-tw * 0.32} ${shY + 3} Q ${0} ${shY + 26} ${tw * 0.32} ${shY + 3}`} {...stroke(S, S.line * 0.8)} />
      {leg(0, 0, false)}
      {S.neckKind === "stick" ? <path d={`M ${hx} ${shY + 2} L ${hx} ${hy + S.headRy * 0.7}`} {...stroke(S, S.limbW)} /> : null}
      {S.neckKind === "solid" ? (
        <rect x={hx - S.headRx * 0.22} y={hy + S.headRy * 0.6} width={S.headRx * 0.44} height={shY - (hy + S.headRy * 0.6) + 14} {...inked(S, C.skinShade)} />
      ) : null}
      <g transform={`translate(${hx} ${hy})`}>
        <Head S={S} C={C} E={E} />
      </g>
      {arm(frontSh, pose.frontElbow, pose.frontHand)}
    </g>
  );
};

/** Absolute position of a point given in a person's rig space. */
const toScene = (S: StyleDef, x: number, y: number, facing: 1 | -1, p: [number, number]): [number, number] => [x + facing * p[0] * S.scale, y + p[1] * S.scale];

// ---------- sets ----------
const RoomA: React.FC = () => (
  <g>
    <rect width={1080} height={960} fill="#DCE7EF" />
    <rect x={590} y={70} width={380} height={400} rx={8} fill="#F6FAFD" />
    <path d="M 780 70 L 780 470 M 590 270 L 970 270" stroke="#C3D4DF" strokeWidth={14} />
    <rect x={570} y={466} width={420} height={22} rx={6} fill="#C3D4DF" />
    <rect x={120} y={120} width={190} height={240} rx={6} fill="#F2B95F" />
    <circle cx={190} cy={210} r={52} fill="#E07A5F" />
    <rect x={225} y={250} width={70} height={90} fill="#3D5A80" />
    <path d="M 450 0 L 450 90" stroke="#55606B" strokeWidth={5} />
    <path d="M 395 150 Q 450 70 505 150 Z" fill="#3E4A56" />
    <rect x={0} y={790} width={1080} height={170} fill="#D6C1A2" />
    <ellipse cx={540} cy={890} rx={470} ry={56} fill="#E8D8C3" />
    <rect x={120} y={560} width={840} height={200} rx={50} fill="#8E7CAB" />
    <rect x={120} y={664} width={840} height={150} rx={30} fill="#A493C2" />
    <rect x={80} y={600} width={100} height={220} rx={46} fill="#7D6B9B" />
    <rect x={900} y={600} width={100} height={220} rx={46} fill="#7D6B9B" />
    <rect x={150} y={812} width={20} height={40} fill="#5E4E78" />
    <rect x={910} y={812} width={20} height={40} fill="#5E4E78" />
  </g>
);

const RoomB: React.FC = () => {
  const o = { stroke: "#2A2522", strokeWidth: 4.5, strokeLinejoin: "round" as const };
  return (
    <g>
      <rect width={1080} height={960} fill="#E8D4AE" />
      <rect x={0} y={0} width={1080} height={34} fill="#F5E8CC" {...o} />
      <rect x={600} y={90} width={330} height={360} fill="#2F4B6E" {...o} />
      <circle cx={850} cy={170} r={30} fill="#F3EBC8" />
      <path d="M 765 90 L 765 450 M 600 270 L 930 270" stroke="#F5E8CC" strokeWidth={12} />
      <rect x={600} y={90} width={330} height={360} fill="none" {...o} />
      <path d="M 560 70 L 640 70 L 620 480 L 560 480 Z" fill="#C2553F" {...o} />
      <path d="M 890 70 L 970 70 L 970 480 L 910 480 Z" fill="#C2553F" {...o} />
      <rect x={545} y={60} width={440} height={16} rx={6} fill="#6B4A30" {...o} />
      <rect x={130} y={150} width={120} height={150} fill="#F5E8CC" {...o} />
      <rect x={148} y={168} width={84} height={114} fill="#9FB4A0" {...o} />
      <rect x={290} y={190} width={100} height={120} fill="#F5E8CC" {...o} />
      <rect x={306} y={206} width={68} height={88} fill="#D9A06A" {...o} />
      <rect x={0} y={780} width={1080} height={180} fill="#9C6B4A" {...o} />
      <ellipse cx={540} cy={890} rx={430} ry={50} fill="#A9B79B" {...o} />
      <rect x={130} y={570} width={820} height={190} rx={26} fill="#B79A72" {...o} />
      <rect x={130} y={668} width={820} height={140} rx={18} fill="#C8AC84" {...o} />
      <path d="M 540 668 L 540 808" stroke="#2A2522" strokeWidth={4} />
      <rect x={92} y={612} width={90} height={210} rx={30} fill="#A88A63" {...o} />
      <rect x={898} y={612} width={90} height={210} rx={30} fill="#A88A63" {...o} />
      <path d="M 1010 470 L 1040 470 L 1032 780 L 1018 780 Z" fill="#6B4A30" {...o} />
      <path d="M 975 380 L 1075 380 L 1050 470 L 1000 470 Z" fill="#F2C46D" {...o} />
    </g>
  );
};

const RoomC: React.FC = () => (
  <g>
    <rect width={1080} height={960} fill="#0E3B43" />
    <rect x={40} y={60} width={300} height={420} rx={10} fill="#175058" />
    <rect x={640} y={80} width={330} height={330} rx={12} fill="#F7F3E9" stroke="#1B1B1E" strokeWidth={5} />
    <path d="M 805 80 L 805 410 M 640 245 L 970 245" stroke="#1B1B1E" strokeWidth={5} />
    <circle cx={900} cy={160} r={34} fill="#FFC857" stroke="#1B1B1E" strokeWidth={4} />
    <ellipse cx={540} cy={560} rx={520} ry={400} fill="#F2B441" />
    <ellipse cx={540} cy={560} rx={420} ry={320} fill="#FFC857" />
    <ellipse cx={540} cy={560} rx={300} ry={220} fill="#FFE3A3" />
    <rect x={0} y={800} width={1080} height={160} fill="#0A2E34" />
    <rect x={120} y={565} width={840} height={195} rx={40} fill="#7A4A32" stroke="#1B1B1E" strokeWidth={5} />
    <rect x={120} y={668} width={840} height={145} rx={26} fill="#9A6142" stroke="#1B1B1E" strokeWidth={5} />
    <rect x={82} y={608} width={96} height={214} rx={40} fill="#5C3524" stroke="#1B1B1E" strokeWidth={5} />
    <rect x={902} y={608} width={96} height={214} rx={40} fill="#5C3524" stroke="#1B1B1E" strokeWidth={5} />
  </g>
);

// D: the chosen look. Style C cast on the B-style room, softened so the characters stay the focus:
// thinner, browner lines and a warm veil that lowers the room's contrast.
const RoomD: React.FC = () => (
  <g>
    <g style={{ filter: "saturate(0.8)" }}>
      <RoomB />
    </g>
    <rect width={1080} height={960} fill="#EADBC0" opacity={0.28} />
  </g>
);

const ROOMS: Record<StyleId, React.FC> = { A: RoomA, B: RoomB, C: RoomC, D: RoomD };

// ---------- the phone prop (screen always faces camera) ----------
const Phone: React.FC<{ S: StyleDef; at: [number, number]; skin: string }> = ({ S, at, skin }) => (
  <g transform={`translate(${at[0]} ${at[1] - 70}) rotate(-8)`}>
    <rect x={-62} y={-105} width={124} height={210} rx={18} {...inked(S, "#24262B", Math.max(4, S.line * 0.7))} />
    <rect x={-52} y={-92} width={104} height={182} rx={10} fill="#F4F6F8" />
    <rect x={-46} y={-60} width={92} height={70} rx={14} fill="#DDF3E4" stroke="#24262B" strokeWidth={2.5} />
    <text x={-38} y={-34} fontFamily={fonts.display} fontWeight={800} fontSize={20} fill="#1B1B1E">Jessica</text>
    <path d="M 34 -44 c -3 -6 -12 -5 -12 2 c 0 5 6 8 12 13 c 6 -5 12 -8 12 -13 c 0 -7 -9 -8 -12 -2 z" fill="#E4572E" transform="translate(-4 4) scale(0.75)" />
    <text x={-38} y={-8} fontFamily={fonts.display} fontWeight={600} fontSize={19} fill="#1B1B1E">I'm outside.</text>
    <circle cx={48} cy={72} r={S.hand * S.scale * 1.15} {...inked(S, skin, Math.max(4, S.line * 0.7))} />
  </g>
);

const SceneContent: React.FC<{ id: StyleId }> = ({ id }) => {
  const S = STYLES[id];
  const { him, her } = CAST[id];
  const Room = ROOMS[id];
  const herX = HER_X;
  const herY = 900;
  const hand = toScene(S, herX, herY, -1, herPose(S).frontHand);
  return (
    <g>
      <Room />
      <Person S={S} C={him} E={PANIC} pose={himPose(S)} x={HIM_X} y={900} facing={1} />
      <Person S={S} C={her} E={FLAT} pose={herPose(S)} x={herX} y={herY} facing={-1} />
      <Phone S={S} at={hand} skin={her.skin} />
    </g>
  );
};

const headCentre = (id: StyleId, who: "him" | "her"): [number, number] => {
  const S = STYLES[id];
  const pose = who === "him" ? himPose(S) : herPose(S);
  const { hx, hy } = geom(S, pose);
  return who === "him" ? toScene(S, HIM_X, 900, 1, [hx, hy]) : toScene(S, HER_X, 900, -1, [hx, hy]);
};

const Caption: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-250} y={-48} width={500} height={92} rx={46} fill="#F7F3E9" stroke="#1B1B1E" strokeWidth={5} />
    <text x={0} y={18} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={52} fill="#1B1B1E">
      …my <tspan fill="#E4572E">Uber</tspan> driver.
    </text>
  </g>
);

export const SketchStyleBoard: React.FC<{ styleId: StyleId }> = ({ styleId }) => {
  const S = STYLES[styleId];
  const close = (who: "him" | "her") => {
    const [cx, cy] = headCentre(styleId, who);
    const w = 420;
    const h = (w * 780) / 525;
    return `${cx - w / 2} ${cy - h * 0.42} ${w} ${h}`;
  };
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ background: "#141414" }}>
      <text x={40} y={70} fontFamily={fonts.display} fontWeight={800} fontSize={56} fill="#F7F3E9">{S.name}</text>
      <text x={40} y={112} fontFamily={fonts.display} fontWeight={600} fontSize={25} fill="#C9C4B6">{S.blurb}</text>
      <svg x={0} y={140} width={1080} height={960} viewBox="0 0 1080 960">
        <SceneContent id={styleId} />
      </svg>
      <Caption x={540} y={1040} />
      <svg x={10} y={1120} width={525} height={780} viewBox={close("him")} preserveAspectRatio="xMidYMid slice">
        <SceneContent id={styleId} />
      </svg>
      <svg x={545} y={1120} width={525} height={780} viewBox={close("her")} preserveAspectRatio="xMidYMid slice">
        <SceneContent id={styleId} />
      </svg>
      <rect x={10} y={1120} width={525} height={780} fill="none" stroke="#141414" strokeWidth={6} />
      <rect x={545} y={1120} width={525} height={780} fill="none" stroke="#141414" strokeWidth={6} />
    </svg>
  );
};
