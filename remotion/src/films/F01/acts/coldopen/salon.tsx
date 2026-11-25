// Cold open rows 8-9: the empty wall, the confident guard, a day of nobody noticing, the title card, and the question
// asked with three Peruggias.
import React from "react";
import { Cam, periodFont } from "../../../../sets/f01/common";
import { SC, SalonCarre } from "../../../../sets/f01/SalonCarre";
import { INK, inked } from "../../../../sketch/kit";
import { MOVE_ARMS, bump, cut, env, hop, impact, lerp, nod, punchlineHold, push, ramp, shake, smugThumb, sweatDrop, wobble, headTilt } from "../../../../rigs/moves";
import { ARMS, X, torsoPath, xp, type CastMember } from "../../cast/Person";
import { GUARD, PERUGGIA, PERUGGIA_SUIT } from "../../cast/cast";
import { ThumbFist } from "../../props";
import { A, lineOff, lineOn, rowFrom, rowTo, useFilmFrame } from "../../anim/clock";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";

const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

const R8 = rowFrom("8");
const R9 = rowFrom("9");
const END = rowTo("9");
const PH = "r008_guard";
const N8 = "r008_narrator";
const N9 = "r009_narrator_a";
const W9 = (word: string, n = 0) => A("9", { line: N9, word, n });
const PHOTO = lineOn(PH);
const NOBODY = A("8", { line: N8, word: "nobody" });
const MORE = A("8", { line: N8, word: "more" });
const CLUMSY = W9("clumsiest");
const PERFECT = W9("perfect");
const WHY = W9("Why");
const HERO = W9("Hero");
const THIEF = W9("Thief");
const MAN = W9("man");
const RICH = W9("rich");
const HOLD = lineOn("r009_narrator_b");
export const CARD_IN = R9 + 2;
export const CARD_HIT = CARD_IN + 11;
export const CARD_UP = WHY - 2;
export const CARD_BONK = A("9", { line: "r009_narrator_b", word: "thought" }) + 3; // "hold that..." bonk
export const SALON = { CLUMSY, PERFECT, HERO, THIEF, MAN, RICH, MORE };

const CAM = { cx: 1180, cy: 500, z: 1.25 };
const toStage = (x: number, y: number): [number, number] => [(x - CAM.cx) * CAM.z + 960, (y - CAM.cy) * CAM.z + 540];
const HOOK = toStage(SC.monaCx, SC.hookY); // centre of the four hooks
const HX = ((SC.monaW + 52) / 2) * CAM.z; // outer hook offset

// ---------- row 8: the guard ----------
const GX = 1190;
const Guard: React.FC = () => (
  <Performer
    c={GUARD} x={GX - 250} y={1170} s={1.55} f={1} speaker="guard" seed="guard8" from={R8} to={NOBODY + 40}
    path={[
      { at: R8 - 12, x: GX, dur: 20, ease: "out", gait: "walk" },
      { at: lineOff(PH) + 12, x: 2350, dur: 46, ease: "in", gait: "walk" },
    ]}
    e={[
      { at: -1e9, e: xp(X.bored, { look: [-1, -0.1], lid: 0.45 }) }, // glances at the gap
      { at: PHOTO - 3, e: xp(X.smug, { look: [0.1, 0], mouth: "smirk" }), dur: 5, take: true },
      { at: lineOff(PH) + 2, e: xp(X.smug, { look: [0, 0], mouth: "smirk", brows: [[0, 0.1], [0.7, 1.1]] }) }, // total confidence, to us
      { at: lineOff(PH) + 13, e: xp(X.proud, { mouth: "o", look: [0.8, -0.4] }) }, // strolls off whistling
    ]}
    arms={ARMS.hips}
    moves={[
      smugThumb({ at: PHOTO - 3, len: 36, jerks: 3, intensity: 1.1 }),
      nod({ at: PHOTO + 8 }),
    ]}
  />
);

