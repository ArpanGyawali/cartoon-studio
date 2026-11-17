// Props for concert / backstage stories (first used in Case #002). All flat fills with ink outlines,
// drawn as SVG groups in frame px. Nothing carries a real band's name or logo.
import React, { useId } from "react";
import { random } from "remotion";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

/** A gig poster. (x, y) = centre. `children` are drawn in poster space (origin at the centre). */
export const RockPoster: React.FC<{ x: number; y: number; w?: number; h?: number; rotate?: number; lines?: [string, string]; children?: React.ReactNode }> = ({
  x,
  y,
  w = 560,
  h = 780,
  rotate = -2,
  lines = ["ROCK", "CONCERT"],
  children,
}) => {
  const clip = `poster${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <defs>
      <clipPath id={clip}>
        <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} />
      </clipPath>
    </defs>
    <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} fill="rgba(0,0,0,0.3)" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} {...inked(colors.lamp, 5)} />
    <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} fill="none" stroke={palette.ink} strokeWidth={4} />
    {/* sunburst behind the act */}
    {Array.from({ length: 12 }).map((_, i) => {
      const a0 = (i / 12) * Math.PI * 2;
      const a1 = a0 + Math.PI / 12;
      const R = w * 0.62;
      const cy = h * 0.2;
      return <path key={i} d={`M 0 ${cy} L ${Math.cos(a0) * R} ${cy + Math.sin(a0) * R} L ${Math.cos(a1) * R} ${cy + Math.sin(a1) * R} Z`} fill={palette.lampDeep} clipPath={`url(#${clip})`} />;
    })}
    <rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h * 0.38} fill={colors.lamp} />
    <text x={0} y={-h / 2 + h * 0.2} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={w * 0.33} fill={colors.ink} letterSpacing={2}>
      {lines[0]}
    </text>
    <text x={0} y={-h / 2 + h * 0.34} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={w * 0.2} fill={colors.ink} letterSpacing={1}>
      {lines[1]}
    </text>
    {children}
    {/* pins */}
    {[
      [-w / 2 + 30, -h / 2 + 30],
      [w / 2 - 30, -h / 2 + 30],
    ].map(([px, py], i) => (
      <circle key={i} cx={px} cy={py} r={10} {...inked(colors.stamp, 3.5)} />
    ))}
  </g>
  );
};

/** Old brass balance scales. (x, y) = centre of the base. `tilt` in degrees (+ = right pan down). */
export const BalanceScales: React.FC<{
  x: number;
  y: number;
  beam?: number;
  height?: number;
  tilt?: number;
  leftLabel: string;
  rightLabel: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
}> = ({ x, y, beam = 680, height = 760, tilt = 0, leftLabel, rightLabel, left, right }) => {
  const BR = "#C9A24A";
  const BRD = "#A8842F";
  const top = y - height;
  const r = (tilt * Math.PI) / 180;
  const end = (s: 1 | -1) => ({ x: x + s * (beam / 2) * Math.cos(r), y: top + s * (beam / 2) * Math.sin(r) });
  const drop = 330;
  const pan = (s: 1 | -1, label: string, content?: React.ReactNode) => {
    const e = end(s);
    const py = e.y + drop;
    return (
      <g>
        <path d={`M ${e.x} ${e.y} L ${e.x - 120} ${py} M ${e.x} ${e.y} L ${e.x + 120} ${py}`} stroke={palette.ink} strokeWidth={5} strokeDasharray="14 7" />
        <g transform={`translate(${e.x} ${py})`}>{content}</g>
        <path d={`M ${e.x - 140} ${py} L ${e.x + 140} ${py} C ${e.x + 120} ${py + 66} ${e.x - 120} ${py + 66} ${e.x - 140} ${py} Z`} {...inked(BR, 5)} />
        <rect x={e.x - 104} y={py + 76} width={208} height={82} rx={8} {...inked(colors.paper)} />
        <text x={e.x} y={py + 140} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={66} fill={colors.ink}>
          {label}
        </text>
        <path d={`M ${e.x - 60} ${py + 50} L ${e.x - 60} ${py + 76} M ${e.x + 60} ${py + 50} L ${e.x + 60} ${py + 76}`} stroke={palette.ink} strokeWidth={4} />
        <circle cx={e.x} cy={e.y} r={13} {...inked(BRD)} />
      </g>
    );
  };
  return (
    <g>
      <path d={`M ${x - 150} ${y} L ${x + 150} ${y} L ${x + 110} ${y - 50} L ${x - 110} ${y - 50} Z`} {...inked(BRD, 5)} />
      <path d={`M ${x - 18} ${y - 50} L ${x - 12} ${top + 10} L ${x + 12} ${top + 10} L ${x + 18} ${y - 50} Z`} {...inked(BR, 5)} />
      <circle cx={x} cy={y - height * 0.45} r={26} {...inked(BR, 5)} />
      {/* beam */}
      <g transform={`rotate(${tilt} ${x} ${top})`}>
        <rect x={x - beam / 2} y={top - 13} width={beam} height={26} rx={13} {...inked(BR, 5)} />
        <path d={`M ${x - 9} ${top - 6} L ${x} ${top - 96} L ${x + 9} ${top - 6} Z`} {...inked(BRD)} />
      </g>
      <circle cx={x} cy={top} r={24} {...inked(BRD, 5)} />
      {pan(-1, leftLabel, left)}
      {pan(1, rightLabel, right)}
    </g>
  );
};

