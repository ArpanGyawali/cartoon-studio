// Payoff row 69: the hotel front. He strolls up, looks up at the sign, is moved; the clerk compares him with the front
// page; two tiny lawyers vouch.
import React from "react";
import { Cam, periodFont } from "../../../../sets/f01/common";
import { FlorenceHotel } from "../../../../sets/f01/FlorenceHotel";
import { INK, inked } from "../../../../sketch/kit";
import { cut, doubleTake, headTilt, hop, lerp, nod, punchIn, punchlineHold, push, ramp, sweatDrop } from "../../../../rigs/moves";
import { ARMS, X, xp } from "../../cast/Person";
import { HOTEL_CLERK, LAWYER, PERUGGIA_SUIT } from "../../cast/cast";
import { Palm, Suitcase } from "../../props";
import { A, rowFrom, rowTo, useFilmFrame } from "../../anim/clock";
import { armsAt, type ArmsX } from "../../anim/face";
import { WallPatch } from "./wall";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";

const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

const N = "r069_narrator";
const W = (word: string, n = 0) => A("69", { line: N, word, n });
const R = rowFrom("69");
const END = rowTo("69");
export const ARRIVE = R + 56;
const SIGN = W("renamed") - 8;
const HER = W("after", 0);
const STORY = W("story") - 4;
const STAFF = W("staff") - 2;
const THIEF = W("convicted");
export const LAWYERS = W("lawyers");
const VOUCH = W("vouched");
const HIM = A("69", { line: N, end: true });
export const FOLD = THIEF + 8;

const FRONT = { cx: 900, cy: 560, z: 1.05 };
const PX = 1240;
const CX = 720;

/** The front page with his face on it. */
const FrontPage: React.FC = () => (
  <g>
    <rect x={-135} y={-170} width={270} height={330} {...inked("#EFE6CC", 4.5)} />
    <text x={0} y={-124} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={36} fill="#2A211B">LA GIOCONDA</text>
    <path d="M -116 -108 L 116 -108" {...st(3, "#2A211B")} />
    <rect x={-92} y={-94} width={184} height={176} fill="#D8CCAE" stroke="#3A2E26" strokeWidth={4} />
    {/* him, in a press photo */}
    <g transform="translate(0 6)">
      <path d="M -70 76 Q -66 44 0 44 Q 66 44 70 76 Z" fill="#8A7A62" stroke="#3A2E26" strokeWidth={3} />
      <ellipse rx={50} ry={47} fill="#C9AE88" stroke="#3A2E26" strokeWidth={4} />
      <path d="M -46 -30 C -46 -96, 46 -96, 46 -30 Z" fill="#3A2E26" />
      <path d="M -66 -24 Q 0 -44 66 -24" {...st(9, "#3A2E26")} />
      {[-17, 17].map((x) => <g key={x}><ellipse cx={x} cy={-4} rx={11} ry={13} fill="#F4EEDF" stroke="#3A2E26" strokeWidth={3} /><circle cx={x} cy={-3} r={4} fill="#3A2E26" /></g>)}
      <path d="M 0 22 Q -18 12 -32 24 Q -44 24 -42 8 M 0 22 Q 18 12 32 24 Q 44 24 42 8" {...st(7, "#3A2E26")} />
    </g>
    {[100, 118, 136].map((y, i) => <path key={y} d={`M -112 ${y} L ${108 - i * 20} ${y}`} stroke="#A89878" strokeWidth={8} />)}
  </g>
);

const READ: ArmsX = { frontElbow: [120, -270], frontHand: [150, -420], backElbow: [-30, -270], backHand: [-70, -420] };
const LOWER: ArmsX = { frontElbow: [130, -220], frontHand: [150, -270], backElbow: [-30, -220], backHand: [-70, -270] };
const AFTER_YOU: ArmsX = { frontElbow: [-60, -330], frontHand: [-40, -250], backElbow: [-120, -300], backHand: [-205, -350] };

