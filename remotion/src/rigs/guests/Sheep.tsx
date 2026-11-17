// Sheep: a hair sheep (American Blackbelly look) for story worlds, plus a fluffy wool "decoy" variant.
// Blackbelly reading: tan/brown SHORT hair coat (smooth outline, no fluff), BLACK belly, chest, throat,
// legs and lower face, horizontal ears, no horns (ewe), a thin hanging tail. From a distance she could
// pass for a goat, which is the point of Case #003. Her default expression is a smug side-eye.
// SVG-native (draw it inside a <Layer>): ground point between the feet at (x, y), faces right.
// 7 parts: far legs, tail, body (+ black belly), near legs, neck, head (+ ears, face mask, eye), extras
// (crown, rope loop, name tag, mouth item). Nothing in the rig is text, so facing={-1} is safe.
import React, { useId } from "react";
import { colors, palette } from "../../theme";
import { inked } from "../RigFrame";

export type SheepPose = "stand" | "walk" | "run" | "sit" | "lie";
export type SheepEye = "side" | "smug" | "open" | "wide" | "closed" | "squint";
export type SheepVariant = "blackbelly" | "wool";

export type SheepProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: SheepPose;
  /** Frame driving the walk/run cycle. */
  t?: number;
  eye?: SheepEye;
  /** Pupil offset -1..1 per axis (x + = forward). Default for "side": looking back at the viewer. */
  look?: { x: number; y: number };
  /** 0..1: head down to graze / eat. */
  headDown?: number;
  /** Extra head tilt, degrees (+ = chin down). */
  headTilt?: number;
  /** 0..1 ears perk up (startled) instead of sticking out sideways. */
  ears?: number;
  crown?: boolean;
  /** A rope loop round the neck (caught). `ropeTo` = where the rope runs off to, rig units. */
  rope?: boolean;
  ropeTo?: { x: number; y: number };
  /** Name tag on a collar: an ICON (rope loop + horse head), never any text. `tagSwing` 0..1. */
  tag?: boolean;
  tagSwing?: number;
  /** Drawn at the mouth (a flower, a leaf), head space. */
  mouthItem?: React.ReactNode;
  /** Chewing: 0..1 jaw drop. */
  chew?: number;
  /** Body squash (1 = none), volume-preserving. */
  squash?: number;
  /** Whole-body rotation, degrees (a hairpin-turn lean). */
  lean?: number;
  variant?: SheepVariant;
  opacity?: number;
};

export const COAT = { tan: "#C98B4E", tanLight: "#E2AE72", tanDark: "#A86A35", black: "#24201E", wool: "#F4EFE4", woolShade: "#DCD3C2", woolFace: "#3A3533" };

/** One leg: hip -> hoof, slightly bent. */
export const AnimalLeg: React.FC<{ hip: [number, number]; foot: [number, number]; knee?: number; color: string; w?: number; hoof?: string }> = ({ hip, foot, knee = 0, color, w = 22, hoof = "#4A3A30" }) => {
  const mx = (hip[0] + foot[0]) / 2 + knee;
  const my = (hip[1] + foot[1]) / 2;
  const d = `M ${hip[0]} ${hip[1]} Q ${mx} ${my} ${foot[0]} ${foot[1] - 6}`;
  return (
    <g>
      <path d={d} fill="none" stroke={palette.ink} strokeWidth={w + 8} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={`M ${foot[0] - w * 0.6} ${foot[1] + 2} L ${foot[0] + w * 0.7} ${foot[1] + 2} L ${foot[0] + w * 0.5} ${foot[1] - w * 0.55} L ${foot[0] - w * 0.5} ${foot[1] - w * 0.55} Z`} {...inked(hoof, 4)} />
    </g>
  );
};

