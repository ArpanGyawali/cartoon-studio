// Sketch #007 "We'll Call You" (script v1.3): the animated reel. 1080x1920, 30 fps. Timings: ./timing.ts (derived
// from the voice takes). Everything is a pure function of the frame: expression tracks with overshoot, talk bobs
// from the Rhubarb cues, breathing, blinks, springy camera.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { fonts } from "../../../theme";
import { blink } from "../../../lib/springs";
import { Character, INK, type Arms, type Expr, type Look, type MouthKind, type Prop, type Pt } from "../../../sketch/kit";
import { ARMS, Banner, Beard, Call, Card, ChairBack, CookerInsert, Duck, FullCam, H, HR, MUM, Notepad, Offer, RoomBack, RoomDesk, SON, SON_MESSY, Spider, W, X, type Actor } from "../scene";
import { CUES, WORDS } from "./cues";
import * as T from "./timing";
import { SFX } from "./sfx";

export const SKETCH007_FRAMES = T.TOTAL;
type Who = T.Line["who"];

// ---------- helpers ----------
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const ramp = (f: number, a: number, b: number, ease: (x: number) => number = Easing.inOut(Easing.cubic)) => ease(clamp01((f - a) / (b - a)));
const back = Easing.out(Easing.back(1.7));
const outC = Easing.out(Easing.cubic);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const mixExpr = (a: Expr, b: Expr, t: number): Expr => ({
  lid: clamp01(lerp(a.lid, b.lid, t)),
  eyeScale: lerp(a.eyeScale, b.eyeScale, t),
  pupilScale: Math.max(0.2, lerp(a.pupilScale, b.pupilScale, t)),
  look: lerpPt(a.look, b.look, t),
  brows: [lerpPt(a.brows[0], b.brows[0], t), lerpPt(a.brows[1], b.brows[1], t)],
  mouth: t < 0.45 ? a.mouth : b.mouth,
  tilt: lerp(a.tilt, b.tilt, t),
  sweat: t < 0.5 ? a.sweat : b.sweat,
  tremble: t < 0.5 ? a.tremble : b.tremble,
  blush: t < 0.5 ? a.blush : b.blush,
  sparkle: clamp01(lerp(a.sparkle ?? 0, b.sparkle ?? 0, t)),
});
const mixArms = (a: Arms, b: Arms, t: number): Arms => ({
  frontElbow: lerpPt(a.frontElbow, b.frontElbow, t), frontHand: lerpPt(a.frontHand, b.frontHand, t),
  backElbow: lerpPt(a.backElbow, b.backElbow, t), backHand: lerpPt(a.backHand, b.backHand, t),
  backHidden: t < 0.5 ? a.backHidden : b.backHidden, frontHidden: t < 0.5 ? a.frontHidden : b.frontHidden,
});
/** Keyframed pose track: holds, then eases into each key over `d` frames (default 7) with a little overshoot. */
type Key<V> = [at: number, v: V, d?: number];
const track = <V,>(f: number, keys: Key<V>[], mix: (a: V, b: V, t: number) => V, ease: (x: number) => number): V => {
  let cur = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [at, v, d = 7] = keys[i];
    if (f >= at) cur = f >= at + d ? v : mix(cur, v, ease((f - at + 1) / (d + 1)));
  }
  return cur;
};
const exprs = (f: number, keys: Key<Expr>[]) => track(f, keys, mixExpr, back);
const armsT = (f: number, keys: Key<Arms>[]) => track(f, keys, mixArms, back);
const num = (f: number, keys: Key<number>[], ease = back) => track(f, keys, lerp, ease);

const lineAt = (f: number, who?: Who) => T.LINES.find((l) => (!who || l.who === who) && f >= l.at && f < l.at + l.dur);
const talk = (f: number, who: Who): MouthKind | undefined => {
  const l = lineAt(f, who);
  if (!l) return undefined;
  const t = (f - l.at) / 30;
  return (CUES[l.id].find((q) => t >= q.start && t < q.end)?.value as MouthKind) ?? "X";
};
const OPEN: Record<string, number> = { D: 1, C: 0.7, E: 0.6, F: 0.4, B: 0.35 };
/** Smoothed mouth openness: drives the talking head bob. */
const energy = (f: number, who: Who) => {
  let s = 0;
  for (let i = -3; i <= 2; i++) s += OPEN[talk(f + i, who) ?? "X"] ?? 0;
  return s / 6;
};
/** Living face: blink, breath, talk bob, mouth. */
const alive = (f: number, who: Who, e: Expr, o: { still?: boolean; mouth?: MouthKind | null; noBlink?: boolean } = {}): { expr: Expr; mouth?: MouthKind; dy: number } => {
  const en = o.still ? 0 : energy(f, who);
  const b = o.noBlink || e.lid > 0.85 ? 0 : blink(f, 30, who);
  const amp = who === "mum" ? 0.5 : 1;
  return {
    expr: { ...e, lid: Math.max(e.lid, b), tilt: e.tilt + en * 4 * amp + Math.sin(f * 0.055 + who.length) * 0.8, brows: [[e.brows[0][0] + en * 0.14 * amp, e.brows[0][1]], [e.brows[1][0] + en * 0.14 * amp, e.brows[1][1]]] },
    mouth: o.mouth === null ? undefined : o.mouth ?? talk(f, who),
    dy: -en * 13 * amp + Math.sin(f * 0.09 + who.length * 2) * 2.5,
  };
};
const shakeAt = (f: number, at: number, n: number, a: number): Pt => (f >= at && f < at + n ? [(random(`x${f}`) - 0.5) * 2 * a * (1 - (f - at) / n), (random(`y${f}`) - 0.5) * 2 * a * (1 - (f - at) / n)] : [0, 0]);

