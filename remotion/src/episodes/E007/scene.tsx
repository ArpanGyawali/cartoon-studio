// Sketch #007 "We'll Call You": looks, sets and the split-screen call, shared by the storyboard and the reel.
// The call is the stage: HR tile on top, Rohan's webcam below. The `seam` between them is the power balance.
import React from "react";
import { fonts } from "../../theme";
import { Character, Emoji, INK, inked, toScene, type Arms, type CharacterProps, type Expr, type Look, type Pt } from "../../sketch/kit";
import { MUM as MUM4, SON as SON4 } from "../E004/Storyboard";

const L = { stroke: "#6B5A4C", strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const ink = (w = 5) => ({ fill: "none", stroke: INK, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

// ---------- looks ----------
export const SON: Look = { ...SON4, hair: "short", top: "#CFE0EE", tie: "#E4572E", shorts: "#5AA9C8", shoes: "#F2A7B8" };
export const SON_MESSY: Look = { ...SON, hair: "messy", tieLoose: 1 };
export const MUM: Look = MUM4;
export const HR: Look = {
  skin: "#9C6A45", skinShade: "#825637", hair: "quiff", hairColor: "#17120F", top: "#F7F3E9", cardigan: "#33466B",
  tie: "#8C2F45", bottom: "#22304A", shoes: "#2A1E18", glasses: true,
};

// ---------- expressions ----------
export const X = {
  humble: { lid: 1, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.75, 0.2], [0.75, 0.2]], mouth: "smile", tilt: -7 },
  deadSmile: { lid: 0.06, eyeScale: 1.14, pupilScale: 0.55, look: [0.05, 0.05], brows: [[0.15, 0.1], [0.15, 0.1]], mouth: "forced", tilt: 0 },
  teeth: { lid: 0.1, eyeScale: 1.1, pupilScale: 0.65, look: [0.85, 0.1], brows: [[0.55, 0.15], [0.55, 0.15]], mouth: "forced", tilt: 4, sweat: true },
  proud: { lid: 0.4, eyeScale: 1, pupilScale: 1, look: [0.2, -0.1], brows: [[0.1, 0.3], [0.45, 0.75]], mouth: "smirk", tilt: -8 },
  scream: { lid: 0, eyeScale: 1.42, pupilScale: 0.32, look: [0, 0], brows: [[1.1, 0.4], [1.1, 0.4]], mouth: "whoop", tilt: -4, tremble: true },
  peek: { lid: 0, eyeScale: 1.2, pupilScale: 0.6, look: [0.8, 0.1], brows: [[0.8, 0.2], [0.8, 0.2]], mouth: "wavy", tilt: 24, sweat: true },
  fossil: { lid: 0.62, eyeScale: 1, pupilScale: 0.9, look: [0, 0.3], brows: [[-0.1, 0.1], [-0.1, 0.1]], mouth: "flat", tilt: 5 },
  hope: { lid: 0, eyeScale: 1.22, pupilScale: 1.35, look: [0.9, 0], brows: [[0.9, 0.4], [0.9, 0.4]], mouth: "grin", tilt: -5, sparkle: 1 },
  crushed: { lid: 0.1, eyeScale: 1.15, pupilScale: 0.5, look: [0, 0], brows: [[0.7, -0.1], [0.7, -0.1]], mouth: "wavy", tilt: 5 },
  mumCalm: { lid: 0.38, eyeScale: 1, pupilScale: 1, look: [0.5, 0.75], brows: [[0, 0.05], [0, 0.05]], mouth: "neutral", tilt: 4 },
  mumGlare: { lid: 0.42, eyeScale: 1, pupilScale: 0.95, look: [0.95, 0.1], brows: [[-0.35, 0.1], [-0.35, 0.1]], mouth: "flat", tilt: -2 },
  mumSip: { lid: 1, eyeScale: 1, pupilScale: 1, look: [0.4, 0.4], brows: [[0.1, 0.1], [0.1, 0.1]], mouth: "neutral", tilt: 6 },
  mumCam: { lid: 0.34, eyeScale: 1.02, pupilScale: 1, look: [0.1, 0], brows: [[0, 0.05], [0.1, 0.2]], mouth: "flat", tilt: 2 },
  mumPity: { lid: 0.5, eyeScale: 1, pupilScale: 1, look: [0.2, 0.1], brows: [[0.5, 0.05], [0.5, 0.05]], mouth: "frown", tilt: 8 },
  mumOver: { lid: 0.28, eyeScale: 1.06, pupilScale: 1.05, look: [0.05, -0.25], brows: [[0.2, 0.35], [0.35, 0.7]], mouth: "smirk", tilt: 8 },
  hrKind: { lid: 0.2, eyeScale: 1, pupilScale: 1, look: [0.1, 0.1], brows: [[0.2, 0.2], [0.2, 0.2]], mouth: "smile", tilt: 2 },
  hrHuh: { lid: 0, eyeScale: 1.14, pupilScale: 0.8, look: [0.1, 0.2], brows: [[0.2, 0.1], [0.75, 0.9]], mouth: "flat", tilt: -5 },
  hrAwe: { lid: 0, eyeScale: 1.2, pupilScale: 1.25, look: [0, 0.2], brows: [[0.85, 0.5], [0.85, 0.5]], mouth: "open", tilt: 4, sparkle: 0.8 },
  hrProud: { lid: 0.3, eyeScale: 1, pupilScale: 1, look: [0.1, 0], brows: [[0.1, 0.2], [0.35, 0.5]], mouth: "smirk", tilt: -4 },
  hrHurt: { lid: 0, eyeScale: 1.15, pupilScale: 0.7, look: [0, 0.2], brows: [[0.55, 0], [0.55, 0]], mouth: "o", tilt: 3 },
  hrSweat: { lid: 0, eyeScale: 1.18, pupilScale: 0.6, look: [0.1, 0.4], brows: [[0.8, 0.05], [0.8, 0.05]], mouth: "grimace", tilt: 0, sweat: true },
  hrSmall: { lid: 0.12, eyeScale: 1.16, pupilScale: 0.85, look: [0, 0.75], brows: [[1.05, -0.1], [1.05, -0.1]], mouth: "wavy", tilt: 9, sweat: true, blush: true },
  hrBurst: { lid: 0, eyeScale: 1.4, pupilScale: 1.3, look: [0, 0], brows: [[1, 0.7], [1, 0.7]], mouth: "whoop", tilt: -3, sparkle: 1 },
} satisfies Record<string, Expr>;

export const ARMS = {
  rest: { frontElbow: [78, -290], frontHand: [60, -215], backElbow: [-74, -280], backHand: [-52, -210] },
  heart: { frontElbow: [84, -290], frontHand: [8, -330], backElbow: [-74, -280], backHand: [-52, -210] },
  tie: { frontElbow: [86, -300], frontHand: [14, -372], backElbow: [-74, -280], backHand: [-52, -210] },
  scream: { frontElbow: [128, -430], frontHand: [152, -560], backElbow: [-118, -430], backHand: [-140, -560] },
  mugLow: { frontElbow: [62, -265], frontHand: [78, -318], backElbow: [-60, -270], backHand: [-40, -205] },
  mugSip: { frontElbow: [66, -300], frontHand: [84, -402], backElbow: [-60, -270], backHand: [-40, -205] },
  push: { frontElbow: [92, -330], frontHand: [188, -352], backElbow: [-60, -270], backHand: [40, -290] },
  write: { frontElbow: [80, -280], frontHand: [62, -262], backElbow: [-74, -270], backHand: [-6, -245] },
  pray: { frontElbow: [70, -270], frontHand: [26, -262], backElbow: [-62, -270], backHand: [6, -256] },
  hired: { frontElbow: [120, -330], frontHand: [150, -470], backElbow: [-108, -330], backHand: [-130, -470] },
  glassesOff: { frontElbow: [116, -320], frontHand: [176, -400], backElbow: [-74, -280], backHand: [-52, -210] },
} satisfies Record<string, Arms>;

// ---------- props ----------
export const Duck: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -40 8 Q -38 42 0 42 Q 44 42 46 0 Q 26 14 10 4 Q 26 -34 -4 -40 Q -34 -36 -24 0 Z" {...inked("#FFC857", 4)} />
    <path d="M -30 -20 l -28 6 l 26 12 Z" {...inked("#E4572E", 4)} />
    <circle cx={-8} cy={-20} r={5} fill={INK} />
  </g>
);

