// F01 CHARACTER dialogue: comic speech bubbles (creator, 2026-11-24: characters must not look like the narrator).
// The narrator keeps the house pill in the bottom band (Captions.tsx); every other speaker, Mr. Sure included,
// gets a hand-drawn bubble: chunky comic caps (Luckiest Guy, Apache 2.0, via @remotion/google-fonts like the house
// fonts), an accent per speaker (offset colour shadow + key words), a tail, a pop-in, then a dead-still hold.
// Word sync and paging come from Captions.tsx (2-4 words at a time; an upcoming KEY word is hidden until spoken).
// Off-screen / V.O. lines: dashed, tilted, no tail, top-left corner by default.
// Positions are final-frame 1920x1080 screen coordinates of the bubble's CENTRE: <Film bubbles={{...}}>.
import React from "react";
import { Easing, interpolate } from "remotion";
import { loadFont as loadLuckiest } from "@remotion/google-fonts/LuckiestGuy";
import { WORDS_OF } from "./anchors";
import type { LineT } from "./timing";

const luckiest = loadLuckiest("normal", { weights: ["400"], subsets: ["latin"] });
export const bubbleFont = luckiest.fontFamily;

export type Page = { first: number; n: number };
export type BubbleTail = "left" | "right" | "down" | "up" | "none";
export type BubblePos = {
  /** Bubble centre, screen px. Clamped so the whole bubble stays inside the safe area. */
  x: number;
  y: number;
  /** The side the tail leaves from (default: down; V.O. lines: none). Ignored when `to` is set. */
  tail?: BubbleTail;
  /** Widest the bubble may get (default 600). Smaller = taller (two or three lines), smaller type. */
  maxW?: number;
  /** The speaker's mouth, screen px: the tail aims exactly here (and stops short of it). */
  to?: { x: number; y: number };
  /** Force the V.O. look on or off (default: from the manifest's vo/onscreen). */
  vo?: boolean;
  /** Frames it stays after the last word (default 14). Shorten it to clear the picture for a gag. */
  hold?: number;
};
/** One position for the whole line, or a function of the global frame (a mid-line cut, a moving camera). */
export type BubbleSpec = BubblePos | ((f: number) => BubblePos);
export type BubbleMap = Record<string, BubbleSpec>;
export const bubbleAt = (spec: BubbleSpec | undefined, f: number): BubblePos | undefined => (typeof spec === "function" ? spec(f) : spec);

// ---------- colours ----------
export type Accent = { pop: string; text: string; fill: string };
const ac = (pop: string, text: string, fill: string): Accent => ({ pop, text, fill });
/** pop = the offset shadow, text = key words, fill = the bubble. (Stamp red stays the narrator's.) */
export const ACCENTS: Record<string, Accent> = {
  peruggia: ac("#2FA85F", "#0F7A3D", "#F4FFF6"), // Italian green
  plumber: ac("#3F8FE0", "#1B62B5", "#F3F9FF"), // workman blue
  guard: ac("#5B6BD6", "#3443B0", "#F5F6FF"), // uniform indigo
  chief: ac("#D98A2B", "#96530A", "#FFF9EF"), // amber
  geri: ac("#B04FC0", "#8A2A9B", "#FDF5FF"), // sly plum
  poggi: ac("#1FA6B8", "#0A6E7E", "#F1FDFF"), // scholar teal
  picasso: ac("#F0609E", "#B81F66", "#FFF4F9"), // rose period
  judge: ac("#A8475C", "#7F2338", "#FFF6F7"), // burgundy
  prosecutor: ac("#8460E0", "#5A2FC0", "#F8F5FF"), // violet
  sure: ac("#FFC857", "#9A5B00", "#FFFBEC"), // lamp yellow
};
/** Minor speakers share this palette. */
const MINOR = {
  slate: ac("#7C93A6", "#3F5A70", "#F6F9FC"),
  olive: ac("#A3AE3C", "#626C0C", "#FCFDEF"),
  clay: ac("#D9906A", "#93482A", "#FFF8F3"),
};
const MINOR_OF: Record<string, keyof typeof MINOR> = {
  coworker: "clay", official: "slate", beroud: "clay", curator: "slate", newsboy: "olive", magistrate: "slate",
  singers: "olive", detective: "slate", clerk: "olive", lawyer: "slate",
};
export const accentOf = (speaker: string): Accent => ACCENTS[speaker] ?? MINOR[MINOR_OF[speaker] ?? "slate"];