/** Time-lapse: the guard zips past a day's worth of times; each time the same thumb. */
const ZipGuard: React.FC<{ at: number; dir: 1 | -1 }> = ({ at, dir }) => (
  <Performer
    c={GUARD} x={dir > 0 ? -300 : 1700} y={1150} s={1.35} f={dir} speaker="none" seed={`zip${at}`} from={at} to={at + 16}
    path={[{ at, x: dir > 0 ? 1700 : -300, dur: 15, ease: "soft", gait: "walk" }]}
    e={xp(X.smug, { look: [0.6, 0] })}
    arms={MOVE_ARMS.thumbBack}
    backProp={<g transform="rotate(-40) scale(1.25)"><ThumbFist /></g>}
    backPropOver
    behind={<g opacity={0.5}>{[-330, -250, -420].map((y, i) => <path key={y} d={`M -120 ${y} L ${-300 - i * 50} ${y}`} {...st(8, "#2E3A55")} />)}</g>}
  />
);

const DayLight: React.FC = () => {
  const f = useFilmFrame();
  const eve = env(f, MORE - 2, 8, 4, 8, "soft");
  const night = env(f, MORE + 6, 8, 8, 8, "soft");
  const dawn = env(f, MORE + 20, 8, 4, 14, "soft");
  const sweep = lerp(-900, 2300, ramp(f, MORE - 16, MORE + 8, "soft"));
  return (
    <g>
      {f < MORE + 10 && f > MORE - 18 ? <path transform={`translate(${sweep} 0)`} d="M 0 -60 L 280 -60 L 620 1140 L 140 1140 Z" fill="#FFF1C2" opacity={0.3} /> : null}
      <rect width={1920} height={1080} fill="#D9743A" opacity={0.28 * eve} />
      <rect width={1920} height={1080} fill="#1E2848" opacity={0.62 * night} />
      <rect width={1920} height={1080} fill="#FFC86A" opacity={0.28 * dawn} />
    </g>
  );
};

// ---------- row 9: the title card that hangs on her hooks ----------
const CARD = { w: 900, top: HOOK[1] + 108, h: 218 };
const cardState = (f: number) => {
  // in (falls onto the hooks), up (yanked away like a blind), down again (bonk)
  const inT = ramp(f, CARD_IN, CARD_HIT, "in");
  const up = ramp(f, CARD_UP, CARD_UP + 9, "in");
  const back = ramp(f, CARD_BONK - 7, CARD_BONK, "in");
  const dip = 16 * bump(f, CARD_UP - 5, 8);
  let y = lerp(-900, 0, inT);
  if (f >= CARD_UP) y = lerp(0, -1000, up);
  if (f >= CARD_BONK - 7) y = lerp(-1000, 0, back);
  y += dip + 22 * bump(f, CARD_HIT, 7) + 24 * bump(f, CARD_BONK, 7);
  // "clumsiest": the right wire slips off its hook; "perfect": it is pushed straight again
  const slip = ramp(f, CLUMSY + 4, CLUMSY + 10, "in") * (1 - ramp(f, PERFECT, PERFECT + 5, "pop"));
  const rot = 7.5 * slip + 4.5 * wobble(f, CLUMSY + 10, PERFECT - CLUMSY - 4, 2) + 1.2 * wobble(f, CARD_HIT, 18, 2) + 1.6 * wobble(f, CARD_BONK, 22, 2.5) + 1 * wobble(f, PERFECT + 5, 14, 2);
  return { y, rot };
};

const HangingCard: React.FC = () => {
  const f = useFilmFrame();
  if (f < CARD_IN) return null;
  const { y, rot } = cardState(f);
  const l = HOOK[0] - HX + 8;
  const r = HOOK[0] + HX + 8;
  const hy = HOOK[1] + 42;
  return (
    <g transform={`translate(0 ${y}) rotate(${rot} ${l} ${hy})`}>
      {[l, r].map((x) => <path key={x} d={`M ${x - 46} ${CARD.top + 4} L ${x} ${hy} L ${x + 46} ${CARD.top + 4}`} {...st(4, "#3A3634")} />)}
      <rect x={HOOK[0] - CARD.w / 2 + 10} y={CARD.top + 14} width={CARD.w} height={CARD.h} fill="#000" opacity={0.22} />
      <rect x={HOOK[0] - CARD.w / 2} y={CARD.top} width={CARD.w} height={CARD.h} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={6} />
      <rect x={HOOK[0] - CARD.w / 2 + 16} y={CARD.top + 16} width={CARD.w - 32} height={CARD.h - 32} fill="none" stroke="#9A2E2A" strokeWidth={2.5} />
      <text x={HOOK[0]} y={CARD.top + 122} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={72} letterSpacing={1} fill="#2A211B">THE MONA LISA JOB</text>
      <path d={`M ${HOOK[0] - 150} ${CARD.top + 148} L ${HOOK[0] + 150} ${CARD.top + 148}`} stroke="#9A2E2A" strokeWidth={4} />
      <text x={HOOK[0]} y={CARD.top + 186} textAnchor="middle" fontFamily={periodFont} fontWeight={700} fontSize={28} letterSpacing={9} fill="#7A3A30">PARIS · 1911</text>
    </g>
  );
};