export const ChairBack: React.FC<{ x: number; y: number; s?: number; turn?: number }> = ({ x, y, s = 1, turn = 0 }) => {
  const k = Math.cos(turn);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (Math.abs(k) < 0.12 ? 0.12 : k)} ${s})`}>
      <rect x={-18} y={120} width={36} height={160} {...inked("#3A3D46", 5)} />
      <rect x={-140} y={-130} width={280} height={290} rx={60} {...inked("#4E5563", 5)} />
      <rect x={-108} y={-100} width={216} height={226} rx={44} fill={k > 0 ? "#5F6878" : "#444B58"} />
      {k > 0 ? [-40, 20, 80].map((d) => <path key={d} d={`M -90 ${d} L 90 ${d}`} stroke="#4E5563" strokeWidth={6} />) : null}
    </g>
  );
};

export const Pen: React.FC<{ at: Pt; r?: number; s?: number }> = ({ at, r = 30, s = 1 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`}>
    <rect x={-5} y={-62} width={10} height={80} rx={4} {...inked("#E4572E", 3)} />
    <path d="M -5 18 L 0 32 L 5 18 Z" {...inked("#F3EAD3", 3)} />
  </g>
);

export const Glasses: React.FC<{ at: Pt; r?: number; s?: number }> = ({ at, r = 0, s = 1 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(${r}) scale(${s})`}>
    <circle cx={-34} cy={0} r={27} {...ink(5)} fill="#CFE6E3" fillOpacity={0.5} />
    <circle cx={34} cy={0} r={27} {...ink(5)} fill="#CFE6E3" fillOpacity={0.5} />
    <path d="M -8 -2 Q 0 -8 8 -2 M -60 -4 L -84 -14" {...ink(5)} />
  </g>
);

export const Notepad: React.FC<{ x: number; y: number; s?: number; rows?: number }> = ({ x, y, s = 1, rows = 3 }) => (
  <g transform={`translate(${x} ${y}) rotate(-5) scale(${s})`}>
    <rect x={-110} y={-90} width={220} height={190} rx={10} {...inked("#FFF6D6", 5)} />
    {[-80, -40, 0, 40, 80].map((d) => <circle key={d} cx={d} cy={-88} r={8} {...inked("#B9C2BE", 3)} />)}
    <g fontFamily={fonts.display} fontWeight={800} fontSize={38} fill={INK}>
      {rows > 0 ? <text x={-90} y={-32}>90,000</text> : null}
      {rows > 1 ? <text x={-90} y={22}>34</text> : null}
      {rows > 2 ? <text x={-90} y={76}>Single</text> : null}
    </g>
    {rows > 0 ? <path d="M 66 -56 l 26 26 m 0 -26 l -26 26" {...ink(7)} stroke="#C8323B" /> : null}
    {rows > 1 ? <path d="M 66 -2 l 26 26 m 0 -26 l -26 26" {...ink(7)} stroke="#C8323B" /> : null}
    {rows > 2 ? <path d="M 58 62 l 12 14 l 26 -32" {...ink(8)} stroke="#2E8B57" /> : null}
  </g>
);

// ---------- backgrounds ----------
/** Rohan's bedroom as his webcam sees it. World: 1080 wide, 0 = tile top, about 1400 tall. */
export const BedroomBack: React.FC<{ old?: boolean }> = ({ old }) => (
  <g>
    <rect x={-200} y={-400} width={1500} height={2400} fill={old ? "#A8A69A" : "#BFD3D2"} />
    <rect x={-200} y={-400} width={1500} height={2400} fill="none" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${-100 + i * 190} -400 L ${-100 + i * 190} 1400`} stroke={old ? "#9C9A8E" : "#B2C8C7"} strokeWidth={26} />)}
    {/* doorway, right: where Mum comes from */}
    <rect x={720} y={-120} width={330} height={1200} fill={old ? "#7F6A52" : "#E8CFA2"} {...L} />
    <rect x={752} y={-84} width={268} height={1200} fill={old ? "#5E5040" : "#C99A66"} />
    <path d="M 752 -84 L 800 -40 L 800 1100 L 752 1100 Z" fill={old ? "#6E5C48" : "#DDB483"} {...L} />
    {/* shelf */}
    <rect x={30} y={128} width={300} height={22} fill="#A77B55" {...L} />
    <rect x={52} y={48} width={30} height={80} fill="#C9553E" {...L} /><rect x={84} y={34} width={26} height={94} fill="#E0A12F" {...L} /><rect x={112} y={58} width={34} height={70} fill="#5E8F5A" {...L} />
    <path d="M 200 128 L 250 128 L 244 112 L 206 112 Z M 225 112 L 225 92 M 198 44 L 252 44 Q 250 92 225 92 Q 200 92 198 44 Z" fill="#E7C65A" {...L} />
    <text x={225} y={76} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={20} fill="#6B5A4C">10th</text>
    {/* poster */}
    <g transform="rotate(-3 180 320)">
      <rect x={60} y={210} width={230} height={250} fill="#F3E9D4" {...L} />
      <path d="M 70 420 L 130 300 L 176 372 L 214 320 L 280 420 Z" fill="#7FA7A0" {...L} />
      <circle cx={236} cy={270} r={26} fill="#F0B95A" />
      <text x={175} y={452} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={28} fill="#6B5A4C">DREAM BIG</text>
    </g>
    {/* plant, left */}
    <path d="M 36 700 L 130 700 L 118 800 L 48 800 Z" fill="#C97B55" {...L} />
    {old ? (
      <path d="M 82 700 Q 80 640 40 660 M 82 700 Q 90 620 140 660 M 82 700 L 84 630" {...ink(6)} stroke="#6E5C3E" />
    ) : (
      <path d="M 82 700 Q 10 660 20 560 Q 80 600 82 700 Q 70 560 110 520 Q 140 600 82 700 Q 130 620 170 620 Q 160 690 82 700 Z" fill="#6FA06B" {...L} />
    )}
    {old ? (
      <g stroke="#E9E6DA" strokeWidth={4} fill="none" opacity={0.85}>
        <path d="M -20 -30 L 250 190 M -20 120 L 190 30 M -20 220 L 320 10 M 40 -40 Q 90 80 -20 130 M 130 -40 Q 160 130 -20 230 M 220 -40 Q 250 190 -20 320" />
      </g>
    ) : null}
  </g>
);