// ---------- layout (Luckiest Guy advance widths, 1000 = 1 em, measured in the render browser) ----------
const W1 = [633, 388, 509, 528, 539, 531, 573, 506, 571, 555]; // 0-9
const W2 = [195, 279, 479, 606, 437, 725, 630, 232, 389, 382, 542, 456, 223, 382, 222, 505]; // space .. /
const W3 = [248, 247, 455, 391, 455, 554, 665, 626, 594, 515, 583, 479, 487, 626, 626, 297, 510, 614, 452, 791, 704, 638, 596, 691, 606, 531, 543, 623, 613, 908, 588, 607, 487]; // : .. Z
const charW = (ch: string) => {
  const c = ch.charCodeAt(0);
  return c >= 48 && c < 58 ? W1[c - 48] : c >= 32 && c < 48 ? W2[c - 32] : c >= 58 && c <= 90 ? W3[c - 58] : 640;
};
const textW = (s: string) => [...s].reduce((n, ch) => n + charW(ch), 0) / 1000;
const SPACE = 0.33; // em
const LINE_H = 0.98; // em (caps only)
const CAP_H = 0.72; // em
const SIZE = 68;
const SIZE_MIN = 42;
const PAD_X = 52;
const PAD_Y = 40;
const SHADOW = [11, 13] as const;
const SAFE = { l: 90, r: 1830, t: 90, b: 896 }; // title-safe; the bottom band belongs to the narrator

const show = (s: string) => s.replace(/\*/g, "").toUpperCase();

type Laid = { rows: number[][]; w: number; h: number }; // rows of word indices; w, h in em
const rowW = (ws: string[], row: number[]) => row.reduce((n, i) => n + textW(ws[i]), 0) + SPACE * (row.length - 1);
const layout = (ws: string[], p: Page, maxEm: number): Laid => {
  const idx = Array.from({ length: p.n }, (_, i) => p.first + i);
  const splits: number[][][] = [[idx]];
  for (let a = 1; a < idx.length; a++) {
    splits.push([idx.slice(0, a), idx.slice(a)]);
    for (let b = a + 1; b < idx.length; b++) splits.push([idx.slice(0, a), idx.slice(a, b), idx.slice(b)]);
  }
  let best: Laid | undefined;
  for (const rows of splits) {
    const l = { rows, w: Math.max(...rows.map((r) => rowW(ws, r))), h: CAP_H + (rows.length - 1) * LINE_H };
    // fewest rows that fit; then the most even split
    if (!best || (best.w > maxEm && l.w < best.w) || (l.w <= maxEm && best.rows.length === l.rows.length && l.w < best.w)) best = l;
  }
  return best as Laid;
};

type Box = { size: number; w: number; h: number; pages: Laid[] };
const CACHE = new Map<string, Box>();
/** The bubble's fixed box for a line (the same for every page of the line, so it never resizes). */
const boxOf = (id: string, pages: Page[], maxW: number): Box => {
  const key = `${id}|${maxW}`;
  const hit = CACHE.get(key);
  if (hit) return hit;
  const ws = WORDS_OF[id].words.map((w) => show(w.text));
  const inner = maxW - PAD_X * 2;
  let size = SIZE;
  let laid = pages.map((p) => layout(ws, p, inner / size));
  while (size > SIZE_MIN && laid.some((l) => l.w * size > inner || l.rows.length > 2)) {
    size -= 2;
    laid = pages.map((p) => layout(ws, p, inner / size));
  }
  const w = Math.max(210, Math.max(...laid.map((l) => l.w)) * size + PAD_X * 2);
  const h = Math.max(132, Math.max(...laid.map((l) => l.h)) * size + PAD_Y * 2);
  const box = { size, w, h, pages: laid };
  CACHE.set(key, box);
  return box;
};

