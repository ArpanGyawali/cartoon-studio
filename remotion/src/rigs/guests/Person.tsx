// Person: a parametric generic human for story-world guests (crew, officials, crowds). One base rig,
// many looks: skin, hair style, clothes, plus slots for headwear, a face item, things in either hand
// and a print on the torso. Deliberately NOT a likeness of anyone. Never voiced.
// 7 parts: back arm, legs, torso, head (+ hair), face, front arm, slots. Faces right in 3/4 view.
// Nothing in the rig is text, so `facing={-1}` mirrors safely.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { colors, palette } from "../../theme";
import { add, ik2, pt, type Pt } from "../../lib/geometry";
import { blink } from "../../lib/springs";
import { InkStroke, inked, RigFrame, type RigPlacement } from "../RigFrame";

export type HairStyle = "crop" | "big" | "bald" | "side" | "bob" | "mullet" | "curly" | "none";
export type PersonEyes = "open" | "wide" | "half" | "happy" | "closed";
export type PersonMouth = "flat" | "smile" | "grin" | "o" | "laugh" | "frown" | "wobble";
export type PersonBrows = "none" | "flat" | "up" | "worried" | "cross";

export type PersonLook = {
  skin: string;
  skinShade: string;
  hair: string;
  hairStyle: HairStyle;
  top: string;
  sleeves?: "short" | "long";
  trousers: string;
  shoes?: string;
  /** Torso width multiplier (1 = average). */
  build?: number;
};

export type PersonProps = RigPlacement & {
  look: PersonLook;
  /** Hand targets relative to each shoulder (rig units, y down). */
  front?: Pt;
  back?: Pt;
  frontBend?: 1 | -1;
  backBend?: 1 | -1;
  /** Whole upper body lean, degrees (+ = forward). */
  lean?: number;
  headTilt?: number;
  eyes?: PersonEyes;
  mouth?: PersonMouth;
  brows?: PersonBrows;
  lookAt?: Pt;
  /** Drawn on the torso (apron, lanyard, tie...), torso space. */
  torso?: React.ReactNode;
  /** Drawn over the hair (cap, headset band), head space. */
  headwear?: React.ReactNode;
  /** Drawn over the face (loupe, glasses, moustache), head space. */
  faceItem?: React.ReactNode;
  /** Drawn at each hand, origin at the hand centre, under the fist. */
  frontItem?: React.ReactNode;
  backItem?: React.ReactNode;
  /** A sweat drop at the temple. */
  sweat?: boolean;
  /** Tears of laughter. */
  tears?: boolean;
  blinks?: boolean;
  seed?: string;
};

export const PERSON_HEIGHT = 630;
export const PERSON = {
  frontShoulder: pt(-48, -392),
  backShoulder: pt(60, -396),
  head: pt(18, -524),
  hip: pt(6, -214),
} as const;
const BOUNDS: [number, number, number, number] = [-460, -900, 920, 930];
const UPPER = 98;
const FORE = 92;

/** Where a hand lands (rig units) for a target relative to the shoulder; for placing props in scenes. */
export const personHand = (which: "front" | "back", target: Pt, bend: 1 | -1 = 1, lean = 0): Pt => {
  const sh = which === "front" ? PERSON.frontShoulder : PERSON.backShoulder;
  const h = ik2(sh, add(sh, target), UPPER, FORE, bend).hand;
  const r = (lean * Math.PI) / 180;
  const dx = h.x - PERSON.hip.x;
  const dy = h.y - PERSON.hip.y;
  return pt(PERSON.hip.x + dx * Math.cos(r) - dy * Math.sin(r), PERSON.hip.y + dx * Math.sin(r) + dy * Math.cos(r));
};