export const OfficeBack: React.FC = () => (
  <g>
    <rect x={-300} y={-600} width={1700} height={3000} fill="#E6D8BF" />
    <rect x={40} y={20} width={330} height={420} fill="#BFD8E4" {...L} />
    {[60, 110, 160, 210, 260, 310, 360, 410].map((y) => <path key={y} d={`M 44 ${y} L 366 ${y}`} stroke="#E9F1F3" strokeWidth={16} />)}
    <rect x={40} y={20} width={330} height={420} fill="none" {...L} />
    <g transform="rotate(2 880 200)">
      <rect x={740} y={80} width={290} height={220} fill="#F7F3E9" {...L} />
      <text x={885} y={170} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={38} fill="#8A6A48">WE ARE A</text>
      <text x={885} y={222} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={48} fill="#B4533E">FAMILY</text>
      <text x={885} y={268} textAnchor="middle" fontFamily={fonts.display} fontWeight={700} fontSize={24} fill="#8A6A48">(no weekends)</text>
    </g>
    <rect x={820} y={520} width={300} height={700} fill="#9AA7A4" {...L} />
    <path d="M 820 660 L 1120 660 M 820 820 L 1120 820" {...L} />
    <path d="M 60 700 L 160 700 L 148 820 L 72 820 Z" fill="#8C9AA3" {...L} />
    <path d="M 110 700 Q 40 600 60 520 Q 110 600 110 700 Q 130 560 180 540 Q 180 640 110 700 Z" fill="#7FA57A" {...L} />
  </g>
);

