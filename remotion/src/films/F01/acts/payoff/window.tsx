// Payoff row 70: his reflection in the hotel window is asked the film's question (hero / thief / rich); then the
// postcard, and Proof.
import React from "react";
import { Cam } from "../../../../sets/f01/common";
import { FlorenceHotel, HOTEL } from "../../../../sets/f01/FlorenceHotel";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { INK } from "../../../../sketch/kit";
import { bump, cut, headTilt, hop, lerp, punchIn, punchlineHold, push, ramp, shrug, wobble } from "../../../../rigs/moves";
import { ARMS, X, xp, type CastMember } from "../../cast/Person";
import { PERUGGIA, PERUGGIA_SUIT, ProofAt } from "../../cast/cast";
import { A, lineOff, rowFrom, rowTo, useFilmFrame, useFilmOffset } from "../../anim/clock";
import type { ArmsX } from "../../anim/face";
import { Performer, type PerformerProps } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { WallPatch } from "./wall";
import { Mask, Sash, Tricolour } from "../coldopen/salon";

const N = "r070_narrator";
const W = (word: string, n = 0) => A("70", { line: N, word, n });
const R = rowFrom("70");
const END = rowTo("70");
export const PATRIOT = R + 8;
export const THIEF = W("thief");
export const RICH = W("man") + 2;
const GET = W("rich");
const WINDOW = W("Either") - 3;
const MOST = W("most");
const WORLD = W("world");
const DIDNT = W("didn't");
export const CHIRP = W("helped") + 4;
export const TAP = DIDNT + 3; // the button: before "him"
const PAW = W("after") + 4;
export const FLAT = TAP + 9;
export const PLUCK = lineOff(N) + 10;
export const BLACK = END - 12;

// ---------- the reflection ----------
const RC = { cx: 1430, cy: 585, z: 3 };
const win = HOTEL.shopWin;
const RW = { x: (win.x - RC.cx) * RC.z + 960, y: (win.y - RC.cy) * RC.z + 540, w: win.w * RC.z, h: win.h * RC.z };
const FIX: ArmsX = { frontElbow: [130, -300], frontHand: [112, -440], backElbow: [-46, -282], backHand: [-56, -198] };
const SUIT_DOWN: ArmsX = { frontElbow: [60, -280], frontHand: [80, -186], backElbow: [-46, -282], backHand: [-56, -198] };
const RICH_SUIT: CastMember = { ...PERUGGIA_SUIT, hat: "topHat", hatColor: "#26252B" };
const REF = { x: 1270, y: 1390, s: 1.95, f: -1 as const };

const Guise: React.FC<{ from: number; to: number } & Omit<PerformerProps, "x" | "y" | "s" | "f" | "from" | "to">> = ({ from, to, ...rest }) => {
  const f = useFilmFrame();
  if (f < from || f >= to) return null;
  const pop = 1 + 0.05 * bump(f, from, 9);
  return <g transform={`translate(${REF.x} ${REF.y}) scale(${pop}) translate(${-REF.x} ${-REF.y})`}><Performer {...rest} x={REF.x} y={REF.y} s={REF.s} f={-1} speaker="none" /></g>;
};

const Poof: React.FC<{ at: number }> = ({ at }) => {
  const f = useFilmFrame();
  const t = ramp(f, at - 2, at + 12, "out");
  if (f < at - 2 || t >= 1) return null;
  return <g opacity={1 - t}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={REF.x + Math.cos(a) * (210 + 140 * t)} cy={600 + Math.sin(a) * (220 + 120 * t)} r={96 * (1 - 0.4 * t)} fill="#FFFFFF" stroke="#8FA3AA" strokeWidth={4} />; })}</g>;
};

