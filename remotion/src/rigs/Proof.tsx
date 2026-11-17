// Proof, the cat. Flat SVG rig, 7 parts: far leg, spiral tail, slim long-necked body (teal chest
// patch, red collar), near leg (the white paw), head (front: triangular; profile: over the shoulder),
// hind legs (walking only), and the case file she sits on. Look follows brand/concepts/ (charcoal
// fur, teal inner ears and eyeshadow, half-lidded yellow eyes). Shape language: triangles.
// Left ear notched, so she stays recognisable back-turned or asleep.
import React, { useId } from "react";
import { interpolatePath } from "@remotion/paths";
import { noise2D } from "@remotion/noise";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { palette } from "../theme";
import { chain, ik2, pt, taperedOutline, type Pt } from "../lib/geometry";
import { blink, follow, keyedBlend, lerp, slowBlink, type Key } from "../lib/springs";
import { InkStroke, inked, RigFrame, type RigPlacement } from "./RigFrame";

export type ProofPoseName =
  | "sit"
  | "look"
  | "pawPush"
  | "pawTap"
  | "tailFlick"
  | "backTurned"
  | "asleep"
  | "yawn"
  | "walkOut"
  | "stareCamera"
  | "sitOnFile";

export const PROOF_POSE_NAMES: ProofPoseName[] = [
  "sit", "look", "pawPush", "pawTap", "tailFlick", "backTurned", "asleep", "yawn", "walkOut", "stareCamera", "sitOnFile",
];

type BodyKind = "sit" | "front" | "back" | "loaf" | "curl" | "stand" | "crouch";

// slim, long-necked bodies; the neck top tucks under the head
const BODY: Record<BodyKind, string> = {
  sit: "M -96 0 C -126 -40 -114 -122 -68 -152 C -40 -172 -12 -204 2 -252 C 10 -282 24 -302 44 -306 C 68 -302 74 -280 72 -250 C 68 -200 72 -120 66 -60 C 64 -30 62 -12 60 0 Z",
  front: "M -70 0 C -92 -50 -80 -112 -48 -142 C -30 -172 -26 -232 -20 -296 L 20 -296 C 26 -232 30 -172 48 -142 C 80 -112 92 -50 70 0 Z",
  back: "M -86 0 C -106 -56 -92 -122 -56 -152 C -34 -178 -26 -238 -18 -296 L 18 -296 C 26 -238 34 -178 56 -152 C 92 -122 106 -56 86 0 Z",
  loaf: "M -122 0 C -132 -52 -104 -104 -42 -112 C 10 -118 50 -132 70 -172 C 84 -194 106 -190 108 -166 C 112 -122 104 -40 100 0 Z",
  curl: "M -128 0 C -140 -62 -84 -112 -12 -112 C 60 -112 114 -72 114 -22 C 114 -8 110 0 102 0 Z",
  stand: "M -116 -112 C -124 -154 -92 -176 -40 -174 L 52 -172 C 82 -172 102 -190 112 -220 C 120 -240 144 -240 148 -216 C 152 -174 132 -112 100 -98 C 70 -90 20 -92 -62 -92 C -96 -90 -112 -96 -116 -112 Z",
  crouch: "M -100 0 C -128 -34 -116 -104 -70 -128 C -40 -146 10 -160 40 -190 C 60 -212 86 -208 92 -186 C 96 -150 88 -80 82 -40 C 80 -20 78 -8 74 0 Z",
};

const CHEST: Partial<Record<BodyKind, string>> = {
  sit: "M 58 -280 C 70 -238 68 -188 58 -150 C 46 -190 44 -242 58 -280 Z",
  front: "M 0 -284 L 18 -206 L 0 -140 L -18 -206 Z",
  crouch: "M 82 -196 C 90 -170 86 -130 76 -104 C 68 -130 70 -170 82 -196 Z",
  loaf: "M 98 -172 C 104 -150 102 -120 94 -100 C 86 -122 88 -152 98 -172 Z",
};

const COLLAR: Partial<Record<BodyKind, string>> = {
  sit: "M 16 -294 Q 44 -282 74 -292",
  front: "M -23 -292 Q 0 -282 23 -292",
  back: "M -21 -290 Q 0 -298 21 -290",
  crouch: "M 52 -200 Q 74 -192 94 -204",
  loaf: "M 70 -176 Q 90 -170 110 -178",
  stand: "M 108 -226 Q 128 -220 148 -228",
};