/** A touring wardrobe case standing open. (x, y) = top-left of the box; `children` stand inside it. */
export const RoadCaseOpen: React.FC<{ x: number; y: number; w: number; h: number; stencil?: string; children?: React.ReactNode }> = ({ x, y, w, h, stencil = "CREW", children }) => {
  const EDGE = "#C9CED3";
  const BLACK = "#2F3138";
  const door = 96;
  const corner = (cx: number, cy: number) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={22} {...inked(EDGE)} />;
  return (
    <g>
      {/* open doors, swung out to each side */}
      <path d={`M ${x} ${y + 70} L ${x - door} ${y + 20} L ${x - door} ${y + h + 40} L ${x} ${y + h} Z`} {...inked(BLACK, 5)} />
      <path d={`M ${x + w} ${y + 70} L ${x + w + door} ${y + 20} L ${x + w + door} ${y + h + 40} L ${x + w} ${y + h} Z`} {...inked(BLACK, 5)} />
      <path d={`M ${x - door + 16} ${y + 60} L ${x - door + 16} ${y + h + 6}`} stroke={EDGE} strokeWidth={8} />
      <path d={`M ${x + w + door - 16} ${y + 60} L ${x + w + door - 16} ${y + h + 6}`} stroke={EDGE} strokeWidth={8} />
      {/* box */}
      <rect x={x} y={y} width={w} height={h} rx={10} {...inked(BLACK, 6)} />
      <rect x={x + 30} y={y + 100} width={w - 60} height={h - 130} {...inked("#D9C7A0", 5)} />
      <rect x={x + 30} y={y + 100} width={w - 60} height={46} fill="rgba(0,0,0,0.18)" />
      <rect x={x + 30} y={y + h - 76} width={w - 60} height={46} {...inked("#B89C6C", 4)} />
      <rect x={x} y={y} width={w} height={22} rx={8} {...inked(EDGE, 4)} />
      <rect x={x} y={y + h - 22} width={w} height={22} rx={8} {...inked(EDGE, 4)} />
      <text x={x + w / 2} y={y + 80} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={58} fill={colors.paper} letterSpacing={14}>
        {stencil}
      </text>
      {children}
      {[
        [x, y],
        [x + w, y],
        [x, y + h],
        [x + w, y + h],
      ].map(([cx, cy]) => corner(cx, cy))}
    </g>
  );
};