const Clerk: React.FC = () => {
  const f = useFilmFrame();
  const low = ramp(f, STAFF, STAFF + 12, "smooth");
  const peek = ramp(f, STORY, STORY + 9, "settle");
  const gone = ramp(f, FOLD - 1, FOLD + 10, "in");
  const paperY = lerp(lerp(-470, -292, peek), -268, low) + 2 * Math.sin(f / 16) * (1 - low);
  const arms = armsAt(f, [
    { at: -1e9, a: READ },
    { at: STORY, a: LOWER, dur: 10 },
    { at: FOLD, a: ARMS.armsFolded, dur: 9 },
    { at: HIM - 2, a: AFTER_YOU, dur: 10 },
  ]);
  // the page: held over the arm (with his fingers on its edges), then dropped as the arms fold
  const held = f < FOLD - 1;
  const page = (
    <g>
      <FrontPage />
      {[-12, 8, 28].map((y) => <g key={y}><rect x={116} y={y + 6} width={30} height={17} rx={8} {...inked(HOTEL_CLERK.look.skin, 4)} /><rect x={-146} y={y + 6} width={30} height={17} rx={8} {...inked(HOTEL_CLERK.look.skin, 4)} /></g>)}
    </g>
  );
  return (
    <Performer
      c={HOTEL_CLERK} x={CX} y={1180} s={1.5} f={1} speaker="none" seed="hotelclerk" idle={1}
      e={[
        { at: -1e9, e: xp(X.bored, { look: [0.2, 0.2] }) },
        { at: STORY, e: xp(X.eyebrow, { look: [1, 0.1], lid: 0.3 }) }, // eyes over the top of the page
        { at: STAFF + 8, e: xp(X.unblinking, { look: [0.1, 0.95] }), dur: 4 }, // the photo
        { at: STAFF + 20, e: xp(X.unblinking, { look: [1, 0], brows: [[-0.1, 0.1], [0.6, 0.9]] }), dur: 4, take: true }, // the man
        { at: THIEF - 6, e: xp(X.unblinking, { look: [0.1, 0.95] }), dur: 3 }, // the photo
        { at: THIEF + 3, e: xp(X.stern, { look: [1, 0], lid: 0.5 }), dur: 4, take: true }, // the man
        { at: LAWYERS + 4, e: xp(X.eyebrow, { look: [1, 0.5] }), take: true },
        { at: HIM - 14, e: xp(X.bored, { look: [0.1, -1], lid: 0.3 }), dur: 8 }, // eye-roll
        { at: HIM + 4, e: xp(X.bored, { look: [0, 0.05], lid: 0.62, mouth: "flat" }), dur: 10 }, // fine. (to us)
      ]}
      arms={arms}
      frontProp={held ? <g transform={`translate(${34 - arms.frontHand[0]} ${paperY - arms.frontHand[1]})`}>{page}</g> : undefined}
      propOver
      between={!held && f < FOLD + 11 ? <g transform={`translate(${34 - 120 * gone} ${paperY + 560 * gone}) rotate(${-24 * gone})`}><FrontPage /></g> : undefined}
      backProp={f > HIM + 2 ? <Palm a={-70} skin={HOTEL_CLERK.look.skin} /> : undefined}
      backPropOver
      moves={[nod({ at: FOLD + 1, intensity: 0.8 }), punchlineHold({ at: FOLD + 8, len: 34 }), headTilt({ at: HIM - 12, deg: -10, len: 14 }), punchlineHold({ at: HIM + 12, len: 40 })]}
    />
  );
};

const CASE: ArmsX = { frontElbow: [60, -280], frontHand: [80, -186], backElbow: [-46, -282], backHand: [-56, -198] };
const HEART: ArmsX = { ...CASE, backElbow: [30, -270], backHand: [70, -320] };
const HELLO: ArmsX = { ...CASE, backElbow: [-110, -360], backHand: [-130, -500] };

const Hero: React.FC = () => (
  <Performer
    c={PERUGGIA_SUIT} x={2080} y={1180} s={1.5} f={-1} speaker="none" seed="per69"
    path={[{ at: R - 6, x: PX, dur: ARRIVE - R + 6, ease: "out", gait: "walk" }]}
    e={[
      { at: -1e9, e: xp(X.smile, { look: [0.8, -0.2], mouth: "o", lid: 0.35 }) }, // whistling
      { at: ARRIVE - 4, e: xp(X.smile, { look: [1, 0], mouth: "smile" }) },
      { at: SIGN + 2, e: xp(X.wonder, { look: [0.5, -1], mouth: "tiny", sparkle: 0 }), dur: 6 }, // up at the sign
      { at: SIGN + 13, e: xp(X.shocked, { look: [0.5, -1], mouth: "o" }), dur: 4, take: true },
      { at: HER - 2, e: xp(X.wonder, { look: [0.4, -0.9], mouth: "smile", sparkle: 1 }), dur: 5 },
      { at: HER + 12, e: xp(X.dreamy, { mouth: "beam", tilt: -10 }), take: true }, // for me?
      { at: STORY - 2, e: xp(X.kind, { look: [1, 0], mouth: "grin", blush: true }) }, // to the clerk
      { at: STAFF + 24, e: xp(X.casual, { look: [1, -0.1], mouth: "forced", sweat: false }) },
      { at: THIEF + 6, e: xp(X.hurt, { look: [1, -0.2], mouth: "wavy", sweat: true }), take: true }, // oh
      { at: FOLD + 14, e: xp(X.hurt, { look: [0.7, 0.6], mouth: "frown", sweat: true }) },
      { at: LAWYERS + 6, e: xp(X.confused, { look: [-1, 0.6], mouth: "o" }), take: true }, // behind him
      { at: HIM - 4, e: xp(X.beam, { look: [1, 0], lid: 0.1, mouth: "beam" }), take: true },
    ]}
    arms={[
      { at: -1e9, a: CASE },
      { at: HER + 10, a: HEART, dur: 8 },
      { at: STORY + 2, a: HELLO, dur: 8 },
      { at: STAFF + 26, a: CASE, dur: 12 },
      { at: HIM - 4, a: HELLO, dur: 8 },
    ]}
    frontProp={<Suitcase x={0} y={72} s={0.58} />}
    moves={[
      doubleTake({ at: SIGN + 8, beat: 8, len: 16, intensity: 0.5 }),
      punchlineHold({ at: HER + 17, len: STORY - HER - 20 }),
      hop({ at: STORY + 4, height: 30, air: 9 }),
      sweatDrop({ at: FOLD + 6, len: 28 }),
      hop({ at: HIM - 3, height: 40, air: 10 }),
      punchlineHold({ at: HIM + 12, len: 40 }),
    ]}
  />
);