type Leg = { from: Pt; to: Pt };
type HeadParams = {
  x: number;
  y: number;
  rot: number;
  turn: number; // front-head features slide (-1..1)
  profile: number; // >0.5 = profile head facing right
  ears: number; // 0 up .. 1 flat/swivelled back
  mouth: number; // >0.5 = yawn
  lid: number;
  shut: number;
};
type TailParams = { x: number; y: number; angle: number; curl: number; spiral: number; len: number; front: number };
type ProofPose = {
  body: BodyKind;
  lift: number;
  head: HeadParams;
  tail: TailParams;
  near: Leg; // the white paw
  far: Leg;
  legs: number;
  hind: number;
  file: number;
};

const L = (fx: number, fy: number, tx: number, ty: number): Leg => ({ from: pt(fx, fy), to: pt(tx, ty) });
const H = (x: number, y: number, o: Partial<HeadParams> = {}): HeadParams => ({
  x, y, rot: 0, turn: 0.25, profile: 0, ears: 0, mouth: 0, lid: 0.45, shut: 0, ...o,
});
const T = (x: number, y: number, angle: number, curl: number, spiral: number, len: number, front = 0): TailParams => ({
  x, y, angle, curl, spiral, len, front,
});
const SIT_LEGS = { near: L(54, -172, 62, -10), far: L(30, -172, 28, -10) };

export const PROOF_POSES: Record<ProofPoseName, ProofPose> = {
  // 3/4 upright, the signature tall spiral tail rising behind her
  sit: {
    body: "sit", lift: 0, head: H(44, -338), tail: T(-86, -30, 185, 7, 1, 330),
    ...SIT_LEGS, legs: 1, hind: 0, file: 0,
  },
  // head in profile towards the target, tail wrapped round the front
  look: {
    body: "sit", lift: 0, head: H(52, -346, { profile: 1, rot: -4, lid: 0.2 }), tail: T(-90, -16, 4, 0, -1, 300, 1),
    ...SIT_LEGS, legs: 1, hind: 0, file: 0,
  },
  // crouched, white paw shoved far forward, tail straight back
  pawPush: {
    body: "crouch", lift: 0, head: H(96, -248, { turn: 0.7, lid: 0.4 }), tail: T(-96, -30, 174, -1, 0.7, 280),
    near: L(76, -120, 214, -74), far: L(58, -110, 66, -8), legs: 1, hind: 0, file: 0,
  },
  // sitting tall, white paw raised high, tail round the front
  pawTap: {
    body: "sit", lift: 0, head: H(40, -342, { rot: -4, turn: 0.4 }), tail: T(-90, -16, 4, 0, -1, 300, 1),
    near: L(58, -196, 132, -300), far: L(30, -172, 28, -10), legs: 1, hind: 0, file: 0,
  },
  // tail straight up behind with a hooked tip that snaps (secondary motion adds the flick)
  tailFlick: {
    body: "sit", lift: 0, head: H(44, -338, { lid: 0.55 }), tail: T(-78, -60, -95, 0, 0.8, 300),
    ...SIT_LEGS, legs: 1, hind: 0, file: 0,
  },
  // from behind: head in profile over the shoulder, ears swivelled back, tail trailing out to the side
  backTurned: {
    body: "back", lift: 0, head: H(16, -340, { profile: 1, rot: 4, ears: 1, lid: 0.55 }), tail: T(-40, -14, 178, 0, 1, 340, 1),
    near: L(30, -100, 30, -60), far: L(-30, -100, -30, -60), legs: 0, hind: 0, file: 0,
  },
  // curled donut, head down, tail over the paws
  asleep: {
    body: "curl", lift: 0, head: H(66, -64, { rot: 18, turn: 0.3, ears: 0.35, lid: 1, shut: 1 }), tail: T(-120, -14, 4, 0, -1, 300, 1),
    near: L(60, -40, 80, -10), far: L(40, -40, 60, -10), legs: 0, hind: 0, file: 0,
  },
  // head thrown back, mouth wide, ears flat, tail up behind
  yawn: {
    body: "sit", lift: 0, head: H(36, -344, { rot: -34, turn: 0.3, ears: 0.9, mouth: 1, lid: 1, shut: 1 }), tail: T(-84, -40, -130, 2, 0.8, 260),
    near: L(54, -172, 76, -10), far: L(30, -172, 40, -10), legs: 1, hind: 0, file: 0,
  },
  // standing on four legs, spiral tail up; the walk cycle moves the legs
  walkOut: {
    body: "stand", lift: 0, head: H(148, -270, { turn: 0.8, lid: 0.5 }), tail: T(-110, -134, -100, 0, 1, 280),
    near: L(80, -112, 90, -4), far: L(60, -112, 68, -4), legs: 1, hind: 1, file: 0,
  },
  // dead-on front view, symmetric, wide eyes, spiral tail beside her
  stareCamera: {
    body: "front", lift: 0, head: H(0, -342, { turn: 0, lid: 0.05, ears: -0.1 }), tail: T(56, -20, -10, -6, -1, 300),
    near: L(-18, -150, -22, -8), far: L(18, -150, 22, -8), legs: 1, hind: 0, file: 0,
  },
  // loaf on top of the case file, head up, smug
  sitOnFile: {
    body: "loaf", lift: 22, head: H(102, -228, { turn: 0.4, lid: 0.6 }), tail: T(-118, -14, 4, 0, -0.8, 260, 1),
    near: L(84, -30, 104, -8), far: L(64, -30, 80, -8), legs: 1, hind: 0, file: 1,
  },
};

