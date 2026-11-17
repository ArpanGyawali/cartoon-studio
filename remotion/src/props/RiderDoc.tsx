// A touring contract rider, redrawn generically (typed pages, no band logo, no scan of a real page).
// PaperSheet, FillerLines, RiderIcon (power / rigging / weight), RiderSection (icon + heading),
// PageTab, RiderBook (a rider as thick as a phone book), GreenTick, and two guilty objects:
// GuiltyFork (three prongs) and HidingBanana (half a banana).
import React from "react";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

export const PAPER_LINE = "#B9B09A";

/** A sheet of typing paper. (x, y) = top-left. */
export const PaperSheet: React.FC<{ x: number; y: number; w: number; h: number; rotate?: number; holes?: boolean; children?: React.ReactNode; fill?: string }> = ({ x, y, w, h, rotate = 0, holes = true, children, fill = colors.paper }) => (
  <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x + 12} y={y + 14} width={w} height={h} rx={6} fill="rgba(0,0,0,0.28)" />
    <rect x={x} y={y} width={w} height={h} rx={6} {...inked(fill, 5)} />
    {holes ? [0.2, 0.5, 0.8].map((u) => <circle key={u} cx={x + 34} cy={y + h * u} r={11} fill="#5C3524" stroke={palette.ink} strokeWidth={3} />) : null}
    {children}
  </g>
);

/** Grey bars standing in for body text. (x, y) = top-left of the first bar. */
export const FillerLines: React.FC<{ x: number; y: number; w: number; n?: number; gap?: number; h?: number }> = ({ x, y, w, n = 3, gap = 30, h = 12 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => (
      <rect key={i} x={x} y={y + i * gap} width={w * (i === n - 1 ? 0.62 : 1 - (i % 2) * 0.08)} height={h} rx={h / 2} fill={PAPER_LINE} />
    ))}
  </g>
);

export type RiderIconKind = "power" | "rigging" | "weight";

/** A round lamp-yellow badge with an ink glyph. (x, y) = centre. */
export const RiderIcon: React.FC<{ kind: RiderIconKind; x: number; y: number; r?: number; fill?: string }> = ({ kind, x, y, r = 60, fill = colors.lamp }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 60})`}>
    <circle cx={0} cy={0} r={66} fill={colors.paper} />
    <circle cx={0} cy={0} r={60} {...inked(fill, 6)} />
    {kind === "power" ? <path d="M 10 -44 L -24 6 L -2 6 L -12 44 L 26 -10 L 4 -10 Z" {...inked(palette.ink, 3)} /> : null}
    {kind === "rigging" ? (
      <g fill="none" stroke={palette.ink} strokeWidth={9}>
        <ellipse cx={0} cy={-28} rx={12} ry={18} />
        <ellipse cx={0} cy={0} rx={12} ry={18} />
        <ellipse cx={0} cy={28} rx={12} ry={18} />
      </g>
    ) : null}
    {kind === "weight" ? (
      <g>
        <circle cx={0} cy={-24} r={13} fill="none" stroke={palette.ink} strokeWidth={9} />
        <path d="M -34 38 L -24 -12 L 24 -12 L 34 38 Z" {...inked(palette.ink, 3)} />
      </g>
    ) : null}
  </g>
);

/** A green circle with a white tick. (x, y) = centre. */
export const GreenTick: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 40 }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 40})`}>
    <circle cx={0} cy={0} r={46} fill={colors.paper} />
    <circle cx={0} cy={0} r={40} {...inked("#57A64A", 5)} />
    <path d="M -20 2 L -6 18 L 22 -16" fill="none" stroke={palette.ink} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -20 2 L -6 18 L 22 -16" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** One section of the rider: icon badge, big typed heading, filler lines. (x, y) = left, heading baseline. */
export const RiderSection: React.FC<{ kind: RiderIconKind; text: string; x: number; y: number; w: number; size?: number; smear?: number }> = ({ kind, text, x, y, w, size = 104, smear = 0 }) => (
  <g>
    {smear > 0
      ? [1, 2].map((i) => (
          <text key={i} x={x + 160} y={y - i * smear} fontFamily={fonts.mono} fontWeight={800} fontSize={size} fill={colors.ink} opacity={0.12 / i + 0.05}>
            {text}
          </text>
        ))
      : null}
    <RiderIcon kind={kind} x={x + 66} y={y - size * 0.34} r={62} />
    <text x={x + 160} y={y} fontFamily={fonts.mono} fontWeight={800} fontSize={size} fill={colors.ink} letterSpacing={-2}>
      {text}
    </text>
    <FillerLines x={x + 160} y={y + 34} w={w - 160} n={2} gap={30} />
  </g>
);

/** An ink index tab with paper type, e.g. "PAGE 40 · 1982 RIDER". (x, y) = top-left. */
export const PageTab: React.FC<{ text: string; x: number; y: number; size?: number; rotate?: number }> = ({ text, x, y, size = 40, rotate = -2 }) => {
  const w = text.length * size * 0.61 + 50;
  const h = size * 1.75;
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx={12} fill={colors.paper} />
      <rect x={x} y={y} width={w} height={h} rx={8} fill={colors.ink} />
      <text x={x + w / 2} y={y + h / 2 + size * 0.35} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={size} fill={colors.lamp}>
        {text}
      </text>
    </g>
  );
};

/**
 * A rider as thick as a phone book, standing on its bottom edge. (x, y) = bottom-left of the cover.
 * `title` is the big word; `lines` the boxed warning under it.
 */
