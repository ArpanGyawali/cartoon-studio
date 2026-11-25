// Act 3, rows 52-55: room 20, the trunk (SB38 fixed: he stands behind the trunk and is still lower than the two
// seated men), the reveal (straight), the hand-over.
import React from "react";
import type { CamKey } from "../../../../rigs/moves/camera";
import { INK, inked } from "../../../../sketch/kit";
import { Cam, Glow } from "../../../../sets/f01/common";
import { FlorenceHotel } from "../../../../sets/f01/FlorenceHotel";
import { A, bump, clamp01, cut, dip, headTilt, lerp, lineOff, lineOn, nod, pop, punchIn, punchlineHold, push, ramp, rowFrom, rowTo, shake, sweatDrop, useFilmFrame, wobble } from "./api";
import { ARMS, X, xp } from "../../cast/Person";
import { GERI, PERUGGIA_SUIT, POGGI } from "../../cast/cast";
import { Mandolin, Palm, Twang } from "../../props";
import { PeekBundle } from "../../anim/stagecraft";
import { Performer } from "../../anim/Performer";
import { reachFront } from "../../anim/ik";
import { Shot } from "../../anim/Shot";
import { BrushBundle, headOf, LandMarks, MangledHat, PliersObj, RedBundle, Shoes, SilkReveal, SmockHeap, Sparkles, st, Trowels, TrunkBack, TrunkFront, aim, type Pt } from "./parts";

const R52 = rowFrom("52");
const R53 = rowFrom("53");
const R54 = rowFrom("54");
const N52 = "r052_narrator";
const CHEAP = A("52", { line: N52, word: "cheap" });
const TWENTY = A("52", { line: N52, word: "twenty" });
const SCRAPE = lineOff(N52) + 3; // rough-cut cue

const Room20: React.FC = () => <Cam cx={900} cy={560} zoom={1.05}><FlorenceHotel v="room" /></Cam>;
const PG = { c: POGGI, x: 280, y: 1010, s: 1.2 };
const GG = { c: GERI, x: 640, y: 990, s: 1.28 };
const poH = headOf(PG.c, PG.x, PG.y, PG.s, 1, "sit");
const geH = headOf(GG.c, GG.x, GG.y, GG.s, 1, "sit");
const TWO: Pt = [(poH[0] + geH[0]) / 2 + 20, (poH[1] + geH[1]) / 2];
const lap = { frontElbow: [130, -320] as Pt, frontHand: [160, -285] as Pt, backElbow: [60, -300] as Pt, backHand: [140, -290] as Pt };

// ----- row 52: the sagging bed, the case dragged in -----
const Arrive: React.FC = () => {
  const f = useFilmFrame();
  const tugs = [CHEAP + 2, CHEAP + 22, SCRAPE - 2];
  const adv = tugs.reduce((v, t) => v + ramp(f, t, t + 13, "out") / 3, 0);
  const cx = lerp(2240, 1500, adv);
  const px = lerp(1860, 1110, adv);
  const tug = Math.max(...tugs.map((t) => bump(f, t - 3, 18)));
  const saw = ramp(f, TWENTY, TWENTY + 8, "pop");
  return (
    <Shot
      from={R52} to={R53} clamp={false} set={<Room20 />}
      cam={[cut(R52, [TWO[0] + 60, TWO[1] + 130, 1.45]), push(R52 + 1, CHEAP - R52 - 8, [TWO[0] + 60, TWO[1] + 125, 1.56]), push(CHEAP - 8, 18, [940, 560, 1.06], "smooth")]}
      camFx={[shake(TWENTY, 5, 6), shake(SCRAPE, 5, 6)]}
    >
      <Performer
        c={PG.c} x={PG.x} y={PG.y + 26 * saw + 5 * wobble(f, TWENTY, 26, 3)} s={PG.s} f={1} stance="sit" seed="pog52"
        e={[
          { at: -1e9, e: xp(X.polite, { look: [0.4, 0.1] }) },
          { at: TWENTY, e: xp(X.shocked, { look: [1, 0.3], mouth: "o" }), dur: 3, take: true },
          { at: TWENTY + 14, e: xp(X.polite, { look: [1, 0.2], mouth: "forced", tilt: 8 }) },
          { at: CHEAP + 6, e: xp(X.wonder, { look: [1, 0], sparkle: 0, mouth: "smile" }) },
        ]}
        arms={lap} moves={[dip(TWENTY, 14, { sink: 14 })]}
      />
      <Performer
        c={GG.c} x={GG.x} y={GG.y - 34 * saw + 8 * wobble(f, TWENTY, 26, 3)} s={GG.s} f={1} stance="sit" rot={5 * saw} seed="ger52"
        e={[
          { at: -1e9, e: xp(X.bored, { look: [0.6, 0.1] }) },
          { at: TWENTY, e: xp(X.shocked, { look: [-1, 0.2], mouth: "o" }), dur: 3, take: true },
          { at: TWENTY + 14, e: xp(X.stern, { look: [-1, 0.1] }) },
          { at: CHEAP + 6, e: xp(X.polite, { look: [1, 0], lid: 0.3 }) },
        ]}
        arms={lap} moves={[headTilt({ at: TWENTY + 14, deg: -6, len: 24 })]}
      />
      <TrunkFront x={cx} y={1010} s={0.95} lid={0} />
      <Performer
        c={PERUGGIA_SUIT} x={px} y={1060} s={1.4} f={1} noHat seed="p52"
        e={[{ at: -1e9, e: xp(X.strain, { look: [1, 0.4] }) }, { at: SCRAPE + 12, e: xp(X.triumph, { look: [-1, -0.1] }), take: true }]}
        arms={[{ at: -1e9, a: { frontElbow: [110, -270], frontHand: [190, -190], backElbow: [110, -260], backHand: [180, -170] } }, { at: SCRAPE + 12, a: ARMS.hips, dur: 8 }]}
        lean={6 - 22 * tug}
        moves={[(g) => ({ legs: adv < 0.99 ? { front: [20 + 20 * Math.sin(g * 0.5) * tug, 8 * tug], back: [-20 - 20 * Math.sin(g * 0.5) * tug, 8 * tug] } : undefined }), sweatDrop({ at: CHEAP + 8, len: 26 })]}
      />
      {f >= SCRAPE && f < SCRAPE + 14 ? <path d={`M ${cx + 270} 960 l 60 -6 M ${cx + 270} 990 l 90 0`} {...st(6)} opacity={0.8} /> : null}
    </Shot>
  );
};