const lerpLeg = (a: Leg, b: Leg, t: number): Leg => ({
  from: pt(lerp(a.from.x, b.from.x, t), lerp(a.from.y, b.from.y, t)),
  to: pt(lerp(a.to.x, b.to.x, t), lerp(a.to.y, b.to.y, t)),
});
const lerpObj = <O extends Record<string, number>>(a: O, b: O, t: number): O => {
  const out = { ...a };
  for (const k of Object.keys(a) as (keyof O)[]) out[k] = lerp(a[k], b[k], t) as O[keyof O];
  return out;
};

type Blended = Omit<ProofPose, "body"> & { bodyPath: string; kind: BodyKind };

const blendPose = (a: ProofPose, b: ProofPose, t: number): Blended => {
  const tc = Math.max(0, Math.min(1, t));
  return {
    kind: tc < 0.5 ? a.body : b.body,
    bodyPath: a.body === b.body ? BODY[a.body] : interpolatePath(tc, BODY[a.body], BODY[b.body]),
    lift: lerp(a.lift, b.lift, tc),
    head: { ...lerpObj(a.head, b.head, t), profile: tc < 0.5 ? a.head.profile : b.head.profile },
    tail: lerpObj(a.tail, b.tail, t),
    near: lerpLeg(a.near, b.near, t),
    far: lerpLeg(a.far, b.far, t),
    legs: lerp(a.legs, b.legs, tc),
    hind: lerp(a.hind, b.hind, tc),
    file: lerp(a.file, b.file, tc),
  };
};

// ---------- heads ----------
const FRONT_HEAD =
  "M -38 -50 L 38 -50 C 54 -42 66 -22 76 2 C 60 18 32 40 0 58 C -32 40 -60 18 -76 2 C -66 -22 -54 -42 -38 -50 Z";
const PROFILE_HEAD =
  "M -46 -34 C -38 -54 -4 -60 22 -50 C 40 -42 56 -24 76 -6 L 80 4 C 68 12 54 16 42 22 C 28 34 8 40 -14 36 C -38 30 -54 10 -52 -14 Z";

const almond = (c: Pt, w: number, h: number, tilt: number) =>
  `M ${c.x - w / 2} ${c.y + tilt} C ${c.x - w / 4} ${c.y - h * 0.62} ${c.x + w / 4} ${c.y - h * 0.62} ${c.x + w / 2} ${c.y - tilt} C ${c.x + w / 4} ${c.y + h * 0.55} ${c.x - w / 4} ${c.y + h * 0.55} ${c.x - w / 2} ${c.y + tilt} Z`;