// ---------- the hand-drawn shape ----------
const N = 3.1; // superellipse exponent: between an oval and a rounded box
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const rnd = (seed: number, i: number) => {
  const v = Math.sin(seed * 0.0137 + i * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const bodyPath = (a: number, b: number, seed: number) => {
  const n = 28;
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    const j = (rnd(seed, i) - 0.5) * 7; // the hand: a few px in or out, fixed per line
    const x = Math.sign(c) * Math.pow(Math.abs(c), 2 / N) * (a + j);
    const y = Math.sign(s) * Math.pow(Math.abs(s), 2 / N) * (b + j * 0.7);
    return [x, y];
  });
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [pts[(i + n - 1) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]];
    d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return `${d} Z`;
};
const TAIL_MAX = 130;
const TAIL_GAP = 28; // stops this far short of `to`
type Tail = { d: string; tip: [number, number] };
/** The tail towards `to` (bubble-local), as a curved horn whose base is hidden inside the body. */
const tailPath = (a: number, b: number, to: [number, number]): Tail | null => {
  const o: [number, number] = [Math.max(-a * 0.6, Math.min(a * 0.6, to[0])), Math.max(-b * 0.2, Math.min(b * 0.2, to[1]))];
  const len = Math.hypot(to[0] - o[0], to[1] - o[1]);
  if (len < 1) return null;
  const u: [number, number] = [(to[0] - o[0]) / len, (to[1] - o[1]) / len];
  const inside = (t: number) => Math.pow(Math.abs(o[0] + u[0] * t) / a, N) + Math.pow(Math.abs(o[1] + u[1] * t) / b, N) < 1;
  let edge = 0;
  while (edge < 2000 && inside(edge)) edge += 2;
  const out = Math.min(TAIL_MAX, Math.max(36, len - edge - TAIL_GAP));
  const tip: [number, number] = [o[0] + u[0] * (edge + out), o[1] + u[1] * (edge + out)];
  const p: [number, number] = [-u[1], u[0]];
  const hw = 28;
  const r = Math.max(0, edge - 16);
  const base: [number, number] = [o[0] + u[0] * r, o[1] + u[1] * r];
  const bend = (u[0] >= 0 ? 1 : -1) * 13;
  const at = (k: number, s: number): string => `${base[0] + u[0] * (out + 16) * k + p[0] * s} ${base[1] + u[1] * (out + 16) * k + p[1] * s}`;
  return { d: `M ${at(0, -hw)} Q ${at(0.55, -10 + bend)} ${tip[0]} ${tip[1]} Q ${at(0.5, 14 + bend)} ${at(0, hw)} Z`, tip };
};
const DIR: Record<Exclude<BubbleTail, "none">, (a: number, b: number) => [number, number]> = {
  left: (a, b) => [-a - 88 - TAIL_GAP, b * 0.2 + 22],
  right: (a, b) => [a + 88 + TAIL_GAP, b * 0.2 + 22],
  down: (a, b) => [-Math.min(30, a * 0.2), b + 78 + TAIL_GAP],
  up: (a, b) => [-Math.min(30, a * 0.2), -b - 78 - TAIL_GAP],
};

