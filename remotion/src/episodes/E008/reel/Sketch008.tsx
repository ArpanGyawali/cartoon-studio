// Sketch #008 "My Single Friend" (script v1): the animated reel. 1080x1920, 30 fps. Timings: ./timing.ts (derived from
// the voice takes). Everything is a pure function of the frame: keyed expressions with overshoot, talk bob from the
// Rhubarb cues, blinks, punch-in zooms on the punch words.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { fonts } from "../../../theme";
import { blink } from "../../../lib/springs";
import { Atmosphere, blinkV2, creep, Depth, kick, layerXf, Lit, LookDefs, Paper, smoother, whipAt, type LookVersion, type SceneLight } from "../../../lib/look";
import { Character, Emoji, INK, toScene, type Arms, type Expr, type MouthKind, type Pt } from "../../../sketch/kit";
import { AB, AP, ArmchairFront, BelieveStamp, Bulb, BUNTY, CallScreen, ContactList, EarPhone, FairyFore, H, Milk, PINKY, PinkyRoom, Rooftop, Teddy, TulsiPot, type Undies, Title, W, WindLines, XB, XP } from "../scene";
import { CUES, WORDS, type LineId } from "./cues";
import * as T from "./timing";
import { SFX } from "./sfx";

export const SKETCH008_FRAMES = T.TOTAL;
type Who = T.Who;

// ---------- helpers ----------
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const ramp = (f: number, a: number, b: number, ease: (x: number) => number = Easing.inOut(Easing.cubic)) => ease(clamp01((f - a) / Math.max(1, b - a)));
const back = Easing.out(Easing.back(1.7));
const outC = Easing.out(Easing.cubic);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const mixExpr = (a: Expr, b: Expr, t: number): Expr => ({
  lid: clamp01(lerp(a.lid, b.lid, t)), eyeScale: lerp(a.eyeScale, b.eyeScale, t), pupilScale: Math.max(0.2, lerp(a.pupilScale, b.pupilScale, t)),
  look: lerpPt(a.look, b.look, t), brows: [lerpPt(a.brows[0], b.brows[0], t), lerpPt(a.brows[1], b.brows[1], t)],
  mouth: t < 0.45 ? a.mouth : b.mouth, tilt: lerp(a.tilt, b.tilt, t), sweat: t < 0.5 ? a.sweat : b.sweat, tremble: t < 0.5 ? a.tremble : b.tremble,
  blush: t < 0.5 ? a.blush : b.blush, sparkle: clamp01(lerp(a.sparkle ?? 0, b.sparkle ?? 0, t)),
});
const mixArms = (a: Arms, b: Arms, t: number): Arms => ({
  frontElbow: lerpPt(a.frontElbow, b.frontElbow, t), frontHand: lerpPt(a.frontHand, b.frontHand, t),
  backElbow: lerpPt(a.backElbow, b.backElbow, t), backHand: lerpPt(a.backHand, b.backHand, t),
  backHidden: t < 0.5 ? a.backHidden : b.backHidden, frontHidden: t < 0.5 ? a.frontHidden : b.frontHidden,
});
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
/** 0..1..0 bump at `at` over `n` frames. */
const pulse = (f: number, at: number, n = 8) => (f >= at && f < at + n ? Math.sin(((f - at) / n) * Math.PI) : 0);

