// #005 reel: shared motion helpers, lip sync, captions, sound, and the animated props (live crows, the landing net).
import React from "react";
import { Audio, Easing, interpolate, Sequence, staticFile } from "remotion";
import { fonts } from "../../../theme";
import { blink } from "../../../lib/springs";
import { Crow, type CrowPose, type CrowProps } from "../../../rigs/guests/Crow";
import { INK, type Arms, type Expr, type MouthKind, type Pt } from "../../../sketch/kit";
import { CUES, FILES, WORDS } from "./cues";
import { HOLD_FRAMES, K, LINES, type Line, type Who } from "./timing";
import { existsSfx, SFX } from "./sfx";

// ---------- motion ----------
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const ramp = (f: number, a: number, b: number, ease: (t: number) => number = Easing.inOut(Easing.cubic)) => ease(clamp01((f - a) / Math.max(1e-6, b - a)));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerpPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const mixExpr = (a: Expr, b: Expr, t: number): Expr => ({
  lid: lerp(a.lid, b.lid, t),
  eyeScale: lerp(a.eyeScale, b.eyeScale, t),
  pupilScale: lerp(a.pupilScale, b.pupilScale, t),
  look: lerpPt(a.look, b.look, t),
  lookFront: a.lookFront || b.lookFront ? lerpPt(a.lookFront ?? a.look, b.lookFront ?? b.look, t) : undefined,
  brows: [lerpPt(a.brows[0], b.brows[0], t), lerpPt(a.brows[1], b.brows[1], t)],
  mouth: t < 0.5 ? a.mouth : b.mouth,
  tilt: lerp(a.tilt, b.tilt, t),
  sweat: t < 0.5 ? a.sweat : b.sweat,
  tremble: t < 0.5 ? a.tremble : b.tremble,
  blush: t < 0.5 ? a.blush : b.blush,
});
export const mixArms = (a: Arms, b: Arms, t: number): Arms => ({
  frontElbow: lerpPt(a.frontElbow, b.frontElbow, t),
  frontHand: lerpPt(a.frontHand, b.frontHand, t),
  backElbow: lerpPt(a.backElbow, b.backElbow, t),
  backHand: lerpPt(a.backHand, b.backHand, t),
  backHidden: t < 0.5 ? a.backHidden : b.backHidden,
});
/** Blend through [frame, value] keys (eased per segment). */
export const keys = <T,>(f: number, ks: [number, T][], mix: (a: T, b: T, t: number) => T, dur?: number[]): T => {
  if (f <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (f < ks[i][0]) return mix(ks[i - 1][1], ks[i][1], ramp(f, ks[i - 1][0], dur ? ks[i - 1][0] + dur[i - 1] : ks[i][0]));
  return ks[ks.length - 1][1];
};
export const keysExpr = (f: number, ks: [number, Expr][]) => keys(f, ks, mixExpr);
export const keysArms = (f: number, ks: [number, Arms][]) => keys(f, ks, mixArms);
export const keysN = (f: number, ks: [number, number][], ease?: (t: number) => number) => {
  if (f <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (f < ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], ramp(f, ks[i - 1][0], ks[i][0], ease));
  return ks[ks.length - 1][1];
};
export const withBlink = (e: Expr, f: number, seed: string): Expr => ({ ...e, lid: Math.max(e.lid, blink(f, 30, seed)) });
export const pop = (f: number, at: number, len = 6) => interpolate(f - at, [0, len * 0.6, len], [0, 1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
/** Decaying camera shake offset at frame f for impacts at `at`. */
export const shake = (f: number, ats: number[], amp = 14, len = 10): Pt => {
  let x = 0;
  let y = 0;
  for (const a of ats) {
    const k = f - a;
    if (k < 0 || k > len) continue;
    const d = (1 - k / len) ** 2 * amp;
    x += Math.sin(k * 2.7 + a) * d;
    y += Math.cos(k * 3.3 + a) * d;
  }
  return [x, y];
};
export const crop = (cx: number, cy: number, w: number) => {
  const h = (w * 16) / 9;
  return `${cx - w / 2} ${cy - h * 0.42} ${w} ${h}`;
};
export type CropK = [number, number, number];
export const cropMix = (a: CropK, b: CropK, t: number, sh: Pt = [0, 0]) => {
  const w = lerp(a[2], b[2], t);
  return crop(lerp(a[0], b[0], t) + sh[0] * (w / 1080), lerp(a[1], b[1], t) + sh[1] * (w / 1080), w);
};
export const View: React.FC<{ v: string; children: React.ReactNode }> = ({ v, children }) => (
  <svg x={0} y={0} width={1080} height={1920} viewBox={v} preserveAspectRatio="xMidYMid slice">{children}</svg>
);

// ---------- lip sync ----------
const takeFrames = (l: Line) => Math.ceil(CUES[l.id][CUES[l.id].length - 1].end * 30);
const lineAt = (f: number, who: Who): Line | undefined => [...LINES].reverse().find((l) => l.who === who && f >= l.at && f < l.at + takeFrames(l));
/** Rhubarb mouth for whoever is talking; undefined when silent (the expression's own mouth shows). */
export const talk = (f: number, who: Who): MouthKind | undefined => {
  const l = lineAt(f, who);
  if (!l) return undefined;
  const t = (f - l.at) / 30;
  const c = CUES[l.id].find((q) => t >= q.start && t < q.end);
  return !c || c.value === "X" ? undefined : (c.value as MouthKind);
};
/** 0..1 mouth openness (for the plain mask's jaw bob, Proof's talk-faced head). */
export const openness = (m: MouthKind | undefined) => (m === undefined ? 0 : ({ A: 0.1, B: 0.45, C: 0.7, D: 1, E: 0.6, F: 0.35, G: 0.3, H: 0.5, X: 0 } as Record<string, number>)[m] ?? 0.4);

// ---------- captions: word-synced, 2-4 words a page, key words highlighted ----------
export const CAP_Y = 1400;
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
const pagesOf = (l: Line) => {
  const n = WORDS[l.id].length;
  let sizes = l.pages;
  if (sizes.reduce((a, b) => a + b, 0) !== n) {
    sizes = [];
    let left = n;
    while (left > 0) {
      const k = left === 4 ? 2 : Math.min(3, left);
      sizes.push(k);
      left -= k;
    }
  }
  const out: { first: number; n: number }[] = [];
  let i = 0;
  for (const k of sizes) {
    out.push({ first: i, n: k });
    i += k;
  }
  return out;
};
export const Captions: React.FC<{ f: number }> = ({ f }) => {
  if (f >= K.hold8 && f < K.hold8 + HOLD_FRAMES) return null; // the punchline hold: nothing on screen but the face
  const live = LINES.filter((q) => f >= q.at && f < q.at + Math.round(WORDS[q.id][WORDS[q.id].length - 1].end * 30) + 8);
  const l = live[live.length - 1];
  if (!l) return null;
  const words = WORDS[l.id];
  const t = (f - l.at) / 30;
  let wi = 0;
  words.forEach((w, i) => {
    if (t >= w.start - 0.02) wi = i;
  });
  const pages = pagesOf(l);
  const page = pages.find((p) => wi >= p.first && wi < p.first + p.n) ?? pages[pages.length - 1];
  const pageStart = l.at + Math.round(words[page.first].start * 30);
  const k = interpolate(f - pageStart, [0, 5], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  const shown = Array.from({ length: page.n }, (_, j) => words[page.first + j].text);
  const text = shown.join(" ");
  const size = text.length > 22 ? 56 : 64;
  const width = Math.max(240, text.length * size * 0.52 + 90);
  return (
    <g transform={`translate(540 ${CAP_Y}) scale(${k})`}>
      <rect x={-width / 2} y={-size * 0.95} width={width} height={size * 1.75} rx={size * 0.87} fill="#F7F3E9" stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.33} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size}>
        {shown.map((w, j) => {
          const idx = page.first + j;
          return (
            <tspan key={j} fill={l.hot.includes(norm(words[idx].text)) ? "#E4572E" : INK} opacity={idx <= wi ? 1 : 0.45}>
              {(j ? " " : "") + w}
            </tspan>
          );
        })}
      </text>
    </g>
  );
};

// ---------- sound ----------
export const Sound: React.FC = () => (
  <>
    {LINES.filter((l) => FILES[l.id]).map((l) => (
      <Sequence key={l.id} from={l.at} durationInFrames={takeFrames(l) + 6} layout="none">
        <Audio src={staticFile(FILES[l.id])} volume={l.gain} />
      </Sequence>
    ))}
    {SFX.filter((s) => existsSfx(s.file)).map((s, i) => (
      <Sequence key={i} from={s.at} durationInFrames={s.frames} layout="none">
        <Audio src={staticFile(s.file)} volume={s.gain} />
      </Sequence>
    ))}
  </>
);

// ---------- live crows ----------
/** Wing flap cycle: alternates the spread and swept wings every `period` frames (phase-shifted per bird). */
export const flapPose = (f: number, phase = 0, period = 3): CrowPose => (Math.floor((f + phase) / period) % 2 === 0 ? "fly" : "swoop");
/** Screaming beak: wide, chattering. */
export const screamBeak = (f: number, phase = 0) => 0.72 + 0.28 * Math.abs(Math.sin((f + phase) * 0.9));
/** Idle head bob / tilt (degrees). */
export const idleTilt = (f: number, phase = 0, amp = 6) => {
  const k = Math.floor((f + phase) / 14);
  const r = Math.sin(k * 12.9898 + phase * 78.233) * 43758.5453;
  return ((r - Math.floor(r)) - 0.5) * 2 * amp;
};
/** A crow flying along a straight path from a to b between frames t0..t1 (flapping), then whatever `after` says. */
export const FlyingCrow: React.FC<{ f: number; t0: number; t1: number; a: Pt; b: Pt; arc?: number; phase?: number; ease?: (t: number) => number } & Omit<CrowProps, "x" | "y" | "pose">> = ({ f, t0, t1, a, b, arc = 0, phase = 0, ease = Easing.inOut(Easing.quad), ...rest }) => {
  const u = ramp(f, t0, t1, ease);
  const x = lerp(a[0], b[0], u);
  const y = lerp(a[1], b[1], u) - arc * 4 * u * (1 - u);
  return <Crow x={x} y={y} pose={flapPose(f, phase)} {...rest} />;
};

// ---------- the landing net (fix 2026-11-21: a soft hoop net, not a birdcage) ----------
const diamond = (x0: number, y0: number, x1: number, y1: number, step: number, wob: number, seed: number) => {
  const d: string[] = [];
  const span = x1 - x0 + (y1 - y0);
  for (let s = -span; s < span; s += step) {
    // "/" lines and "\" lines, each with a gentle sag so it reads as soft mesh
    const a1: Pt = [x0 + s, y1];
    const b1: Pt = [x0 + s + (y1 - y0), y0];
    const m1: Pt = [(a1[0] + b1[0]) / 2 + Math.sin(s * 0.05 + seed) * wob, (a1[1] + b1[1]) / 2 + wob];
    d.push(`M ${a1[0]} ${a1[1]} Q ${m1[0]} ${m1[1]} ${b1[0]} ${b1[1]}`);
    const a2: Pt = [x0 + s, y0];
    const b2: Pt = [x0 + s + (y1 - y0), y1];
    const m2: Pt = [(a2[0] + b2[0]) / 2 + Math.cos(s * 0.05 + seed) * wob, (a2[1] + b2[1]) / 2 + wob];
    d.push(`M ${a2[0]} ${a2[1]} Q ${m2[0]} ${m2[1]} ${b2[0]} ${b2[1]}`);
  }
  return d.join(" ");
};
/**
 * A long-handled landing net. In flight (`drape` 0) the loose mesh bag trails behind the hoop; landed (`drape` 1)
 * the hoop lies flat on the grass and the mesh slumps softly over whatever is under it (a lumpy, sagging dome with
 * a wavy hem). Diamond mesh with sag, light grey cord, translucent: clearly a net. `id` must be unique per scene.
 */
export const LandingNet: React.FC<{ id: string; hoop: Pt; rx: number; ry: number; rot: number; drape: number; bulge?: number; wiggle?: number; f: number }> = ({ id, hoop, rx, ry, rot, drape, bulge = 220, wiggle = 0, f }) => {
  const [hx, hy] = hoop;
  const w = Math.sin(f * 0.9) * wiggle;
  // the bag outline in hoop space (hoop centre 0,0, hoop plane horizontal): trailing tail (drape 0) -> soft dome (1)
  const tailX = lerp(-rx * 1.3, 0, drape);
  const tailY = lerp(rx * 0.25, -bulge, drape);
  const sideL = lerp(-rx * 1.1, -rx * 0.95, drape);
  const sideR = lerp(rx * 0.2, rx * 0.95, drape);
  const bag = `M ${-rx} 0 C ${sideL - 30} ${lerp(40, -bulge * 0.55, drape) + w} ${tailX - rx * 0.45} ${tailY + w} ${tailX} ${tailY - 10 + w} C ${tailX + rx * 0.45} ${tailY - 4 + w} ${sideR + 30} ${lerp(-60, -bulge * 0.6, drape)} ${rx} 0 Z`;
  const hem = drape > 0.5 ? `M ${-rx} 0 q ${rx * 0.25} ${16} ${rx * 0.5} 2 q ${rx * 0.25} ${16} ${rx * 0.5} 0 q ${rx * 0.25} ${16} ${rx * 0.5} 0 q ${rx * 0.25} ${16} ${rx * 0.5} -2` : "";
  return (
    <g transform={`translate(${hx} ${hy}) rotate(${rot})`}>
      <clipPath id={`net-${id}`}>
        <path d={bag} />
      </clipPath>
      <path d={bag} fill="#FFFFFF" fillOpacity={0.22} />
      <g clipPath={`url(#net-${id})`}>
        <path d={diamond(-rx * 2.6, -bulge - 60, rx * 1.4, 80, 30, 5, 1.3)} fill="none" stroke="#5D6670" strokeWidth={3} />
      </g>
      <path d={bag} fill="none" stroke="#5D6670" strokeWidth={4.5} strokeLinejoin="round" />
      {hem ? <path d={hem} fill="none" stroke="#5D6670" strokeWidth={4} /> : null}
      {/* the hoop: a ring seen in perspective */}
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={12} />
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="none" stroke="#C99A5B" strokeWidth={6} />
    </g>
  );
};