const Arm: React.FC<{ sh: Pt; hand: Pt; bend: 1 | -1; look: PersonLook; item?: React.ReactNode }> = ({ sh, hand, bend, look, item }) => {
  const { elbow, hand: h } = ik2(sh, add(sh, hand), UPPER, FORE, bend);
  const long = look.sleeves === "long";
  const mid = pt(sh.x + (elbow.x - sh.x) * 0.66, sh.y + (elbow.y - sh.y) * 0.66);
  const d = `M ${sh.x} ${sh.y} L ${elbow.x} ${elbow.y} L ${h.x} ${h.y}`;
  return (
    <g>
      <InkStroke d={d} width={32} color={long ? look.top : look.skin} />
      {long ? null : <InkStroke d={`M ${sh.x} ${sh.y} L ${mid.x} ${mid.y}`} width={44} color={look.top} />}
      {item ? <g transform={`translate(${h.x} ${h.y})`}>{item}</g> : null}
      <circle cx={h.x} cy={h.y} r={21} {...inked(look.skin)} />
    </g>
  );
};

const Eye: React.FC<{ cx: number; cy: number; rx: number; ry: number; lid: number; look: Pt; skin: string; shape: PersonEyes }> = ({ cx, cy, rx, ry, lid, look, skin, shape }) => {
  const ink = { fill: "none", stroke: palette.ink, strokeWidth: 5.5, strokeLinecap: "round" as const };
  if (shape === "happy") return <path d={`M ${cx - rx} ${cy + 5} Q ${cx} ${cy - ry * 0.95} ${cx + rx} ${cy + 5}`} {...ink} />;
  if (shape === "closed" || lid > 0.9) return <path d={`M ${cx - rx} ${cy} Q ${cx} ${cy + ry * 0.5} ${cx + rx} ${cy}`} {...ink} />;
  const cut = cy - ry + 2 * ry * lid;
  const hw = rx * Math.sqrt(Math.max(0, 1 - ((cut - cy) / ry) ** 2));
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={colors.paper} />
      <circle cx={cx + look.x * rx * 0.42} cy={cy + look.y * ry * 0.4 + lid * ry * 0.3} r={rx * 0.5} fill={palette.ink} />
      {lid > 0.02 ? <path d={`M ${cx - hw} ${cut} A ${rx} ${ry} 0 ${cut > cy ? 1 : 0} 1 ${cx + hw} ${cut} Z`} fill={skin} stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" /> : null}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={palette.ink} strokeWidth={4} />
    </g>
  );
};