const DeskFront: React.FC<{ y: number; children?: React.ReactNode }> = ({ y, children }) => (
  <g>
    <rect x={-200} y={y} width={1500} height={900} fill="#B9855C" {...L} />
    <rect x={-200} y={y} width={1500} height={26} fill="#CB9A70" {...L} />
    {children}
  </g>
);

// ---------- the call ----------
export type Actor = Omit<CharacterProps, "x" | "y" | "scale" | "facing" | "arms"> & {
  /** Offset of the head from its slot (px, tile space) and scale multiplier. */
  dx?: number; dy?: number; k?: number; arms: Arms; facing?: 1 | -1;
  pen?: number; glassesInHand?: boolean; children?: React.ReactNode;
};

export const W = 1080;
export const H = 1920;
const HEAD_Y = -489;
const place = (a: Actor, cx: number, headY: number, scale: number, facing: 1 | -1) => {
  const s = scale * (a.k ?? 1);
  const fc = a.facing ?? facing;
  const c = { x: cx - fc * 10 * s + (a.dx ?? 0), y: headY - HEAD_Y * s + (a.dy ?? 0), scale: s, facing: fc };
  const { dx: _dx, dy: _dy, k: _k, pen, glassesInHand, children, ...rest } = a;
  return (
    <g>
      <Character {...rest} {...c} />
      {pen !== undefined ? <Pen at={toScene(c, a.arms.frontHand)} r={pen} s={s * 0.9} /> : null}
      {glassesInHand ? <Glasses at={toScene(c, [a.arms.frontHand[0] + 6, a.arms.frontHand[1] - 30])} r={-18} s={s * 0.85} /> : null}
      {children}
    </g>
  );
};