/** Mum's chai: 0 = low, 1 = at the lips. */
const sipLift = (f: number, s: { from: number; drink: number; down: number; rest: number }) => ramp(f, s.from, s.drink) * (1 - ramp(f, s.down, s.rest));
const CROOK: Arms = { ...ARMS.mugLow };

// ---------- captions ----------
const SPEAKER_OFF: Partial<Record<string, string>> = { mum_01: "MUM" };
const pagesOf = (words: { text: string }[]) => {
  const pages: { words: string[]; first: number }[] = [];
  let cur: string[] = [];
  let first = 0;
  words.forEach((w, i) => {
    if (!cur.length) first = i;
    cur.push(w.text);
    const len = cur.join(" ").length;
    const left = words.length - i - 1;
    if ((cur.length >= 3 && left !== 1) || cur.length === 4 || len > 18 || /[.?!…]$/.test(w.text) || !left) {
      pages.push({ words: cur, first });
      cur = [];
    }
  });
  return pages;
};
const Captions: React.FC<{ f: number; y?: number }> = ({ f, y = 1405 }) => {
  const l = [...T.LINES].reverse().find((q) => f >= q.at && f < q.at + q.dur + 5);
  if (!l) return null;
  const words = WORDS[l.id];
  const t = (f - l.at) / 30;
  let wi = 0;
  words.forEach((w, i) => { if (t >= w.start - 0.03) wi = i; });
  const pages = pagesOf(words);
  const page = pages.find((p) => wi >= p.first && wi < p.first + p.words.length) ?? pages[0];
  const start = l.at + Math.round(words[page.first].start * 30);
  const pop = interpolate(f - start, [0, 5], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  const text = page.words.join(" ");
  const size = 66;
  const width = Math.max(230, text.length * size * 0.5 + 92);
  const off = SPEAKER_OFF[l.id];
  return (
    <g transform={`translate(540 ${y}) scale(${pop})`}>
      <rect x={-width / 2} y={-size * 0.95} width={width} height={size * 1.75} rx={size * 0.87} fill="#F7F3E9" stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.33} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size}>
        {page.words.map((w, i) => (
          <tspan key={i} fill={l.hot.includes(w) ? "#E4572E" : INK} opacity={page.first + i <= wi ? 1 : 0.4}>{(i ? " " : "") + w}</tspan>
        ))}
      </text>
      {off ? (
        <g transform={`translate(${-width / 2 + 30} ${-size * 1.12})`}>
          <rect x={-18} y={-30} width={118} height={52} rx={14} fill="#2F7E78" stroke={INK} strokeWidth={4} />
          <text x={41} y={10} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={36} fill="#FFFFFF">{off}</text>
        </g>
      ) : null}
    </g>
  );
};