const lineAt = (f: number, who?: Who) => T.LINES.find((l) => (!who || l.who === who) && f >= l.at && f < l.at + l.dur);
const HYPER = new Set<LineId>(["bunty_01", "bunty_03", "bunty_04", "bunty_05"]);
const BIG: Record<string, MouthKind> = { C: "beam", D: "cheer" };
const talk = (f: number, who: Who): MouthKind | undefined => {
  const l = lineAt(f, who);
  if (!l) return undefined;
  const v = (CUES[l.id].find((q) => (f - l.at) / 30 >= q.start && (f - l.at) / 30 < q.end)?.value ?? "X") as MouthKind;
  return HYPER.has(l.id) ? BIG[v] ?? v : v;
};
const OPEN: Record<string, number> = { D: 1, C: 0.7, E: 0.6, F: 0.4, B: 0.35, cheer: 1, beam: 0.8 };
const energy = (f: number, who: Who) => {
  let s = 0;
  for (let i = -3; i <= 2; i++) s += OPEN[talk(f + i, who) ?? "X"] ?? 0;
  return s / 6;
};
const alive = (f: number, who: Who, e: Expr, o: { mouth?: MouthKind | null; noBlink?: boolean; amp?: number; v2?: boolean; swaps?: number[] } = {}) => {
  const en = energy(f, who);
  const amp = o.amp ?? (who === "bunty" ? 1.3 : 0.7);
  const b = o.noBlink || e.lid > 0.85 ? 0 : o.v2 ? blinkV2(f, who, o.swaps) : blink(f, 30, who);
  return {
    expr: { ...e, lid: Math.max(e.lid, b), tilt: e.tilt + en * 5 * amp + Math.sin(f * 0.06 + who.length) * 1.2, brows: [[e.brows[0][0] + en * 0.18 * amp, e.brows[0][1]], [e.brows[1][0] + en * 0.18 * amp, e.brows[1][1]]] as [Pt, Pt] },
    mouth: o.mouth === null ? undefined : o.mouth ?? talk(f, who),
    dy: -en * 14 * amp + Math.sin(f * 0.09 + who.length * 2) * 3,
  };
};
const zoomAround = (z: number, cx: number, cy: number, el: React.ReactNode, roll = 0, dx = 0) => <g transform={`translate(${cx + dx} ${cy}) rotate(${roll}) scale(${z}) translate(${-cx} ${-cy})`}>{el}</g>;
// look v2 lights (night rooftop: cool moon key from the upper right; her room: warm lamp key from the left)
const MOON: SceneLight = { key: "#CFE0FF", shade: "#3A2D78", keyAmt: 0.14, shadeAmt: 0.3, cast: { dx: -95, dy: 22, blur: 6, opacity: 0.5 } };
const LAMP: SceneLight = { key: "#FFD49A", shade: "#5B3A8A", keyAmt: 0.16, shadeAmt: 0.26, cast: { dx: 70, dy: 14, blur: 8, opacity: 0.42 } };
const LK = "lk8";
const endOf = (id: LineId) => (T.LINES.find((l) => l.id === id)?.at ?? 0) + T.speechEnd(id);

// ---------- captions ----------
const pagesOf = (words: { text: string }[]) => {
  const pages: { words: string[]; first: number }[] = [];
  let cur: string[] = [];
  let first = 0;
  words.forEach((w, i) => {
    if (!cur.length) first = i;
    cur.push(w.text);
    const left = words.length - i - 1;
    if ((cur.length >= 3 && left !== 1) || cur.length === 4 || cur.join(" ").length > 18 || /[.?!…]$/.test(w.text) || !left) {
      pages.push({ words: cur, first });
      cur = [];
    }
  });
  return pages;
};
const Captions: React.FC<{ f: number; y?: number }> = ({ f, y = 1440 }) => {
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
  const size = 70;
  const text = page.words.join(" ");
  const width = Math.max(240, text.length * size * 0.5 + 96);
  const pink = l.who === "pinky";
  return (
    <g transform={`translate(540 ${y}) scale(${pop})`}>
      <rect x={-width / 2} y={-size * 0.95} width={width} height={size * 1.75} rx={size * 0.87} fill={pink ? "#FFF0F5" : "#F7F3E9"} stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.33} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size}>
        {page.words.map((w, i) => (
          <tspan key={i} fill={l.hot.includes(w) ? (pink ? "#C2457A" : "#E4572E") : INK} opacity={page.first + i <= wi ? 1 : 0.4}>{(i ? " " : "") + w}</tspan>
        ))}
      </text>
    </g>
  );
};