const Tag: React.FC<{ x: number; y: number; text: string; color?: string; flip?: number }> = ({ x, y, text, color = "#1F2430", flip = 1 }) => {
  const w = text.length * 23 + 76;
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${flip})`}>
      <rect x={0} y={-32} width={w} height={64} rx={16} fill={color} opacity={0.94} />
      <circle cx={32} cy={0} r={11} fill="#4CD07D" />
      <text x={54} y={14} fontFamily={fonts.display} fontWeight={800} fontSize={38} fill="#FFFFFF">{text}</text>
    </g>
  );
};

export type CallProps = {
  seam?: number; // y of the split (872 = even). Small = HR squeezed, big = HR takes over
  hr: Actor;
  son?: Actor | null;
  mum?: Actor | null;
  /** 0 = Mum stands behind, right; 1 = Mum sits in the chair. */
  sit?: number;
  chair?: { dx?: number; turn?: number } | null;
  /** Rohan after his crash, in the lower left corner of the tile. `up` 0..1 = how far he has climbed back in. */
  corner?: { actor: Actor; up: number } | null;
  topTag?: { text: string; color?: string; flip?: number };
  lowTag?: { text: string; color?: string; flip?: number };
  shake?: Pt;
  deskItems?: React.ReactNode;
  over?: React.ReactNode;
  lowOver?: React.ReactNode;
  lowPush?: number;
  pushX?: number;
  hrPush?: number;
  hrSpeaking?: boolean;
  lowSpeaking?: boolean;
};

const mixN = (a: number, b: number, t: number) => a + (b - a) * t;
export const lowSlot = (seam: number) => {
  const t = Math.max(0, Math.min(1, (872 - seam) / 300));
  return { headY: seam + 272 + t * 120, scale: 1.78 + t * 0.34 };
};

const DeskStuff: React.FC<{ clear?: boolean }> = ({ clear }) => (
  <g>
    <rect x={392} y={-14} width={470} height={26} rx={10} {...inked("#8E96A3", 4)} />
    <path d="M 400 12 L 854 12 L 900 120 L 354 120 Z" {...inked("#AAB2BE", 4)} />
    {[34, 62, 90].map((y, i) => <path key={y} d={`M ${410 - i * 10} ${y} L ${846 + i * 10} ${y}`} stroke="#7C8593" strokeWidth={14} strokeDasharray="30 8" />)}
    <g opacity={clear ? 0 : 1}>
      <path d="M 120 -84 L 200 -84 L 192 20 L 128 20 Z" {...inked("#E4A23B", 4)} />
      <path d="M 140 -84 L 132 -140 M 162 -84 L 164 -150 M 182 -84 L 194 -136" stroke="#5E8F5A" strokeWidth={10} strokeLinecap="round" />
    </g>
    <g transform="translate(960 40) rotate(8)"><rect x={-60} y={-40} width={120} height={110} fill="#FFE38A" {...L} /><path d="M -40 -10 L 40 -10 M -40 16 L 30 16 M -40 42 L 36 42" stroke="#C9A43E" strokeWidth={6} /></g>
    <Duck x={268} y={-18} s={0.95} />
  </g>
);

export const Call: React.FC<CallProps> = ({ seam = 872, hr, son, mum, sit = 0, chair = {}, corner, topTag, lowTag, shake = [0, 0], deskItems, over, lowOver, lowPush = 1, pushX = 430, hrPush = 1, hrSpeaking, lowSpeaking }) => {
  const id = React.useId().replace(/:/g, "");
  const topH = seam - 42;
  const low = lowSlot(seam);
  const hrScale = Math.max(1.02, Math.min(2.8, (topH / 830) * 1.62));
  const hrHead = 30 + topH * 0.49;
  const deskY = low.headY + 290 * low.scale;
  const lowTop = seam + 12;
  const bgK = low.scale / 1.58;
  const speak = (on: boolean | undefined) => ({ fill: "none", stroke: on ? "#4CD07D" : "#2C323D", strokeWidth: on ? 9 : 5 });
  const mumEl = mum ? place(mum, mixN(838, 540, sit), low.headY - 12 * (1 - sit), low.scale * mixN(0.86, 1, sit), -1) : null;
  const lowH = Math.max(0, H - 40 - lowTop);
  return (
    <g transform={`translate(${shake[0]} ${shake[1]})`}>
      <rect x={-60} y={-60} width={1200} height={2040} fill="#171A20" />
      <clipPath id={`t${id}`}><rect x={24} y={30} width={1032} height={Math.max(0, Math.min(topH, 1850))} rx={34} /></clipPath>
      <clipPath id={`l${id}`}><rect x={24} y={lowTop} width={1032} height={lowH} rx={34} /></clipPath>
      <g clipPath={`url(#t${id})`}>
        <g transform={`translate(540 ${hrHead}) scale(${hrPush}) translate(-540 ${-hrHead})`}>
          <g transform={`translate(540 ${hrHead}) scale(${Math.max(0.8, hrScale / 1.5)}) translate(-540 -400)`}><OfficeBack /></g>
          {place(hr, 540, hrHead, hrScale, -1)}
          <DeskFront y={hrHead + 285 * hrScale} />
        </g>
      </g>
      {lowH > 0 ? (
        <g clipPath={`url(#l${id})`}>
          <g transform={`translate(${pushX} ${low.headY}) scale(${lowPush}) translate(${-pushX} ${-low.headY})`}>
            <g transform={`translate(0 ${lowTop}) scale(${bgK}) translate(${-(bgK - 1) * 200} 0)`}><BedroomBack /></g>
            {sit < 0.5 ? mumEl : null}
            {chair ? <ChairBack x={430 + (chair.dx ?? 0)} y={low.headY + 190 * low.scale} s={low.scale * 0.95} turn={chair.turn} /> : null}
            {son ? place(son, 430, low.headY, low.scale, 1) : null}
            {sit >= 0.5 ? mumEl : null}
            {corner ? place(corner.actor, 178, 1290 + (1 - corner.up) * 640, 1.18, 1) : null}
            <DeskFront y={deskY}><g transform={`translate(0 ${deskY})`}><DeskStuff clear={!!corner && corner.up > 0.01} />{deskItems}</g></DeskFront>
            {lowOver}
          </g>
        </g>
      ) : null}
      <rect x={24} y={30} width={1032} height={Math.max(0, Math.min(topH, 1850))} rx={34} {...speak(hrSpeaking)} />
      {lowH > 0 ? <rect x={24} y={lowTop} width={1032} height={lowH} rx={34} {...speak(lowSpeaking)} /> : null}
      {topTag ? <Tag x={48} y={seam > 1250 ? 300 : seam - 62} {...topTag} /> : null}
      {lowTag && lowH > 0 ? <Tag x={48} y={lowTop + 52} {...lowTag} /> : null}
      {over}
    </g>
  );
};

