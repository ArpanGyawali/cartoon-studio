// Row 71, the end scene (engagement, 2026-11-25): Mr. Sure closes the case, wrongly; the plumber; Proof rings for
// subscribers; a tease of the next film. The gilt frame is the slot for YouTube's end-screen video (16:9, 720 wide)
// and the brass disc the slot for its subscribe circle, so the camera is locked from WIDE on (nothing moves under them).
import React from "react";
import { Sequence } from "remotion";
import { fonts } from "../../../../theme";
import { INK, inked } from "../../../../sketch/kit";
import { L, periodFont } from "../../../../sets/f01/common";
import { Hooks } from "../../../../sets/f01/Paintings";
import { bump, clamp01, cut, hop, lerp, push, ramp, wobble } from "../../../../rigs/moves";
import { EASE } from "../../../../rigs/moves";
import { ARMS, X, xp } from "../../cast/Person";
import { PLUMBER, ProofAt, SureAt } from "../../cast/cast";
import { BrassHandle } from "../../props";
import { A, lineOff, lineOn, rowFrom, rowTo, useFilmFrame, useFilmOffset } from "../../anim/clock";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import type { BubbleMap } from "../../anim/Shot";
import { sureMouth } from "../act2/kit";

/** The next film's tease: one line, swap here only (facts: films/F02 sources before release). */
export const NEXT_TEASE = "The dead man sent to fool Hitler";

const S = "r071_sure";
const SB = "r071_sure_b"; // "Subscribe for more. I am never wrong."
export const E0 = rowFrom("71");
const END = rowTo("71");
const ON = lineOn(S);
const OFF = lineOff(S);
const OBVIOUS = A("71", { line: S, word: "obviously" });
export const RISE = A("71", { line: S, word: "plumber" }) + 8; // the plumber comes up behind him
const WIDE = OFF + 2;
const KNOB = OFF + 18; // holds the doorknob up
export const SEES = OFF + 38; // Mr. Sure turns
const SINK = OFF + 66;
export const TAP = OFF + 82; // the paw comes down
const DISC = TAP + 4;
const FLIP = TAP + 18; // the plaque turns to the next case
const BON = lineOn(SB);
const BOFF = lineOff(SB);
const NEVER = A("71", { line: SB, word: "never" });
export const PEEK = BOFF - 1; // ...and he is still there: the punchline

const FRAME = { x: 1090, y: 96, w: 720, h: 405 };
const DISC_AT = { x: 1210, y: 800, r: 104 };
const BENCH_Y = 1012;
const CAT = { x: 1818, s: 0.84 };
const BELL = { x: CAT.x - 214 * CAT.s, y: BENCH_Y };

const Wall: React.FC = () => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1500} fill="#A9604E" />
    <rect x={-200} y={-200} width={2320} height={238} fill="#E4D3AE" />
    <rect x={-200} y={38} width={2320} height={16} fill="#C9A86A" {...L} />
    <rect x={-200} y={880} width={2320} height={90} fill="#8A4A3C" {...L} />
    <rect x={-200} y={970} width={2320} height={400} fill="#C4935F" {...L} />
    <rect x={120} y={150} width={560} height={640} fill="none" stroke="#9A5444" strokeWidth={4} />
    <Hooks cx={852} y={210} spread={200} pale={{ w: 230, h: 320 }} />
  </g>
);