// ----- row 53: one thing at a time -----
const TX = 1370;
const TY = 1040;
const TS = 1.02;
const PB = { c: PERUGGIA_SUIT, x: TX, y: 1050, s: 1.5 }; // behind the trunk
type Item = { at: number; x: number; y: number; rot: number; s: number; show: number; node: React.ReactNode };
const s53 = (sec: number) => A("53", sec);
const ITEMS: Item[] = [
  { at: s53(0.6), x: 930, y: 985, rot: -8, s: 1.15, show: 6, node: <Shoes /> },
  { at: s53(1.9), x: 1010, y: 925, rot: 14, s: 1.1, show: 16, node: <MangledHat /> },
  { at: s53(3.0), x: 800, y: 1000, rot: 24, s: 1.05, show: 10, node: <PliersObj /> },
  { at: s53(3.9), x: 1060, y: 1005, rot: -12, s: 1.05, show: 7, node: <Trowels /> },
  { at: s53(4.6), x: 905, y: 915, rot: 4, s: 1.05, show: 4, node: <SmockHeap /> },
  { at: s53(5.2), x: 800, y: 925, rot: -20, s: 1.0, show: 2, node: <BrushBundle /> },
];
const FLY = 10;
export const TWANG = A("53", -2.2);
const THINKDONE = ITEMS[5].at + 12; // silence
const WAIT = TWANG - 34; // "wait": one finger up, dives back in
const FACES1 = ITEMS[1].at + 7;
const FACES1_END = ITEMS[2].at - 15;
const E53 = rowTo("53");
const HOLD = TWANG + 15;

const flight = (f: number, it: Item): { x: number; y: number; rot: number; vis: boolean; sq: number } => {
  const t = (f - (it.at - FLY)) / FLY;
  const hx = PB.x - 120;
  const hy = 390;
  if (f < it.at - FLY - it.show - 5) return { x: hx, y: hy, rot: 0, vis: false, sq: 1 };
  if (t < 0) {
    const r = ramp(f, it.at - FLY - it.show - 5, it.at - FLY - it.show + 2, "pop"); // up out of the trunk
    return { x: lerp(PB.x - 40, hx, r), y: lerp(870, hy, r) , rot: 10 * Math.sin(f * 0.5), vis: true, sq: 1 };
  }
  if (t < 1) return { x: lerp(hx, it.x, t), y: lerp(hy, it.y, t) - 4 * t * (1 - t) * 150 + 0, rot: -320 * t + it.rot * t, vis: true, sq: 1 };
  return { x: it.x, y: it.y, rot: it.rot, vis: true, sq: 1 - 0.28 * wobble(f, it.at, 12, 2) };
};