/** Rohan's webcam, full screen (5 YEARS LATER and the match cut back). Same geometry for both. */
export const FullCam: React.FC<{ old?: boolean; son: Actor; mum: Actor; children?: React.ReactNode; zoom?: number }> = ({ old, son, mum, children, zoom = 1 }) => (
  <g transform={`translate(480 900) scale(${zoom}) translate(-480 -900)`}>
    <g transform="translate(-60 260) scale(1.42)"><BedroomBack old={old} /></g>
    {place(mum, 860, 880, 1.85, -1)}
    <ChairBack x={430} y={1310} s={2.0} />
    {place(son, 430, 900, 2.1, 1)}
    <DeskFront y={1530}><g transform="translate(0 1530)"><DeskStuff /></g></DeskFront>
    {old ? <rect x={-100} y={-100} width={1300} height={2200} fill="#8A7A50" opacity={0.16} /> : null}
    {children}
  </g>
);

// ---------- inserts ----------
export const CookerInsert: React.FC<{ f?: number }> = ({ f = 0 }) => {
  const j = Math.sin(f * 2.4) * 9;
  const puff = (i: number) => 1 + 0.14 * Math.sin(f * 1.3 + i * 1.7);
  return (
    <g>
      <rect width={W} height={H} fill="#F0D9A8" />
      {[300, 480, 660, 840, 1020].map((y) => <path key={y} d={`M 0 ${y} L ${W} ${y}`} stroke="#E3C88F" strokeWidth={4} />)}
      {[90, 270, 450, 630, 810, 990].map((x) => <path key={x} d={`M ${x} 120 L ${x} 1200`} stroke="#E3C88F" strokeWidth={4} />)}
      <rect x={0} y={1420} width={W} height={520} fill="#4A4F57" {...L} />
      <g fill="#FFFFFF" stroke="#C9CFD4" strokeWidth={5}>
        {[[540, 470, 150], [380, 380, 120], [700, 370, 130], [250, 260, 100], [830, 250, 110], [540, 270, 150], [420, 150, 110], [680, 140, 120]].map(([x, y, r], i) => <circle key={i} cx={x + j * (i % 2 ? 1 : -1)} cy={y} r={r * puff(i)} />)}
        <path d="M 520 700 L 450 520 L 630 520 L 560 700 Z" stroke="none" />
      </g>
      <g transform={`translate(${540 + j} ${1010 + Math.abs(j) * -0.6}) rotate(${j * 0.35}) translate(-540 -1010)`}>
        <rect x={508} y={690} width={64} height={84} rx={14} {...inked("#E4572E", 7)} />
        <path d="M 230 900 Q 240 780 540 770 Q 840 780 850 900 Z" {...inked("#CDD4DA", 8)} />
        <path d="M 210 900 L 870 900 L 846 1350 Q 540 1410 234 1350 Z" {...inked("#B4BDC5", 8)} />
        <rect x={196} y={880} width={688} height={56} rx={20} {...inked("#DDE3E8", 8)} />
        <rect x={840} y={960} width={240} height={74} rx={34} {...inked("#2B2E35", 8)} />
        <rect x={60} y={960} width={170} height={74} rx={34} {...inked("#2B2E35", 8)} />
        <path d="M 300 1000 Q 290 1180 320 1300" stroke="#E9EEF2" strokeWidth={26} fill="none" strokeLinecap="round" />
        <circle cx={460} cy={1090} r={24} fill={INK} /><circle cx={640} cy={1090} r={24} fill={INK} />
        <path d="M 400 1020 L 490 1050 M 700 1020 L 610 1050" {...ink(16)} />
        <ellipse cx={550} cy={1210} rx={62} ry={74} {...inked("#6B2230", 7)} />
      </g>
      <g {...ink(10)}>
        <path d="M 120 760 l -70 -40 M 130 860 l -90 0 M 960 760 l 70 -40 M 950 860 l 90 0" />
      </g>
      <path d="M 380 1420 q 30 -60 60 0 q 30 -80 60 0 q 40 -70 70 0 q 30 -60 60 0 q 30 -60 60 0 Z" fill="#4FA8E0" opacity={0.9} />
    </g>
  );
};