const Mouth: React.FC<{ shape: PersonMouth }> = ({ shape }) => {
  const line = { fill: "none", stroke: palette.ink, strokeWidth: 5.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (shape) {
    case "smile":
      return <path d="M 40 -474 Q 68 -452 100 -478" {...line} />;
    case "grin":
      return (
        <g>
          <path d="M 28 -488 Q 68 -474 110 -494 Q 104 -434 64 -436 Q 34 -440 28 -488 Z" {...inked(colors.paper, 4.5)} />
          <path d="M 34 -464 Q 68 -452 106 -468" {...line} strokeWidth={3.5} />
          <path d="M 52 -480 L 54 -442 M 70 -479 L 70 -438 M 88 -482 L 86 -440" {...line} strokeWidth={3} />
        </g>
      );
    case "o":
      return <ellipse cx={74} cy={-464} rx={14} ry={18} {...inked(palette.mouthIn, 4.5)} />;
    case "laugh":
      return (
        <g>
          <path d="M 30 -490 L 108 -494 Q 104 -426 66 -428 Q 36 -432 30 -490 Z" {...inked(palette.mouthIn, 4.5)} />
          <path d="M 48 -446 Q 68 -462 90 -448 Q 70 -430 48 -446 Z" fill={palette.tongue} />
          <path d="M 36 -486 L 102 -490 L 100 -478 L 40 -475 Z" fill={colors.paper} />
        </g>
      );
    case "frown":
      return <path d="M 44 -458 Q 70 -476 98 -460" {...line} />;
    case "wobble":
      return <path d="M 40 -466 Q 50 -476 60 -466 T 80 -466 T 100 -466" {...line} />;
    case "flat":
    default:
      return <path d="M 46 -466 L 96 -468" {...line} />;
  }
};

const HEAD_D = "M -86 -524 C -86 -596 -40 -632 18 -632 C 84 -632 124 -590 122 -524 C 120 -462 80 -420 22 -420 C -40 -420 -86 -460 -86 -524 Z";

const HairBack: React.FC<{ style: HairStyle; color: string }> = ({ style, color }) => {
  switch (style) {
    case "big":
      // a teased 1980s mane: lumpy cloud from above the crown down past the shoulders
      return (
        <path
          d="M -40 -700 C 10 -740 90 -730 130 -690 C 190 -680 220 -620 196 -566 C 226 -520 210 -460 170 -440 C 180 -400 150 -366 112 -372 L -70 -366 C -120 -350 -170 -384 -160 -432 C -210 -456 -216 -520 -180 -556 C -210 -610 -170 -676 -110 -676 C -96 -700 -66 -708 -40 -700 Z"
          {...inked(color)}
        />
      );
    case "bob":
      return <path d="M -100 -540 C -110 -640 -30 -664 20 -662 C 96 -660 140 -610 132 -540 L 130 -440 L -104 -436 Z" {...inked(color)} />;
    case "mullet":
      return <path d="M -92 -560 C -100 -620 -60 -650 -20 -650 L 20 -560 L -30 -400 C -70 -380 -120 -392 -130 -420 C -100 -450 -96 -500 -92 -560 Z" {...inked(color)} />;
    case "curly":
      return (
        <path
          d="M -70 -640 C -40 -690 30 -700 70 -676 C 120 -690 160 -650 150 -604 C 176 -570 160 -520 130 -510 L -90 -470 C -130 -480 -146 -530 -120 -560 C -140 -600 -110 -644 -70 -640 Z"
          {...inked(color)}
        />
      );
    default:
      return null;
  }
};

const HairFront: React.FC<{ style: HairStyle; color: string }> = ({ style, color }) => {
  switch (style) {
    case "crop":
      return <path d="M -88 -540 C -96 -620 -34 -650 22 -648 C 88 -646 130 -606 124 -552 C 100 -594 44 -610 -6 -598 C -44 -590 -72 -568 -88 -540 Z" {...inked(color)} />;
    case "side":
      return <path d="M -90 -520 C -100 -616 -40 -654 24 -650 C 90 -646 132 -606 124 -560 C 80 -580 30 -590 -20 -610 C -30 -570 -60 -540 -90 -520 Z" {...inked(color)} />;
    case "bald":
      return <path d="M -86 -536 C -92 -576 -78 -604 -58 -614 C -66 -584 -64 -552 -56 -520 L -84 -500 Z" {...inked(color, 3.5)} />;
    case "big":
      return <path d="M -70 -570 C -80 -640 -20 -672 36 -664 C 96 -660 136 -616 126 -568 C 110 -596 84 -604 62 -592 C 44 -616 8 -616 -8 -592 C -32 -604 -58 -596 -70 -570 Z" {...inked(color)} />;
    case "bob":
      return <path d="M -90 -540 C -96 -624 -30 -654 24 -650 C 92 -646 132 -604 124 -548 C 90 -584 20 -590 -40 -572 C -60 -566 -78 -556 -90 -540 Z" {...inked(color)} />;
    case "mullet":
      return <path d="M -90 -548 C -96 -622 -34 -652 22 -650 C 86 -648 128 -610 124 -562 C 96 -598 46 -608 -4 -598 C -44 -592 -74 -574 -90 -548 Z" {...inked(color)} />;
    case "curly":
      return <path d="M -84 -556 C -90 -620 -40 -650 16 -648 C 80 -648 126 -612 124 -566 C 104 -590 84 -590 70 -578 C 52 -600 22 -600 8 -580 C -14 -598 -44 -592 -52 -570 C -66 -572 -78 -566 -84 -556 Z" {...inked(color)} />;
    default:
      return null;
  }
};

export const Person: React.FC<PersonProps> = ({
  look,
  front = pt(-10, 170),
  back = pt(10, 170),
  frontBend = 1,
  backBend = -1,
  lean = 0,
  headTilt = 0,
  eyes = "open",
  mouth = "flat",
  brows = "flat",
  lookAt = { x: 0.4, y: 0 },
  torso,
  headwear,
  faceItem,
  frontItem,
  backItem,
  sweat = false,
  tears = false,
  blinks = true,
  seed = "person",
  ...placement
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shut = blinks && eyes !== "happy" && blink(frame, fps, `${seed}-blink`) > 0.5;
  const lid = shut ? 1 : eyes === "wide" ? 0 : eyes === "half" ? 0.5 : 0.1;
  const es = eyes === "wide" ? 1.25 : 1;
  const b = look.build ?? 1;
  const shoes = look.shoes ?? palette.shoes;
  const line = { fill: "none", stroke: palette.ink, strokeLinecap: "round" as const };
  const browD: Record<PersonBrows, [string, string] | null> = {
    none: null,
    flat: ["M 26 -566 L 60 -566", "M 80 -566 L 108 -566"],
    up: ["M 24 -584 Q 42 -596 60 -586", "M 80 -588 Q 94 -598 110 -586"],
    worried: ["M 24 -572 L 58 -588", "M 80 -588 L 110 -574"],
    cross: ["M 24 -584 L 60 -566", "M 80 -566 L 110 -582"],
  };
  const bd = browD[brows];
  return (
    <RigFrame {...placement} bounds={BOUNDS} name="Person">
      <g>
        <g transform={`rotate(${lean} ${PERSON.hip.x} ${PERSON.hip.y})`}>
          <Arm sh={PERSON.backShoulder} hand={back} bend={backBend} look={look} item={backItem} />
        </g>
        {/* legs and shoes */}
        <path d="M -56 -230 L -52 -34 L -6 -34 L 2 -226 Z" {...inked(look.trousers)} />
        <path d="M 8 -226 L 16 -34 L 62 -34 L 70 -230 Z" {...inked(look.trousers)} />
        <ellipse cx={-26} cy={-20} rx={38} ry={15} {...inked(shoes)} />
        <ellipse cx={46} cy={-20} rx={42} ry={15} {...inked(shoes)} />
        <g transform={`rotate(${lean} ${PERSON.hip.x} ${PERSON.hip.y})`}>
          <g transform={`translate(8 0) scale(${b} 1) translate(-8 0)`}>
            <path d="M -66 -412 C -94 -350 -90 -268 -76 -212 L 90 -212 C 106 -268 108 -350 84 -412 C 48 -428 -30 -428 -66 -412 Z" {...inked(look.top)} />
          </g>
          {torso}
          <g transform={`rotate(${headTilt} 18 -430)`}>
            <HairBack style={look.hairStyle} color={look.hair} />
            <ellipse cx={-80} cy={-516} rx={18} ry={24} {...inked(look.skin)} />
            <path d={HEAD_D} {...inked(look.skin)} />
            <Eye cx={42} cy={-528} rx={15 * es} ry={18 * es} lid={lid} look={lookAt} skin={look.skin} shape={eyes} />
            <Eye cx={92} cy={-530} rx={13 * es} ry={17 * es} lid={lid} look={lookAt} skin={look.skin} shape={eyes} />
            {bd ? (
              <g>
                <path d={bd[0]} {...line} strokeWidth={8} />
                <path d={bd[1]} {...line} strokeWidth={8} />
              </g>
            ) : null}
            <ellipse cx={116} cy={-500} rx={18} ry={15} {...inked(look.skinShade)} />
            <Mouth shape={mouth} />
            <HairFront style={look.hairStyle} color={look.hair} />
            {faceItem}
            {headwear}
            {sweat ? (
              <g transform="translate(-40 -590)">
                <path d="M 0 -22 C 10 -6 14 4 0 14 C -14 4 -10 -6 0 -22 Z" fill="#BFE3F2" stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" />
                <circle cx={-3} cy={2} r={3} fill="#FFFFFF" />
              </g>
            ) : null}
            {tears ? (
              <g fill="#BFE3F2" stroke={palette.ink} strokeWidth={3.5} strokeLinejoin="round">
                <path d="M 20 -520 C 12 -510 8 -500 16 -494 C 24 -500 24 -510 20 -520 Z" />
                <path d="M 122 -534 C 132 -526 136 -516 130 -508 C 120 -512 118 -524 122 -534 Z" />
              </g>
            ) : null}
          </g>
        </g>
        <g transform={`rotate(${lean} ${PERSON.hip.x} ${PERSON.hip.y})`}>
          <Arm sh={PERSON.frontShoulder} hand={front} bend={frontBend} look={look} item={frontItem} />
        </g>
      </g>
    </RigFrame>
  );
};