// ---------- row 9: hero? thief? rich? (three Peruggias pop up under the empty hooks) ----------
export const Mask: React.FC = () => (
  <g>
    <path fillRule="evenodd" d="M -112 -34 Q -20 -62 60 -44 Q 110 -40 116 -20 Q 112 30 70 30 Q 44 34 32 16 Q 14 38 -24 32 Q -70 30 -112 -34 Z M -35 -6 a 31 35 0 1 0 62 0 a 31 35 0 1 0 -62 0 Z M 44 -10 a 30 35 0 1 0 60 0 a 30 35 0 1 0 -60 0 Z" fill="#1B1B1E" />
    <path d="M -108 -32 L -126 -46 M -108 -30 L -128 -22" {...st(9)} />
  </g>
);
export const Sash: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <clipPath id={id}><path d={torsoPath("stand")} /></clipPath>
    <g clipPath={`url(#${id})`}>
      <g transform="translate(0 -300) rotate(-42)">
        <rect x={-240} y={-39} width={480} height={26} fill="#3E8A4A" />
        <rect x={-240} y={-13} width={480} height={26} fill="#F4F1EA" />
        <rect x={-240} y={13} width={480} height={26} fill="#C8323B" />
        <path d="M -240 -39 L 240 -39 M -240 39 L 240 39" {...st(4)} />
      </g>
    </g>
  </g>
);
export const Tricolour: React.FC<{ f: number }> = ({ f }) => {
  const w = 5 * Math.sin(f / 4);
  return (
    <g>
      <path d="M 0 40 L 0 -190" {...st(10)} /><path d="M 0 40 L 0 -190" {...st(5, "#B08A5A")} />
      <path d={`M 0 -186 Q 25 ${-192 + w} 46 -184 L 46 -96 Q 25 ${-104 + w} 0 -98 Z`} fill="#3E8A4A" />
      <path d={`M 46 -184 Q 70 ${-176 - w} 92 -186 L 92 -98 Q 70 ${-88 - w} 46 -96 Z`} fill="#F4F1EA" />
      <path d={`M 92 -186 Q 118 ${-196 + w} 138 -184 L 138 -96 Q 118 ${-108 + w} 92 -98 Z`} fill="#C8323B" />
      <path d={`M 0 -186 Q 25 ${-192 + w} 46 -184 Q 70 ${-176 - w} 92 -186 Q 118 ${-196 + w} 138 -184 L 138 -96 Q 118 ${-108 + w} 92 -98 Q 70 ${-88 - w} 46 -96 Q 25 ${-104 + w} 0 -98`} {...st(4)} />
    </g>
  );
};
const RICH_SUIT: CastMember = { ...PERUGGIA_SUIT, hat: "topHat", hatColor: "#26252B" };

const DOLL_Y = 1010;
const rise = (at: number) => [{ at: at - 3, x: 0, y: DOLL_Y, dur: 9, ease: "pop" as const, gait: "none" as const }];
const lookUs = { look: [0, 0] as [number, number] };
const HIT = CARD_BONK;
const PEEK_Y = DOLL_Y - 150;
/** After the bonk: ducks behind the card, then the eyes come up over its top edge. */
const peek = (x: number, d: number) => [
  { at: HIT - 1, x, y: DOLL_Y + 60, dur: 4, ease: "in" as const, gait: "none" as const },
  { at: HIT + d, x, y: PEEK_Y, dur: 8, ease: "pop" as const, gait: "none" as const },
];