// v1.6 music bed: "Managing Mischief" (Bryan Teoh, FreePD, CC0; first 30 s), ~12 dB down, dipping ~5 dB under every line.
// It cuts DEAD on the hang-up (the dead air is a silence gag) and resumes where it stopped for the loop line.
const MUSIC_GAIN = 0.25;
const talkAmt = (f: number) => {
  let v = 0;
  for (const l of T.LINES) {
    const a = l.at - 4, b = l.at + T.speechEnd(l.id) + 4;
    v = Math.max(v, Math.max(0, Math.min(1, (f - (a - 6)) / 6, (b + 6 - f) / 6)));
  }
  return v;
};
const musicVol = (f: number) => MUSIC_GAIN * (1 - 0.45 * talkAmt(f));
const Sound: React.FC<{ whip?: boolean }> = ({ whip }) => (
  <>
    <Sequence from={0} durationInFrames={T.ENDED} layout="none">
      <Audio src={staticFile("episodes/008/music/managing_mischief_30s.wav")} volume={(q) => musicVol(q)} />
    </Sequence>
    <Sequence from={T.B5} durationInFrames={T.TOTAL - T.B5} layout="none">
      <Audio src={staticFile("episodes/008/music/managing_mischief_30s.wav")} trimBefore={T.ENDED} volume={(q) => musicVol(q + T.B5) * Math.min(1, q / 3)} />
    </Sequence>
    {whip ? (
      <Sequence from={T.DEAD - 5} durationInFrames={12} layout="none">
        <Audio src={staticFile("episodes/008/sfx/whoosh.wav")} volume={0.42} />
      </Sequence>
    ) : null}
    {T.LINES.map((l) => (
      <Sequence key={l.id} from={l.at} durationInFrames={l.dur + 4} layout="none">
        <Audio src={staticFile(`episodes/008/voice/${l.id}.wav`)} volume={l.gain} />
      </Sequence>
    ))}
    {SFX.map((s, i) => (
      <Sequence key={i} from={s.at} durationInFrames={s.frames} layout="none">
        <Audio src={staticFile(`episodes/008/sfx/${s.file}`)} volume={(q) => s.gain * interpolate(q, [s.frames - 4, s.frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </Sequence>
    ))}
  </>
);

// ---------- Bunty (rooftop) ----------
const BX = 470, BY = 1800, BS = 2.05;
const bHead: Pt = [BX + 10 * BS, BY - 488 * BS];
const Bunty: React.FC<{ f: number; undies: Undies; v2: boolean; v21: boolean }> = ({ f, undies, v2, v21 }) => {
  const wig = (at: number) => pulse(f, at, 7) * 0.5;
  const w05 = T.wordAt("bunty_05", 1);
  const kB: Key<Expr>[] = [
    [0, XB.flirt],
    [T.FREEZE, XB.freeze, 2], [T.MELT, XB.smug, 6],
    [T.wordAt("bunty_02", 4), { ...XB.smug, lid: 0.25, look: [0.9, -0.1], sparkle: 1, tilt: -12 }, 4],
    [T.B3, XB.smug, 1], [T.BULB, XB.idea, 3], [T.SPIN.to, XB.point, 5],
    [T.wordAt("bunty_03", 3), { ...XB.point, mouth: "grin", look: [0.3, 0.1] }],
    [T.B4, { ...XB.point, mouth: "smirk" }, 1], [T.wordAt("bunty_04", 1) - 3, { ...XB.pumped, sparkle: 1 }, 4],
    [T.DEAD, XB.dead, 1], [T.B5, XB.flirtUp, 1], [w05 + 4, XB.flirt, 6],
  ];
  const e0 = exprs(f, kB);
  const wiggle = wig(T.WIGGLE) + wig(T.wordAt("bunty_02", 4)) + wig(T.wordAt("bunty_02", 4) + 8) + wig(T.B5 + 1) + wig(T.B5 + 9) + wig(w05 + 10);
  const e: Expr = { ...e0, brows: [[e0.brows[0][0] + wiggle, e0.brows[0][1] + wiggle], [e0.brows[1][0] + wiggle, e0.brows[1][1] + wiggle]] };
  const dead = f >= T.DEAD && f < T.CONTACTS;
  const live = alive(f, "bunty", e, { noBlink: dead && !(f > T.DEAD + 22 && f < T.DEAD + 30), mouth: f >= T.FREEZE && f < T.MELT ? "grin" : undefined, v2, swaps: kB.slice(1).map((k) => k[0]) });
  if (dead && f > T.DEAD + 22 && f < T.DEAD + 30) live.expr.lid = 1;
  const arms = armsT(f, [
    [0, AB.phone], [T.PAD - 3, AB.pad, 6], [T.B3, AB.phone, 1], [T.SPIN.to, AB.point, 5], [endOf("bunty_03") + 2, AB.phone, 8],
    [T.B4, AB.pumpLow, 1], [T.wordAt("bunty_04", 1) - 2, AB.pump, 4], [T.DEAD, AB.phone, 1],
  ]);
  const c = { x: BX, y: BY, scale: BS, facing: 1 as const };
  // camera: punch-ins on the punch words, slow push on the dead air
  const snapAt = T.wordAt("bunty_04", 3) - 4; // v2: the ONE snap zoom of the reel ("RAISE your STANDARD")
  const z = !v2 ? num(f, [
    [0, 1.0], [T.wordAt("bunty_02", 4) - 1, 1.14, 4], [T.B3, 1.0, 1], [T.wordAt("bunty_03", 1), 1.08, 4],
    [T.B4, 1.0, 1], [T.wordAt("bunty_04", 3) - 1, 1.15, 4], [T.DEAD, 1.0, 1], [T.CRICKET, 1.1, 30], [T.B5, 1.05, 1],
  ], outC)
    : num(f, [
      [0, 1.0], [T.wordAt("bunty_02", 4) - 12, 1.12, 16], [T.B3, 1.0, 1], [T.wordAt("bunty_03", 1) - 10, 1.07, 14],
      [T.B4, 1.0, 1], [snapAt, 1.15, 4], [T.DEAD, 1.0, 1], [T.CRICKET, 1.09, 40], [T.B5, 1.03, 1],
    ], (x) => (f >= snapAt && f < snapAt + 4 ? outC(x) : smoother(x))) * creep(f, T.shotAt(f).from);
  const roll = v2 ? num(f, [[0, 0], [T.DEAD + 6, -3.5, 36], [T.CONTACTS, 0, 1]], smoother) : 0;
  const kx = v2 ? kick(f, snapAt + 3, 9) : 0;
  // v2.1: slow lateral truck (alternating direction per shot) + multiplane parallax + dead-air darkening
  const cxB = bHead[0], cyB = bHead[1] + 120;
  const shotB = T.shotAt(f);
  const truck = v21 ? (T.SHOTS.indexOf(shotB) % 2 ? 1 : -1) * (f - shotB.from) * 0.5 : 0;
  const dxB = kx + truck;
  const parB = v21 ? { far: layerXf(z, dxB, roll, 0.25, cxB, cyB), mid: layerXf(z, dxB, roll, 0.7, cxB, cyB) } : undefined;
  const moodB = v21 && dead ? ramp(f, T.DEAD, T.DEAD + 20) : 0;
  const spinK = f >= T.SPIN.from && f < T.SPIN.to ? Math.cos(((f - T.SPIN.from) / (T.SPIN.to - T.SPIN.from)) * Math.PI * 2) : 1;
  const believe = f >= T.BELIEVE.from && f < T.BELIEVE.to ? Math.min(ramp(f, T.BELIEVE.from, T.BELIEVE.from + 3, Easing.linear), 1 - ramp(f, T.BELIEVE.to - 4, T.BELIEVE.to, Easing.linear)) : 0;
  const bulbS = f >= T.BULB && f < T.SPIN.to + 18 ? ramp(f, T.BULB, T.BULB + 6, back) * (1 - ramp(f, T.SPIN.to + 10, T.SPIN.to + 18)) : 0;
  const hop = f >= T.B5 && f < T.B5 + 10 ? -Math.sin(((f - T.B5) / 10) * Math.PI) * 40 : 0;
  const pumpHop = pulse(f, T.wordAt("bunty_04", 1) - 2, 10) * -36;
  const freezeShake = f >= T.FREEZE && f < T.FREEZE + 4 ? (f % 2 ? 6 : -6) : 0;
  return zoomAround(z, bHead[0], bHead[1] + 120, (
    <g>
      <Rooftop t={f} wind={dead ? 1 : 0.45} believe={believe} undies={undies} depth={v2 ? LK : undefined} par={parB} />
      {v21 ? <Paper id={LK} /> : null}
      {(f >= T.B2 && f < T.P2) || dead ? <WindLines t={f} y={dead ? 560 : 520} /> : null}
      <Lit id="litB" on={v2 && believe < 0.5} light={MOON} from={[BX + 330, BY - 1150]} to={[BX - 330, BY - 350]} castClip={[-200, 1482, 1500, 700]}
        blobs={[{ cx: bHead[0], cy: bHead[1] + live.dy + hop + pumpHop, rx: 250, ry: 230 }, { cx: BX, cy: BY - 560 + live.dy + hop + pumpHop, rx: 240, ry: 330 }, { cx: BX, cy: BY - 170 + live.dy + hop + pumpHop, rx: 120, ry: 200 }]}>
      <g transform={`translate(${BX} 0) scale(${spinK} 1) translate(${-BX} 0)`}>
        <Character look={BUNTY} expr={live.expr} mouth={live.mouth} x={BX + freezeShake} y={BY + live.dy + hop + pumpHop} scale={BS} facing={1} arms={arms} headOverlay={<EarPhone />} lean={f >= T.MELT && f < T.B3 ? -5 : 0} />
      </g>
      </Lit>
      <Atmosphere id="atB" on={v2 && believe < 0.5} pools={[{ x: 880, y: 330, r: 760, color: "#9FB8FF", amt: 0.16 }]} vignette={{ color: "#2A2060", amt: 0.45 }} />
      {v21 ? <Depth id={LK} on layer="near" xf={layerXf(z, dxB, roll, 1.5, cxB, cyB)}><TulsiPot t={f} /></Depth> : null}
      {moodB > 0 ? <rect x={-200} y={-200} width={1500} height={2400} fill="#4A4290" opacity={0.3 * moodB} style={{ mixBlendMode: "multiply" }} /> : null}
      {bulbS > 0.01 ? <Bulb x={bHead[0] + 290} y={bHead[1] - 250} s={1.0 * bulbS} /> : null}
      {believe > 0.01 ? <BelieveStamp o={believe} t={f} /> : null}
      {f >= T.SPIN.to && f < endOf("bunty_03") ? (
        <g transform={`translate(${toScene(c, arms.frontHand)[0] + 40} ${toScene(c, arms.frontHand)[1] + live.dy - 6})`}><path d="M 0 0 L 70 -6" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 0 0 L 70 -6" stroke={BUNTY.skin} strokeWidth={22} strokeLinecap="round" /></g>
      ) : null}
    </g>
  ), roll, dxB);
};

// ---------- Pinky (room) ----------
const PX = 590, PY = 1840, PS = 2.0;
const pc = { x: PX, y: PY, scale: PS, facing: -1 as const };
const Pinky: React.FC<{ f: number; v2: boolean; v21: boolean }> = ({ f, v2, v21 }) => {
  const sipping = (f >= T.P2 && f < T.wordAt("pinky_02", 0) - 6);
  // arc: innocent (shot 2) -> thrown (shot 4) -> tired -> unimpressed look at teddy -> annoyed (shot 6) -> done (hang-up)
  const kP: Key<Expr>[] = [
    [0, XP.sorry],
    [T.P2, XP.sip, 1], [T.STRAW_STOP, XP.huh, 3], [T.wordAt("pinky_02", 0) - 6, XP.tired, 8],
    [T.P3, { ...XP.tired, lid: 0.4, sparkle: 0 }, 1], [T.LOOK_TEDDY, XP.unimpressed, 5], [T.LOOK_BACK, XP.annoyed, 6],
    [T.P4, XP.done, 1],
  ];
  const e = exprs(f, kP);
  const slowBlink = T.BLINKS.some((b) => f >= b && f < b + 6);
  const live = alive(f, "pinky", slowBlink ? { ...e, lid: 1 } : e, { noBlink: f >= T.P2 && f < T.wordAt("pinky_02", 0) || f >= T.P4, mouth: sipping ? "tiny" : undefined, v2, swaps: kP.slice(1).map((k) => k[0]) });
  const arms = armsT(f, [
    [0, AP.hold], [T.P2, AP.sip, 1], [T.wordAt("pinky_02", 0) - 6, AP.hold, 6],
    [T.P3, AP.hold, 1], [T.LOOK_BACK + 4, AP.down, 8], [T.P4, AP.hold, 1], [T.LOWER.from, AP.hang, 8],
  ]);
  const hand = toScene({ ...pc, y: PY + live.dy }, arms.frontHand);
  const mouth = toScene({ ...pc, y: PY + live.dy }, [59, -432]);
  const milkOn = f < T.LOOK_BACK + 14;
  const milkY = f >= T.LOOK_BACK + 4 && f < T.P4 ? ramp(f, T.LOOK_BACK + 4, T.LOOK_BACK + 12) * 500 : 0;
  const ms = 1.25;
  const tip: Pt = sipping ? [(mouth[0] - hand[0]) / ms, (mouth[1] - hand[1] + 40) / ms] : [30, -150];
  // teddy: slides his eyes to her (shot 4), then looks straight back at her when she looks at him (shot 6)
  const teddyLook = f < T.TEDDY1 ? 0 : f < T.P3 ? -ramp(f, T.TEDDY1, T.TEDDY1 + 6, outC) : f < T.TEDDY2 ? 0 : -ramp(f, T.TEDDY2, T.TEDDY2 + 3, outC);
  const teddyBlink = f >= T.TEDDY2 + 18 && f < T.TEDDY2 + 22;
  const z = !v2 ? num(f, [[0, 1.0], [T.P2, 1.0, 1], [T.STRAW_STOP, 1.08, 4], [T.P3, 1.0, 1], [T.TEDDY2, 1.04, 3], [T.wordAt("pinky_03", 2), 1.1, 6], [T.P4, 1.06, 1]], outC)
    : num(f, [[0, 1.0], [T.P2, 1.0, 1], [T.STRAW_STOP - 8, 1.07, 14], [T.P3, 1.0, 1], [T.TEDDY2 - 6, 1.04, 12], [T.wordAt("pinky_03", 2) - 14, 1.1, 20], [T.P4, 1.05, 1]], smoother) * creep(f, T.shotAt(f).from);
  const phoneOnEar = f < T.LOWER.from + 4;
  // v2.1: truck + parallax (wall 0.6, lamp 0.8); the room cools with every rejection (story-driven light)
  const cxP = PX - 20, cyP = 820;
  const shotP = T.shotAt(f);
  const truckP = v21 ? (T.SHOTS.indexOf(shotP) % 2 ? 1 : -1) * (f - shotP.from) * 0.5 : 0;
  const parP = v21 ? { wall: layerXf(z, truckP, 0, 0.6, cxP, cyP), lamp: layerXf(z, truckP, 0, 0.8, cxP, cyP) } : undefined;
  const mood = !v21 ? 0 : f < T.P2 ? 0 : f < T.P3 ? 0.35 : f < T.P4 ? 0.65 : 1;
  const lamp: SceneLight = { ...LAMP, keyAmt: LAMP.keyAmt * (1 - 0.5 * mood) };
  const props = phoneOnEar ? [] : [{ kind: "phoneBack" as const, hand: "back" as const, angle: -10 }];
  return zoomAround(z, PX - 20, 820, (
    <g>
      <PinkyRoom t={f} depth={v2 ? LK : undefined} par={parP} />
      {v21 ? <Paper id={LK} amt={0.8} /> : null}
      <Lit id="litP" on={v2} light={lamp} from={[PX - 420, PY - 950]} to={[PX + 380, PY - 450]} castClip={[-200, 240, 1500, 1900]}
        blobs={[{ cx: PX - 10, cy: PY - 930 + live.dy, rx: 250, ry: 230 }, { cx: PX, cy: PY - 520 + live.dy, rx: 230, ry: 300 }]}>
      <Character look={PINKY} expr={live.expr} mouth={live.mouth} x={PX} y={PY + live.dy} scale={PS} facing={-1} arms={arms} props={props} headOverlay={phoneOnEar ? <EarPhone color="#F27BA6" /> : undefined} />
      </Lit>
      {milkOn ? <Milk at={[hand[0], hand[1] - 30 + milkY]} tip={tip} level={0.75} s={ms} /> : null}
      <ArmchairFront />
      <Teddy x={952} y={1112} s={1.02} look={teddyLook} blink={teddyBlink} />
      <Atmosphere id="atP" on={v2} pools={[{ x: 120, y: 1000, r: 620, color: "#FFC98A", amt: 0.16 * (1 - 0.6 * mood) }, { x: 900, y: 480, r: 520, color: "#A9B8FF", amt: 0.12 }]} vignette={{ color: "#5A3A6A", amt: 0.35 }} />
      {mood > 0 ? <rect x={-200} y={-200} width={1500} height={2400} fill="#9AA8E8" opacity={0.16 * mood} style={{ mixBlendMode: "multiply" }} /> : null}
      {v21 ? <Depth id={LK} on layer="near" xf={layerXf(z, truckP, 0, 1.5, cxP, cyP)}><FairyFore t={f} /></Depth> : null}
      {f >= T.TEDDY2 && f < T.TEDDY2 + 6 ? <g stroke={INK} strokeWidth={5} strokeLinecap="round"><path d="M 870 960 l -20 -26 M 950 940 l 0 -32 M 1030 960 l 20 -26" /></g> : null}
    </g>
  ), 0, truckP);
};

// ---------- inserts ----------
const CallInsert: React.FC<{ f: number; v2: boolean }> = ({ f, v2 }) => {
  const finger = ramp(f, T.INSERT + 2, T.PRESS, Easing.inOut(Easing.quad));
  const pressed = f >= T.PRESS ? 1 - ramp(f, T.PRESS + 2, T.PRESS + 6) : 0;
  const z = v2 ? creep(f, T.INSERT, 0.0015) : interpolate(f - T.INSERT, [0, 6], [1.08, 1], { extrapolateRight: "clamp", easing: outC });
  return zoomAround(z, 540, 1000, (
    <g>
      <PinkyRoom t={f} depth={v2 ? LK : undefined} />
      <rect x={-100} y={-100} width={1300} height={2200} fill="#000000" opacity={0.35} />
      <CallScreen pressed={pressed} ended={f >= T.ENDED} finger={f >= T.ENDED + 4 ? 1 - ramp(f, T.ENDED + 4, T.ENDED + 12) : finger} />
    </g>
  ));
};
const ContactsInsert: React.FC<{ f: number; undies: Undies; v2: boolean }> = ({ f, undies, v2 }) => {
  const scroll = ramp(f, T.CONTACTS + 2, T.CONTACTS + 16, Easing.inOut(Easing.cubic));
  const thumb = ramp(f, T.CONTACTS + 14, T.TAP, Easing.inOut(Easing.quad));
  const tap = f >= T.TAP ? 1 : 0;
  const z = v2 ? creep(f, T.CONTACTS, 0.0015) : 1;
  return zoomAround(z, 540, 1000, (
    <g>
      <Rooftop t={f} wind={0.6} undies={undies} depth={v2 ? LK : undefined} />
      <rect x={-100} y={-100} width={1300} height={2200} fill="#000000" opacity={0.35} />
      <ContactList scroll={scroll} tap={tap} thumb={f >= T.TAP + 3 ? 1 - ramp(f, T.TAP + 3, T.TAP + 10) : thumb} />
    </g>
  ));
};

/** look "v2" (2026-11-27 test): camera glides + creep, scene light, cast shadows, depth blur, grade, v2 blinks. */
export const Sketch008: React.FC<{ noCaptions?: boolean; coverTitle?: boolean; undies?: Undies; look?: LookVersion }> = ({ noCaptions, coverTitle, undies = "torn", look = "v2.1" }) => {
  const v2 = look !== "v1";
  const v21 = look === "v2.1";
  const f = useCurrentFrame();
  const wh = v21 ? whipAt(f, T.DEAD) : { active: false, p: 0, blur: 0 }; // v2.1: whip pan from her hang-up to his rooftop
  const shot = T.shotAt(f);
  const el = shot.kind === "bunty" ? <Bunty f={f} undies={undies} v2={v2} v21={v21} /> : shot.kind === "pinky" ? <Pinky f={f} v2={v2} v21={v21} /> : shot.kind === "callScreen" ? <CallInsert f={f} v2={v2} /> : <ContactsInsert f={f} undies={undies} v2={v2} />;
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <Sound whip={v21} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {v2 ? <LookDefs id={LK} /> : null}
        {wh.blur > 0.5 ? <defs><filter id={`${LK}-whip`} x="-10%" y="0" width="120%" height="100%"><feGaussianBlur stdDeviation={`${wh.blur} 0`} /></filter></defs> : null}
        {v2 ? <g filter={`url(#${LK}-grade)`}><g filter={wh.blur > 0.5 ? `url(#${LK}-whip)` : undefined}>{wh.active ? (
          <>
            <g transform={`translate(${-wh.p} 0)`}><CallInsert f={Math.min(f, T.DEAD - 1)} v2={v2} /></g>
            <g transform={`translate(${W - wh.p} 0)`}><Bunty f={Math.max(f, T.DEAD)} undies={undies} v2={v2} v21={v21} /></g>
          </>
        ) : el}</g></g> : el}
        {coverTitle ? null : <Title />}
        {noCaptions ? null : <Captions f={f} />}
        {coverTitle ? (
          <g transform="translate(540 1580) rotate(-2)">
            <rect x={-450} y={-104} width={900} height={216} rx={34} fill="#FFC857" stroke={INK} strokeWidth={8} />
            <text textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={88} fill={INK}><tspan x={0} y={-14}>My single friend</tspan><tspan x={-60} y={78} fill="#C8323B">every night</tspan></text>
            <Emoji kind="skull" x={258} y={50} s={2.1} />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