const Gilt: React.FC = () => {
  const f = useFilmFrame();
  const t = ramp(f, FLIP, FLIP + 8, "in");
  const open = ramp(f, FLIP + 8, FLIP + 18, "pop");
  const sx = f < FLIP + 8 ? 1 - t : open;
  const next = f >= FLIP + 8;
  return (
    <g>
      <rect x={FRAME.x - 34} y={FRAME.y - 34} width={FRAME.w + 68} height={FRAME.h + 68} rx={8} fill="#D9A94A" stroke="#6B5A4C" strokeWidth={6} />
      <rect x={FRAME.x - 18} y={FRAME.y - 18} width={FRAME.w + 36} height={FRAME.h + 36} rx={4} fill="none" stroke="#A87A2E" strokeWidth={5} />
      {/* plain canvas with a faint sea and a briefcase adrift: YouTube's video card covers it */}
      <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} fill="#A8BFC0" stroke="#6B5A4C" strokeWidth={4} />
      <rect x={FRAME.x + 2} y={FRAME.y + 220} width={FRAME.w - 4} height={FRAME.h - 222} fill="#6F97A3" />
      <g transform={`translate(${FRAME.x + 360} ${FRAME.y + 250}) rotate(${3 * Math.sin(f * 0.07)}) translate(0 ${5 * Math.sin(f * 0.09)})`}>
        <path d="M -34 -78 Q -34 -112 0 -112 Q 34 -112 34 -78" fill="none" stroke="#4A342A" strokeWidth={10} />
        <rect x={-110} y={-80} width={220} height={140} rx={12} fill="#7E5638" stroke="#4A342A" strokeWidth={6} />
        <path d="M -110 -20 H 110" stroke="#4A342A" strokeWidth={5} /><rect x={-16} y={-32} width={32} height={28} rx={4} fill="#E0B850" stroke="#4A342A" strokeWidth={4} />
      </g>
      <path d={`M ${FRAME.x + 4} ${FRAME.y + 292} q 45 -26 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 90 0 t 82 0 V ${FRAME.y + FRAME.h - 4} H ${FRAME.x + 4} Z`} fill="#5E8794" />
      {/* plaque */}
      <g transform={`translate(${FRAME.x + FRAME.w / 2} 606) scale(${Math.max(0.02, sx)} 1)`}>
        <rect x={-350} y={-54} width={700} height={108} rx={10} fill="#E0B850" stroke="#6B5A4C" strokeWidth={5} />
        <rect x={-338} y={-42} width={676} height={84} rx={6} fill="none" stroke="#A87A2E" strokeWidth={3} />
        {next ? (
          <g>
            <text x={-20} y={-10} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={26} letterSpacing={4} fill="#7F2338">NEXT FILM</text>
            <text x={-20} y={31} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={38} fill="#3A2E26">{NEXT_TEASE}</text>
          </g>
        ) : (
          <text y={16} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={46} fill="#3A2E26">CASE CLOSED</text>
        )}
      </g>
    </g>
  );
};

const Disc: React.FC = () => {
  const f = useFilmFrame();
  if (f < DISC) return null;
  const k = ramp(f, DISC, DISC + 9, "pop");
  const ring = 5 * wobble(f, DISC + 6, 30, 3);
  return (
    <g transform={`translate(${DISC_AT.x} ${DISC_AT.y}) scale(${k}) rotate(${ring})`}>
      {[0, 1].map((i) => { const t = clamp01((f - DISC - i * 8) / 22); return t > 0 && t < 1 ? <circle key={i} r={DISC_AT.r + 70 * EASE.out(t)} fill="none" stroke="#F7F3E9" strokeWidth={8 * (1 - t)} opacity={1 - t} /> : null; })}
      <circle r={DISC_AT.r} {...inked("#E0B850", 7)} />
      <circle r={DISC_AT.r - 16} fill="#F7F3E9" stroke="#A87A2E" strokeWidth={5} />
      {/* what the disc shows before YouTube's own circle covers it: Mr. Sure's curl and tie */}
      <text y={28} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={84} fill="#E4572E">?</text>
      <g transform={`translate(0 ${DISC_AT.r + 34})`}>
        <rect x={-138} y={-32} width={276} height={64} rx={32} {...inked("#E4572E", 5)} />
        <text y={15} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={42} letterSpacing={1} fill="#FFFFFF">SUBSCRIBE</text>
      </g>
    </g>
  );
};