/** The men's faces, sinking one notch per object. */
const sinkKeys = (who: "geri" | "poggi") => {
  const [a, b, c, d, e, g] = ITEMS.map((i) => i.at);
  const p = who === "poggi";
  return [
    { at: -1e9, e: xp(X.wonder, { look: [1, 0.1], sparkle: 0, mouth: "smile" }) },
    { at: a + 1, e: xp(X.confused, { look: [0.9, 0.9] }), take: true },
    { at: a + 22, e: xp(X.polite, { look: [1, 0], mouth: "forced" }) },
    { at: b + 1, e: xp(p ? X.sinking : X.confused, { look: [0.9, 0.8], sweat: false, mouth: "flat" }), take: true },
    { at: c + 1, e: xp(X.sinking, { look: [0.6, 0.8], sweat: false, mouth: p ? "wavy" : "flat" }), take: true },
    { at: d + 1, e: xp(X.hurt, { look: [0.8, 0.8], blush: false, mouth: "frown" }), dur: 5 },
    { at: e + 1, e: xp(X.deflated, { look: [0.6, 0.8], mouth: "frown" }), dur: 5 },
    { at: g + 1, e: xp(X.deflated, { look: p ? [0.2, 0.9] : [0.1, 0.4], lid: 0.62, mouth: "wavy" }), dur: 5 },
    { at: THINKDONE + 12, e: xp(X.tired, { lid: p ? 0.95 : 0.6, look: [0, 0.2], mouth: "frown" }), dur: 10 },
    { at: WAIT + 6, e: xp(X.confused, { look: [1, 0], lid: 0.35, mouth: "flat" }) },
    { at: TWANG + 1, e: xp(X.blank, { look: [0.9, 0], lid: 0.2, pupilScale: 0.4, brows: [[0.5, -0.1], [0.5, -0.1]], mouth: p ? "wavy" : "flat" }), dur: 3, take: true },
    { at: HOLD + 14, e: xp(X.blank, p ? { look: [0.9, 0], lid: 0.45, mouth: "wavy", brows: [[0.6, -0.2], [0.6, -0.2]] } : { look: [0, 0], lid: 0.5, mouth: "flat", brows: [[0.1, 0.1], [0.1, 0.1]] }), dur: 12 },
  ];
};
const sinkPose = () => [
  { at: -1e9, p: { lean: 9, sink: 0 } },
  ...ITEMS.map((it, i) => ({ at: it.at + 1, p: { lean: 9 - 2.6 * (i + 1), sink: 7 * (i + 1) }, dur: 8 })),
  { at: WAIT + 4, p: { lean: 2, sink: 22 }, dur: 10 },
  { at: TWANG + 2, p: { lean: -6, sink: 52 }, dur: 14, ease: "in" as const },
];