const Dolls: React.FC = () => {
  const f = useFilmFrame();
  if (f < HERO - 6) return null;
  return (
    <g>
      <Performer
        c={RICH_SUIT} x={1130} y={1900} s={1.2} f={-1} speaker="none" seed="rich" from={MAN - 4}
        path={[...rise(MAN).map((k) => ({ ...k, x: 1130 })), ...peek(1030, 5)]}
        e={[
          { at: -1e9, e: xp(X.smug, { look: [0.4, -0.2] }) },
          { at: RICH - 3, e: xp(X.dreamy, { lid: 0.05, look: [0.2, -0.9], mouth: "grin", sparkle: 1, pupilScale: 1.3 }), take: true }, // banknotes!
          { at: HOLD - 2, e: xp(X.smug, { ...lookUs, mouth: "smirk" }) },
          { at: HIT - 5, e: xp(X.shocked, { look: [0.3, -1], mouth: "o" }), dur: 3 },
          { at: HIT + 2, e: xp(X.blank, { look: [0, 0.1], eyeScale: 1.2, pupilScale: 0.6 }), dur: 3 },
        ]}
        arms={[{ at: -1e9, a: ARMS.hips }, { at: RICH - 3, a: ARMS.cheer, dur: 8 }, { at: HOLD - 2, a: ARMS.hips }, { at: HIT + 2, a: ARMS.down }]}
        moves={[hop({ at: RICH - 2, height: 26, air: 9 }), punchlineHold({ at: HOLD + 6, len: CARD_BONK - HOLD - 8 })]}
      />
      <Performer
        c={PERUGGIA} x={245} y={1900} s={1.2} f={1} speaker="none" seed="hero" from={HERO - 4}
        path={[...rise(HERO).map((k) => ({ ...k, x: 245 })), ...peek(355, 8)]}
        e={[
          { at: -1e9, e: xp(X.proud, { look: [0.6, -0.7], mouth: "smirk" }) },
          { at: HERO + 10, e: xp(X.proud, { look: [0.4, -0.8], mouth: "smirk", tilt: -14 }) },
          { at: THIEF + 2, e: xp(X.eyebrow, { look: [1, 0.1] }) }, // looks at the thief: charming
          { at: HOLD - 2, e: xp(X.proud, { ...lookUs, tilt: -4 }) },
          { at: HIT - 5, e: xp(X.shocked, { look: [0.3, -1], mouth: "o" }), dur: 3 },
          { at: HIT + 2, e: xp(X.blank, { look: [0, 0.1], eyeScale: 1.2, pupilScale: 0.6 }), dur: 3 },
        ]}
        arms={[{ at: -1e9, a: { ...ARMS.heart, backElbow: [-110, -330], backHand: [-120, -440] } }]}
        between={<Sash id="heroSash" />}
        backProp={(g) => <Tricolour f={g} />}
        moves={[hop({ at: HERO + 4, height: 20, air: 8 }), punchlineHold({ at: HOLD + 6, len: CARD_BONK - HOLD - 8 })]}
      />
    </g>
  );
};
/** The thief: the middle one, right under the card. */
const ThiefDoll: React.FC = () => (
  <Performer
    c={PERUGGIA} x={HOOK[0]} y={1900} s={1.2} f={1} speaker="none" seed="thiefdoll" from={THIEF - 4}
    path={[{ at: THIEF - 3, x: HOOK[0], y: DOLL_Y, dur: 9, ease: "pop", gait: "none" }, { at: HIT - 1, x: HOOK[0], y: 1420, dur: 5, ease: "in", gait: "none" }, { at: HIT + 11, x: HOOK[0], y: PEEK_Y, dur: 9, ease: "pop", gait: "none" }]}
    e={[
      { at: -1e9, e: xp(X.sidelong, { look: [1, 0], mouth: "smirk", sweat: false }) },
      { at: THIEF + 9, e: xp(X.sidelong, { look: [-1, 0], mouth: "smirk", sweat: false }), dur: 4 },
      { at: MAN + 2, e: xp(X.sidelong, { look: [1, 0], mouth: "tiny", sweat: false }), dur: 4 },
      { at: RICH + 8, e: xp(X.confused, { look: [0.6, -0.8] }) },
      { at: HOLD - 2, e: xp(X.casual, { ...lookUs, mouth: "forced" }) },
      { at: HIT - 5, e: xp(X.shocked, { look: [0.1, -1], mouth: "o" }), dur: 3, take: true }, // looks up, too late
      { at: HIT + 4, e: xp(X.blank, { look: [0, 0.1], eyeScale: 1.2, pupilScale: 0.6 }), dur: 3 },
    ]}
    arms={[{ at: -1e9, a: ARMS.down }, { at: THIEF - 3, a: { frontElbow: [120, -270], frontHand: [120, -370], backElbow: [60, -280], backHand: [80, -380] } }]}
    headOverlay={<Mask />}
    moves={[headTilt({ at: THIEF + 2, deg: 8, len: 20 }), sweatDrop({ at: HOLD - 14, len: 26 }), punchlineHold({ at: HOLD + 6, len: CARD_BONK - HOLD - 14 }), impact({ at: HIT - 1, intensity: 1.6 })]}
  />
);