/** A hard hat. (x, y) = centre of the brim's underside. */
export const HardHat: React.FC<{ x: number; y: number; scale?: number; rotate?: number }> = ({ x, y, scale = 1, rotate = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M -100 -10 C -100 -110 -50 -150 0 -150 C 50 -150 100 -110 100 -10 Z" {...inked("#F4C430", 5)} />
    <path d="M -16 -150 C -22 -100 -22 -50 -20 -10 L 20 -10 C 22 -50 22 -100 16 -150 Z" {...inked("#F9DC6B", 4)} />
    <path d="M -130 -10 L 130 -10 C 136 8 128 22 110 22 L -110 22 C -128 22 -136 8 -130 -10 Z" {...inked("#F4C430", 5)} />
  </g>
);

/** A fire extinguisher. (x, y) = centre of the base. */
export const Extinguisher: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M 34 -330 C 90 -330 110 -280 96 -200" fill="none" stroke={palette.ink} strokeWidth={18} strokeLinecap="round" />
    <path d="M 34 -330 C 90 -330 110 -280 96 -200" fill="none" stroke="#3A3F47" strokeWidth={9} strokeLinecap="round" />
    <path d="M -62 -280 C -62 -310 -36 -322 0 -322 C 36 -322 62 -310 62 -280 L 62 -10 Q 0 6 -62 -10 Z" {...inked("#D8402E", 5)} />
    <rect x={-22} y={-352} width={44} height={34} rx={6} {...inked("#8C949A")} />
    <path d="M -50 -372 L 40 -372 L 40 -350 L -30 -350 Z" {...inked(palette.ink)} />
    <rect x={-46} y={-220} width={92} height={110} rx={6} {...inked(colors.paper, 3.5)} />
    <path d="M -10 -200 C 14 -180 16 -160 0 -132 C -22 -150 -22 -176 -10 -200 Z" {...inked("#F0822B", 3)} />
  </g>
);

/** A slab of lasagna sliding down a wall on its own sauce. (x, y) = slab centre; the trail starts at `fromY`. */
export const LasagnaSlide: React.FC<{ x: number; y: number; fromY: number; w?: number }> = ({ x, y, fromY, w = 250 }) => (
  <g>
    {/* the smear it leaves: a soft streak, no outline, under a splat where it first hit */}
    <path d={`M ${x - w * 0.2} ${fromY} C ${x - w * 0.27} ${fromY + (y - fromY) * 0.35} ${x - w * 0.15} ${fromY + (y - fromY) * 0.65} ${x - w * 0.23} ${y} L ${x + w * 0.23} ${y} C ${x + w * 0.14} ${fromY + (y - fromY) * 0.65} ${x + w * 0.28} ${fromY + (y - fromY) * 0.35} ${x + w * 0.2} ${fromY} Z`} fill="#D9563C" opacity={0.62} />
    <path d={`M ${x - w * 0.06} ${fromY + 30} C ${x - w * 0.1} ${fromY + (y - fromY) * 0.5} ${x - w * 0.02} ${fromY + (y - fromY) * 0.7} ${x - w * 0.06} ${y - 40}`} fill="none" stroke="#F2B49B" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    <path d={`M ${x - w * 0.36} ${fromY - 6} L ${x - w * 0.2} ${fromY - 30} L ${x - w * 0.08} ${fromY - 62} L ${x + w * 0.06} ${fromY - 34} L ${x + w * 0.26} ${fromY - 52} L ${x + w * 0.3} ${fromY - 8} L ${x + w * 0.46} ${fromY + 14} L ${x + w * 0.24} ${fromY + 36} L ${x - w * 0.02} ${fromY + 26} L ${x - w * 0.24} ${fromY + 40} Z`} fill="#C9432B" stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={x - w * 0.52} cy={fromY + 40} r={10} fill="#C9432B" stroke={palette.ink} strokeWidth={3.5} />
    <circle cx={x + w * 0.56} cy={fromY - 30} r={8} fill="#C9432B" stroke={palette.ink} strokeWidth={3.5} />
    <path d={`M ${x + w * 0.2} ${fromY + 150} l 0 46`} stroke="#C9432B" strokeWidth={9} strokeLinecap="round" />
    <g transform={`translate(${x} ${y}) rotate(-4)`}>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-w / 2} y={-52 + i * 40} width={w} height={22} rx={8} {...inked("#F2D48A")} />
          <rect x={-w / 2 + 6} y={-32 + i * 40} width={w - 12} height={20} rx={8} {...inked("#C9432B", 3.5)} />
        </g>
      ))}
      <path d={`M ${-w / 2 - 6} -58 C ${-w / 4} -84 ${w / 4} -84 ${w / 2 + 6} -58 L ${w / 2 + 6} -40 C ${w / 4} -52 ${-w / 4} -52 ${-w / 2 - 6} -40 Z`} {...inked("#F6E3A1")} />
      <path d={`M ${w * 0.3} -44 C ${w * 0.32} -10 ${w * 0.36} 10 ${w * 0.3} 30`} fill="none" stroke="#F6E3A1" strokeWidth={14} strokeLinecap="round" />
    </g>
  </g>
);