/** Scraggly five-year beard, in head space. */
export const Beard: React.FC = () => (
  <g>
    <path d="M -86 20 Q -70 60 -20 44 Q 20 30 50 40 Q 96 46 106 6 Q 128 120 92 230 L 74 200 L 58 290 L 36 230 L 14 330 L -8 250 L -32 300 L -44 210 L -70 240 Q -104 120 -86 20 Z" fill="#4A3324" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -50 80 L -30 200 M 0 90 L 10 240 M 50 90 L 46 210" stroke="#2E1F16" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 20 60 Q 46 52 74 62" stroke="#E7B9A0" strokeWidth={6} fill="none" strokeLinecap="round" />
    <g stroke="#E9E6DA" strokeWidth={2.5} fill="none"><path d="M -100 -60 L -150 -120 M -96 -30 L -160 -50 M -118 -84 L -124 -44 M -138 -106 L -146 -48" /></g>
  </g>
);

export const Spider: React.FC<{ x: number; y: number; len: number }> = ({ x, y, len }) => (
  <g>
    <path d={`M ${x} ${y - len} L ${x} ${y}`} stroke="#E9E6DA" strokeWidth={4} />
    <g {...ink(5)}><path d={`M ${x - 20} ${y} l -26 -18 M ${x - 22} ${y + 10} l -30 2 M ${x - 18} ${y + 20} l -24 18 M ${x + 20} ${y} l 26 -18 M ${x + 22} ${y + 10} l 30 2 M ${x + 18} ${y + 20} l 24 18`} /></g>
    <circle cx={x} cy={y + 10} r={26} {...inked("#3A3D46", 4)} />
    <circle cx={x - 9} cy={y + 6} r={7} fill="#FFFFFF" /><circle cx={x + 9} cy={y + 6} r={7} fill="#FFFFFF" />
    <circle cx={x - 8} cy={y + 8} r={3.4} fill={INK} /><circle cx={x + 10} cy={y + 8} r={3.4} fill={INK} />
  </g>
);

