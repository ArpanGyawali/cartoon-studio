// Dave (Case #005): a one-off 30s research guy in a lab coat over a blue shirt, ID badge, clipboard.
// NOT a likeness of any real scientist. Built on the sketch kit Character (house style: big head,
// pear body, block brows, kit expressions, Rhubarb mouths), plus:
//   mask   "caveman" | "plain" | "none": worn in head space, eyeholes over his real eyes, so his eyes
//          (lids, pupils, cross-eyes via expr.lookFront) do the acting; the caveman unibrow follows
//          his brows.
//   hold   items in the front/back hand, drawn un-mirrored in scene space with the hand on top:
//          clipboard, peanuts (giant bag), net (long-handled), or a mask held up (caveman / plain).
// Poses are kit arm targets; DAVE_ARMS has the ones the story needs.
import React from "react";
import { fonts } from "../../theme";
import { Character, rig, type Arms, type CharacterProps, type Expr, type Look, type Pt } from "../../sketch/kit";
import { CavemanMask } from "../../props/CavemanMask";
import { PlainMask } from "../../props/PlainMask";

const INK = "#1B1B1E";

export const DAVE_LOOK: Look = {
  skin: "#F0C4A0", skinShade: "#D9A47C", hair: "messy", hairColor: "#5A3B26",
  top: "#6FA3C7", cardigan: "#F6F4EE", sleeve: "#F6F4EE", bottom: "#6E6250", shoes: "#4A3424",
};

/** Dave's expressions. Under the caveman mask only eyes, brows (via the rubber unibrow) and the mouth hole read. */
export const DAVE_EXPR = {
  // hook: frozen, eyes up at the crow on his head, brows high, tiny mouth
  frozenUp: { lid: 0, eyeScale: 1.22, pupilScale: 0.5, look: [0.15, -1], brows: [[0.9, 0.5], [0.9, 0.5]], mouth: "tiny", tilt: 0, sweat: true },
  frozenSide: { lid: 0, eyeScale: 1.22, pupilScale: 0.5, look: [1, -0.2], brows: [[0.9, 0.4], [0.9, 0.4]], mouth: "tiny", tilt: -2, sweat: true },
  sneaky: { lid: 0.4, eyeScale: 1.05, pupilScale: 0.8, look: [1, 0.5], brows: [[-0.3, 0.4], [-0.3, 0.4]], mouth: "smirk", tilt: 8 },
  cheerful: { lid: 0.92, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.5, 0.6], [0.5, 0.6]], mouth: "grin", tilt: -6 },
  humming: { lid: 0.92, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.4, 0.5], [0.4, 0.5]], mouth: "E", tilt: -10 },
  awkward: { lid: 0.05, eyeScale: 1.1, pupilScale: 0.6, look: [0.8, -0.5], brows: [[0.7, 0.2], [0.7, 0.2]], mouth: "forced", tilt: 6, sweat: true },
  panic: { lid: 0, eyeScale: 1.28, pupilScale: 0.42, look: [0.6, -0.6], brows: [[0.95, 0.1], [0.95, 0.1]], mouth: "D", tilt: -4, sweat: true, tremble: true },
  smugPeek: { lid: 0.5, eyeScale: 1, pupilScale: 0.9, look: [1, 0], brows: [[-0.1, 0.3], [0.4, 0.9]], mouth: "smirk", tilt: -8 },
  horrified: { lid: 0, eyeScale: 1.28, pupilScale: 0.4, look: [0.9, -0.3], brows: [[0.95, 0], [0.95, 0]], mouth: "o", tilt: 4, sweat: true, tremble: true },
  offended: { lid: 0.1, eyeScale: 1.15, pupilScale: 0.6, look: [1, -0.35], brows: [[-0.35, 0.7], [-0.35, 0.7]], mouth: "D", tilt: -10 },
  hopeful: { lid: 0.05, eyeScale: 1.1, pupilScale: 0.75, look: [1, -0.4], brows: [[0.75, 0.35], [0.75, 0.35]], mouth: "forced", tilt: 8, sweat: true },
  // punchline: smile gone, eyes crossed up at the chick on his forehead
  crossEyed: { lid: 0.18, eyeScale: 1.2, pupilScale: 1.15, look: [1, -0.3], lookFront: [-1, -0.3], brows: [[0.6, -0.1], [0.6, -0.1]], mouth: "wavy", tilt: 3 },
} satisfies Record<string, Expr>;