/** Foot offsets [dx, lift] per leg (0 near-front, 1 far-front, 2 near-back, 3 far-back). */
export const gaitOffsets = (gaitName: "stand" | "walk" | "run", t: number, stride = 1): [number, number][] => {
  if (gaitName === "walk") {
    const p = t / 5;
    return [0, Math.PI, Math.PI, 0].map((ph) => [Math.sin(p + ph) * 22 * stride, Math.max(0, Math.cos(p + ph)) * 14 * stride]);
  }
  if (gaitName === "run") {
    const p = t / 2.4;
    return [0, 0.5, Math.PI, Math.PI + 0.5].map((ph) => [Math.sin(p + ph) * 48 * stride, Math.max(0, Math.cos(p + ph)) * 34 * stride]);
  }
  return [
    [0, 0],
    [0, 0],
    [0, 0],
    [0, 0],
  ];
};

/** The name tag: a gold disc with an ICON only (a rope loop round a horse head). Never text. */
export const NameTagIcon: React.FC<{ x?: number; y?: number; r?: number }> = ({ x = 0, y = 0, r = 38 }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 38})`}>
    <circle cx={0} cy={0} r={38} {...inked(colors.lamp, 5)} />
    <circle cx={0} cy={0} r={30} fill="none" stroke={palette.lampDeep} strokeWidth={3} />
    <path d="M -14 22 C -16 6 -10 -6 -2 -14 L 4 -24 L 8 -14 C 18 -10 22 0 20 6 L 8 6 C 6 12 6 18 8 22 Z" fill={palette.ink} />
    <ellipse cx={2} cy={-2} rx={22} ry={14} transform="rotate(-20 2 -2)" fill="none" stroke={colors.stamp} strokeWidth={4} />
    <path d="M 20 6 Q 30 16 26 28" fill="none" stroke={colors.stamp} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** A tiny gold crown (head space of whoever wears it), no text. */
export const TinyCrown: React.FC<{ x?: number; y?: number; s?: number; rotate?: number }> = ({ x = 0, y = 0, s = 1, rotate = -12 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
    <path d="M -26 0 L -30 -34 L -14 -18 L 0 -40 L 14 -18 L 30 -34 L 26 0 Z" {...inked(colors.lamp, 4)} />
    <circle cx={0} cy={-12} r={5} fill={colors.stamp} stroke={palette.ink} strokeWidth={2.5} />
    <circle cx={-30} cy={-36} r={4} fill={colors.lamp} stroke={palette.ink} strokeWidth={2.5} />
    <circle cx={0} cy={-42} r={4} fill={colors.lamp} stroke={palette.ink} strokeWidth={2.5} />
    <circle cx={30} cy={-36} r={4} fill={colors.lamp} stroke={palette.ink} strokeWidth={2.5} />
  </g>
);

const ROPE = "#D9B26A";
/** A rope stroke (ink under tan). */
export const RopePath: React.FC<{ d: string; w?: number }> = ({ d, w = 7 }) => (
  <>
    <path d={d} fill="none" stroke={palette.ink} strokeWidth={w + 6} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={ROPE} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke="#B48A44" strokeWidth={w * 0.35} strokeDasharray={`${w * 0.8} ${w * 1.2}`} strokeLinecap="round" />
  </>
);

export const Sheep: React.FC<SheepProps> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  pose = "stand",
  t = 0,
  eye = "side",
  look,
  headDown = 0,
  headTilt = 0,
  ears = 0,
  crown = false,
  rope = false,
  ropeTo,
  tag = false,
  tagSwing = 0,
  mouthItem,
  chew = 0,
  squash = 1,
  lean = 0,
  variant = "blackbelly",
  opacity = 1,
}) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const wool = variant === "wool";
  const coat = wool ? COAT.wool : COAT.tan;
  const legC = wool ? COAT.woolFace : COAT.black;
  const sitting = pose === "sit";
  const lying = pose === "lie";
  const G = gaitOffsets(pose === "walk" || pose === "run" ? pose : "stand", t);
  const bob = pose === "run" ? -Math.abs(Math.sin(t / 2.4)) * 16 : pose === "walk" ? -Math.abs(Math.sin(t / 5)) * 4 : 0;
  const bodyY = lying ? -78 : sitting ? -112 : -158;
  const bodyRot = sitting ? -26 : pose === "run" ? Math.sin(t / 2.4) * 3 : 0;
  const rx = 128;
  const ry = 60;
  const headX = 150 - headDown * 6 - (sitting ? 40 : 0);
  const headY = (sitting ? -330 : lying ? -170 : -238) + headDown * 150;
  const headRot = headDown * 40 + headTilt;
  const bodyPath = wool
    ? Array.from({ length: 14 })
        .map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const a2 = ((i + 1) / 14) * Math.PI * 2;
          const am = (a + a2) / 2;
          const p1 = [Math.cos(a2) * rx, Math.sin(a2) * ry];
          const c = [Math.cos(am) * (rx + 30), Math.sin(am) * (ry + 26)];
          return `${i === 0 ? `M ${(Math.cos(a) * rx).toFixed(1)} ${(Math.sin(a) * ry).toFixed(1)} ` : ""}Q ${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
        })
        .join(" ") + " Z"
    : `M ${-rx} -6 C ${-rx} ${-ry - 6} -60 ${-ry - 2} 10 ${-ry + 4} C 70 ${-ry + 8} ${rx - 10} ${-ry - 14} ${rx + 4} -20 C ${rx + 10} 20 ${rx - 30} ${ry} 40 ${ry} L -70 ${ry} C ${-rx + 10} ${ry} ${-rx - 6} 30 ${-rx} -6 Z`;
  const pupil = look ?? (eye === "side" ? { x: -0.9, y: 0.15 } : { x: 0.4, y: 0 });
  const hipY = bodyY + 30;
  const legs = (near: boolean) => {
    if (lying) {
      return (
        <g>
          {(near ? [70, -70] : [100, -40]).map((lx, i) => (
            <ellipse key={i} cx={lx} cy={-16} rx={44} ry={16} {...inked(legC, 5)} />
          ))}
        </g>
      );
    }
    if (sitting) {
      return near ? (
        <g>
          <ellipse cx={-62} cy={-40} rx={74} ry={40} {...inked(coat, 6)} />
          <path d="M -60 -6 L 10 -6" stroke={palette.ink} strokeWidth={28} strokeLinecap="round" />
          <path d="M -60 -6 L 10 -6" stroke={legC} strokeWidth={20} strokeLinecap="round" />
          <AnimalLeg hip={[86, -150]} foot={[98, 0]} color={legC} />
        </g>
      ) : (
        <AnimalLeg hip={[64, -150]} foot={[68, 0]} color={legC} />
      );
    }
    const idx = near ? [0, 2] : [1, 3];
    const hipsX = near ? [86, -84] : [62, -104];
    return (
      <g>
        {idx.map((li, k) => {
          const [dx, lift] = G[li];
          return <AnimalLeg key={li} hip={[hipsX[k], hipY]} foot={[hipsX[k] + dx, -lift]} knee={k === 1 ? -10 : 8} color={legC} />;
        })}
      </g>
    );
  };
  const ex = 34;
  const ey = -22;
  const eyeEl = (() => {
    if (eye === "closed") return <path d={`M ${ex - 18} ${ey} Q ${ex} ${ey + 10} ${ex + 18} ${ey}`} fill="none" stroke={palette.ink} strokeWidth={5} strokeLinecap="round" />;
    const lid = eye === "smug" || eye === "side" ? 0.48 : eye === "squint" ? 0.7 : 0;
    const r = eye === "wide" ? 21 : 16;
    const top = ey - r;
    const lidY = top + lid * 2 * r;
    return (
      <g>
        <ellipse cx={ex} cy={ey} rx={r + 3} ry={r} fill={colors.paper} stroke={palette.ink} strokeWidth={4.5} />
        <circle cx={ex + pupil.x * (r - 7)} cy={ey + pupil.y * (r - 8) + lid * 5} r={eye === "wide" ? 6 : 8} fill={palette.ink} />
        {lid > 0 ? <path d={`M ${ex - r - 5} ${top - 4} L ${ex + r + 5} ${top - 4} L ${ex + r + 5} ${lidY} Q ${ex} ${lidY + 5} ${ex - r - 5} ${lidY} Z`} fill={wool ? COAT.woolFace : COAT.tanDark} stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" /> : null}
        <path d={`M ${ex - 22} ${top - 8 + (lid > 0 ? 6 : 0)} L ${ex + 20} ${top - 12 + (lid > 0 ? 8 : 0)}`} stroke={palette.ink} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  })();
  const head = (
    <g transform={`translate(${headX} ${headY}) rotate(${headRot})`}>
      {/* far ear */}
      <g transform={`rotate(${ears * 30} -6 -34)`}>
        <path d="M -6 -40 C -30 -46 -58 -46 -74 -36 C -60 -24 -26 -26 -6 -28 Z" {...inked(wool ? COAT.woolFace : COAT.tanDark, 4.5)} />
      </g>
      {/* head: long muzzle pointing forward-down */}
      <path d="M -26 -46 C -8 -70 40 -66 64 -46 C 92 -24 106 6 104 22 C 102 40 82 48 62 46 C 30 44 -6 30 -24 6 C -36 -12 -38 -32 -26 -46 Z" {...inked(wool ? COAT.woolFace : coat, 5)} />
      {!wool ? (
        <>
          {/* blackbelly face: black lower jaw and chin, a pale bar over the eye, a dark bar down the nose */}
          <path d="M 6 16 C 40 30 70 30 102 14 C 104 34 88 46 62 46 C 34 44 16 34 6 16 Z" fill={COAT.black} />
          <path d="M 2 -48 C 30 -60 58 -54 76 -40 C 54 -44 26 -44 2 -40 Z" fill={COAT.tanLight} />
          <path d="M 58 -10 C 74 -4 86 6 94 18" fill="none" stroke={COAT.black} strokeWidth={10} strokeLinecap="round" />
          <path d="M -26 -46 C -8 -70 40 -66 64 -46 C 92 -24 106 6 104 22 C 102 40 82 48 62 46 C 30 44 -6 30 -24 6 C -36 -12 -38 -32 -26 -46 Z" fill="none" stroke={palette.ink} strokeWidth={5} />
        </>
      ) : null}
      <ellipse cx={94} cy={4} rx={5} ry={4} fill={palette.ink} />
      <path d={`M 72 ${30 + chew * 8} Q 86 ${38 + chew * 10} 99 ${28 + chew * 6}`} fill="none" stroke={wool ? colors.paper : "#6A5446"} strokeWidth={4} strokeLinecap="round" />
      {eyeEl}
      {/* near ear: horizontal, sticking out sideways (hair-sheep ears), black inside */}
      <g transform={`rotate(${ears * 34} -2 -30)`}>
        <path d="M -2 -38 C -30 -42 -68 -36 -86 -20 C -64 -8 -26 -12 -2 -20 Z" {...inked(wool ? COAT.woolFace : coat, 4.5)} />
        <path d="M -12 -30 C -32 -32 -56 -28 -70 -20 C -50 -15 -28 -16 -12 -22 Z" fill={COAT.black} />
      </g>
      {wool ? <path d="M -34 -42 C -46 -72 -12 -84 4 -68 C 16 -88 48 -80 42 -56" {...inked(COAT.wool, 4)} /> : null}
      {crown ? <TinyCrown x={20} y={-60} /> : null}
      {mouthItem ? <g transform="translate(96 32)">{mouthItem}</g> : null}
    </g>
  );
  const nk = { x: headX - 14, y: headY + 4 };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale}) rotate(${lean})`} opacity={opacity}>
      <g transform={`translate(0 ${bob}) scale(${1 / Math.sqrt(squash)} ${squash})`}>
        {legs(false)}
        <g transform={`translate(0 ${bodyY}) rotate(${bodyRot} ${-rx + 30} ${ry})`}>
          {!lying ? (
            <RopeLikeTail wool={wool} rx={rx} />
          ) : null}
          <defs>
            <clipPath id={`belly${id}`}>
              <path d={bodyPath} />
            </clipPath>
          </defs>
          <path d={bodyPath} fill={coat} />
          {!wool ? (
            <g clipPath={`url(#belly${id})`}>
              <path d={`M ${-rx + 20} ${-ry + 22} C -30 ${-ry - 2} 50 ${-ry - 2} ${rx - 6} ${-ry + 26}`} fill="none" stroke={COAT.tanLight} strokeWidth={16} strokeLinecap="round" />
              <path d={`M ${-rx - 10} 22 C -60 12 30 14 ${rx + 20} -10 L ${rx + 20} ${ry + 20} L ${-rx - 10} ${ry + 20} Z`} fill={COAT.black} />
              {/* short hair coat: a few flat strokes, never fluff */}
              {[-70, -20, 30].map((hx) => (
                <path key={hx} d={`M ${hx} -30 q 14 -6 26 0`} fill="none" stroke={COAT.tanDark} strokeWidth={4} strokeLinecap="round" />
              ))}
            </g>
          ) : (
            <path d={`M ${-rx + 30} 10 Q -40 30 20 16 Q 70 30 ${rx - 30} 10`} fill="none" stroke={COAT.woolShade} strokeWidth={6} strokeLinecap="round" />
          )}
          <path d={bodyPath} fill="none" stroke={palette.ink} strokeWidth={6} strokeLinejoin="round" />
        </g>
        {/* neck: shoulder up to the head; black throat */}
        <path
          d={`M ${84} ${bodyY - ry + 24} C ${100} ${bodyY - 80} ${nk.x - 36} ${nk.y - 20} ${nk.x - 6} ${nk.y - 40} L ${nk.x + 30} ${nk.y + 16} C ${nk.x + 10} ${nk.y + 50} ${136} ${bodyY + 4} ${122} ${bodyY + 30} Z`}
          {...inked(coat, 5)}
        />
        {!wool ? <path d={`M ${nk.x + 26} ${nk.y + 20} C ${nk.x + 8} ${nk.y + 52} ${134} ${bodyY + 2} ${122} ${bodyY + 28} L ${110} ${bodyY + 20} C ${120} ${bodyY - 10} ${nk.x - 4} ${nk.y + 34} ${nk.x + 12} ${nk.y + 8} Z`} fill={COAT.black} /> : null}
        {legs(true)}
        {rope && ropeTo ? <RopePath d={`M ${nk.x} ${nk.y} Q ${(nk.x + ropeTo.x) / 2} ${Math.max(nk.y, ropeTo.y) + 30} ${ropeTo.x} ${ropeTo.y}`} /> : null}
        {head}
        {rope ? (
          <g transform={`rotate(-62 ${nk.x} ${nk.y})`}>
            <ellipse cx={nk.x} cy={nk.y} rx={34} ry={16} fill="none" stroke={palette.ink} strokeWidth={13} />
            <ellipse cx={nk.x} cy={nk.y} rx={34} ry={16} fill="none" stroke={ROPE} strokeWidth={7} />
          </g>
        ) : null}
        {tag ? (
          <g transform={`translate(${nk.x + 4} ${nk.y + 10})`}>
            <path d="M -30 -26 Q 0 14 34 -30" fill="none" stroke={palette.ink} strokeWidth={14} strokeLinecap="round" />
            <path d="M -30 -26 Q 0 14 34 -30" fill="none" stroke={colors.stamp} strokeWidth={9} strokeLinecap="round" />
            <g transform={`rotate(${Math.sin(tagSwing * Math.PI * 4) * 22 * (1 - tagSwing)})`}>
              <path d="M 0 -6 L 0 12" stroke={palette.ink} strokeWidth={4} />
              <NameTagIcon y={46} />
            </g>
          </g>
        ) : null}
      </g>
    </g>
  );
};

const RopeLikeTail: React.FC<{ wool: boolean; rx: number }> = ({ wool, rx }) => {
  const d = wool ? `M ${-rx - 18} -20 Q ${-rx - 40} 0 ${-rx - 24} 22` : `M ${-rx + 6} -30 Q ${-rx - 26} 0 ${-rx - 14} 50`;
  return (
    <>
      <path d={d} fill="none" stroke={palette.ink} strokeWidth={wool ? 30 : 22} strokeLinecap="round" />
      <path d={d} fill="none" stroke={wool ? COAT.wool : COAT.tanDark} strokeWidth={wool ? 22 : 13} strokeLinecap="round" />
    </>
  );
};