const Sound: React.FC = () => (
  <>
    {T.LINES.map((l) => (
      <Sequence key={l.id} from={l.at} durationInFrames={l.dur + 4} layout="none">
        <Audio src={staticFile(`episodes/007/voice/${l.id}.wav`)} volume={l.gain} />
      </Sequence>
    ))}
    {SFX.map((s, i) => (
      <Sequence key={i} from={s.at} durationInFrames={s.frames} layout="none">
        <Audio src={staticFile(`episodes/007/sfx/${s.file}`)} volume={(q) => s.gain * interpolate(q, [s.frames - 4, s.frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </Sequence>
    ))}
  </>
);

// ---------- the call (shots 1-7) ----------
const wordFrame = (id: T.Line["id"], i: number) => (T.LINES.find((l) => l.id === id)?.at ?? 0) + Math.round((WORDS[id][i]?.start ?? 0) * 30);
const endOf = (id: T.Line["id"]) => (T.LINES.find((l) => l.id === id)?.at ?? 0) + T.speechEnd(id);

const Dust: React.FC = () => (
  <g>
    <g fill="#C9C1B2" stroke={INK} strokeWidth={3}><path d="M -60 -118 q 14 -26 34 -8 q 22 -16 30 8 q -30 14 -64 0 Z" /><path d="M 40 -104 q 10 -18 24 -6 q 16 -8 20 8 q -22 8 -44 -2 Z" /></g>
    <g transform="translate(-40 -116) rotate(-14) scale(0.62)"><path d="M -52 0 Q -46 -44 0 -44 Q 46 -44 52 0 Q 30 22 0 18 Q -30 22 -52 0 Z" fill="#F2A7B8" stroke={INK} strokeWidth={7} /><path d="M -40 -4 Q 0 -22 40 -4" stroke={INK} strokeWidth={5} fill="none" /></g>
  </g>
);

const CallScene: React.FC<{ f: number }> = ({ f }) => {
  const isPushed = f >= T.PUSH;
  // --- HR ---
  const hrE = exprs(f, [
    [0, X.hrKind],
    [T.SON1 + 8, { ...X.hrKind, brows: [[0.35, 0.35], [0.5, 0.5]], tilt: -3 }],
    [wordFrame("mum_01", 1), X.hrHuh, 6],
    [T.S2 - 6, { ...X.hrHuh, look: [0.2, 0.4], eyeScale: 1.18 }],
    [T.MUM2 - 4, X.hrHurt],
    [T.MUM2 + 22, { ...X.hrHurt, mouth: "flat", look: [0.2, 0.35] }],
    [T.S3 - 8, X.hrKind],
    [T.SCREAM, { ...X.hrHurt, eyeScale: 1.28, pupilScale: 0.5 }, 2],
    [T.S4 - 6, { ...X.hrHuh, mouth: "flat" }],
    [T.S4 + 10, { ...X.hrKind, mouth: "flat", look: [0.1, 0.35] }],
    [T.S5, { ...X.hrAwe, sparkle: 0 }, 1],
    [T.HR5 - 2, X.hrAwe],
    [T.PUSH + 4, { ...X.hrAwe, look: [0.35, 0.5], mouth: "o" }],
    [T.CRASH, { ...X.hrHurt, eyeScale: 1.28, pupilScale: 0.5 }, 3],
    [T.MUM5 - 2, { ...X.hrAwe, mouth: "smile" }],
    [endOf("mum_05"), X.hrProud],
    [endOf("hr_06") + 4, { ...X.hrProud, mouth: "smile" }],
    [T.BROW + 2, { ...X.hrProud, mouth: "flat", brows: [[0.3, 0.1], [0.3, 0.1]] }],
    [T.ONLY + 4, X.hrHurt],
    [T.AGE, { ...X.hrSweat, mouth: "flat" }],
    [T.FLIP_HR + 2, { ...X.hrSweat, look: [0.3, 1], mouth: "o" }],
    [T.HR7 - 4, X.hrSweat],
    [T.MARRIED + 3, { ...X.hrSweat, eyeScale: 1.32, pupilScale: 0.42, tremble: true }, 4],
    [T.HR8 - 8, { ...X.hrSmall, look: [-0.8, 0.6] }],
    [T.HR8 + 4, X.hrSmall],
    [T.HR10 - 9, { ...X.hrKind, mouth: "forced", brows: [[0.5, 0.1], [0.5, 0.1]], sweat: true }],
    [endOf("hr_10") + 3, { ...X.hrKind, mouth: "wavy", sweat: true, look: [0, 0.4] }],
    [endOf("mum_09") + 1, { ...X.hrHurt, eyeScale: 1.35, pupilScale: 0.4, mouth: "tiny" }, 4],
    [T.BURST, X.hrBurst, 4],
  ]);
  const hrA = armsT(f, [
    [0, ARMS.write], [T.S2 - 4, ARMS.rest], [T.S3 - 6, ARMS.write], [T.EMPTY, ARMS.rest, 2], [T.S5, ARMS.rest, 1],
    [T.HR5 + 6, ARMS.glassesOff, 12], [T.HR5B + 4, { ...ARMS.glassesOff, backElbow: [-60, -290], backHand: [10, -330] }, 10],
    [T.MUM5 + 4, ARMS.rest, 10], [T.AGE + 2, ARMS.pray, 8], [T.HR10 - 8, ARMS.tie, 8], [endOf("hr_10") + 4, ARMS.pray, 8], [T.BURST, ARMS.hired, 5],
  ]);
  const hrLive = alive(f, "hr", hrE, { mouth: f >= T.BURST && f > endOf("hr_09") ? "whoop" : undefined });
  const penWiggle = f < T.SON1 + 30 && f > T.SON1 - 4 ? Math.sin(f * 1.1) * 7 : 0;
  const hrLean = num(f, [[0, 1], [T.S2 - 5, 1.16, 10], [T.S3 - 6, 1, 10], [T.S5, 1, 1], [T.HR5B, 1.1, 14], [T.MUM5, 1, 10], [T.ONLY + 4, 0.94, 8], [T.AGE, 1, 6]], outC);
  const onGlasses = f >= T.HR5 + 14;
  const hrLook: Look = { ...HR, glasses: !onGlasses, tieLoose: num(f, [[0, 0], [T.HR7 + 4, 0.5, 8], [T.HR8, 1, 8], [T.HR10 - 6, 0.25, 8], [T.BURST, 1, 5]]) };
  const burstHop = f >= T.BURST ? Math.abs(Math.sin((f - T.BURST) * 0.42)) * -46 * Math.max(0.35, 1 - (f - T.BURST) / 40) : 0;
  const hr: Actor = {
    look: hrLook, expr: hrLive.expr, mouth: hrLive.mouth, arms: f < T.S5 && penWiggle ? { ...hrA, frontHand: [hrA.frontHand[0] + penWiggle, hrA.frontHand[1]] } : hrA,
    dy: hrLive.dy + (hrLean - 1) * 150 + burstHop, k: hrLean,
    pen: f < T.S2 - 4 || (f >= T.S3 - 4 && f < T.WHISTLE) ? 24 + (f > T.NOON - 4 && f < T.S2 ? 0 : penWiggle * 1.6) : undefined,
    glassesInHand: onGlasses && f < T.MUM5 + 10,
  };

  // --- Rohan in the chair (shots 1-5) ---
  const sonE = exprs(f, [
    [0, X.humble],
    [T.SON1 - 5, { ...X.humble, tilt: 5, brows: [[0.95, 0.3], [0.95, 0.3]] }],
    [endOf("son_01") + 1, X.humble, 8],
    [wordFrame("mum_01", 1) - 1, X.deadSmile, 4],
    [T.NOON + 4, { ...X.deadSmile, look: [1, 0.1], tilt: 2 }, 10],
    [T.S2 + 2, { ...X.deadSmile, look: [0, 0.05] }, 5],
    [T.SON2 - 4, X.teeth],
    [wordFrame("son_02", 1), { ...X.teeth, mouth: "forced", look: [0.1, 0], brows: [[0.7, 0.4], [0.7, 0.4]] }],
    [endOf("son_02") + 6, { ...X.teeth, look: [-0.3, 0.1] }],
    [T.MUM2 + 4, { ...X.teeth, look: [1, -0.1], pupilScale: 0.45, eyeScale: 1.2 }, 4],
    [wordFrame("mum_02", 1), { ...X.deadSmile, look: [0.6, 0.6], sweat: true, tilt: -6 }],
    [T.S3 - 8, { ...X.deadSmile, look: [0.1, 0], sweat: true }],
    [T.SON3 - 8, X.proud],
    [T.WHISTLE - 1, { ...X.proud, eyeScale: 1.2, lid: 0, pupilScale: 0.5, mouth: "flat", brows: [[0.6, 0.5], [0.6, 0.5]] }, 2],
    [T.SCREAM, X.scream, 2],
    [T.S5, { ...X.fossil, lid: 0.3, look: [0.1, 0], mouth: "forced", sweat: true }, 1],
    [T.HR5B + 6, { ...X.hope, sparkle: 0.6 }],
    [wordFrame("hr_05b", 2), { ...X.deadSmile, look: [0.9, 0] }, 5],
    [T.PUSH + 2, { ...X.deadSmile, look: [0.9, 0.1], tilt: -8 }, 4],
    [T.PUSH + 14, { ...X.teeth, look: [0.1, 0], tilt: -4 }],
  ]);
  const sonA = armsT(f, [
    [0, ARMS.heart], [T.S2, ARMS.rest], [T.SON3 - 8, ARMS.tie], [T.SCREAM, ARMS.scream, 3], [T.S5, ARMS.rest, 1],
  ]);
  const sonLive = alive(f, "son", sonE, { mouth: f >= T.SCREAM && f < T.DIVE ? "whoop" : undefined, noBlink: f >= T.SCREAM && f < T.DIVE });
  // the push: one finger, a tiny give, then a long smooth glide out of frame
  const glide = interpolate(f, [T.PUSH + 5, T.PUSH + 9, T.CRASH - 4], [0, -26, -860], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  const gone = f >= T.EMPTY && f < T.S5;
  const sonVisible = !gone && f < T.CRASH;
  const screamJit: Pt = f >= T.SCREAM && f < T.DIVE ? [(random(`s${f}`) - 0.5) * 16, (random(`t${f}`) - 0.5) * 12] : [0, 0];
  const pokeLean = f >= T.PUSH + 3 && f < T.CRASH ? -7 * ramp(f, T.PUSH + 3, T.PUSH + 7, outC) : 0;
  const son: Actor | null = sonVisible ? {
    look: f >= T.S5 ? SON_MESSY : SON, expr: sonLive.expr, mouth: sonLive.mouth, arms: sonA, lean: pokeLean,
    dx: screamJit[0] + (isPushed ? glide : 0), dy: sonLive.dy + screamJit[1] + num(f, [[0, 0], [T.S2, 14, 8], [T.SON3 - 8, -14, 8], [T.SCREAM, -20, 3], [T.S5, 12, 1]], outC),
    k: num(f, [[0, 1], [T.SCREAM, 1.1, 3], [T.S5, 1, 1]]),
  } : null;

  // --- Mum ---
  const inn = ramp(f, T.ENTER, T.ENTER + 26, outC);
  const sip1 = sipLift(f, T.SIP1);
  const sip2 = sipLift(f, T.SIP2);
  const sipHold = f >= T.ENTER + 20 && f < T.MUM2 - 4 ? 1 - ramp(f, T.MUM2 - 12, T.MUM2 - 4) : 0;
  const sipCook = f >= T.S3 + 10 && f < T.EMPTY + 12 ? ramp(f, T.S3 + 10, T.S3 + 20) * (1 - ramp(f, T.EMPTY + 4, T.EMPTY + 12)) : 0;
  const lift = Math.max(sip1, sip2, sipHold, sipCook);
  const sit = ramp(f, T.SIT.from, T.SIT.to, Easing.inOut(Easing.cubic));
  const writing = f >= T.ONLY_END + 4 && f < T.PENSTOP;
  const mumBase = exprs(f, [
    [0, X.mumCalm],
    [T.MUM2 - 6, { ...X.mumCalm, look: [0.95, 0.1], tilt: 2 }, 12], // the slow turn
    [T.MUM2 + 6, X.mumGlare],
    [endOf("mum_02") + 8, X.mumCalm],
    [T.SCREAM, { ...X.mumCalm, look: [0.2, 0.5] }],
    [T.EMPTY + 12, { ...X.mumCam, look: [0.7, 0.6] }],
    [endOf("mum_03") + 4, X.mumCalm],
    [T.S4 + 12, { ...X.mumCalm, look: [1, 0.7] }, 10], // looks at the empty chair
    [T.SIP1.rest - 2, X.mumCam],
    [T.S5, X.mumCalm, 1],
    [T.HR5B + 4, { ...X.mumCam, look: [0.2, -0.6], brows: [[0.2, 0.2], [0.2, 0.3]] }],
    [T.PUSH - 6, { ...X.mumCalm, look: [1, 0.2] }],
    [T.SIT.to - 4, X.mumCam],
    [T.HR6, { ...X.mumCam, look: [0.1, -0.5] }],
    [T.BROW, { ...X.mumCam, look: [0.1, -0.5], brows: [[0, 0.05], [0.65, 0.95]], tilt: -2 }, 5], // one eyebrow
    [T.ONLY - 2, { ...X.mumCam, look: [0.1, -0.5], brows: [[-0.1, 0.05], [0.6, 0.9]] }],
    [T.AGE - 4, { ...X.mumCam, look: [0.1, -0.35], lid: 0.42 }],
    [T.HR7 + 2, { ...X.mumCalm, look: [0.4, 0.85], lid: 0.5 }],
    [T.MARRIED - 6, { ...X.mumCam, look: [0.1, -0.4], brows: [[0.2, 0.1], [0.45, 0.6]] }],
    [T.HR8 + 8, X.mumPity],
    [T.HR10 - 8, { ...X.mumCalm, look: [0.4, 0.85], lid: 0.5 }],
    [T.PENSTOP, { ...X.mumCam, look: [0.3, 0.6] }, 3],
    [T.PENSTOP + 9, { ...X.mumOver, mouth: "flat" }, 8],
    [endOf("mum_09") + 1, X.mumOver, 5],
  ]);
  const mumE = lift > 0.05 ? mixExpr(mumBase, { ...X.mumSip, brows: f > T.BROW && f < T.ONLY ? [[0, 0.05], [0.65, 0.95]] : X.mumSip.brows }, lift) : mumBase;
  const mumLive = alive(f, "mum", mumE, { mouth: lift > 0.4 ? "neutral" : undefined });
  const pushT = ramp(f, T.PUSH - 5, T.PUSH + 5, back) * (1 - ramp(f, T.PUSH + 18, T.PUSH + 28));
  let mumA = mixArms(CROOK, ARMS.mugSip, lift);
  const wr: Arms = { ...ARMS.write, frontHand: [62 + Math.sin(f * 0.9) * 10, -262 + Math.cos(f * 1.3) * 5] };
  if (pushT > 0.01) mumA = mixArms(mumA, { ...ARMS.push, backElbow: [-60, -270], backHand: [-34, -260] }, pushT);
  const penT = ramp(f, T.ONLY_END + 2, T.ONLY_END + 10);
  if (penT > 0) mumA = mixArms(mumA, f < T.PENSTOP ? wr : ARMS.write, penT);
  const mumProps: Prop[] = penT > 0.5 ? [] : pushT > 0.3 ? [{ kind: "mug", hand: "back" }] : [{ kind: "mug", hand: "front", steam: lift < 0.2 }];
  const mum: Actor | null = f >= T.ENTER ? {
    look: { ...MUM, glassesDy: num(f, [[0, 0], [T.PENSTOP + 8, 27, 7]]) }, expr: mumLive.expr, mouth: mumLive.mouth, arms: mumA, props: mumProps,
    dx: (1 - inn) * 330, dy: mumLive.dy + Math.abs(Math.sin(ramp(f, T.ENTER, T.ENTER + 26) * Math.PI * 2)) * -9 + Math.sin(sit * Math.PI) * -34,
    pen: penT > 0.5 ? 24 + (writing ? Math.sin(f * 0.9) * 10 : 0) : undefined,
  } : null;

  // --- chair ---
  const spin = f >= T.EMPTY && f < T.OLD ? 13 * (1 - Math.exp(-(f - T.EMPTY) / 34)) : 0;
  const chairDx = f < T.PUSH ? 0 : f < T.CRASH ? glide : lerp(-700, 110, ramp(f, T.CRASH - 2, T.CRASH + 12, outC));
  // --- Rohan's corner ---
  const cornerE = exprs(f, [
    [0, X.hope],
    [T.HR6 + 2, { ...X.hope, brows: [[1, 0.6], [1, 0.6]], tilt: 4 }],
    [T.ONLY, { ...X.hope, mouth: "smile", sparkle: 0.5, look: [0.9, -0.4] }],
    [T.AGE + 4, { ...X.hrHuh, look: [0.9, -0.2], tilt: 6 }], // confused
    [T.MARRIED + 4, { ...X.teeth, mouth: "o", look: [0.95, -0.3], eyeScale: 1.28, pupilScale: 0.42 }, 4], // horrified
    [T.HR8 + 4, { ...X.teeth, mouth: "grimace", look: [0.2, 0], tilt: -6 }],
    [T.GIRL, { ...X.crushed, look: [0.9, -0.5], mouth: "o", tilt: 9 }, 4], // defeated
  ]);
  const cornerUp = ramp(f, T.CLIMB, T.CLIMB + 14, back) - 0.05 * ramp(f, T.AGE, T.AGE + 8) - 0.05 * ramp(f, T.MARRIED, T.MARRIED + 8) - 0.06 * ramp(f, T.GIRL, T.GIRL + 8);
  const corner = f >= T.CLIMB ? { up: cornerUp, actor: { look: SON_MESSY, expr: { ...cornerE, lid: Math.max(cornerE.lid, blink(f, 30, "son")), tilt: cornerE.tilt + Math.sin(f * 0.07) }, arms: { ...ARMS.rest, frontHidden: true, backHidden: true }, headOverlay: <Dust /> } as Actor } : null;

  // --- the balance of power ---
  const seam = num(f, [
    [0, 872], [T.S5, 872, 1], [T.HR5 - 2, 905, 14], [T.PUSH - 10, 872, 14],
    [T.ONLY_END + 1, 780, 9], [T.HR7_END + 2, 680, 9], [T.HR8 - 2, 560, 9],
  ], Easing.out(Easing.back(1.2)));
  const burst = ramp(f, T.BURST - 2, T.BURST + 4, back);
  const seamNow = f >= T.BURST - 2 ? lerp(560, 1990, burst) : seam;

  const flip = (at: number) => (f < at ? 1 : f < at + 8 ? Math.abs(Math.cos(((f - at) / 8) * Math.PI)) * (f - at < 4 ? 1 : 1) : 1 + 0.16 * Math.exp(-(f - at - 8) / 4) * Math.cos((f - at - 8) * 0.9));
  const hrCand = f >= T.FLIP_HR + 4;
  const mumInt = f >= T.FLIP_MUM + 4;
  const tagMum = f >= T.SIT.to + 4;
  const act = lineAt(f);
  const sh1 = shakeAt(f, T.CRASH, 9, 20);
  const sh2 = shakeAt(f, T.BURST + 3, 8, 16);
  const sh3 = f >= T.SCREAM && f < T.DIVE ? shakeAt(f, T.SCREAM, 40, 9) : ([0, 0] as Pt);
  const lowPush = num(f, [[0, 1.02], [wordFrame("mum_01", 1), 1.14, 5], [T.S2 - 2, 1, 10], [T.SCREAM, 1.14, 3], [T.EMPTY, 1, 1], [T.SIP1.from, 1.07, 24], [T.S5, 1, 1], [T.PENSTOP + 6, 1.1, 16]], outC);
  const duckT = (f - T.CRASH - 2) / 26;
  return (
    <Call
      seam={seamNow} hr={hr} son={son} mum={mum} sit={sit} corner={corner}
      chair={{ dx: chairDx, turn: spin }}
      topTag={f < 60 ? undefined : { text: hrCand ? "CANDIDATE" : "INTERVIEWER", color: hrCand ? "#C8323B" : "#1F2430", flip: flip(T.FLIP_HR) }}
      lowTag={f < 60 ? undefined : { text: mumInt ? "INTERVIEWER" : tagMum ? "MUM" : "ROHAN", color: mumInt ? "#2E8B57" : "#1F2430", flip: f < T.FLIP_MUM ? flip(T.SIT.to) : flip(T.FLIP_MUM) }}
      shake={[sh1[0] + sh2[0] + sh3[0], sh1[1] + sh2[1] + sh3[1]]}
      lowPush={lowPush} pushX={sit > 0.5 ? 540 : f >= T.EMPTY ? 620 : 430} hrPush={1 + 0.05 * ramp(f, T.HR5, T.PUSH, Easing.linear) * (f < T.PUSH ? 1 : 0)}
      hrSpeaking={act?.who === "hr"} lowSpeaking={act?.who === "son" || act?.who === "mum" || (f >= T.SCREAM && f < T.DIVE)}
      deskItems={penT > 0 ? <g opacity={penT}><Notepad x={872} y={-4} s={1.1} rows={(f >= T.ONLY_END + 8 ? 1 : 0) + (f >= T.HR7_END + 8 ? 1 : 0) + (f >= T.HR8_END + 8 ? 1 : 0)} /></g> : null}
      lowOver={duckT > 0 && duckT < 1 ? <Duck x={90 + duckT * 420} y={1250 - Math.sin(duckT * Math.PI) * 330 + duckT * 320} s={1.15} r={duckT * 420} /> : null}
      over={f < 62 ? <Banner y={872} s={interpolate(f, [0, 2, 54, 62], [0.96, 1, 1, 0], { extrapolateRight: "clamp" })} /> : null}
    />
  );
};

// ---------- the dive: the room, duck shorts in the air ----------
const Dive: React.FC<{ f: number }> = ({ f }) => {
  const k = f - T.DIVE;
  const up = interpolate(k, [0, 8, 17, 28], [1330, 1000, 975, 2300], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }); // hang time, then gone
  const x = interpolate(k, [0, 8, 17, 28], [560, 600, 640, 760], { extrapolateRight: "clamp" });
  const rot = interpolate(k, [0, 8, 17, 28], [0, -10, -22, -70], { extrapolateRight: "clamp" });
  const hang = k >= 8 && k < 17;
  const kick = Math.sin(k * 1.5) * 26;
  const sh = shakeAt(f, T.DIVE + 27, 6, 18);
  const z = interpolate(k, [0, 8, 32], [1060, 900, 880], { extrapolateRight: "clamp", easing: outC });
  return (
    <svg viewBox={`${500 - z / 2 + sh[0]} ${980 - z * 0.89 + sh[1]} ${z} ${(z * 16) / 9}`} width={W} height={H} preserveAspectRatio="xMidYMid slice">
      <RoomBack />
      <Character look={MUM} expr={{ ...X.mumSip, lid: k > 20 ? 0.45 : 1, look: [0.9, 0.5] }} x={205} y={1560} scale={1.18} facing={1} arms={ARMS.mugSip} props={[{ kind: "mug", hand: "front" }]} />
      <ChairBack x={520} y={1290} s={0.9} turn={k * 0.55} />
      <g transform={`rotate(${rot} ${x} ${up - 300})`}>
        <Character look={SON_MESSY} expr={X.scream} mouth="whoop" x={x} y={up + 330} scale={1.36} facing={1}
          arms={{ ...ARMS.scream, frontHand: [152, -560 + kick], backHand: [-140, -560 - kick] }} />
      </g>
      <RoomDesk />
      {hang ? <g stroke={INK} strokeWidth={8} strokeLinecap="round"><path d="M 470 1400 l -26 70 M 590 1440 l 0 76 M 700 1410 l 26 66" /></g> : null}
      <g transform={`translate(${lerp(790, 1010, clamp01(k / 26))} ${1200 - Math.sin(clamp01(k / 26) * Math.PI) * 560}) rotate(${k * 22}) scale(0.9)`}>
        <path d="M -52 0 Q -46 -44 0 -44 Q 46 -44 52 0 Q 30 22 0 18 Q -30 22 -52 0 Z" fill="#F2A7B8" stroke={INK} strokeWidth={6} /><path d="M -40 -4 Q 0 -22 40 -4" stroke={INK} strokeWidth={4} fill="none" />
      </g>
      {k >= 27 ? <g fill="#E6DCC8" stroke={INK} strokeWidth={4}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={660 + i * 70 + (k - 27) * (i - 2) * 8} cy={1250 - (k - 27) * (9 + i * 2)} r={24 + (i % 3) * 10} />)}</g> : null}
    </svg>
  );
};

// ---------- 5 years later + match cut ----------
const FiveYears: React.FC<{ f: number }> = ({ f }) => {
  const old = f < T.MATCH;
  const k = f - T.OLD;
  const zoom = old ? interpolate(k, [0, 3, 44], [1.12, 1.0, 1.05], { extrapolateRight: "clamp" }) : 1.05;
  const m = f - T.MATCH;
  const sip = old ? ramp(k, 10, 18) * (1 - ramp(k, 34, 42)) : 0;
  const e: Expr = old ? { ...X.fossil, lid: Math.max(0.62, k > 24 && k < 29 ? 1 : 0) } : exprs(f, [[T.MATCH, X.fossil], [T.MATCH + 5, { ...X.fossil, lid: 0.1, look: [0.9, 0], eyeScale: 1.1 }, 4], [T.MATCH + 12, { ...X.teeth, look: [0.1, 0] }, 4]]);
  const still: Arms = { ...ARMS.rest, frontHidden: true, backHidden: true };
  const card = interpolate(k, [0, 4, 7], [0.5, 1.1, 1], { extrapolateRight: "clamp" });
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <FullCam
        old={old} zoom={zoom}
        son={{ look: old ? { ...SON, hair: "messy", top: "#AEB6B4", tie: "#A0604C" } : SON_MESSY, expr: e, arms: still, headOverlay: old ? <Beard /> : undefined, dy: Math.sin(f * 0.1) * 2 }}
        mum={{ look: old ? { ...MUM, hairColor: "#B9B5AE", hairStreak: "#E9E6DA" } : MUM, expr: old ? mixExpr({ ...X.mumCalm, look: [0.9, 0.4] }, X.mumSip, sip) : { ...X.mumCam, look: [0.7, 0.1] }, arms: mixArms(ARMS.mugLow, ARMS.mugSip, sip), props: [{ kind: "mug", hand: "front", steam: sip < 0.2 }] }}
      >
        {old ? <Spider x={250} y={interpolate(k, [0, 30, 44], [520, 700, 690], { extrapolateRight: "clamp", easing: outC }) + Math.sin(k * 0.3) * 8} len={600} /> : null}
      </FullCam>
      {old ? <Card y={330} text="5 YEARS LATER" s={card} /> : null}
      {!old && m < 3 ? <rect width={W} height={H} fill="#FFFFFF" opacity={0.35 * (1 - m / 3)} /> : null}
    </svg>
  );
};