/** Arm targets (rig units, standing; front = nearer arm). */
export const DAVE_ARMS = {
  down: { frontElbow: [60, -250], frontHand: [70, -180], backElbow: [-50, -260], backHand: [-40, -200], backHidden: true },
  clipboard: { frontElbow: [96, -250], frontHand: [130, -300], backElbow: [-40, -260], backHand: [-30, -200], backHidden: true },
  // frozen mid-step, clipboard clutched to the chest, the other hand stuck in the air
  frozen: { frontElbow: [90, -250], frontHand: [92, -320], backElbow: [-110, -320], backHand: [-150, -400] },
  wave: { frontElbow: [190, -400], frontHand: [250, -560], backElbow: [-40, -260], backHand: [-30, -200], backHidden: true },
  duck: { frontElbow: [120, -430], frontHand: [40, -520], backElbow: [-90, -440], backHand: [0, -540] },
  offer: { frontElbow: [130, -280], frontHand: [210, -320], backElbow: [90, -270], backHand: [190, -300] },
  emptyOffer: { frontElbow: [130, -280], frontHand: [215, -300], backElbow: [90, -270], backHand: [195, -290], backHidden: true },
  point: { frontElbow: [150, -330], frontHand: [250, -380], backElbow: [-40, -260], backHand: [-30, -200], backHidden: true },
  netDown: { frontElbow: [120, -330], frontHand: [170, -380], backElbow: [80, -320], backHand: [120, -350] },
  band: { frontElbow: [130, -260], frontHand: [200, -240], backElbow: [80, -250], backHand: [160, -220] },
  holdMask: { frontElbow: [120, -280], frontHand: [170, -340], backElbow: [-40, -260], backHand: [-30, -200], backHidden: true },
  fists: { frontElbow: [120, -260], frontHand: [110, -340], backElbow: [-60, -270], backHand: [-30, -340] },
} satisfies Record<string, Arms>;

export type DaveMask = "caveman" | "plain" | "none";
export type DaveItem = { kind: "clipboard" | "peanuts" | "net" | "caveman" | "plain" | "bagCorner"; hand: "front" | "back"; angle?: number; size?: number; offset?: Pt; flip?: boolean };

export type DaveProps = Omit<CharacterProps, "look" | "headOverlay" | "props"> & {
  mask?: DaveMask;
  items?: DaveItem[];
  /** ID badge on the coat (on by default). */
  badge?: boolean;
  /** Extra head-space art drawn over the mask (a chick on the forehead, feathers). */
  overlay?: React.ReactNode;
  look?: Look;
  /** Plain mask only: 0..1 jaw bob (the painted smile never moves; the whole mask shifts a touch as he talks). */
  maskJaw?: number;
};

/** Scene position of a rig point, including the kit lean (rotation about the hip). */
export const daveToScene = (c: { x: number; y: number; scale: number; facing: 1 | -1; lean?: number; stance?: "stand" | "sit" }, p: Pt): Pt => {
  const R = rig(c.stance ?? "stand");
  const a = ((c.lean ?? 0) * Math.PI) / 180;
  const dx = p[0];
  const dy = p[1] - R.hipY;
  const rx = dx * Math.cos(a) - dy * Math.sin(a);
  const ry = dx * Math.sin(a) + dy * Math.cos(a) + R.hipY;
  return [c.x + c.facing * rx * c.scale, c.y + ry * c.scale];
};

/** Scene position of the head centre (before head tilt). */
export const daveHead = (c: Parameters<typeof daveToScene>[0], sink = 0): Pt => {
  const R = rig(c.stance ?? "stand", sink);
  return daveToScene(c, R.head);
};

/** Scene point on top of the mask hair (where a crow lands). */
export const daveHeadTop = (c: Parameters<typeof daveToScene>[0]): Pt => {
  const h = daveHead(c);
  return [h[0] + c.facing * 6 * c.scale, h[1] - 128 * c.scale];
};

const Clipboard: React.FC = () => (
  <g>
    <rect x={-66} y={-190} width={132} height={176} rx={10} fill="#B07A45" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-52} y={-170} width={104} height={142} rx={4} fill="#FBF8F0" stroke={INK} strokeWidth={3.5} />
    {[-140, -118, -96, -74, -52].map((y, i) => <path key={y} d={`M -38 ${y} L ${i === 4 ? 0 : 38} ${y}`} stroke="#8FA6B3" strokeWidth={4} strokeLinecap="round" />)}
    <path d="M -36 -142 l 8 8 l 14 -16" fill="none" stroke="#2F7E78" strokeWidth={4} strokeLinecap="round" />
    <rect x={-30} y={-202} width={60} height={26} rx={8} fill="#B9BFC6" stroke={INK} strokeWidth={4} />
  </g>
);