const Notes: React.FC = () => {
  const f = useFilmFrame();
  if (f < RICH - 4) return null;
  return (
    <g>
      {Array.from({ length: 9 }).map((_, i) => {
        const t0 = RICH - 4 + i * 3;
        if (f < t0) return null;
        const p = (f - t0) / 60;
        const x = 960 + ((i * 137) % 400) + 24 * Math.sin((f + i * 9) / 7);
        return (
          <g key={i} transform={`translate(${x} ${-20 + 1000 * p}) rotate(${22 * Math.sin((f + i * 13) / 9)}) scale(1 ${0.75 + 0.25 * Math.cos((f + i * 7) / 6)})`}>
            <rect x={-46} y={-25} width={92} height={50} rx={4} {...inked("#F3E3C0", 4)} />
            <text y={11} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={32} fill="#7A3A30">L.</text>
          </g>
        );
      })}
    </g>
  );
};

const Dust: React.FC = () => {
  const f = useFilmFrame();
  const t = ramp(f, CARD_BONK, CARD_BONK + 16, "out");
  if (f < CARD_BONK || t >= 1) return null;
  return <g opacity={1 - t}>{[-1, -0.6, 0.6, 1].map((s) => <circle key={s} cx={HOOK[0] + s * (430 + 90 * t)} cy={CARD.top + CARD.h + 10 - 40 * t} r={16 + 22 * t} fill="#F4F1EA" stroke="#6B5A4C" strokeWidth={3} />)}</g>;
};

export const SalonStage: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot
      from={R8}
      to={END}
      set={<Cam cx={CAM.cx} cy={CAM.cy} zoom={CAM.z}><SalonCarre spot="empty" /></Cam>}
      cam={[
        cut(R8, [1090, 470, 1.13]), // the gap and the guard
        push(R8 + 1, 40, [1100, 466, 1.17]),
        push(lineOff(PH) + 10, 70, [HOOK[0] + 6, 490, 1.4], "smooth"), // onto the four hooks
        push(MORE + 12, CARD_IN - MORE - 10, [HOOK[0] + 6, 482, 1.47], "slow"),
        push(CARD_HIT + 2, WHY - CARD_HIT - 2, [HOOK[0] + 6, 494, 1.42]),
        push(WHY, 30, [HOOK[0] + 4, 500, 1.4], "smooth"),
        push(HERO + 30, HOLD - HERO - 30, [HOOK[0] + 4, 512, 1.43]),
        push(CARD_BONK + 3, 14, [HOOK[0], 436, 1.72], "smooth"), // three pairs of eyes over the title
        push(CARD_BONK + 18, END - CARD_BONK - 16, [HOOK[0], 432, 1.76]),
      ]}
      camFx={[shake(CARD_HIT, 9, 8), shake(CARD_BONK, 14, 10)]}
      fg={<DayLight />}
    >
      {f < NOBODY + 40 ? <Guard /> : null}
      <ZipGuard at={MORE - 6} dir={-1} />
      <ZipGuard at={MORE + 8} dir={1} />
      <ZipGuard at={MORE + 24} dir={-1} />
      <Notes />
      <ThiefDoll />
      <Dolls />
      <HangingCard />
      <Dust />
    </Shot>
  );
};