/** A cushion bursting into feathers. (x, y) = centre. */
export const FeatherBurst: React.FC<{ x: number; y: number; r?: number; seed?: string; cushion?: string }> = ({ x, y, r = 190, seed = "burst", cushion = "#E0892B" }) => (
  <g>
    <g transform={`translate(${x} ${y}) rotate(-18)`}>
      <path d="M -80 -50 Q 0 -72 80 -50 Q 96 0 80 50 Q 30 62 10 30 L -6 58 Q -60 62 -80 50 Q -96 0 -80 -50 Z" {...inked(cushion)} />
      <path d="M 10 30 L 0 -6 L 24 -22" fill="none" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {Array.from({ length: 16 }).map((_, i) => {
      const a = (i / 16) * Math.PI * 2 + random(`${seed}-a${i}`) * 0.3;
      const d = r * (0.5 + random(`${seed}-d${i}`) * 0.5);
      const fx = x + Math.cos(a) * d;
      const fy = y + Math.sin(a) * d * 0.85;
      return (
        <g key={i} transform={`translate(${fx} ${fy}) rotate(${random(`${seed}-r${i}`) * 360})`}>
          <path d="M -22 0 Q 0 -15 22 0 Q 0 15 -22 0 Z" {...inked(colors.paper, 3.5)} />
          <path d="M -22 0 L 22 0" stroke={palette.ink} strokeWidth={2.5} />
        </g>
      );
    })}
  </g>
);