const Bell: React.FC = () => {
  const f = useFilmFrame();
  const press = bump(f, TAP, 6);
  return (
    <g transform={`translate(${BELL.x} ${BELL.y}) rotate(${4 * wobble(f, TAP, 24, 3)})`}>
      <path d="M -66 0 H 66 V -12 H -66 Z" {...inked("#6B4A2E", 5)} />
      <path d="M -56 -12 Q -56 -62 0 -62 Q 56 -62 56 -12 Z" {...inked("#E0B850", 5)} />
      <path d="M -34 -22 Q -32 -48 -8 -52" fill="none" stroke="#FFF3C0" strokeWidth={7} strokeLinecap="round" />
      <rect x={-8} y={-78 + 10 * press} width={16} height={18} rx={4} {...inked("#B98F33", 4)} />
    </g>
  );
};

const Cat: React.FC = () => {
  const f = useFilmFrame();
  const off = useFilmOffset();
  const rel = (g: number) => g - off;
  return (
    <ProofAt
      x={CAT.x} y={BENCH_Y} s={CAT.s} facing={-1} pose="sit"
      poseKeys={[
        { at: 0, value: "sit" },
        { at: rel(RISE + 6), value: "look" }, // at him
        { at: rel(SINK), value: "stareCamera" }, // at us
        { at: rel(TAP - 14), value: "pawTap" }, // the paw goes up, eyes on us
        { at: rel(TAP - 3), value: "pawPush" }, // ding
        { at: rel(TAP + 16), value: "sit" },
        { at: rel(FLIP + 26), value: "stareCamera" },
      ]}
      lookAt={f > RISE && f < SINK ? { x: 0.9, y: -0.1 } : { x: 0, y: 0 }}
      lid={f > SINK ? 0.45 : 0.35}
      slowBlinkAt={rel(FLIP + 46)}
      tailFlickAt={rel(FLIP + 90)}
      blinkSeed="proof71"
    />
  );
};

const Sure: React.FC = () => {
  const f = useFilmFrame();
  const off = useFilmOffset();
  const r = (g: number) => g - E0;
  const talking = f >= ON - 2 && f < OFF + 2;
  const caught = f >= SEES;
  const recover = f >= BON - 14;
  const talkB = f >= BON - 2 && f < BOFF + 2;
  return (
    <Sequence from={E0 - off} durationInFrames={END - E0 + 2} layout="none">
      <SureAt
        x={400} y={1200} s={1.16} facing={1}
        poseKeys={[
          { at: -60, value: "tieAdjust" },
          { at: r(ON) - 3, value: "catchphrase" },
          { at: r(OBVIOUS) - 3, value: "point" },
          { at: r(OFF) + 4, value: "armsFolded" },
          { at: r(SEES), value: "caughtOut" },
          { at: r(BON) - 14, value: "tieAdjust" },
          { at: r(BON) - 3, value: "catchphrase" },
          { at: r(NEVER) - 3, value: "present" },
          { at: r(BOFF) + 3, value: "armsFolded" },
        ]}
        mouth={talkB ? sureMouth(SB, f) : talking ? sureMouth(S, f) : f >= BOFF ? "C" : f >= OFF && !caught ? "C" : recover ? "X" : caught ? "F" : "X"}
        brows={f < ON - 3 ? "raised" : caught && !recover ? "worried" : f < OFF || (recover && f < BOFF) ? "sure" : "smug"}
        eyes={f < ON - 3 ? "closed" : caught && !recover ? "wide" : (f > OFF + 2 && !caught) || f > BOFF + 2 ? "half" : "open"}
        lookAt={caught && !recover ? { x: 1, y: -0.1 } : recover ? { x: 0.35, y: 0 } : { x: 0.3, y: 0 }}
        hits={[r(OBVIOUS), r(SEES), r(NEVER)]}
        curlProud={ramp(f, OBVIOUS, OBVIOUS + 8, "pop") * (1 - ramp(f, SEES, SEES + 6)) + ramp(f, NEVER, NEVER + 8, "pop")}
        glint={ramp(f, OFF + 4, OFF + 10) * (1 - ramp(f, SEES - 4, SEES)) + ramp(f, BOFF + 3, BOFF + 9)}
        sweatAt={recover ? undefined : r(SEES) + 6}
      />
    </Sequence>
  );
};