const Reflection: React.FC = () => {
  return (
    <g>
      <clipPath id="f01refl"><rect x={RW.x} y={RW.y} width={RW.w} height={RW.h} /></clipPath>
      <g clipPath="url(#f01refl)">
        <g opacity={0.92}>
          <Guise c={PERUGGIA_SUIT} from={R} to={PATRIOT} seed="refl" e={xp(X.smile, { look: [1, 0] })} arms={FIX} />
          <Guise
            c={PERUGGIA} from={PATRIOT} to={THIEF} seed="refl" between={<Sash id="reflSash" />} backProp={(g) => <Tricolour f={g} />}
            e={[{ at: -1e9, e: xp(X.proud, { look: [0.6, -0.7] }) }, { at: PATRIOT + 16, e: xp(X.proud, { look: [1, -0.1], tilt: -14 }) }]}
            arms={{ ...ARMS.heart, backElbow: [-110, -330], backHand: [-110, -420] }}
            moves={[hop({ at: PATRIOT + 6, height: 26, air: 8 })]}
          />
          <Guise
            c={PERUGGIA} from={THIEF} to={RICH} seed="refl" headOverlay={<Mask />}
            e={[{ at: -1e9, e: xp(X.sidelong, { look: [1, 0], mouth: "smirk", sweat: false }) }, { at: THIEF + 8, e: xp(X.sidelong, { look: [-1, 0], mouth: "smirk", sweat: false }), dur: 4 }, { at: THIEF + 18, e: xp(X.sidelong, { look: [1, 0], mouth: "smirk", sweat: false }), dur: 4 }]}
            arms={{ frontElbow: [120, -270], frontHand: [120, -350], backElbow: [60, -280], backHand: [60, -360] }}
            moves={[headTilt({ at: THIEF + 4, deg: 8, len: 16 })]}
          />
          <Guise
            c={RICH_SUIT} from={RICH} to={END} seed="refl"
            e={[{ at: -1e9, e: xp(X.smug, { look: [1, 0] }) }, { at: GET - 4, e: xp(X.dreamy, { lid: 0.05, look: [0.4, -0.6], mouth: "grin", sparkle: 1, pupilScale: 1.3 }), take: true }, { at: GET + 18, e: xp(X.smug, { look: [0, 0], mouth: "smirk" }) }]}
            arms={[{ at: -1e9, a: ARMS.hips }, { at: GET - 4, a: ARMS.shrug }]}
            moves={[punchlineHold({ at: GET + 8, len: 34 })]}
          />
        </g>
        <Poof at={PATRIOT} /><Poof at={THIEF} /><Poof at={RICH} />
        {/* the glass */}
        <rect x={RW.x} y={RW.y} width={RW.w} height={RW.h} fill="#AEC2C8" opacity={0.16} />
        <path d={`M ${RW.x + 560} ${RW.y} L ${RW.x + 700} ${RW.y} L ${RW.x + 300} ${RW.y + RW.h} L ${RW.x + 160} ${RW.y + RW.h} Z M ${RW.x + 760} ${RW.y} L ${RW.x + 800} ${RW.y} L ${RW.x + 400} ${RW.y + RW.h} L ${RW.x + 360} ${RW.y + RW.h} Z`} fill="#FFFFFF" opacity={0.2} />
        <path d={`M ${RW.x} ${RW.y} h ${RW.w} v 14 h ${-RW.w} Z`} fill="#6B5A4C" opacity={0.25} />
      </g>
    </g>
  );
};

export const ReflectionStage: React.FC = () => (
  <Shot
    from={R}
    to={WINDOW}
    set={<><Cam cx={RC.cx} cy={RC.cy} zoom={RC.z}><FlorenceHotel v="front" sign="GIOCONDA" /></Cam><WallPatch {...RC} /><Reflection /></>}
    cam={[
      cut(R, [960, 540, 1.04]),
      push(R + 1, GET - R, [1000, 540, 1.14]),
      push(GET + 6, 30, [980, 540, 1.2]),
    ]}
    camFx={[punchIn(GET + 2, 1.05, [960, 560])]}
  >
    <Performer
      c={PERUGGIA_SUIT} x={560} y={1400} s={1.95} f={1} speaker="none" seed="per70"
      e={[
        { at: -1e9, e: xp(X.smile, { look: [1, 0] }) },
        { at: PATRIOT + 4, e: xp(X.eyebrow, { look: [1, 0], mouth: "smile" }), take: true },
        { at: THIEF + 4, e: xp(X.offended, { look: [1, 0] }), take: true },
        { at: RICH + 4, e: xp(X.confused, { look: [1, -0.2] }), take: true },
        { at: GET + 10, e: xp(X.casual, { look: [0, 0], mouth: "forced", sweat: false }) }, // ...to us
      ]}
      arms={[{ at: -1e9, a: FIX }, { at: PATRIOT + 4, a: SUIT_DOWN }]}
      moves={[shrug({ at: GET + 14, len: 24 }), punchlineHold({ at: GET + 18, len: 30 })]}
    />
  </Shot>
);

// ---------- the postcard and Proof ----------
const FRONT = { cx: 900, cy: 560, z: 1.05 };
const P = { x: (win.x - FRONT.cx) * FRONT.z + 960, y: (win.y - FRONT.cy) * FRONT.z + 540, w: win.w * FRONT.z, h: win.h * FRONT.z };
const SHELF = P.y + P.h - 14;
const CARD = { cx: P.x + 118, w: 128, h: 188 };
const CAT_X = CARD.cx + 152;

