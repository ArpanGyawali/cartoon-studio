// Film F01 graphic inserts (no set): title card, newsreel frame, newspaper front page, world map with
// pins, cabaret stage, sepia flashback inset, split screen and quick-cut panels. Same soft palette.
import React from "react";
import { Glow, H, L, SignText, Veil, W, newsFont, periodFont } from "./common";
import { MonaLisa } from "./Paintings";

export const TitleCard: React.FC<{ title: string; sub?: string }> = ({ title, sub }) => (
  <g>
    <rect x={W / 2 - 640} y={H / 2 - 190} width={1280} height={380} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={6} opacity={0.96} />
    <rect x={W / 2 - 616} y={H / 2 - 166} width={1232} height={332} fill="none" stroke="#3A2E26" strokeWidth={2} />
    <SignText x={W / 2} y={H / 2 + 40} size={124} color="#2A211B" weight={900} spacing={6}>{title}</SignText>
    {sub ? <SignText x={W / 2} y={H / 2 + 120} size={34} color="#7A3A30" spacing={10}>{sub}</SignText> : null}
    <path d={`M ${W / 2 - 220} ${H / 2 - 100} L ${W / 2 + 220} ${H / 2 - 100}`} stroke="#9A2E2A" strokeWidth={4} />
  </g>
);

/** Newsreel look over any children: sepia tint, film-gate border with sprockets, a couple of scratches. */
export const Newsreel: React.FC<{ children: React.ReactNode; caption?: string }> = ({ children, caption }) => (
  <g>
    <g style={{ filter: "sepia(0.85) contrast(1.05) brightness(1.02)" }}>{children}</g>
    <rect width={W} height={H} fill="#E9D7A8" opacity={0.12} />
    <path d="M 420 0 L 410 1080 M 1500 0 L 1512 1080" stroke="#FFFFFF" strokeWidth={2} opacity={0.35} />
    <rect x={0} y={0} width={110} height={H} fill="#141210" />
    <rect x={W - 110} y={0} width={110} height={H} fill="#141210" />
    {Array.from({ length: 9 }).map((_, i) => (
      <g key={i}>
        <rect x={34} y={30 + i * 120} width={42} height={60} rx={8} fill="#E9E0CC" />
        <rect x={W - 76} y={30 + i * 120} width={42} height={60} rx={8} fill="#E9E0CC" />
      </g>
    ))}
    {caption ? (
      <g>
        <rect x={W / 2 - 400} y={56} width={800} height={86} fill="#141210" opacity={0.85} />
        <SignText x={W / 2} y={116} size={48} color="#F2E8CF" spacing={8}>{caption}</SignText>
      </g>
    ) : null}
  </g>
);