// ---------- the room (outside the call) ----------
export const RoomBack: React.FC = () => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#BFD3D2" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M ${-200 + i * 190} -400 L ${-200 + i * 190} 1400`} stroke="#B2C8C7" strokeWidth={26} />)}
    <rect x={-60} y={300} width={300} height={1160} fill="#E8CFA2" {...L} />
    <rect x={-30} y={334} width={240} height={1130} fill="#C99A66" {...L} />
    <rect x={560} y={330} width={300} height={330} fill="#F2E3B5" {...L} />
    <path d="M 710 330 L 710 660 M 560 495 L 860 495" stroke="#FBF6EA" strokeWidth={12} />
    <path d="M 540 310 L 640 310 Q 630 560 552 690 L 540 690 Z M 880 310 L 780 310 Q 790 560 868 690 L 880 690 Z" fill="#E7B5A0" {...L} />
    <path d="M 900 1180 L 1400 1180 L 1400 1460 L 900 1460 Z" fill="#8FAFC2" {...L} />
    <path d="M 900 1200 Q 960 1120 1060 1170 Q 1150 1090 1260 1180 L 1400 1180 L 1400 1260 L 900 1260 Z" fill="#E9DCC6" {...L} />
    <rect x={-400} y={1460} width={1900} height={1000} fill="#C4997A" {...L} />
    {[1560, 1690, 1850].map((y) => <path key={y} d={`M -400 ${y} L 1500 ${y}`} stroke="#B38868" strokeWidth={3} />)}
  </g>
);

/** Desk + laptop seen from the side-back; `lid` 1 = open, 0 = shut. Drawn over the characters. */
export const RoomDesk: React.FC<{ lid?: number; ox?: number }> = ({ lid = 1, ox = 0 }) => {
  const a = (1 - lid) * 98;
  return (
    <g transform={`translate(${ox} 0)`}>
      <rect x={560} y={1290} width={900} height={40} fill="#CB9A70" {...L} />
      <rect x={600} y={1330} width={800} height={400} fill="#B9855C" {...L} />
      <rect x={660} y={1374} width={260} height={120} fill="#C79469" {...L} /><circle cx={790} cy={1434} r={12} fill="#7A4A32" />
      <path d="M 640 1290 L 930 1290 L 950 1270 L 660 1270 Z" {...inked("#8E96A3", 5)} />
      <g transform={`rotate(${-a} 940 1274)`}>
        <path d="M 930 1276 L 952 1276 L 1006 1060 L 984 1056 Z" {...inked("#AAB2BE", 5)} />
      </g>
    </g>
  );
};

export const Offer: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-400} y={-104} width={800} height={208} rx={40} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
    <rect x={-372} y={-72} width={144} height={144} rx={34} fill="#2E8B57" />
    <path d="M -334 4 l 26 28 l 54 -62" {...ink(16)} stroke="#FFFFFF" />
    <text x={-200} y={-36} fontFamily={fonts.display} fontWeight={800} fontSize={38} fill="#2E8B57">OFFER LETTER</text>
    <text x={-200} y={22} fontFamily={fonts.display} fontWeight={800} fontSize={58} fill={INK}>Rohan's Mummy</text>
    <text x={-200} y={74} fontFamily={fonts.display} fontWeight={700} fontSize={44} fill="#4A4F57">Head of Recruitment</text>
    <Emoji kind="thumb" x={340} y={40} s={1.7} />
  </g>
);

export const Banner: React.FC<{ y: number; s?: number }> = ({ y, s = 1 }) => (
  <g transform={`translate(540 ${y}) rotate(-2) scale(${s})`}>
    <rect x={-470} y={-70} width={940} height={140} rx={28} fill="#FFC857" stroke={INK} strokeWidth={7} />
    <text x={0} y={25} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={63} fill={INK}>FINAL ROUND. <tspan fill="#C8323B">MUM IS HOME.</tspan></text>
  </g>
);

export const Card: React.FC<{ y: number; text: string; s?: number }> = ({ y, text, s = 1 }) => (
  <g transform={`translate(540 ${y}) scale(${s})`}>
    <rect x={-360} y={-78} width={720} height={156} rx={24} fill={INK} />
    <text x={0} y={32} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={92} fill="#FFC857">{text}</text>
  </g>
);
