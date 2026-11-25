// F01 Act 1 local kit: small props, fx and moves used only by this act (shared files stay untouched).
import React from "react";
import { INK, inked } from "../../../../sketch/kit";
import { bump, clamp01, env, lerp, noise, ramp, wobble, type Move } from "../../../../rigs/moves";
import { periodFont } from "../../../../sets/f01/common";
import { wordFrame } from "../../roughcut/anchors";

export const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
/** Global frame of a word in a line. */
export const W = (line: string, word: string | number, n = 0) => wordFrame(line, word, n);

/** Point on a parabola from a to b at t (0..1), h px high. */
export const arc = (t: number, a: [number, number], b: [number, number], h: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - 4 * h * t * (1 - t)];

// ---------- moves ----------
/** Laughing body: shoulders bounce, small squash, for `len` frames. */
export const laughShake = ({ at, len, intensity = 1 }: { at: number; len: number; intensity?: number }): Move => (f) => {
  if (f < at || f > at + len) return null;
  const w = env(f, at, 5, len - 11, 6) * intensity;
  const s = Math.abs(Math.sin((f - at) * 0.62));
  return { dy: -9 * w * s, squash: 1 + 0.025 * w * s, tilt: 2.5 * w * Math.sin((f - at) * 0.31), sink: 5 * w * (1 - s) };
};
/** Chew / whistle / hum: a small rhythmic bob. */
export const bob = ({ at, len, amp = 5, speed = 0.3 }: { at: number; len: number; amp?: number; speed?: number }): Move => (f) =>
  f < at || f > at + len ? null : { sink: amp * Math.sin((f - at) * speed), tilt: 0.5 * amp * Math.sin((f - at) * speed * 0.5) };
/** A gulp. */
export const gulp = (at: number): Move => (f) => ({ sink: 9 * bump(f, at, 8), brow: 0.2 * bump(f, at, 8) });
/** Anticipation down, then a spring up (a start). */
export const jolt = ({ at, intensity = 1 }: { at: number; intensity?: number }): Move => (f) =>
  f < at - 4 || f > at + 18 ? null : { squash: 1 - 0.1 * intensity * bump(f, at - 4, 6) + 0.1 * intensity * bump(f, at, 8), dy: -34 * intensity * bump(f, at, 10), tilt: 4 * intensity * wobble(f, at, 16, 2) };