/** A period front page. `children` is drawn in the photo box (x 140..1000, y 330..900). */
export const NewspaperPage: React.FC<{ masthead: string; headline: string; sub?: string; children?: React.ReactNode; tilt?: number; x?: number; y?: number; s?: number }> = ({ masthead, headline, sub, children, tilt = -2, x = 260, y = 40, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <rect x={0} y={0} width={1400} height={1000} fill="#EFE6CC" stroke="#3A2E26" strokeWidth={5} />
    <text x={700} y={110} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={110} fill="#2A211B">{masthead}</text>
    <path d="M 40 140 L 1360 140 M 40 152 L 1360 152" stroke="#2A211B" strokeWidth={3} />
    <text x={700} y={248} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={84} fill="#2A211B">{headline}</text>
    {sub ? <text x={700} y={300} textAnchor="middle" fontFamily={newsFont} fontWeight={400} fontSize={38} fill="#3A2E26">{sub}</text> : null}
    <rect x={140} y={330} width={620} height={560} fill="#D8CCAE" stroke="#3A2E26" strokeWidth={3} />
    <g>{children}</g>
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M 800 ${350 + i * 38} L ${1340 - (i % 4) * 30} ${350 + i * 38}`} stroke="#A89878" strokeWidth={10} />)}
  </g>
);

/** World map with rumour pins (simple blob continents). */
export const WorldMap: React.FC<{ pins: { x: number; y: number; label: string }[] }> = ({ pins }) => (
  <g>
    <rect x={160} y={120} width={1600} height={840} rx={14} fill="#CFE0DA" stroke="#3A2E26" strokeWidth={5} />
    <path d="M 300 260 Q 420 200 560 260 Q 620 360 540 440 Q 480 520 420 470 Q 330 400 300 260 Z" fill="#E6D8B0" {...L} />
    <path d="M 520 520 Q 600 520 620 620 Q 600 760 540 820 Q 500 700 480 600 Z" fill="#E6D8B0" {...L} />
    <path d="M 860 240 Q 980 200 1060 250 Q 1040 320 960 330 Q 880 320 860 240 Z" fill="#E6D8B0" {...L} />
    <path d="M 900 360 Q 1000 350 1040 440 Q 1020 600 960 660 Q 900 560 880 460 Z" fill="#E6D8B0" {...L} />
    <path d="M 1060 220 Q 1300 160 1520 240 Q 1560 340 1440 420 Q 1240 440 1100 360 Z" fill="#E6D8B0" {...L} />
    <path d="M 1480 640 Q 1580 620 1620 700 Q 1560 760 1480 730 Z" fill="#E6D8B0" {...L} />
    <path d="M 1560 300 Q 1600 290 1610 340 Q 1590 380 1570 360 Z" fill="#E6D8B0" {...L} />
    {pins.map((p, i) => (
      <g key={i}>
        <path d={`M ${p.x} ${p.y} L ${p.x} ${p.y - 60}`} stroke="#3A2E26" strokeWidth={5} />
        <circle cx={p.x} cy={p.y - 64} r={18} fill="#C8323B" stroke="#1B1B1E" strokeWidth={4} />
        <rect x={p.x - 90} y={p.y + 6} width={180} height={44} rx={8} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={3} />
        <text x={p.x} y={p.y + 38} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={28} fill="#2A211B">{p.label}</text>
      </g>
    ))}
  </g>
);

export const CabaretStage: React.FC = () => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={2000} fill="#3A2238" />
    <Glow id="spot1" cx={960} cy={560} r={700} color="#FFE3A0" o={0.45} />
    <path d="M -100 -20 Q 300 160 0 1080 L -400 1080 L -400 -20 Z" fill="#9A2A3A" {...L} />
    <path d="M 2020 -20 Q 1620 160 1920 1080 L 2320 1080 L 2320 -20 Z" fill="#9A2A3A" {...L} />
    <path d="M -100 -20 Q 960 160 2020 -20 L 2020 60 Q 960 230 -100 60 Z" fill="#B8364A" {...L} />
    <rect x={-400} y={860} width={W + 800} height={60} fill="#7A4A30" {...L} />
    <rect x={-400} y={920} width={W + 800} height={300} fill="#2A1A20" />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={120 + i * 190} cy={880} r={12} fill="#FFE9A0" />)}
    <Veil color="#2A1A28" o={0.08} />
  </g>
);

/** Rounded inset panel (sepia flashback, quick-cut grid cells). Children drawn in a w x h box. */
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; sepia?: boolean; children: React.ReactNode; id: string; vb?: string }> = ({ x, y, w, h, sepia, children, id, vb }) => (
  <g>
    <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx={16} fill={sepia ? "#E9D7A8" : "#F7F3E9"} stroke="#1B1B1E" strokeWidth={6} />
    <svg x={x} y={y} width={w} height={h} viewBox={vb ?? `0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
      <clipPath id={`pc${id}`}><rect x={-4000} y={-4000} width={10000} height={10000} /></clipPath>
      <g style={sepia ? { filter: "sepia(0.8)" } : undefined} clipPath={`url(#pc${id})`}>{children}</g>
    </svg>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#1B1B1E" strokeWidth={5} />
  </g>
);

/** A Mona Lisa leaflet / postcard (paper card with her face). */
export const Leaflet: React.FC<{ x: number; y: number; s?: number; rot?: number; label?: string; look?: [number, number] }> = ({ x, y, s = 1, rot = 0, label = "RÉCOMPENSE", look = [0.5, 0] }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-96} width={140} height={192} fill="#EFE6CC" stroke="#3A2E26" strokeWidth={3} />
    <MonaLisa cx={0} cy={-8} w={78} frame="none" sepia look={look} />
    {label ? <text x={0} y={84} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={19} fill="#3A2E26">{label}</text> : null}
  </g>
);