/** Two tiny lawyers pop up at the edge of frame, vouching as hard as they can. */
const Lawyers: React.FC = () => {
  const f = useFilmFrame();
  if (f < LAWYERS - 3) return null;
  const jab = Math.abs(Math.sin((f - VOUCH) / 4));
  const wave = Math.sin((f - VOUCH) / 3.2);
  const talk = (o: number) => (["open", "A", "D", "C", "A", "E"] as const)[Math.floor((f + o) / 4) % 6];
  const on = f > VOUCH - 6 && f < HIM + 4;
  return (
    <g>
      <Performer
        c={LAWYER} x={1630} y={1700} s={0.72} f={-1} speaker="none" seed="law1"
        path={[{ at: LAWYERS - 3, x: 1630, y: 1105, dur: 11, ease: "pop", gait: "none" }]}
        e={[{ at: -1e9, e: xp(X.smile, { look: [1, -0.3], mouth: "grin" }) }, { at: VOUCH - 2, e: xp(X.triumph, { look: [1, -0.2] }) }, { at: HIM + 4, e: xp(X.smile, { look: [1, -0.2], mouth: "grin" }) }]}
        arms={{ frontElbow: [130, -380], frontHand: [190 + 26 * jab, -450], backElbow: [-46, -282], backHand: [-56, -198] }}
        moves={[nod({ at: VOUCH }), nod({ at: VOUCH + 8 }), nod({ at: VOUCH + 16 }), nod({ at: VOUCH + 24 }), ...(on ? [() => ({ mouth: talk(0) })] : [])]}
      />
      <Performer
        c={{ ...LAWYER, look: { ...LAWYER.look, hair: "bald", hairColor: "#B8B0A6" }, stache: "walrus", stacheColor: "#B8B0A6" }} x={1855} y={1700} s={0.66} f={-1} speaker="none" seed="law2"
        path={[{ at: LAWYERS + 1, x: 1855, y: 1105, dur: 11, ease: "pop", gait: "none" }]}
        e={[{ at: -1e9, e: xp(X.kind, { look: [1, -0.3], mouth: "grin" }) }, { at: VOUCH - 2, e: xp(X.beam, { lid: 0.2, look: [1, -0.3], mouth: "open" }) }]}
        arms={{ frontElbow: [130, -420], frontHand: [150 + 40 * wave, -540], backElbow: [-110, -400], backHand: [-140 + 30 * wave, -520] }}
        moves={[hop({ at: VOUCH + 4, height: 60, air: 10 }), hop({ at: VOUCH + 22, height: 60, air: 10 }), ...(on ? [() => ({ mouth: talk(9) })] : [])]}
      />
    </g>
  );
};

export const HotelStage: React.FC = () => (
  <Shot
    from={R}
    to={END}
    clamp={false}
    set={<><Cam cx={FRONT.cx} cy={FRONT.cy} zoom={FRONT.z}><FlorenceHotel v="front" sign="GIOCONDA" /></Cam><WallPatch {...FRONT} /></>}
    cam={[
      cut(R, [1040, 640, 1.26]), // the sign is just out of frame
      push(R + 2, ARRIVE - R, [1000, 640, 1.3]),
      push(SIGN - 2, 15, [1090, 372, 1.45], "smooth"), // up to the sign, his face under it
      push(SIGN + 16, HER - SIGN - 20, [1080, 368, 1.5]),
      cut(HER - 2, [1230, 590, 1.75]), // "...after her."
      push(HER - 1, 36, [1230, 575, 1.92]),
      cut(STORY, [985, 560, 1.34]), // the clerk over the page
      push(STORY + 1, STAFF - STORY, [970, 560, 1.4]),
      cut(STAFF + 5, [900, 648, 1.38]), // compares
      push(STAFF + 6, THIEF - STAFF, [905, 650, 1.43]),
      cut(THIEF + 1, [985, 560, 1.34]), // the verdict
      push(THIEF + 2, LAWYERS - THIEF - 4, [985, 560, 1.44]),
      push(LAWYERS - 4, 8, [1230, 600, 1.16], "smooth"),
      cut(VOUCH - 1, [1745, 838, 2.2]), // two tiny lawyers, close
      push(VOUCH, 22, [1745, 830, 2.32]),
      cut(HIM - 8, [950, 560, 1.34]),
      push(HIM - 7, END - HIM + 4, [930, 545, 1.46]),
    ]}
    camFx={[punchIn(THIEF + 4, 1.08, [985, 540], 22, 10)]}
  >
    <Clerk />
    <Lawyers />
    <Hero />
  </Shot>
);