/** An ear as a triangle from base (b0, b1) to tip; optional notch cut into the b1 edge. */
const earPath = (b0: Pt, b1: Pt, tip: Pt, notched: boolean) => {
  if (!notched) return `M ${b0.x} ${b0.y} L ${tip.x} ${tip.y} L ${b1.x} ${b1.y} Z`;
  const p = (u: number) => pt(lerp(tip.x, b1.x, u), lerp(tip.y, b1.y, u));
  const a = p(0.36);
  const c = p(0.6);
  const mid = p(0.48);
  // notch: a small V bite towards the ear's centre
  const toward = pt((b0.x + tip.x) / 2 - mid.x, (b0.y + tip.y) / 2 - mid.y);
  const k = 12 / Math.hypot(toward.x, toward.y);
  const n = pt(mid.x + toward.x * k, mid.y + toward.y * k);
  return `M ${b0.x} ${b0.y} L ${tip.x} ${tip.y} L ${a.x} ${a.y} L ${n.x} ${n.y} L ${c.x} ${c.y} L ${b1.x} ${b1.y} Z`;
};
const innerEar = (b0: Pt, b1: Pt, tip: Pt) => {
  const c = pt((b0.x + b1.x + tip.x) / 3, (b0.y + b1.y + tip.y) / 3);
  const s = (q: Pt, k: number) => pt(c.x + (q.x - c.x) * k, c.y + (q.y - c.y) * k);
  const i0 = s(b0, 0.6);
  const i1 = s(b1, 0.6);
  const it = s(tip, 0.72);
  return `M ${i0.x} ${i0.y} L ${it.x} ${it.y} L ${i1.x} ${i1.y} Z`;
};

const Eyes: React.FC<{ eyes: { c: Pt; w: number; tilt: number }[]; lid: number; shut: number; yawn: boolean; look: Pt; clipId: string }> = ({
  eyes, lid, shut, yawn, look, clipId,
}) => {
  if (shut > 0.5) {
    return (
      <g fill="none" stroke={palette.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        {eyes.map(({ c, w }, i) =>
          yawn ? (
            <path key={i} d={`M ${c.x - w / 2} ${c.y - 6} L ${c.x + (i === 0 ? 5 : -5)} ${c.y} L ${c.x - w / 2} ${c.y + 6}`} transform={i === 1 ? `scale(-1 1) translate(${-2 * c.x} 0)` : undefined} />
          ) : (
            <path key={i} d={`M ${c.x - w / 2 + 2} ${c.y} Q ${c.x} ${c.y + 9} ${c.x + w / 2 - 2} ${c.y}`} />
          ),
        )}
      </g>
    );
  }
  const h = 30;
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          {eyes.map(({ c, w, tilt }, i) => (
            <path key={i} d={almond(c, w, h, tilt)} />
          ))}
        </clipPath>
      </defs>
      {eyes.map(({ c, w, tilt }, i) => (
        <path key={i} d={almond(c, w, h, tilt)} fill={palette.catEye} />
      ))}
      <g clipPath={`url(#${clipId})`}>
        {eyes.map(({ c }, i) => (
          <ellipse key={i} cx={c.x + look.x * 8} cy={c.y + look.y * 5} rx={4.2} ry={12} fill={palette.ink} />
        ))}
        {/* half-lidded: teal eyeshadow lid with an ink edge */}
        <rect x={-90} y={-44} width={190} height={14 + 30 * lid} fill={palette.teal} />
        {lid > 0.04 ? <path d={`M -90 ${-30 + 30 * lid} L 100 ${-30 + 30 * lid}`} stroke={palette.ink} strokeWidth={4} /> : null}
      </g>
      {eyes.map(({ c, w, tilt }, i) => (
        <path key={i} d={almond(c, w, h, tilt)} fill="none" stroke={palette.ink} strokeWidth={3.5} />
      ))}
    </g>
  );
};

const MUZZLE = "M -30 10 C -20 4 20 4 30 10 C 34 22 18 42 0 52 C -18 42 -34 22 -30 10 Z";

/**
 * `facing` is the rig's facing. The notch must stay on her TRUE left ear: when the rig is mirrored
 * (facing -1) the notch is drawn on the other ear in local space so it lands on the correct ear.
 */
/** Talking mouth: Rhubarb A-F/X folded to 3 shapes (0 closed, 1 small open, 2 open). */
export type CatMouthShape = 0 | 1 | 2;
export const catMouth = (shape?: string): CatMouthShape => {
  if (!shape) return 0;
  if (shape === "A" || shape === "X") return 0;
  if (shape === "B" || shape === "F" || shape === "E") return 1;
  return 2; // C, D (and G/H folded to B/C upstream)
};