export const PeanutBag: React.FC<{ torn?: boolean }> = ({ torn }) => (
  <g>
    <path d="M -120 -330 L 120 -330 L 132 0 Q 0 16 -132 0 Z" fill="#D9B07A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={torn ? "M -120 -330 l 20 18 l 18 -20 l 22 18 l 20 -16 l 22 18 l 20 -18 l 22 18 l 20 -16 l 22 16 l 20 -18 l 14 18" : "M -120 -330 l 240 0"} fill="none" stroke={INK} strokeWidth={4} />
    <path d="M -118 -300 L 120 -300" stroke="#B88B55" strokeWidth={4} />
    <text x={0} y={-200} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={52} fill="#7A3E1E">PEANUTS</text>
    <text x={0} y={-150} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={30} fill="#7A3E1E">FAMILY SIZE</text>
    {[[-60, -80], [0, -90], [60, -78]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${-20 + i * 20})`}>
        <path d="M -26 0 C -26 -18 -6 -18 0 -8 C 6 -18 26 -18 26 0 C 26 18 6 18 0 8 C -6 18 -26 18 -26 0 Z" fill="#E8C48E" stroke={INK} strokeWidth={3.5} />
      </g>
    ))}
  </g>
);

const Net: React.FC = () => (
  <g>
    <path d="M 0 0 L 0 -470" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M 0 0 L 0 -470" stroke="#C99A5B" strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={0} cy={-560} rx={90} ry={92} fill="none" stroke={INK} strokeWidth={9} />
    <ellipse cx={0} cy={-560} rx={90} ry={92} fill="none" stroke="#9AA3AD" strokeWidth={4} />
  </g>
);

const MaskHeld: React.FC<{ kind: "caveman" | "plain" }> = ({ kind }) => (
  <g transform="translate(0 -120) scale(0.78)">{kind === "caveman" ? <CavemanMask empty /> : <PlainMask empty />}</g>
);

export const Dave: React.FC<DaveProps> = ({ mask = "caveman", items = [], badge = true, overlay, look = DAVE_LOOK, maskJaw = 0, ...c }) => {
  const R = rig(c.stance ?? "stand", c.sink ?? 0);
  const place = { x: c.x, y: c.y, scale: c.scale, facing: c.facing, lean: c.lean, stance: c.stance };
  const maskArt =
    mask === "caveman" ? <CavemanMask brows={c.expr.brows} /> : mask === "plain" ? <PlainMask jaw={maskJaw} /> : null;
  const handOf = (h: "front" | "back") => daveToScene(place, h === "front" ? c.arms.frontHand : c.arms.backHand);
  const badgeAt = daveToScene(place, [-30, R.shY + 96]);
  return (
    <g>
      <Character look={look} {...c} headOverlay={<>{maskArt}{overlay}</>} />
      {badge ? (
        <g transform={`translate(${badgeAt[0]} ${badgeAt[1]}) rotate(${(c.lean ?? 0) * c.facing}) scale(${c.scale})`}>
          <path d="M -8 -40 L 0 -6 L 8 -40" fill="none" stroke="#2F7E78" strokeWidth={5} />
          <rect x={-30} y={-6} width={60} height={42} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          <rect x={-30} y={-6} width={60} height={12} rx={4} fill="#2F7E78" />
          <text x={0} y={28} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={18} fill={INK}>DAVE</text>
        </g>
      ) : null}
      {items.map((it, i) => {
        const h = handOf(it.hand);
        const s = c.scale * (it.size ?? 1);
        const o = it.offset ?? [0, 0];
        const inner =
          it.kind === "clipboard" ? <Clipboard />
          : it.kind === "peanuts" ? <PeanutBag />
          : it.kind === "bagCorner" ? <g transform="scale(0.35)"><path d="M -60 -40 L 40 -60 L 50 20 L -40 30 Z" fill="#D9B07A" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d="M -60 -40 l 14 12 l 12 -16 l 14 12 l 14 -14 l 12 12 l 14 -12 l 20 6" fill="none" stroke={INK} strokeWidth={8} /></g>
          : it.kind === "net" ? <Net />
          : <MaskHeld kind={it.kind} />;
        return (
          <g key={i}>
            <g transform={`translate(${h[0] + o[0] * c.scale} ${h[1] + o[1] * c.scale}) rotate(${it.angle ?? 0}) scale(${(it.flip ? -1 : 1) * s} ${s})`}>{inner}</g>
            <circle cx={h[0]} cy={h[1]} r={21 * c.scale} fill={look.skin} stroke={INK} strokeWidth={5 * c.scale} />
          </g>
        );
      })}
    </g>
  );
};