export const RiderBook: React.FC<{ x: number; y: number; w?: number; h?: number; depth?: number; rotate?: number; kicker?: string; title?: string; lines?: string[] }> = ({
  x,
  y,
  w = 400,
  h = 470,
  depth = 84,
  rotate = -5,
  kicker = "CONTRACT",
  title = "RIDER",
  lines = [],
}) => (
  <g transform={`rotate(${rotate} ${x + w / 2} ${y})`}>
    {/* the page block */}
    <path d={`M ${x + w} ${y - h} L ${x + w + depth} ${y - h - 26} L ${x + w + depth} ${y - 26} L ${x + w} ${y} Z`} {...inked("#EFE6CF", 5)} />
    {Array.from({ length: 13 }).map((_, i) => (
      <path key={i} d={`M ${x + w + 6 + i * ((depth - 10) / 13)} ${y - h - 2 - i * 1.9} L ${x + w + 6 + i * ((depth - 10) / 13)} ${y - 2 - i * 1.9}`} stroke={PAPER_LINE} strokeWidth={2.5} />
    ))}
    <path d={`M ${x} ${y - h} L ${x + depth} ${y - h - 26} L ${x + w + depth} ${y - h - 26} L ${x + w} ${y - h} Z`} {...inked("#EFE6CF", 5)} />
    {/* cover */}
    <rect x={x} y={y - h} width={w} height={h} rx={6} {...inked(colors.paper, 5)} />
    <rect x={x + 16} y={y - h + 16} width={w - 32} height={h - 32} rx={4} fill="none" stroke={palette.ink} strokeWidth={3} />
    <text x={x + w / 2} y={y - h + 84} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={44} fill={colors.ink} letterSpacing={4}>
      {kicker}
    </text>
    <text x={x + w / 2} y={y - h + 196} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={120} fill={colors.ink} letterSpacing={-3}>
      {title}
    </text>
    <path d={`M ${x + 40} ${y - h + 222} L ${x + w - 40} ${y - h + 222}`} stroke={palette.ink} strokeWidth={6} />
    {lines.length ? (
      <g>
        <rect x={x + 32} y={y - h + 250} width={w - 64} height={lines.length * 42 + 30} rx={6} fill={colors.lamp} stroke={palette.ink} strokeWidth={4} />
        {lines.map((l, i) => (
          <text key={i} x={x + w / 2} y={y - h + 296 + i * 42} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={34} fill={colors.ink} letterSpacing={-1}>
            {l}
          </text>
        ))}
      </g>
    ) : null}
  </g>
);

/** A three-pronged fork that knows it breaks the rules: shifty eyes, tiptoe feet. (x, y) = centre. */
export const GuiltyFork: React.FC<{ x: number; y: number; scale?: number; rotate?: number; look?: number }> = ({ x, y, scale = 1, rotate = 12, look = -1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* tiptoe legs */}
    <path d="M -12 150 L -22 196 L -40 200 M 12 150 L 20 192 L 40 190" fill="none" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -14 -30 C -18 40 -14 110 -12 150 Q 0 162 12 150 C 14 110 18 40 14 -30 Z" {...inked("#C9CED3")} />
    <path d="M -50 -190 L -50 -90 C -50 -50 -30 -30 0 -30 C 30 -30 50 -50 50 -90 L 50 -190 L 30 -190 L 30 -100 L 10 -100 L 10 -190 L -10 -190 L -10 -100 L -30 -100 L -30 -190 Z" {...inked("#DDE2E6")} />
    <ellipse cx={-17} cy={-66} rx={12} ry={14} fill={colors.paper} stroke={palette.ink} strokeWidth={3.5} />
    <ellipse cx={17} cy={-66} rx={12} ry={14} fill={colors.paper} stroke={palette.ink} strokeWidth={3.5} />
    <circle cx={-17 + look * 5} cy={-64} r={6} fill={palette.ink} />
    <circle cx={17 + look * 5} cy={-64} r={6} fill={palette.ink} />
    <path d="M -30 -88 L -6 -82 M 30 -88 L 6 -82" stroke={palette.ink} strokeWidth={5} strokeLinecap="round" />
    <path d="M -10 -42 Q 0 -48 10 -42" fill="none" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
    <path d="M 62 -120 C 70 -108 72 -100 62 -92 C 52 -100 54 -108 62 -120 Z" fill="#BFE3F2" stroke={palette.ink} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
);

/** Half a banana, peeking. (x, y) = the cut end's centre; the banana curves up and to the right. */
export const HidingBanana: React.FC<{ x: number; y: number; scale?: number; rotate?: number; look?: number }> = ({ x, y, scale = 1, rotate = 0, look = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M -34 0 C -30 -70 0 -150 70 -200 L 96 -180 C 60 -130 44 -70 40 0 Z" {...inked("#F4D03F")} />
    <path d="M 70 -200 L 80 -222 L 100 -212 L 96 -180 Z" {...inked("#7A4A32")} />
    <ellipse cx={3} cy={0} rx={37} ry={11} {...inked("#FBF1C8")} />
    <ellipse cx={10} cy={-70} rx={12} ry={14} fill={colors.paper} stroke={palette.ink} strokeWidth={3.5} />
    <ellipse cx={40} cy={-78} rx={11} ry={13} fill={colors.paper} stroke={palette.ink} strokeWidth={3.5} />
    <circle cx={10 + look * 5} cy={-68} r={6} fill={palette.ink} />
    <circle cx={40 + look * 5} cy={-76} r={6} fill={palette.ink} />
    <path d="M 0 -94 L 22 -92 M 34 -98 L 54 -100" stroke={palette.ink} strokeWidth={5} strokeLinecap="round" />
    <path d="M 14 -42 Q 24 -36 36 -44" fill="none" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
  </g>
);