const CatHead: React.FC<{ h: HeadParams; look: Pt; clipId: string; facing: 1 | -1; talk?: CatMouthShape }> = ({ h, look, clipId, facing, talk = 0 }) => {
  const yawn = h.mouth > 0.5;
  if (h.profile > 0.5) {
    // profile facing right; ears swivel back with h.ears
    const e = h.ears;
    const ear1 = { b0: pt(-38, -36), b1: pt(-6, -52), tip: pt(lerp(-30, -76, e), lerp(-128, -96, e)) };
    const ear2 = { b0: pt(-2, -52), b1: pt(24, -46), tip: pt(lerp(14, -26, e), lerp(-130, -112, e)) };
    return (
      <g>
        {/* profile: the near ear is her left when she faces right, her right when mirrored */}
        <path d={earPath(ear2.b0, ear2.b1, ear2.tip, facing === -1)} {...inked(palette.fur)} />
        <path d={innerEar(ear2.b0, ear2.b1, ear2.tip)} fill={palette.teal} />
        <path d={PROFILE_HEAD} {...inked(palette.fur)} />
        <path d="M 46 -8 C 58 -10 72 -6 80 2 C 70 12 56 18 40 22 C 36 12 38 0 46 -8 Z" fill={palette.muzzle} />
        <path d={earPath(ear1.b0, ear1.b1, ear1.tip, facing === 1)} {...inked(palette.fur)} />
        <path d={innerEar(ear1.b0, ear1.b1, ear1.tip)} fill={palette.teal} />
        <Eyes eyes={[{ c: pt(34, -16), w: 38, tilt: 3 }]} lid={h.lid} shut={h.shut} yawn={yawn} look={{ x: Math.max(0.3, look.x), y: look.y }} clipId={clipId} />
        <path d="M 72 -6 L 80 0 L 72 4 Z" {...inked(palette.nose, 3)} />
        {talk === 0 ? (
          <path d="M 64 12 Q 56 18 46 16" fill="none" stroke={palette.ink} strokeWidth={3.5} strokeLinecap="round" />
        ) : (
          <path d={`M 68 10 Q 56 ${talk === 2 ? 34 : 22} 44 14 Z`} {...inked(palette.mouthIn, 3.5)} />
        )}
      </g>
    );
  }
  const fx = h.turn * 12;
  const e = h.ears;
  // in front view the cat's LEFT ear is on the viewer's right
  const earR = { b0: pt(10, -50), b1: pt(60, -28), tip: pt(lerp(58, 96, e), lerp(-134, -70, e)) };
  const earL = { b0: pt(-10, -50), b1: pt(-60, -28), tip: pt(lerp(-58, -96, e), lerp(-134, -70, e)) };
  const sq = 1 - h.turn * 0.22; // far (left) ear foreshortens when she turns
  return (
    <g>
      <g transform={`translate(${-10 * h.turn} 0) scale(${sq} 1)`}>
        <path d={earPath(earL.b0, earL.b1, earL.tip, facing === -1)} {...inked(palette.fur)} />
        <path d={innerEar(earL.b0, earL.b1, earL.tip)} fill={palette.teal} />
      </g>
      <path d={earPath(earR.b0, earR.b1, earR.tip, facing === 1)} {...inked(palette.fur)} />
      <path d={innerEar(earR.b0, earR.b1, earR.tip)} fill={palette.teal} />
      <path d={FRONT_HEAD} {...inked(palette.fur)} />
      <path d={MUZZLE} transform={`translate(${fx} 0)`} fill={palette.muzzle} />
      <Eyes
        eyes={[
          { c: pt(-31 + fx * 0.8, -10), w: 41 * (1 - h.turn * 0.2), tilt: -3 },
          { c: pt(31 + fx, -10), w: 43, tilt: 3 },
        ]}
        lid={h.lid}
        shut={h.shut}
        yawn={yawn}
        look={look}
        clipId={clipId}
      />
      <path d={`M ${fx - 6} 20 L ${fx + 6} 20 L ${fx} 27 Z`} {...inked(palette.nose, 3)} />
      {yawn ? (
        <g>
          <path d={`M ${fx - 20} 30 Q ${fx} 24 ${fx + 20} 30 L ${fx + 4} 70 Q ${fx} 74 ${fx - 4} 70 Z`} {...inked(palette.mouthIn, 3.5)} />
          <path d={`M ${fx - 8} 58 Q ${fx} 50 ${fx + 8} 58 L ${fx + 3} 68 L ${fx - 3} 68 Z`} fill={palette.tongue} />
          <path d={`M ${fx - 15} 31 L ${fx - 11} 40 L ${fx - 8} 30 Z`} fill={palette.paper} />
          <path d={`M ${fx + 15} 31 L ${fx + 11} 40 L ${fx + 8} 30 Z`} fill={palette.paper} />
        </g>
      ) : talk > 0 ? (
        <g>
          <path d={`M ${fx - 11} 31 Q ${fx} 27 ${fx + 11} 31 Q ${fx + 6} ${talk === 2 ? 50 : 40} ${fx} ${talk === 2 ? 51 : 41} Q ${fx - 6} ${talk === 2 ? 50 : 40} ${fx - 11} 31 Z`} {...inked(palette.mouthIn, 3.5)} />
          {talk === 2 ? <path d={`M ${fx - 5} 46 Q ${fx} 42 ${fx + 5} 46 Q ${fx} 50 ${fx - 5} 46 Z`} fill={palette.tongue} /> : null}
        </g>
      ) : (
        <path
          d={`M ${fx - 10} 33 Q ${fx - 5} 38 ${fx} 31 Q ${fx + 5} 38 ${fx + 10} 33`}
          fill="none"
          stroke={palette.ink}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

/**
 * A cat leg: tapered two-segment limb with the joint bent backwards (elbow on the front legs, hock
 * on the hind legs) and an oval paw with toe creases. `len` is the total bone length; legs shorter
 * than the distance are clamped straight, longer ones bend.
 */
const CatLeg: React.FC<{ leg: Leg; white: boolean; width?: number; len?: number; hind?: boolean }> = ({
  leg,
  white,
  width = 24,
  len,
  hind = false,
}) => {
  const { from, to } = leg;
  const d = Math.hypot(to.x - from.x, to.y - from.y);
  const total = len ?? d * 1.08;
  const upper = total * (hind ? 0.52 : 0.5);
  const lower = total - upper;
  const { elbow, hand: foot } = ik2(from, to, upper, lower, 1);
  const seg = (a: Pt, b: Pt, n: number) => Array.from({ length: n }, (_, i) => pt(lerp(a.x, b.x, i / n), lerp(a.y, b.y, i / n)));
  const spine = [...seg(from, elbow, 4), ...seg(elbow, foot, 4), foot];
  const w0 = hind ? width * 1.5 : width * 1.15;
  const outline = taperedOutline(spine, w0, width * 0.55, true);
  const sockFrom = pt(lerp(elbow.x, foot.x, 0.35), lerp(elbow.y, foot.y, 0.35));
  const sock = taperedOutline([...seg(sockFrom, foot, 3), foot], width * 0.72, width * 0.55, true);
  const ang = (Math.atan2(foot.y - elbow.y, foot.x - elbow.x) * 180) / Math.PI - 90;
  const pawFill = white ? palette.paper : palette.fur;
  return (
    <g>
      <path d={outline} {...inked(palette.fur)} />
      {white ? <path d={sock} fill={palette.paper} /> : null}
      <g transform={`translate(${foot.x} ${foot.y}) rotate(${ang * 0.25})`}>
        <ellipse cx={4} cy={0} rx={width * 0.85} ry={width * 0.5} {...inked(pawFill)} />
        <path d={`M ${4 + width * 0.2} ${-width * 0.15} L ${4 + width * 0.2} ${width * 0.3} M ${4 + width * 0.5} ${-width * 0.1} L ${4 + width * 0.5} ${width * 0.3}`} stroke={palette.ink} strokeWidth={2.5} strokeLinecap="round" />
      </g>
    </g>
  );
};

const CaseFile: React.FC = () => (
  <g>
    <path d="M -150 0 L -142 -22 L 132 -22 L 140 0 Z" {...inked(palette.folderDark)} />
    <rect x={-110} y={-30} width={70} height={14} rx={3} {...inked(palette.folder)} />
    <path d="M -148 -4 L -140 -24 L 134 -24 L 138 -4 Z" {...inked(palette.folder)} />
  </g>
);

export type ProofProps = RigPlacement & {
  pose?: ProofPoseName;
  poseKeys?: Key<ProofPoseName>[];
  /** Pupil direction, each axis -1..1. */
  lookAt?: Pt;
  /** Eyelid override 0 (wide) .. 1 (shut). Default comes from the pose (she is unimpressed). */
  lid?: number;
  /** Frame (relative) at which to play a slow unimpressed blink. */
  slowBlinkAt?: number;
  squash?: number;
  blinkSeed?: string | number;
  breathe?: boolean;
  /** Legs cycle while standing (walkOut). Set false to stop in place. */
  walking?: boolean;
  /** Frame (relative) of one small satisfied tail flick. */
  tailFlickAt?: number;
  /** Talking mouth: a Rhubarb shape (A-F, X); folded to 3 cat shapes. */
  mouth?: string;
  /** Extra head tilt in degrees (dry, unimpressed delivery). */
  headTilt?: number;
  /** 0..1 turns the head from profile/3-4 towards the camera (front view), e.g. to address the viewer. */
  faceCamera?: number;
  /** Ear override 0 (up) .. 1 (flat): annoyance. Default comes from the pose. */
  ears?: number;
};

const BOUNDS: [number, number, number, number] = [-320, -520, 640, 550];
/** Height of Proof sitting, in rig units (ground to ear tip). */
export const PROOF_HEIGHT = 470;

export const Proof: React.FC<ProofProps> = ({
  pose = "sit",
  poseKeys,
  lookAt = { x: 0.3, y: 0 },
  lid: lidOverride,
  slowBlinkAt,
  squash: extraSquash = 1,
  blinkSeed = "proof",
  breathe = true,
  walking: walkingProp = true,
  tailFlickAt,
  mouth,
  headTilt = 0,
  faceCamera = 0,
  ears,
  ...placement
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipId = `eyes${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const poseAt = (f: number): Blended => {
    if (!poseKeys || poseKeys.length === 0) {
      const p = PROOF_POSES[pose];
      return blendPose(p, p, 1);
    }
    const b = keyedBlend(f, fps, poseKeys);
    return blendPose(PROOF_POSES[b.from], PROOF_POSES[b.to], b.t);
  };
  const p = poseAt(frame);
  if (ears !== undefined) p.head = { ...p.head, ears };
  const breath = breathe && p.kind !== "stand" ? Math.sin((frame / fps) * Math.PI * 2 * (p.kind === "curl" ? 0.22 : 0.3)) : 0;
  const s = extraSquash * (1 + breath * (p.kind === "curl" ? 0.025 : 0.01));

  // spiral tail: a rope of 16 segments; bends grow towards the tip. Secondary motion trails the
  // body (jiggle spring) and sways with noise.
  const N = 16;
  const drive = (f: number) => {
    const q = poseAt(f);
    return q.head.x * 0.3 + q.head.y * 0.2 + q.tail.angle * 0.5;
  };
  const { lag } = follow(frame, fps, drive, "jiggle", 60);
  const t = p.tail;
  const isFlick = (poseKeys ? keyedBlend(frame, fps, poseKeys).to : pose) === "tailFlick";
  const flickPhase = (frame % Math.round(fps * 1.4)) / fps;
  const oneFlickT = tailFlickAt !== undefined ? (frame - tailFlickAt) / fps : -1;
  const oneFlick = oneFlickT >= 0 && oneFlickT < 0.8 ? Math.sin(oneFlickT * 20) * Math.exp(-oneFlickT * 6) * 34 : 0;
  const flick = (isFlick ? Math.sin(flickPhase * 22) * Math.exp(-flickPhase * 5) * 30 : 0) + oneFlick;
  const bends: number[] = [];
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1);
    const k = Math.max(0, (u - 0.55) / 0.45);
    const spiral = t.spiral * (k > 0 ? 14 + 52 * k : 0);
    const sway = noise2D(`${blinkSeed}-tail`, frame / 38 - i * 0.12, 0) * (p.kind === "curl" ? 1.5 : 4) * u;
    const fl = k > 0 ? flick * k : 0;
    bends.push((i === 0 ? 0 : t.curl) + spiral + sway + fl + lag * 0.2 * u);
  }
  const spine = chain(pt(t.x, t.y), t.angle, t.len / N, bends);
  const tailEl = <path d={taperedOutline(spine, 26, 7, true)} {...inked(palette.fur)} />;

  // walk cycle (standing only): four-beat gait (hind-far, front-far, hind-near, front-near).
  // Each foot slides back flat on the ground (stance, 62%) then lifts and swings forward.
  const walking = p.hind > 0.5 && walkingProp;
  const cycle = (frame / fps) * 1.5; // strides per second
  const STRIDE = 74;
  const gait = (offset: number) => {
    const ph = (((cycle + offset) % 1) + 1) % 1;
    if (ph < 0.62) return { dx: STRIDE / 2 - (STRIDE * ph) / 0.62, lift: 0 };
    const q = (ph - 0.62) / 0.38;
    const e = q * q * (3 - 2 * q);
    return { dx: -STRIDE / 2 + STRIDE * e, lift: Math.sin(Math.PI * q) * 22 };
  };
  const stepFoot = (leg: Leg, offset: number, liftHip = 0): Leg => {
    if (!walking) return leg;
    const g = gait(offset);
    return { from: pt(leg.from.x, leg.from.y - g.lift * liftHip), to: pt(leg.to.x + g.dx, leg.to.y - g.lift) };
  };
  const near = stepFoot(p.near, 0.75);
  const far = stepFoot(p.far, 0.25);
  const hindNear = stepFoot(L(-78, -112, -84, -4), 0.5, 0.15);
  const hindFar = stepFoot(L(-98, -112, -104, -4), 0, 0.15);
  const bob = walking ? -Math.abs(Math.sin(cycle * Math.PI * 2)) * 6 : 0;

  const blinkAmt = blink(frame, fps, blinkSeed);
  const slow = slowBlinkAt !== undefined ? slowBlink(frame, slowBlinkAt) : 0;
  const lid = Math.max(lidOverride ?? p.head.lid, blinkAmt, slow);
  const head = faceCamera > 0
    ? { ...p.head, lid, turn: lerp(p.head.turn, 0, faceCamera), profile: faceCamera > 0.5 ? 0 : p.head.profile, rot: p.head.rot + headTilt }
    : { ...p.head, lid, rot: p.head.rot + headTilt };
  const chest = CHEST[p.kind];
  const collar = COLLAR[p.kind];

  return (
    <RigFrame {...placement} bounds={BOUNDS} name="Proof">
      <g transform={`scale(${1 / s} ${s})`}>
        {p.file > 0.5 ? <CaseFile /> : null}
        <g transform={`translate(0 ${-p.lift + bob})`}>
          {p.legs > 0.5 ? <CatLeg leg={far} white={false} width={20} len={walking ? 120 : undefined} /> : null}
          {p.hind > 0.5 ? <CatLeg leg={hindFar} white={false} width={20} len={124} hind /> : null}
          {t.front < 0.5 ? tailEl : null}
          <path d={p.bodyPath} {...inked(palette.fur)} />
          {chest ? <path d={chest} fill={palette.teal} /> : null}
          {p.kind === "sit" || p.kind === "crouch" ? (
            <path d="M -90 -18 C -102 -80 -50 -114 -14 -68" fill="none" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
          ) : null}
          {p.kind === "back" ? (
            <path d="M 0 -270 C -6 -200 6 -120 0 -40" fill="none" stroke={palette.furLight} strokeWidth={5} strokeLinecap="round" />
          ) : null}
          {p.hind > 0.5 ? <CatLeg leg={hindNear} white={false} width={22} len={124} hind /> : null}
          {p.legs > 0.5 ? <CatLeg leg={near} white width={22} len={walking ? 120 : undefined} /> : null}
          {t.front >= 0.5 ? tailEl : null}
          {collar ? <InkStroke d={collar} width={8} color={palette.collar} ink={3} /> : null}
          <g transform={`translate(${head.x} ${head.y}) rotate(${head.rot})`}>
            <CatHead h={head} look={lookAt} clipId={clipId} facing={placement.facing ?? 1} talk={catMouth(mouth)} />
          </g>
        </g>
      </g>
    </RigFrame>
  );
};