const Trunk: React.FC = () => {
  const f = useFilmFrame();
  const lid = ramp(f, R53, R53 + 5, "pop");
  // rummaging: he dips before each object, flings on release
  const dive = Math.max(0, ...ITEMS.map((it) => bump(f, it.at - FLY - it.show - 14, 13)), clamp01(ramp(f, WAIT + 10, WAIT + 16) - ramp(f, TWANG - 14, TWANG - 8)));
  const fling = Math.max(0, ...ITEMS.map((it) => bump(f, it.at - FLY - 3, 11)));
  const showing = ITEMS.find((it) => f >= it.at - FLY - it.show - 4 && f < it.at - FLY + 2);
  const mand = ramp(f, TWANG - 14, TWANG - 6, "pop");
  const strum = f >= TWANG;
  const vib = strum ? Math.max(0, 1 - (f - TWANG) / 40) : 0;
  const wait = f >= WAIT && f < WAIT + 11;
  // hands in rig units
  const front: Pt = mand > 0.3 ? [150 + (strum ? 22 * Math.sin((f - TWANG) * 0.9) * vib : 0), -290 + (strum ? 40 * ramp(f, TWANG - 1, TWANG + 4) - 20 : -30)]
    : wait ? [140, -560]
    : showing ? [90, -520]
    : fling > 0.05 ? [lerp(60, 170, fling), lerp(-260, -500, fling)]
    : [90, -210];
  return (
    <Shot
      from={R53} to={R54} clamp={false} set={<Room20 />}
      cam={[
        cut(R53, [945, 560, 1.06]),
        push(R53 + 1, FACES1 - R53, [940, 545, 1.12]),
        cut(FACES1, [TWO[0] + 60, TWO[1] + 90, 1.62]), // the hat: their faces
        push(FACES1 + 1, FACES1_END - FACES1, [TWO[0] + 60, TWO[1] + 92, 1.72]),
        cut(FACES1_END, [935, 560, 1.1]),
        push(FACES1_END + 1, ITEMS[5].at - FACES1_END, [920, 550, 1.16]),
        cut(THINKDONE, [TWO[0] + 60, TWO[1] + 95, 1.55]), // silence: is that it?
        push(THINKDONE + 1, WAIT - THINKDONE, [TWO[0] + 60, TWO[1] + 100, 1.7]),
        cut(WAIT, [1180, 590, 1.22]), // "wait"
        push(WAIT + 2, TWANG - WAIT, [1150, 560, 1.24]),
        cut(HOLD, [TWO[0] + 50, TWO[1] + 110, 1.6]), // the twang lands on their faces
        push(HOLD + 1, E53 - HOLD, [TWO[0] + 50, TWO[1] + 112, 1.74]),
      ]}
      camFx={[...ITEMS.filter((it) => it.at < FACES1 || it.at > FACES1_END).map((it) => shake(it.at, 6, 5)), shake(TWANG, 5, 8)]}
    >
      <Performer c={PG.c} x={PG.x} y={PG.y} s={PG.s} f={1} stance="sit" seed="pog53" e={sinkKeys("poggi")} pose={sinkPose()} arms={lap}
        moves={[sweatDrop({ at: ITEMS[3].at, len: 30 }), punchlineHold({ at: HOLD + 2, len: 12 }), punchlineHold({ at: HOLD + 28, len: 30 })]} />
      <Performer c={GG.c} x={GG.x} y={GG.y} s={GG.s} f={1} stance="sit" seed="ger53" e={sinkKeys("geri")} pose={sinkPose()} arms={lap}
        moves={[sweatDrop({ at: ITEMS[4].at, len: 30 }), punchlineHold({ at: HOLD + 2, len: 12 }), punchlineHold({ at: HOLD + 28, len: 30 })]} />
      {/* the pile so far */}
      {ITEMS.filter((it) => f >= it.at).sort((p, q) => p.y - q.y).map((it) => { const p = flight(f, it); return <g key={it.at} transform={`translate(${p.x} ${p.y + 20 * (1 - p.sq)}) rotate(${p.rot}) scale(${it.s * (2 - p.sq)} ${it.s * p.sq})`}>{it.node}</g>; })}
      {ITEMS.map((it) => <LandMarks key={it.at} f={f} at={it.at} x={it.x} y={it.y} />)}
      <TrunkBack x={TX} y={TY} s={TS} lid={lid} />
      <Performer
        c={PB.c} x={PB.x} y={PB.y + 120 * dive} s={PB.s} f={-1} noHat seed="p53" blinks
        e={[
          { at: -1e9, e: xp(X.triumph, { look: [0.6, 0.6] }) },
          ...ITEMS.flatMap((it) => [{ at: it.at - FLY - it.show - 12, e: xp(X.focused, { look: [0.3, 0.9], mouth: "tiny" as const }) }, { at: it.at - FLY - it.show, e: xp(X.proud, { look: [1, -0.2], mouth: "beam" as const }) }]),
          { at: ITEMS[5].at + 4, e: xp(X.smile, { look: [1, -0.3] }) },
          { at: WAIT, e: xp(X.wonder, { look: [0.9, -0.2], mouth: "grin", sparkle: 0 }), take: true },
          { at: WAIT + 10, e: xp(X.focused, { look: [0.3, 0.9] }) },
          { at: TWANG - 12, e: xp(X.triumph, { look: [0.7, -0.5] }) },
          { at: TWANG, e: xp(X.dreamy, { lid: 0.9, mouth: "cheer", tilt: -14 }), dur: 4 },
        ]}
        arms={{ frontElbow: [lerp(130, 120, fling), front[1] < -400 ? -420 : -320], frontHand: front, backElbow: mand > 0.3 ? [-60, -360] : [-110, -320], backHand: mand > 0.3 ? [-30, -470] : [-70, -230] }}
        frontProp={wait ? <g transform="rotate(-90)"><Palm a={90} skin="#D7A276" /></g> : undefined}
        lean={16 * dive - 8 * fling}
        between={mand > 0.02 ? <g transform={`translate(110 ${lerp(-120, -290, mand)}) rotate(${-128 + 4 * Math.sin(f * 1.7) * vib}) scale(0.92)`}><Mandolin x={0} y={0} s={1} a={0} /></g> : undefined}
        moves={[(g) => ({ tilt: g >= TWANG ? -4 * Math.sin((g - TWANG) * 0.22) : 0, dy: g >= TWANG ? -10 * bump(g, TWANG, 12) : 0 })]}
      />
      <TrunkFront x={TX} y={TY} s={TS} lid={1} />
      {/* things in his hand / in the air (over the trunk) */}
      {ITEMS.filter((it) => f < it.at).map((it) => { const p = flight(f, it); return p.vis ? <g key={it.at} transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(${it.s})`}>{it.node}</g> : null; })}
      {vib > 0 ? <g opacity={vib}><Twang x={PB.x - 170} y={640} s={1.5 + 0.3 * Math.sin(f)} /></g> : null}
    </Shot>
  );
};

// ----- row 54: the reveal, straight -----
const N54G = "r054_geri";
const N54 = "r054_narrator";
const LIFT = R54 + 6;
const CUT_REV = A("54", { line: N54G, word: "eyes" }) + 12; // "...eyes," | "the divine Mona Lisa appeared"
const DIVINE = A("54", { line: N54G, word: "divine" }) - 4;
const APPEARED = A("54", { line: N54G, word: "appeared" });
const SMILED = A("54", { line: N54, word: "smiled" });
const PAINTED = A("54", { line: N54, word: "painted" });
const CUT_SMILE = lineOn(N54) - 4;
const E54 = rowTo("54");

const LiftOut: React.FC = () => {
  const f = useFilmFrame();
  const board = ramp(f, LIFT, LIFT + 16, "smooth");
  const up = ramp(f, LIFT + 18, CUT_REV - 4, "soft");
  const glow = ramp(f, LIFT + 8, CUT_REV, "soft");
  return (
    <Shot
      from={R54} to={CUT_REV} clamp={false} set={<Room20 />}
      cam={[cut(R54, aim([TX - 10, 640], 1.36, 960, 560)), push(R54 + 1, CUT_REV - R54, aim([TX - 10, 640], 1.52, 960, 570))]}
    >
      <rect x={-600} y={-600} width={3200} height={2600} fill="#2A1E1A" opacity={0.38 * glow} />
      <TrunkBack x={TX} y={TY} s={TS} lid={1} />
      <Glow id="a3box" cx={TX} cy={840} r={420} color="#FFD27A" o={0.65 * glow} />
      <Performer
        c={PB.c} x={PB.x} y={PB.y - 10} s={PB.s} f={-1} noHat seed="p54a"
        e={[
          { at: -1e9, e: xp(X.focused, { look: [0.2, 0.8], mouth: "flat" }) },
          { at: LIFT + 18, e: xp(X.admire, { look: [0.2, 0.8], lid: 0.4, mouth: "smile", blush: false }), dur: 14 },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [130, -250], frontHand: [110, -205], backElbow: [-130, -250], backHand: [-110, -205] } },
          { at: LIFT, a: { frontElbow: [150, -290], frontHand: [150, -280], backElbow: [-110, -230], backHand: [-110, -205] }, dur: 16, ease: "smooth" },
          { at: LIFT + 16, a: { frontElbow: [130, -240], frontHand: [98, -190], backElbow: [-130, -240], backHand: [-92, -190] }, dur: 8, ease: "smooth" },
          { at: LIFT + 24, a: { frontElbow: [140, -280], frontHand: [100, -300], backElbow: [-140, -280], backHand: [-94, -300] }, dur: CUT_REV - LIFT - 28, ease: "soft" },
        ]}
        moves={[dip(R54, 24, { sink: 6 })]}
      />
      {/* the false bottom comes out and is set aside */}
      <g transform={`translate(${lerp(TX, TX - 420, board)} ${lerp(TY - 160, TY - 300 + 150 * board * board, board)}) rotate(${-26 * board})`} opacity={1 - ramp(f, LIFT + 18, LIFT + 26)}>
        {board > 0 ? <rect x={-240} y={-20} width={480} height={36} rx={6} {...inked("#E6DFC9", 5)} /> : null}
      </g>
      {up > 0 ? (
        <g><clipPath id="a3up"><rect x={0} y={-400} width={3000} height={400 + TY - 118} /></clipPath><g clipPath="url(#a3up)"><g transform={`translate(${TX} ${lerp(1060, 800, up)})`}><RedBundle w={300} h={380} /></g></g></g>
      ) : null}
      {up > 0.2 ? <>{[-150, 148].map((d) => <circle key={d} cx={TX + d} cy={lerp(1060, 800, up) + 60} r={28} {...inked("#D7A276")} />)}</> : null}
      <TrunkFront x={TX} y={TY} s={TS} lid={1} />
    </Shot>
  );
};

const RX = 1140;
const RY = 440;
const PP = { c: PERUGGIA_SUIT, x: 720, y: 1270, s: 1.62 };
const ppH = headOf(PP.c, PP.x, PP.y, PP.s);
const Reveal: React.FC = () => {
  const f = useFilmFrame();
  const open = ramp(f, DIVINE, APPEARED + 4, "soft");
  const glow = ramp(f, DIVINE - 8, APPEARED + 20, "soft");
  const toHim = ramp(f, SMILED + 6, SMILED + 30, "slow");
  const look: Pt = [lerp(0, -1, toHim), lerp(0.05, 0.5, toHim)];
  return (
    <Shot
      from={CUT_REV} to={E54} clamp={false}
      set={<><Cam cx={900} cy={540} zoom={1.2}><FlorenceHotel v="room" /></Cam><rect x={-600} y={-600} width={3200} height={2600} fill="#2A1E1A" opacity={0.46} /></>}
      cam={[
        cut(CUT_REV, [955, 545, 1.02]),
        push(CUT_REV + 1, CUT_SMILE - CUT_REV, [1000, 520, 1.13], "soft"),
        cut(CUT_SMILE, [930, 500, 1.42]),
        push(CUT_SMILE + 1, E54 - CUT_SMILE, [925, 490, 1.58], "soft"),
      ]}
    >
      <Glow id="a3rev" cx={RX} cy={RY} r={620} color="#FFD27A" o={0.25 + 0.6 * glow} />
      <TrunkBack x={RX} y={1120} s={0.9} lid={1} />
      <SilkReveal x={RX} y={RY} w={265} open={open} look={look} lids={0.2} smile={lerp(0.6, 0.9, toHim)} sway={0.5 * Math.sin(f * 0.05)} />
      <TrunkFront x={RX} y={1120} s={0.9} lid={1} />
      {/* warm light over the three men, under her */}
      <Performer
        c={GERI} x={240} y={1280} s={1.6} f={1} seed="ger54"
        e={[
          { at: -1e9, e: xp(X.tired, { lid: 0.5, look: [1, 0], mouth: "flat" }) },
          { at: DIVINE + 8, e: xp(X.wonder, { look: [1, -0.1], lid: 0.1, sparkle: 0, mouth: "flat" }), dur: 16 },
          { at: APPEARED - 2, e: xp(X.wonder, { look: [1, -0.1], sparkle: 0.8 }), dur: 18 },
        ]}
        pose={[{ at: -1e9, p: { lean: -3, sink: 16 } }, { at: DIVINE + 8, p: { lean: 12, sink: 0 }, dur: 46, ease: "soft" }]}
        arms={[{ at: -1e9, a: ARMS.down }, { at: APPEARED, a: { frontElbow: [120, -330], frontHand: [150, -410], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 24, ease: "soft" }]}
      />
      <Performer
        c={POGGI} x={1640} y={1290} s={1.45} f={-1} seed="pog54"
        e={[
          { at: -1e9, e: xp(X.tired, { lid: 0.6, look: [1, 0.2], mouth: "flat" }) },
          { at: DIVINE + 12, e: xp(X.wonder, { look: [1, 0], lid: 0.1, sparkle: 0, mouth: "flat" }), dur: 16 },
          { at: APPEARED, e: xp(X.wonder, { look: [1, 0], sparkle: 0.8 }), dur: 18 },
        ]}
        pose={[{ at: -1e9, p: { lean: 2, sink: 16 } }, { at: DIVINE + 12, p: { lean: 15, sink: 0 }, dur: 46, ease: "soft" }]}
        arms={[{ at: -1e9, a: ARMS.down }, { at: APPEARED + 4, a: { frontElbow: [110, -300], frontHand: [96, -380], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 24, ease: "soft" }]}
      />
      <Performer
        c={PP.c} x={PP.x} y={PP.y} s={PP.s} f={1} noHat seed="p54b"
        e={[
          { at: -1e9, e: xp(X.admire, { look: [0.9, -0.6], lid: 0.35, mouth: "flat", blush: false }) },
          { at: APPEARED, e: xp(X.admire, { look: [0.9, -0.6], lid: 0.4, mouth: "smile", blush: false }), dur: 24 },
          { at: SMILED - 4, e: xp(X.admire, { look: [0.9, -0.6], lid: 0.45, mouth: "beam", tilt: -8 }), dur: 18 },
          { at: PAINTED, e: xp(X.dreamy, { lid: 0.72, look: [0.8, -0.5], mouth: "beam", tilt: -14 }), dur: 20 },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [200, -320], frontHand: [240, -420], backElbow: [60, -290], backHand: [70, -360] } },
          { at: DIVINE, a: { frontElbow: [190, -360], frontHand: [222, -500], backElbow: [60, -290], backHand: [70, -360] }, dur: 12, ease: "soft" },
          { at: APPEARED, a: { frontElbow: [200, -320], frontHand: [244, -400], backElbow: [60, -290], backHand: [60, -330] }, dur: 20, ease: "soft" },
          { at: PAINTED - 4, a: { frontElbow: [200, -320], frontHand: [244, -400], backElbow: [60, -290], backHand: [30, -350] }, dur: 18, ease: "soft" },
        ]}
      />
    </Shot>
  );
};

// ----- row 55: poor light, what a patriot, the hand-over -----
const R55 = rowFrom("55");
const E55 = rowTo("55");
const PO55 = "r055_poggi";
const GE55 = "r055_geri";
export const LETS = A("55", { line: PO55, word: "let" });
const COMPARE = A("55", { line: PO55, word: "compare" });
const PATRIOT = A("55", { line: GE55, word: "patriot" });
const GIVEAT = lineOff(GE55) + 10; // rough-cut sparkle at +0.3 s
export const G5 = { c: GERI, x: 330, y: 1280, s: 1.52 };
const P5 = { c: PERUGGIA_SUIT, x: 790, y: 1270, s: 1.58 };
export const O5 = { c: POGGI, x: 1290, y: 1300, s: 1.42 };
const g5H = headOf(G5.c, G5.x, G5.y, G5.s);
const p5H = headOf(P5.c, P5.x, P5.y, P5.s);
const o5H = headOf(O5.c, O5.x, O5.y, O5.s);
export const CAM_55: CamKey[] = [
        cut(R55, [1150, 545, 1.2]),
        push(R55 + 1, lineOff(PO55) - R55 - 10, [1130, 540, 1.28]),
        cut(lineOn(GE55) - 5, [590, 545, 1.34]),
        push(lineOn(GE55) - 4, GIVEAT - 18 - lineOn(GE55), [620, 545, 1.42]),
        cut(GIVEAT - 18, [1010, 550, 1.2]),
        push(GIVEAT - 14, 26, [960, 545, 1.26]),
      ];
const HandOver: React.FC = () => {
  const f = useFilmFrame();
  const shut = ramp(f, LETS + 2, A("55", { line: PO55, word: "uffizi" }), "smooth");
  const given = f >= GIVEAT;
  const toward = ramp(f, GIVEAT - 14, GIVEAT, "smooth");
  const away = ramp(f, GIVEAT, GIVEAT + 14, "smooth");
  const bundle = (a: number) => <PeekBundle w={180} h={245} a={a} color="#B8323A" open={1 - shut} look={[lerp(0.6, -0.6, shut), 0]} lids={0.3} id="b55" />;
  return (
    <Shot
      from={R55} to={E55} clamp={false}
      set={<Cam cx={1000} cy={540} zoom={1.15}><FlorenceHotel v="room" /></Cam>}
      cam={CAM_55}
      camFx={[punchIn(GIVEAT + 16, 1.24, [p5H[0] + 120, p5H[1] + 20])]}
    >
      <Performer
        c={G5.c} x={G5.x} y={G5.y} s={G5.s} f={1} speaker="geri" seed="ger55"
        e={[
          { at: -1e9, e: xp(X.wonder, { look: [1, 0.3], sparkle: 0 }) },
          { at: COMPARE, e: xp(X.smug, { look: [1, 0.2], lid: 0.5 }) },
          { at: lineOn(GE55) - 3, e: xp(X.polite, { look: [1, 0.3], lid: 0.5, brows: [[0.3, 0.4], [0.5, 0.8]] }), take: true },
          { at: lineOff(GE55), e: xp(X.smug, { look: [1, 0.2], lid: 0.55 }) },
        ]}
        arms={[{ at: -1e9, a: ARMS.chin }, { at: lineOn(GE55), a: { frontElbow: [150, -330], frontHand: [250, -320], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 10 }, { at: lineOff(GE55) + 2, a: ARMS.behindBack, dur: 10 }]}
      />
      <Performer
        c={O5.c} x={O5.x} y={O5.y} s={O5.s} f={[[-1e9, 1], [LETS - 12, -1]]} lean={3} speaker="poggi" seed="pog55"
        e={[
          { at: -1e9, e: xp(X.polite, { look: [1, -0.3], lid: 0.2, mouth: "flat" }) },
          { at: lineOn(PO55) + 2, e: xp(X.focused, { look: [1, -0.6], lid: 0.62, brows: [[-0.4, -0.1], [-0.4, -0.1]] }) }, // squinting at the window
          { at: LETS - 14, e: xp(X.polite, { look: [1, 0.3], lid: 0.35 }), take: true },
          { at: COMPARE + 4, e: xp(X.polite, { look: [1, 0.3], mouth: "forced", tilt: 8 }) },
          { at: GIVEAT - 4, e: xp(X.shocked, { look: [0.9, 0.6], mouth: "o" }), dur: 4, take: true },
          { at: GIVEAT + 8, e: xp(X.wonder, { look: [0.6, 0.7], sparkle: 0, mouth: "forced" }) },
        ]}
        arms={[
          { at: -1e9, a: ARMS.behindBack },
          { at: lineOn(PO55) + 2, a: { frontElbow: [150, -420], frontHand: [112, -530], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 9 }, // shading his eyes
          { at: LETS - 10, a: { frontElbow: [140, -320], frontHand: [230, -330], backElbow: [60, -280], backHand: [110, -300] }, dur: 9 },
          { at: LETS + 8, a: { frontElbow: [150, -330], frontHand: [270, -360], backElbow: [60, -280], backHand: [110, -300] }, dur: 8 }, // folds the silk over
          { at: COMPARE, a: { frontElbow: [120, -280], frontHand: [130, -330], backElbow: [60, -280], backHand: [110, -300] }, dur: 10 },
          { at: GIVEAT - 12, a: { frontElbow: [130, -290], frontHand: [200, -290], backElbow: [90, -300], backHand: [190, -380] }, dur: 8 },
          { at: GIVEAT + 2, a: { frontElbow: [120, -270], frontHand: [110, -260], backElbow: [60, -280], backHand: [90, -380] }, dur: 12 },
        ]}
        between={given ? <g transform={`translate(${lerp(205, 70, away)} -330)`}>{bundle(lerp(-4, 3, away))}</g> : undefined}
        moves={[nod({ at: COMPARE }), (g) => ({ dy: -8 * bump(g, GIVEAT, 9) })]}
      />
      <Performer
        c={P5.c} x={P5.x} y={P5.y} s={P5.s} f={1} noHat seed="p55"
        e={[
          { at: -1e9, e: xp(X.admire, { look: [1, 0.3] }) },
          { at: lineOn(PO55) + 10, e: xp(X.smile, { look: [1, -0.5], mouth: "o" }) },
          { at: LETS, e: xp(X.polite, { look: [1, 0.2] }) },
          { at: COMPARE + 4, e: xp(X.kind, { look: [1, -0.2] }) },
          { at: lineOn(GE55) + 6, e: xp(X.smile, { look: [-1, -0.2] }) },
          { at: PATRIOT + 2, e: xp(X.weep, { lid: 0.2, look: [0, -0.8], mouth: "beam", brows: [[0.9, 0.2], [0.9, 0.2]], blush: true }), dur: 5, take: true },
          { at: GIVEAT - 12, e: xp(X.proud, { look: [1, -0.2], mouth: "beam", lid: 0.3, blush: true }) },
          { at: GIVEAT + 6, e: xp(X.dreamy, { mouth: "beam", tilt: -14 }), dur: 6, take: true },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [120, -280], frontHand: [190, -300], backElbow: [80, -280], backHand: [180, -430] } },
          { at: GIVEAT - 12, a: { frontElbow: [150, -290], frontHand: [270, -330], backElbow: [110, -300], backHand: [260, -420] }, dur: 10 },
          { at: GIVEAT + 2, a: { frontElbow: [110, -260], frontHand: [50, -320], backElbow: [-100, -300], backHand: [-76, -236] }, dur: 8, ease: "pop" },
        ]}
        between={!given ? <g transform={`translate(${lerp(140, 245, toward)} ${lerp(-365, -390, toward)})`}>{bundle(-3)}</g> : undefined}
        moves={[dip(GIVEAT + 4, 12, { sink: -10 }), punchlineHold({ at: GIVEAT + 16, len: 40 })]}
      />
      <Sparkles f={f} at={GIVEAT + 4} x={p5H[0]} y={p5H[1]} r={200} len={60} />
    </Shot>
  );
};

export const Rows52to55: React.FC = () => (<><Arrive /><Trunk /><LiftOut /><Reveal /><HandOver /></>);
export const R52_HEADS = { g5H, o5H, ppH };
void reachFront; void pop; void INK;
