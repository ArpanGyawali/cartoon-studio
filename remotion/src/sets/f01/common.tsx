// Film F01 set kit: the shared look of every background (style board C, softened per the creator's
// 2026-11-23 direction): few large flat shapes, thin warm-brown lines, a soft veil, no busy texture.
// The cast (5 px near-black ink) always sits on top of these and reads first.
import React from "react";
import { fonts } from "../../theme";
import { NestCam } from "../../films/F01/anim/look";

export const W = 1920;
export const H = 1080;
/** Background line: thinner and browner than the cast's ink. */
export const L = { stroke: "#6B5A4C", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const Lw = (w: number, c = "#6B5A4C") => ({ stroke: c, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const, fill: "none" });
export const BG_INK = "#6B5A4C";

/** A soft veil that lowers background contrast. Put it last in a set's back layer. */
export const Veil: React.FC<{ color?: string; o?: number }> = ({ color = "#F1E6D2", o = 0.16 }) => <rect x={-2000} y={-2000} width={6000} height={6000} fill={color} opacity={o} />;

/** Camera over a background: shows the region centred on (cx, cy) at `zoom` (1 = the full 1920x1080). */
export const Cam: React.FC<{ cx?: number; cy?: number; zoom?: number; children: React.ReactNode }> = ({ cx = W / 2, cy = H / 2, zoom = 1, children }) => (
  <g transform={`translate(${W / 2} ${H / 2}) scale(${zoom}) translate(${-cx} ${-cy})`}><NestCam cx={cx} cy={cy} zoom={zoom}>{children}</NestCam></g>
);

/** Soft light pool / vignette (radial). */
export const Glow: React.FC<{ id: string; cx: number; cy: number; r: number; color: string; o?: number }> = ({ id, cx, cy, r, color, o = 0.5 }) => (
  <g>
    <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor={color} stopOpacity={o} />
      <stop offset="1" stopColor={color} stopOpacity={0} />
    </radialGradient>
    <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill={`url(#${id})`} />
  </g>
);

export const Vignette: React.FC<{ o?: number; color?: string }> = ({ o = 0.35, color = "#1B1410" }) => (
  <g>
    <radialGradient id="f01vig" cx={W / 2} cy={H / 2} r={1150} gradientUnits="userSpaceOnUse">
      <stop offset="0.55" stopColor={color} stopOpacity={0} />
      <stop offset="1" stopColor={color} stopOpacity={o} />
    </radialGradient>
    <rect width={W} height={H} fill="url(#f01vig)" />
  </g>
);

/** Period serif for cards and signs (loaded lazily from Google Fonts like the house fonts). */
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadOldStandard } from "@remotion/google-fonts/OldStandardTT";
const playfair = loadPlayfair("normal", { weights: ["700", "900"], subsets: ["latin"] });
const oldStd = loadOldStandard("normal", { weights: ["400", "700"], subsets: ["latin"] });
export const periodFont = playfair.fontFamily;
export const newsFont = oldStd.fontFamily;
export const houseFont = fonts.display;

/** The DAYS MISSING counter: a small period card, background tier, lower corner. */
export const DaysMissing: React.FC<{ n: number; x?: number; y?: number; s?: number; stopped?: boolean }> = ({ n, x = 1600, y = 880, s = 1, stopped }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-2)`}>
    <rect x={0} y={0} width={250} height={140} rx={6} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
    <rect x={10} y={10} width={230} height={120} rx={3} fill="none" stroke="#3A2E26" strokeWidth={1.5} />
    <text x={125} y={44} textAnchor="middle" fontFamily={periodFont} fontWeight={700} fontSize={22} letterSpacing={3} fill="#3A2E26">DAYS MISSING</text>
    <text x={125} y={112} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={64} fill={stopped ? "#2F6B4F" : "#9A2E2A"}>{n}</text>
  </g>
);

/** A sign / label in the period serif. */
export const SignText: React.FC<{ x: number; y: number; size: number; children: React.ReactNode; color?: string; anchor?: "start" | "middle" | "end"; weight?: number; spacing?: number; font?: string; rot?: number }> = ({ x, y, size, children, color = "#3A2E26", anchor = "middle", weight = 700, spacing = 2, font, rot = 0 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={font ?? periodFont} fontWeight={weight} fontSize={size} letterSpacing={spacing} fill={color} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>
);

/** Little motion / emphasis lines (comic marks), in cast ink. */
export const Marks: React.FC<{ x: number; y: number; s?: number; rot?: number; n?: number }> = ({ x, y, s = 1, rot = 0, n = 3 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke="#1B1B1E" strokeWidth={6} strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => {
      const a = ((i - (n - 1) / 2) * 32 * Math.PI) / 180;
      return <path key={i} d={`M ${Math.sin(a) * 40} ${-Math.cos(a) * 40} L ${Math.sin(a) * 80} ${-Math.cos(a) * 80}`} />;
    })}
  </g>
);

export const SpeedLines: React.FC<{ x: number; y: number; len?: number; n?: number; gap?: number; rot?: number }> = ({ x, y, len = 120, n = 3, gap = 26, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} stroke="#1B1B1E" strokeWidth={5} strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => <path key={i} d={`M 0 ${i * gap} L ${-len * (1 - i * 0.18)} ${i * gap}`} />)}
  </g>
);