/** A paper plane. (x, y) = nose; it points along `rotate` (0 = right). */
export const PaperPlane: React.FC<{ x: number; y: number; rotate?: number; scale?: number; mark?: boolean }> = ({ x, y, rotate = 0, scale = 1, mark = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M 0 0 L -150 -56 L -118 -6 Z" {...inked(colors.paper)} />
    <path d="M 0 0 L -118 -6 L -134 40 Z" {...inked("#E4DCC8")} />
    <path d="M 0 0 L -150 34 L -118 -6 Z" {...inked(colors.paper)} />
    {mark ? <path d="M -108 -30 L -60 -18" stroke={colors.stamp} strokeWidth={5} strokeLinecap="round" /> : null}
    <path d="M -116 -20 L -78 -10 M -110 14 L -70 8" stroke="#B9B09A" strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** A wire waste bin. (x, y) = centre of the base. */
export const WasteBin: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={-150} rx={74} ry={16} {...inked("#5E6B6C")} />
    <path d="M -74 -150 L -54 -6 Q 0 8 54 -6 L 74 -150 Q 0 -124 -74 -150 Z" {...inked("#8C9A9B")} />
    {[-44, -22, 0, 22, 44].map((dx) => (
      <path key={dx} d={`M ${dx * 1.3} -132 L ${dx} -6`} stroke={palette.ink} strokeWidth={3} opacity={0.6} />
    ))}
    <path d="M -66 -96 Q 0 -74 66 -96 M -60 -50 Q 0 -30 60 -50" fill="none" stroke={palette.ink} strokeWidth={3} opacity={0.6} />
  </g>
);

/** Rotating warning-light beams (the candy as a siren). (x, y) = centre. Draw the object on top. */
export const WarningBeams: React.FC<{ x: number; y: number; r?: number; spin?: number }> = ({ x, y, r = 230, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}>
    <circle cx={0} cy={0} r={r * 0.5} fill={colors.lamp} opacity={0.9} />
    {Array.from({ length: 8 }).map((_, i) => {
      const a0 = (i / 8) * Math.PI * 2;
      const a1 = a0 + Math.PI / 9;
      return (
        <path
          key={i}
          d={`M ${Math.cos(a0) * r * 0.36} ${Math.sin(a0) * r * 0.36} L ${Math.cos(a0 - 0.05) * r} ${Math.sin(a0 - 0.05) * r} L ${Math.cos(a1 + 0.05) * r} ${Math.sin(a1 + 0.05) * r} L ${Math.cos(a1) * r * 0.36} ${Math.sin(a1) * r * 0.36} Z`}
          {...inked(i % 2 ? colors.lamp : colors.stamp, 4)}
        />
      );
    })}
  </g>
);

/** A stage lighting truss between x0 and x1; y = its top. */
export const StageTruss: React.FC<{ x0: number; x1: number; y: number; h?: number }> = ({ x0, x1, y, h = 70 }) => {
  const n = Math.round((x1 - x0) / 80);
  const step = (x1 - x0) / n;
  return (
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={h} fill="none" stroke={palette.ink} strokeWidth={15} />
      <rect x={x0} y={y} width={x1 - x0} height={h} fill="none" stroke="#C9CED3" strokeWidth={7} />
      {Array.from({ length: n }).map((_, i) => (
        <g key={i}>
          <path d={`M ${x0 + i * step} ${y + h} L ${x0 + (i + 0.5) * step} ${y} L ${x0 + (i + 1) * step} ${y + h}`} fill="none" stroke={palette.ink} strokeWidth={11} strokeLinejoin="round" />
          <path d={`M ${x0 + i * step} ${y + h} L ${x0 + (i + 0.5) * step} ${y} L ${x0 + (i + 1) * step} ${y + h}`} fill="none" stroke="#C9CED3" strokeWidth={5} strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
};

/** A chain hoist hanging from (x, y0) down to a hook at y1. */
export const ChainHoist: React.FC<{ x: number; y0: number; y1: number }> = ({ x, y0, y1 }) => (
  <g>
    {Array.from({ length: Math.floor((y1 - y0 - 60) / 30) }).map((_, i) => (
      <ellipse key={i} cx={x} cy={y0 + 70 + i * 30} rx={i % 2 ? 6 : 12} ry={19} fill="none" stroke={palette.ink} strokeWidth={7} />
    ))}
    <rect x={x - 40} y={y0} width={80} height={62} rx={10} {...inked("#F0822B", 5)} />
    <path d={`M ${x} ${y1 - 14} L ${x} ${y1 + 10} C ${x} ${y1 + 44} ${x - 40} ${y1 + 44} ${x - 38} ${y1 + 14}`} fill="none" stroke={palette.ink} strokeWidth={13} strokeLinecap="round" />
    <path d={`M ${x} ${y1 - 14} L ${x} ${y1 + 10} C ${x} ${y1 + 44} ${x - 40} ${y1 + 44} ${x - 38} ${y1 + 14}`} fill="none" stroke="#C9CED3" strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** A power distro box with a fat plug and cable. (x, y) = bottom-left of the box. */
export const PowerDistro: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 210, h = 190 }) => (
  <g>
    <path d={`M ${x + w + 150} ${y - 10} C ${x + w + 80} ${y + 14} ${x + w + 60} ${y - h * 0.5} ${x + w + 20} ${y - h * 0.5}`} fill="none" stroke={palette.ink} strokeWidth={24} strokeLinecap="round" />
    <path d={`M ${x + w + 150} ${y - 10} C ${x + w + 80} ${y + 14} ${x + w + 60} ${y - h * 0.5} ${x + w + 20} ${y - h * 0.5}`} fill="none" stroke="#F0822B" strokeWidth={13} strokeLinecap="round" />
    <rect x={x} y={y - h} width={w} height={h} rx={12} {...inked("#55627A", 5)} />
    <rect x={x + w - 14} y={y - h * 0.5 - 34} width={50} height={68} rx={10} {...inked("#2F3138")} />
    {[0, 1].map((i) => (
      <g key={i}>
        <circle cx={x + 52 + i * 72} cy={y - h + 62} r={24} {...inked("#2F3138")} />
        <circle cx={x + 52 + i * 72} cy={y - h + 62} r={8} fill={colors.lamp} />
      </g>
    ))}
    <rect x={x + 24} y={y - 70} width={w - 80} height={40} rx={6} {...inked(colors.lamp, 3.5)} />
    <path d={`M ${x + 40} ${y - 50} l 20 -12 l -4 12 l 16 0 l -22 14 l 4 -14 z`} fill={palette.ink} />
  </g>
);

/** A stencilled plate, e.g. WEIGHT LIMIT. (x, y) = centre. */
export const SignPlate: React.FC<{ x: number; y: number; lines: string[]; size?: number; rotate?: number; fill?: string }> = ({ x, y, lines, size = 54, rotate = -2, fill = colors.lamp }) => {
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + 60;
  const h = lines.length * size * 1.08 + 40;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} {...inked(fill, 5)} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={5} fill="none" stroke={palette.ink} strokeWidth={3} />
      {lines.map((l, i) => (
        <text key={i} x={0} y={-h / 2 + 20 + size * 1.08 * (i + 0.8)} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={size} fill={colors.ink}>
          {l}
        </text>
      ))}
    </g>
  );
};

/** A rubber chicken, limp. (x, y) = where its belly rests; the head hangs off to the right. */
export const RubberChicken: React.FC<{ x?: number; y?: number; scale?: number; rotate?: number }> = ({ x = 0, y = 0, scale = 1, rotate = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* legs dangling off the left */}
    <path d="M -92 -30 L -150 -8 L -168 14 M -150 -8 L -176 -10 M -150 -8 L -160 -34 M -84 -18 L -136 20 L -150 46 M -136 20 L -162 26 M -136 20 L -132 46" fill="none" stroke={palette.ink} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -92 -30 L -150 -8 L -168 14 M -150 -8 L -176 -10 M -150 -8 L -160 -34 M -84 -18 L -136 20 L -150 46 M -136 20 L -162 26 M -136 20 L -132 46" fill="none" stroke="#F0822B" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    {/* body and long neck */}
    <path d="M -100 -40 C -90 -96 -10 -104 40 -76 C 84 -66 112 -84 136 -104 C 150 -112 166 -98 158 -82 C 138 -44 96 -22 50 -14 C 0 6 -88 4 -100 -40 Z" {...inked("#F6D34A", 5)} />
    <path d="M -50 -60 C -20 -40 10 -40 30 -52" fill="none" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
    {/* head: comb, beak, a dazed eye */}
    <circle cx={160} cy={-104} r={34} {...inked("#F6D34A", 5)} />
    <path d="M 140 -132 C 138 -158 158 -160 160 -142 C 166 -164 188 -156 180 -134 Z" {...inked("#D8402E", 4)} />
    <path d="M 188 -112 L 226 -96 L 190 -88 Z" {...inked("#F0822B", 4)} />
    <path d="M 152 -112 l 16 14 m 0 -14 l -16 14" stroke={palette.ink} strokeWidth={5} strokeLinecap="round" />
    <path d="M 176 -78 C 182 -62 176 -52 168 -50" fill="none" stroke="#D8402E" strokeWidth={9} strokeLinecap="round" />
  </g>
);