const Postcard: React.FC = () => {
  const f = useFilmFrame();
  // tapped on its top edge: a teeter, then flat on its face
  const teeter = 2.5 * wobble(f, TAP, 9, 1);
  const fall = ramp(f, TAP + 2, FLAT, "in");
  const bounce = 0.05 * bump(f, FLAT, 7);
  const sy = Math.max(0.05, 1 - 0.95 * fall) + bounce;
  return (
    <g transform={`translate(${CARD.cx} ${SHELF}) rotate(${-3 + 3 * fall + teeter})`}>
      <rect x={-CARD.w * (0.5 + 0.03 * fall)} y={-CARD.h * sy} width={CARD.w * (1 + 0.06 * fall)} height={CARD.h * sy} rx={3} fill={fall > 0.6 ? "#D8CCAE" : "#EFE6CC"} stroke={INK} strokeWidth={4} />
      {fall < 0.6 ? (
        <g transform={`scale(1 ${sy})`}>
          <MonaLisa cx={0} cy={-CARD.h / 2} w={104} frame="none" look={[0, 0]} lids={0.2} />
        </g>
      ) : null}
    </g>
  );
};

const FlatPuff: React.FC = () => {
  const f = useFilmFrame();
  const t = ramp(f, FLAT - 1, FLAT + 11, "out");
  if (f < FLAT - 1 || t >= 1) return null;
  return <g opacity={1 - t}>{[-1, 1].map((s) => <circle key={s} cx={CARD.cx + s * (70 + 18 * t)} cy={SHELF - 6 - 8 * t} r={5 + 7 * t} fill="#F4F1EA" stroke="#8A7A66" strokeWidth={1.5} />)}</g>;
};

const Cat: React.FC = () => {
  const f = useFilmFrame();
  const off = useFilmOffset();
  const walkTo = MOST - 4;
  const x = lerp(P.x + P.w + 170, CAT_X, ramp(f, CHIRP - 10, walkTo, "out"));
  const rel = (g: number) => g - off;
  return (
    <ProofAt
      x={x} y={SHELF} s={0.6} facing={-1}
      pose="walkOut"
      walking={f < walkTo - 4}
      poseKeys={[
        { at: 0, value: "walkOut" },
        { at: rel(walkTo), value: "sit" },
        { at: rel(MOST + 12), value: "look" }, // at the postcard
        { at: rel(WORLD + 4), value: "stareCamera" }, // at us
        { at: rel(PAW), value: "pawTap" }, // the paw goes up
        { at: rel(FLAT + 3), value: "sit" },
        { at: rel(FLAT + 9), value: "stareCamera" },
      ]}
      lookAt={f < MOST + 12 || (f >= PAW && f < FLAT + 4) ? { x: 0.9, y: 0.1 } : { x: 0, y: 0 }}
      lid={f > PAW ? 0.45 : f > WORLD ? 0.35 : 0.4}
      slowBlinkAt={rel(WORLD + 22)}
      tailFlickAt={rel(FLAT + 14)}
      blinkSeed="proof70"
    />
  );
};

export const WindowStage: React.FC = () => (
  <Shot
    from={WINDOW}
    to={BLACK}
    clamp={false}
    set={<><Cam cx={FRONT.cx} cy={FRONT.cy} zoom={FRONT.z}><FlorenceHotel v="front" sign="GIOCONDA" /></Cam><WallPatch {...FRONT} /></>}
    cam={[
      cut(WINDOW, [1290, 466, 1.36]), // the sign and the window
      push(WINDOW + 8, MOST - WINDOW - 8, [1506, 602, 2.5], "smooth"),
      push(MOST + 2, DIDNT - MOST, [1508, 601, 2.6]),
      push(FLAT + 10, BLACK - FLAT - 10, [1530, 598, 2.72]),
    ]}
  >
    <clipPath id="f01win"><rect x={P.x} y={P.y - 400} width={P.w} height={P.h + 400} /></clipPath>
    <g clipPath="url(#f01win)">
      <path d={`M ${P.x} ${SHELF - 8} h ${P.w} v 30 h ${-P.w} Z`} fill="#8E6440" stroke="#6B5A4C" strokeWidth={3} />
      <Postcard />
      <FlatPuff />
      <Cat />
      <path d={`M ${P.x + 250} ${P.y} l 50 0 l -120 ${P.h} l -50 0 Z M ${P.x + 320} ${P.y} l 16 0 l -120 ${P.h} l -16 0 Z`} fill="#FFFFFF" opacity={0.16} />
    </g>
  </Shot>
);