const PlumberUp: React.FC = () => {
  const f = useFilmFrame();
  if (f < RISE) return null;
  const up = ramp(f, RISE, RISE + 14, "settle") * (1 - ramp(f, SINK, SINK + 14, "in")) + 0.62 * ramp(f, PEEK, PEEK + 16, "settle"); // ...and he is still there
  return (
    <g transform={`translate(0 ${lerp(900, 0, up)})`}>
      <Performer
        c={PLUMBER} x={862} y={1250} s={1.28} f={-1} speaker="none" seed="plumber71"
        e={[
          { at: -1e9, e: xp(X.stern, { look: [0.9, -0.05], brows: [[-0.2, 0.1], [-0.2, 0.1]] }) },
          { at: KNOB, e: xp(X.hurt, { look: [1, 0], blush: false }), take: true },
          { at: SEES + 10, e: xp(X.blank, { look: [0.9, 0], lid: 0.45 }) },
          { at: PEEK, e: xp(X.stern, { look: [0.8, -0.2] }) },
          { at: PEEK + 26, e: xp(X.blank, { look: [0, 0], lid: 0.35 }), take: true },
        ]}
        arms={[{ at: -1e9, a: ARMS.down }, { at: KNOB - 4, a: { frontElbow: [120, -330], frontHand: [150, -420], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 8, ease: "pop" }]}
        frontProp={<g transform="rotate(-90) scale(1.1)"><BrassHandle /></g>}
        propOver
        moves={[hop({ at: KNOB - 2, height: 8, air: 5 })]}
      />
    </g>
  );
};

export const EndStage: React.FC = () => (
  <Shot
    from={E0} to={END}
    set={<><Wall /><Gilt /></>}
    cam={[cut(E0, [640, 600, 1.44]), push(E0 + 1, ON + 20 - E0, [640, 600, 1.5]), push(WIDE - 12, 16, [960, 540, 1], "smooth")]}
  >
    <PlumberUp />
    <Sure />
    <path d="M 1010 1012 H 1900 V 1060 H 1010 Z" {...inked("#6E3A34", 6)} />
    <path d="M 1050 1060 V 1150 M 1860 1060 V 1150" stroke="#4A2A24" strokeWidth={26} />
    <Disc />
    <Bell />
    <Cat />
  </Shot>
);
export const END_BUBBLES: BubbleMap = { r071_sure: { x: 1150, y: 290, to: { x: 735, y: 585 }, maxW: 470, hold: 2 }, r071_sure_b: { x: 745, y: 330, to: { x: 515, y: 640 }, maxW: 430, hold: 10 } };
export const END_SFX = [
  { at: RISE, file: "sfx/whoosh.wav", gain: 0.22 },
  { at: KNOB, file: "episodes/002/sfx/tin_ping.wav", gain: 0.45 },
  { at: SEES, file: "sfx/v2_plink.wav", gain: 0.45 },
  { at: TAP, file: "episodes/002/sfx/ding.wav", gain: 0.55 },
  { at: DISC + 1, file: "sfx/pop.wav", gain: 0.4 },
  { at: FLIP, file: "episodes/003/sfx/paper_flap.wav", gain: 0.35 },
  { at: PEEK, file: "sfx/whoosh.wav", gain: 0.18 },
  { at: PEEK + 26, file: "episodes/002/sfx/tin_ping.wav", gain: 0.4 }, // the handle, again
];
void INK;