// ---------- the bubble ----------
const DEFAULT: BubblePos = { x: 960, y: 0, tail: "down", maxW: 1000 }; // top-centre, one line where it fits
const DEFAULT_VO: BubblePos = { x: 0, y: 0, tail: "none" }; // top-left corner
const INK = "#1B1B1E";
const pop = Easing.bezier(0.2, 1.6, 0.4, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const isVo = (l: LineT) => l.vo || !l.onscreen;
const IN = 9; // frames of the pop-in
const OUT = 4;

export const Bubble: React.FC<{
  l: LineT;
  f: number;
  /** First frame the bubble is gone. */
  end: number;
  pages: Page[];
  spec?: BubbleSpec;
}> = ({ l, f, end, pages, spec }) => {
  const given = bubbleAt(spec, f);
  const vo = given?.vo ?? isVo(l);
  const pos = given ?? (vo ? DEFAULT_VO : DEFAULT);
  const box = boxOf(l.id, pages, pos.maxW ?? 600);
  const A = accentOf(l.speaker);
  const a = box.w / 2;
  const b = box.h / 2;
  const on = l.speechOn - 2;

  // word sync
  const words = WORDS_OF[l.id].words;
  const t = (f - l.at) / 30;
  let wi = 0;
  words.forEach((w, i) => {
    if (t >= w.start - 0.02) wi = i;
  });
  const pi = Math.max(0, pages.findIndex((p) => wi >= p.first && wi < p.first + p.n));
  const laid = box.pages[pi];

  // place: the whole bubble (with its shadow) stays in the safe area
  const rot = vo ? -3 : 0;
  const padT = vo ? 16 : 4;
  const x = Math.min(SAFE.r - a - SHADOW[0] - 4, Math.max(SAFE.l + a + 4, pos.x));
  const y = Math.min(SAFE.b - b - SHADOW[1], Math.max(SAFE.t + b + padT, pos.y));
  const dir = pos.tail ?? (vo ? "none" : "down");
  const aim: [number, number] | null = pos.to ? [pos.to.x - x, pos.to.y - y] : dir === "none" ? null : DIR[dir](a, b);
  const tail = aim ? tailPath(a, b, aim) : null;

  // pop in from the tail's tip with an overshoot, hold dead still, shrink away
  const k = interpolate(f - on, [0, IN], [0.4, 1], { ...clamp, easing: pop }) * interpolate(f, [end - OUT, end], [1, 0.86], clamp);
  const o = interpolate(f, [end - OUT, end - 0.5], [1, 0], clamp);
  const [ox, oy] = tail ? tail.tip : [0, 0];

  const seed = hash(l.id);
  const body = bodyPath(a, b, seed);
  const stroke = { stroke: INK, strokeWidth: vo ? 6 : 13, strokeLinejoin: "round" as const };
  const inner = { w: box.w - PAD_X * 2, h: box.h - PAD_Y * 2 };
  const grow = Math.min(1.3, inner.w / (laid.w * box.size), inner.h / (laid.h * box.size));
  const size = box.size * Math.max(1, grow);
  const spoken = (i: number) => Math.max(on, l.at + Math.round(words[i].start * 30));

  return (
    <g transform={`translate(${x} ${y}) translate(${ox} ${oy}) scale(${k}) translate(${-ox} ${-oy}) rotate(${rot})`} opacity={o}>
      <g transform={`translate(${SHADOW[0]} ${SHADOW[1]})`} fill={A.pop} stroke={A.pop} strokeWidth={vo ? 6 : 13} strokeLinejoin="round">
        {tail ? <path d={tail.d} /> : null}
        <path d={body} />
      </g>
      {vo ? (
        <path d={body} fill={A.fill} {...stroke} strokeDasharray="26 15" strokeLinecap="round" />
      ) : (
        <>
          {tail ? <path d={tail.d} fill={INK} {...stroke} /> : null}
          <path d={body} fill={INK} {...stroke} />
          {tail ? <path d={tail.d} fill={A.fill} /> : null}
          <path d={body} fill={A.fill} />
        </>
      )}
      <g fontFamily={bubbleFont} fontSize={size} textAnchor="middle">
        {laid.rows.map((row, r) => {
          const ws = row.map((i) => textW(show(words[i].text)) * size);
          const total = ws.reduce((n, v) => n + v, 0) + SPACE * size * (row.length - 1);
          const cy = (r - (laid.rows.length - 1) / 2) * LINE_H * size;
          let cur = -total / 2;
          return row.map((i, j) => {
            const cx = cur + ws[j] / 2;
            cur += ws[j] + SPACE * size;
            const hot = l.hot.includes(i) || words[i].text.includes("*");
            const said = i <= wi;
            const kw = said ? interpolate(f - spoken(i), [0, 5], [hot ? 1.22 : 1.1, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 1;
            return (
              <g key={i} transform={`translate(${cx} ${cy}) scale(${kw})${hot ? " rotate(-2)" : ""}`} opacity={said ? 1 : hot ? 0 : 0.24}>
                <text x={0} y={CAP_H * size * 0.5} fill={hot ? A.text : INK}>{show(words[i].text)}</text>
              </g>
            );
          });
        })}
      </g>
    </g>
  );
};