// ---------- the end: the room, two-shot ----------
const End: React.FC<{ f: number }> = ({ f }) => {
  const lid = 1 - ramp(f, T.LID.from, T.LID.shut, Easing.in(Easing.quad));
  const offer = interpolate(f - T.PING, [0, 5, 9], [0, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * (1 - ramp(f, T.SON4 + 2, T.SON4 + 8));
  const sonE = exprs(f, [
    [0, X.hope], [T.PING + 1, { ...X.hope, look: [0.4, -0.9], mouth: "o" }, 4], [T.PING + 24, { ...X.hope, look: [0.9, 0.2], mouth: "open" }],
    [T.SON4 - 6, X.hope], [T.LID.shut, { ...X.hope, mouth: "smile", brows: [[1, 0.3], [1, 0.3]] }, 3],
    [wordFrame("mum_10", 0) + 4, { ...X.hope, sparkle: 0, mouth: "forced", pupilScale: 0.9 }, 5],
    [T.CALL_END, { ...X.crushed, mouth: "forced", look: [0.6, 0] }, 5], [T.ZOOM, { ...X.crushed, look: [0, 0] }, 4], [T.ZOOM + 12, { ...X.deadSmile, mouth: "wavy", brows: [[0.8, -0.1], [0.8, -0.1]] }, 8],
  ]);
  const sonLive = alive(f, "son", sonE, {});
  const reach = ramp(f, T.LID.from - 8, T.LID.from) * (1 - ramp(f, T.LID.shut + 4, T.LID.shut + 14));
  const mumE = exprs(f, [[0, { ...X.mumCalm, look: [0.9, 0.5] }], [T.PING + 4, { ...X.mumCam, look: [0.7, 0.4], brows: [[0.15, 0.1], [0.15, 0.1]] }], [T.SON4, X.mumCalm], [T.CALL - 4, { ...X.mumCam, look: [0.85, 0.1] }]]);
  const mumLive = alive(f, "mum", mumE);
  const mumA = mixArms({ frontElbow: [80, -260], frontHand: [112, -262], backElbow: [-40, -270], backHand: [70, -318] }, { frontElbow: [130, -310], frontHand: [218, lerp(-420, -262, 1 - lid)], backElbow: [-40, -270], backHand: [70, -318] }, reach);
  const SX = 278, SY = 1575, SS = 1.3;
  const headS: Pt = [SX + 13, SY - 489 * SS];
  const snap = ramp(f, T.ZOOM, T.ZOOM + 3, outC);
  const creep = ramp(f, T.ZOOM + 3, T.TOTAL, Easing.linear);
  const w = lerp(lerp(760, 735, ramp(f, T.S8, T.ZOOM, Easing.linear)), 430 - creep * 20, snap);
  const cx = lerp(505, headS[0] + 6, snap);
  const top = lerp(400, headS[1] - (430 * 16) / 9 * 0.46, snap);
  const sh = shakeAt(f, T.LID.shut, 4, 5);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <svg viewBox={`${cx - w / 2 + sh[0]} ${top + sh[1]} ${w} ${(w * 16) / 9}`} width={W} height={H} preserveAspectRatio="xMidYMid slice">
        <RoomBack />
        <Character look={SON_MESSY} expr={sonLive.expr} mouth={sonLive.mouth} x={SX} y={SY + sonLive.dy * 0.6 + 16 * ramp(f, T.CALL_END, T.CALL_END + 10)} scale={SS} facing={1} arms={ARMS.pray} headOverlay={<Dust />} lean={num(f, [[0, 1], [T.SON4 - 4, 4, 8], [T.CALL_END, -2, 10]])} />
        <ChairBack x={648} y={1290} s={1.0} />
        <Character look={MUM} expr={mumLive.expr} mouth={mumLive.mouth} x={660} y={1640 + mumLive.dy * 0.6} scale={1.3} facing={1} arms={mumA} props={[{ kind: "mug", hand: "back", steam: true }]} />
        <RoomDesk lid={lid} ox={150} />
      </svg>
      {offer > 0.01 ? <Offer x={540} y={350} s={1.05 * offer} /> : null}
    </svg>
  );
};

export const Sketch007: React.FC<{ noCaptions?: boolean; coverTitle?: boolean }> = ({ noCaptions, coverTitle }) => {
  const f = useCurrentFrame();
  let shot: React.ReactNode;
  if (f >= T.S8) shot = <End f={f} />;
  else if (f >= T.OLD && f < T.S5) shot = <FiveYears f={f} />;
  else if (f >= T.DIVE && f < T.EMPTY) shot = <Dive f={f} />;
  else if (f >= T.WHISTLE && f < T.SCREAM) {
    const z = interpolate(f, [T.WHISTLE, T.SCREAM], [1.1, 1.28]);
    shot = <g transform={`translate(540 1000) scale(${z}) translate(-540 -1000)`}><CookerInsert f={f - T.WHISTLE} /></g>;
  } else shot = <CallScene f={f} />;
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <Sound />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {shot}
        {noCaptions ? null : <Captions f={f} />}
        {coverTitle ? (
          <g transform="translate(540 1580) rotate(-2)">
            <rect x={-450} y={-104} width={900} height={216} rx={34} fill="#FFC857" stroke={INK} strokeWidth={8} />
            <text textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={84} fill={INK}><tspan x={0} y={-14}>MUM JOINED MY</tspan><tspan x={0} y={74} fill="#C8323B">JOB INTERVIEW</tspan></text>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