// ---------- fx ----------
/** Pop-in scale (0 before `at`). */
export const pop = (f: number, at: number, d = 7) => ramp(f, at, at + d, "pop");
export const Pop: React.FC<{ f: number; at: number; out?: number; x: number; y: number; rot?: number; children: React.ReactNode }> = ({ f, at, out = 1e9, x, y, rot = 0, children }) => {
  const k = pop(f, at) * (1 - ramp(f, out, out + 6, "in"));
  return k < 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>{children}</g>;
};
/** A paper card with period lettering, centred on 0,0. */
export const Card: React.FC<{ text: string; size?: number; color?: string; w?: number }> = ({ text, size = 52, color = "#2A211B", w }) => {
  const ww = w ?? text.length * size * 0.56 + 60;
  return (
    <g>
      <rect x={-ww / 2} y={-size * 0.85} width={ww} height={size * 1.7} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
      <text x={0} y={size * 0.34} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={size} fill={color}>{text}</text>
    </g>
  );
};
/** Shock lines bursting from a point over 8 frames. */
export const Burst: React.FC<{ f: number; at: number; x: number; y: number; r?: number; n?: number; color?: string; w?: number; len?: number }> = ({ f, at, x, y, r = 60, n = 8, color = INK, w = 6, len = 10 }) => {
  const t = (f - at) / len;
  if (t < 0 || t >= 1) return null;
  const a = r * (0.5 + 0.7 * t);
  const b = a + r * 0.55 * (1 - t);
  return <g transform={`translate(${x} ${y})`} opacity={1 - t * 0.5}>{Array.from({ length: n }).map((_, i) => { const q = (i / n) * Math.PI * 2 + 0.2; return <path key={i} d={`M ${Math.cos(q) * a} ${Math.sin(q) * a} L ${Math.cos(q) * b} ${Math.sin(q) * b}`} {...st(w, color)} />; })}</g>;
};
/** Dust puffs spreading from a point. */
export const Dust: React.FC<{ f: number; at: number; x: number; y: number; s?: number; len?: number; color?: string }> = ({ f, at, x, y, s = 1, len = 18, color = "#EFE6D6" }) => {
  const t = (f - at) / len;
  if (t < 0 || t >= 1) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - t}>{[-1, -0.55, 0.55, 1].map((d, i) => <circle key={i} cx={d * (30 + 80 * Math.sqrt(t))} cy={-18 * t - (i % 2) * 14} r={20 + 14 * t - (i % 2) * 6} fill={color} stroke="#8A7A66" strokeWidth={3} />)}</g>;
};
/** Musical notes drifting up (whistling). */
export const Notes: React.FC<{ f: number; from: number; to: number; x: number; y: number; dir?: 1 | -1; s?: number }> = ({ f, from, to, x, y, dir = 1, s = 1 }) => {
  if (f < from) return null;
  return (
    <g>
      {Array.from({ length: 12 }).map((_, i) => {
        const at = from + i * 16;
        const t = (f - at) / 30;
        if (t < 0 || t > 1 || at > to) return null;
        return (
          <g key={i} transform={`translate(${x + dir * (20 + 70 * t) * s} ${y - 110 * t * s + 10 * Math.sin(t * 8 + i)}) scale(${s * (0.6 + 0.4 * clamp01(t * 4))}) rotate(${10 * Math.sin(t * 6)})`} opacity={1 - t * t}>
            <ellipse cx={-8} cy={14} rx={11} ry={8} fill={INK} transform="rotate(-20 -8 14)" />
            <path d="M 2 12 L 2 -28 Q 16 -22 18 -10" {...st(5)} />
          </g>
        );
      })}
    </g>
  );
};
/** A swinging "z" snore trail. */
export const Snore: React.FC<{ f: number; from: number; to: number; x: number; y: number; s?: number }> = ({ f, from, to, x, y, s = 1 }) => (
  <g>
    {Array.from({ length: 5 }).map((_, i) => {
      const at = from + i * 18;
      const t = (f - at) / 40;
      if (t < 0 || t > 1 || f > to) return null;
      return <text key={i} x={x + 70 * t * s} y={y - 90 * t * s} fontFamily={periodFont} fontWeight={900} fontSize={(26 + 26 * t) * s} fill={INK} opacity={1 - t}>z</text>;
    })}
  </g>
);
/** Full-frame flash (screen space). */
export const Flash: React.FC<{ f: number; at: number; len?: number; o?: number; color?: string }> = ({ f, at, len = 8, o = 0.8, color = "#FFFFFF" }) => {
  const t = (f - at) / len;
  return t < 0 || t >= 1 ? null : <rect width={1920} height={1080} fill={color} opacity={o * (1 - t)} />;
};
/** Light bulb (idea) around its base at 0,0; `on` 0..1. */
export const Bulb: React.FC<{ on: number }> = ({ on }) => (
  <g>
    {on > 0.5 ? <circle cx={0} cy={-70} r={110} fill="#FFE9A0" opacity={0.45 * on} /> : null}
    <path d="M -22 -20 Q -58 -56 -42 -96 Q -26 -130 0 -130 Q 26 -130 42 -96 Q 58 -56 22 -20 Z" {...inked(on > 0.5 ? "#FFE27A" : "#CFCabc")} />
    <path d="M -14 -30 L -8 -76 L 0 -60 L 8 -76 L 14 -30" {...st(4, "#A8803A")} />
    <rect x={-20} y={-22} width={40} height={28} rx={5} {...inked("#9AA0A8", 4)} />
    <path d="M -18 -8 L 18 -8" {...st(3)} />
  </g>
);
/** Old film / memory edge for a one-second callback flash (screen space). */
export const MemoryEdge: React.FC = () => (
  <g>
    <radialGradient id="a1mem" cx={960} cy={540} r={1150} gradientUnits="userSpaceOnUse">
      <stop offset="0.5" stopColor="#FFF6DA" stopOpacity={0} />
      <stop offset="0.95" stopColor="#FFF6DA" stopOpacity={0.95} />
    </radialGradient>
    <rect width={1920} height={1080} fill="#F2C878" opacity={0.12} />
    <rect width={1920} height={1080} fill="url(#a1mem)" />
  </g>
);
export const shakeXY = (f: number, seed: number, amp: number): [number, number] => [amp * noise(f, seed, 6), amp * noise(f, seed + 4, 6)];
