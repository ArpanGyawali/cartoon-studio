// Props needed by the Case #001 beats (episodes/001-emu-war/beats.json). All are our drawings.
// - Crate1932: 1932 ammunition crate stencilled with the round count; lid pops open; optional guns.
// - RoundsCounter: the "10,000 rounds" graphic (counter ticks up, cartridges pop in rows).
// - MapTag: folder tab "W. AUSTRALIA 1932" (a tab, not a map; never present a drawing as a real map).
// - CalendarTile: tear-off date tile that flips between pages (Case #001: NOV 13 -> DEC 10).
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { colors, fonts, palette } from "../theme";
import { springAt } from "../lib/springs";
import { inked } from "../rigs/RigFrame";
import { LewisGun } from "./ArmyTruck1932";

const WOOD = "#A67C4E";
const WOOD_DARK = "#7E5A36";
const STENCIL = "#2B2B2B";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export const Crate1932: React.FC<{
  /** Bottom-centre position, px. */
  x: number;
  y: number;
  scale?: number;
  rounds?: number;
  /** Frame (relative) the crate pops in. */
  at?: number;
  /** Frame (relative) the lid flips open. */
  openAt?: number;
  /** Two Lewis-style guns pop in beside it. */
  guns?: boolean;
}> = ({ x, y, scale = 1, rounds = 10000, at = 0, openAt, guns = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springAt(frame, fps, at, "pop");
  const open = openAt !== undefined ? springAt(frame, fps, openAt, "pop") : 0;
  const W = 300;
  const H = 180;
  return (
    <div style={{ position: "absolute", left: x - (W / 2) * scale, top: y - (H + 120) * scale, width: W * scale, height: (H + 120) * scale }}>
      <svg viewBox={`-170 -${H + 120} ${W + 40} ${H + 130}`} width={(W + 40) * scale} height={(H + 130) * scale} style={{ overflow: "visible", scale: String(0.4 + 0.6 * pop), transformOrigin: "50% 100%", opacity: Math.min(1, pop * 3) }}>
        {/* straw */}
        {open > 0.2
          ? Array.from({ length: 9 }).map((_, i) => (
              <path key={i} d={`M ${-120 + i * 30} ${-H} L ${-128 + i * 30 + (i % 3) * 8} ${-H - 26 - (i % 4) * 8 * open}`} stroke="#E3C26A" strokeWidth={6} strokeLinecap="round" />
            ))
          : null}
        {/* box */}
        <rect x={-150} y={-H} width={W} height={H} rx={6} {...inked(WOOD)} />
        {[-H + 60, -H + 120].map((yy) => (
          <path key={yy} d={`M -148 ${yy} L 148 ${yy}`} stroke={WOOD_DARK} strokeWidth={4} />
        ))}
        <rect x={-150} y={-H} width={26} height={H} {...inked(WOOD_DARK, 3)} />
        <rect x={124} y={-H} width={26} height={H} {...inked(WOOD_DARK, 3)} />
        <text x={0} y={-H + 52} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={30} fill={STENCIL} letterSpacing={2}>
          AMMUNITION
        </text>
        <text x={0} y={-H + 112} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={44} fill={STENCIL}>
          {`${fmt(rounds)} RDS`}
        </text>
        <text x={0} y={-H + 160} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={22} fill={STENCIL} letterSpacing={3}>
          1932
        </text>
        {/* lid, hinged at the back edge */}
        <g transform={`translate(${-150 - 20 * open} ${-H - 70 * open}) rotate(${-14 * open} 0 0)`}>
          <rect x={0} y={-22} width={W} height={22} rx={5} {...inked(WOOD)} />
          {open > 0.1 ? <path d={`M 0 0 L ${W} 0 L ${W - 10} ${16 * open} L 10 ${16 * open} Z`} {...inked(WOOD_DARK, 3)} /> : null}
        </g>
      </svg>
      {guns ? (
        <svg
          viewBox="-180 -80 360 160"
          width={300 * scale}
          height={134 * scale}
          style={{
            position: "absolute",
            left: W * scale * 0.92,
            top: (H + 120) * scale - 150 * scale,
            overflow: "visible",
            scale: String(springAt(frame, fps, (openAt ?? at) + 4, "pop")),
            transformOrigin: "0% 100%",
          }}
        >
          <LewisGun x={0} y={-34} scale={0.95} rotate={-4} />
          <LewisGun x={8} y={30} scale={0.95} rotate={3} />
        </svg>
      ) : null}
    </div>
  );
};

export const RoundsCounter: React.FC<{
  /** Centre position, px. */
  x: number;
  y: number;
  target?: number;
  label?: string;
  at?: number;
  frames?: number;
}> = ({ x, y, target = 10000, label = "ROUNDS", at = 0, frames = 24 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springAt(frame, fps, at, "pop");
  const n = interpolate(frame, [at, at + frames], [0, target], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cols = 10;
  const rows = 3;
  const shown = Math.floor((n / target) * cols * rows);
  return (
    <div
      style={{
        position: "absolute",
        left: x - 300,
        top: y - 170,
        width: 600,
        height: 340,
        scale: String(0.6 + 0.4 * pop),
        opacity: Math.min(1, pop * 3),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: colors.paper,
          border: `6px solid ${colors.ink}`,
          borderRadius: 24,
          padding: "10px 34px 18px",
          boxShadow: `8px 10px 0 rgba(0,0,0,0.35)`,
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: fonts.mono, fontWeight: 800, fontSize: 104, lineHeight: 1, color: colors.ink, fontVariantNumeric: "tabular-nums" }}>
          {fmt(n)}
        </div>
        <div style={{ fontFamily: fonts.mono, fontWeight: 800, fontSize: 40, color: colors.stamp, WebkitTextStroke: `1.5px ${colors.ink}` }}>{label}</div>
        <svg width={460} height={rows * 34} viewBox={`0 0 ${cols * 46} ${rows * 34}`} style={{ marginTop: 8 }}>
          {Array.from({ length: cols * rows }).map((_, i) => {
            const cx = (i % cols) * 46 + 23;
            const cy = Math.floor(i / cols) * 34 + 17;
            const on = i < shown;
            return (
              <g key={i} opacity={on ? 1 : 0.15}>
                <rect x={cx - 7} y={cy - 4} width={14} height={18} rx={2} fill="#C9A24A" stroke={colors.ink} strokeWidth={2.5} />
                <path d={`M ${cx - 7} ${cy - 4} Q ${cx} ${cy - 18} ${cx + 7} ${cy - 4} Z`} fill="#B07A3A" stroke={colors.ink} strokeWidth={2.5} />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export const MapTag: React.FC<{
  /** Top-left, px. */
  x: number;
  y: number;
  text?: string;
  rotate?: number;
  at?: number;
  scale?: number;
}> = ({ x, y, text = "W. AUSTRALIA 1932", rotate = -3, at = 0, scale = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springAt(frame, fps, at, "pop");
  const W = 470;
  const H = 96;
  return (
    <svg
      viewBox={`-12 -12 ${W + 24} ${H + 24}`}
      width={(W + 24) * scale}
      height={(H + 24) * scale}
      style={{
        position: "absolute",
        left: x,
        top: y,
        overflow: "visible",
        rotate: `${rotate}deg`,
        scale: String(0.5 + 0.5 * pop),
        opacity: Math.min(1, pop * 3),
        transformOrigin: "0% 100%",
      }}
    >
      {/* folder tab shape with a paper rim so it reads on any background */}
      <path d={`M 0 ${H} L 22 0 L ${W - 22} 0 L ${W} ${H} Z`} fill="none" stroke={colors.paper} strokeWidth={14} strokeLinejoin="round" />
      <path d={`M 0 ${H} L 22 0 L ${W - 22} 0 L ${W} ${H} Z`} {...inked(palette.folder)} />
      <rect x={38} y={18} width={W - 76} height={H - 30} rx={6} {...inked(colors.paper)} />
      {/* tiny wheat sprig */}
      <g transform="translate(52 76) scale(0.8)">
        <path d="M 0 0 Q 4 -22 10 -40" stroke={palette.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={6 + i * 2} cy={-18 - i * 10} rx={4} ry={8} fill="#E3B54F" stroke={palette.ink} strokeWidth={2} transform={`rotate(${20} ${6 + i * 2} ${-18 - i * 10})`} />
        ))}
      </g>
      <text x={W / 2 + 22} y={H / 2 + 14} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={34} fill={colors.ink}>
        {text}
      </text>
    </svg>
  );
};

export const CalendarTile: React.FC<{
  x: number;
  y: number;
  /** Pages in order; each flips in at its frame. */
  pages: { at: number; top: string; big: string }[];
  scale?: number;
}> = ({ x, y, pages, scale = 1 }) => {
  const frame = useCurrentFrame();
  let idx = 0;
  for (let i = 0; i < pages.length; i++) if (frame >= pages[i].at) idx = i;
  const cur = pages[idx];
  const flip = interpolate(frame, [cur.at, cur.at + 6], [90, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 200 * scale, height: 220 * scale, perspective: 600 }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          background: colors.paper,
          border: `${5 * scale}px solid ${colors.ink}`,
          borderRadius: 14 * scale,
          overflow: "hidden",
          rotate: `x ${flip}deg`,
          transformOrigin: "50% 0%",
          boxShadow: "6px 8px 0 rgba(0,0,0,0.35)",
          textAlign: "center",
        }}
      >
        <div style={{ background: colors.stamp, color: colors.paper, fontFamily: fonts.mono, fontWeight: 800, fontSize: 40 * scale, padding: `${4 * scale}px 0`, borderBottom: `${5 * scale}px solid ${colors.ink}` }}>
          {cur.top}
        </div>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: (cur.big.length > 2 ? 78 : 104) * scale, lineHeight: 1.55, color: colors.ink }}>{cur.big}</div>
      </div>
    </div>
  );
};
