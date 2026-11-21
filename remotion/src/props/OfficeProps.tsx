// Office set dressing, drawn as SVG groups in set coordinates (1080x1920 design space).
// Every prop has a 4 px ink outline and flat fills. Positions are props so episodes can move them.
import React from "react";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";
import { CavemanMask } from "./CavemanMask";

/** Desk lamp: weighted base, two-part arm, cone shade aimed at the wall pool. (x, y) = base centre on the desk. */
export const DeskLamp: React.FC<{ x: number; y: number; on?: boolean; mirror?: boolean }> = ({ x, y, on = true, mirror = false }) => (
  <g transform={`translate(${x} ${y})${mirror ? " scale(-1 1)" : ""}`}>
    <ellipse cx={0} cy={-10} rx={70} ry={20} {...inked(palette.ink)} />
    <rect x={-60} y={-32} width={120} height={24} rx={10} {...inked("#2B5E66")} />
    <path d="M 0 -30 L 40 -190 L -20 -310" fill="none" stroke={palette.ink} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 0 -30 L 40 -190 L -20 -310" fill="none" stroke="#2B5E66" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={40} cy={-190} r={14} {...inked(palette.lamp)} />
    <g transform="translate(-20 -310) rotate(28)">
      <path d="M -26 -30 L 30 -30 L 74 46 L -70 46 Z" {...inked("#2B5E66")} />
      <ellipse cx={2} cy={46} rx={72} ry={14} {...inked(on ? palette.lampPale : palette.nightLight)} />
      <circle cx={2} cy={-34} r={10} {...inked(palette.lamp)} />
    </g>
  </g>
);

/** Wire in-tray with a stack of case files. (x, y) = bottom-left on the desk. */
export const InTray: React.FC<{ x: number; y: number; files?: number }> = ({ x, y, files = 4 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: files }).map((_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 6 - 3} ${-14 - i * 15}) rotate(${(i % 3) - 1})`}>
        <path d="M 10 0 L 16 -14 L 150 -14 L 156 0 Z" {...inked(i % 2 ? palette.folderDark : palette.folder)} />
        {i === files - 1 ? <rect x={26} y={-26} width={50} height={14} rx={3} {...inked(palette.folder)} /> : null}
      </g>
    ))}
    <path d="M 0 0 L 6 -50 L 160 -50 L 166 0 Z" fill="none" stroke={palette.ink} strokeWidth={10} strokeLinejoin="round" />
    <path d="M 0 0 L 6 -50 L 160 -50 L 166 0 Z" fill="none" stroke="#9FB6B3" strokeWidth={4} strokeLinejoin="round" />
    <path d="M 3 -25 L 163 -25" stroke="#9FB6B3" strokeWidth={4} />
  </g>
);

/** Rubber stamp on its pad. (x, y) = bottom centre. */
export const RubberStamp: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-46} y={-14} width={92} height={14} rx={4} {...inked(palette.ink)} />
    <rect x={-40} y={-12} width={80} height={6} rx={2} fill={palette.stamp} />
    <rect x={-30} y={-34} width={60} height={20} rx={4} {...inked(palette.stamp)} />
    <rect x={-8} y={-74} width={16} height={42} rx={6} {...inked(palette.deskDark)} />
    <ellipse cx={0} cy={-84} rx={24} ry={18} {...inked(palette.desk)} />
  </g>
);

/** Mug with a steam-free flat look and a tiny label. (x, y) = bottom centre. */
export const Mug: React.FC<{ x: number; y: number; label?: string }> = ({ x, y, label = "#1" }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 30 -60 C 62 -60 62 -18 30 -20" fill="none" stroke={palette.ink} strokeWidth={18} />
    <path d="M 30 -60 C 62 -60 62 -18 30 -20" fill="none" stroke={palette.paper} strokeWidth={9} />
    <path d="M -36 -84 L 36 -84 L 32 -4 Q 0 4 -32 -4 Z" {...inked(palette.paper)} />
    <ellipse cx={0} cy={-84} rx={36} ry={9} {...inked(palette.desk)} />
    <text x={0} y={-36} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={28} fill={palette.stamp}>
      {label}
    </text>
  </g>
);

/** Wall of small screens (CRT monitors in a cabinet). (x, y) = top-left. */
export const ScreenWall: React.FC<{
  x: number;
  y: number;
  cols?: number;
  rows?: number;
  frame?: number;
  lit?: number[];
  cellW?: number;
  cellH?: number;
}> = ({ x, y, cols = 3, rows = 2, frame = 0, lit = [0, 2, 4, 5, 7], cellW = 128, cellH = 98 }) => {
  const W = cellW;
  const H = cellH;
  const G = 14;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-22} y={-22} width={cols * (W + G) - G + 44} height={rows * (H + G) - G + 44} rx={14} {...inked(palette.nightLight)} />
      {Array.from({ length: rows * cols }).map((_, i) => {
        const cx = (i % cols) * (W + G);
        const cy = Math.floor(i / cols) * (H + G);
        const on = lit.includes(i);
        const scan = (frame * 3 + i * 23) % H;
        return (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <rect x={0} y={0} width={W} height={H} rx={16} {...inked(palette.nightDeep)} />
            <rect x={9} y={9} width={W - 18} height={H - 18} rx={12} fill={on ? palette.screenGlow : palette.screenOff} />
            {on ? (
              <g>
                <rect x={9} y={9 + Math.min(scan, H - 26)} width={W - 18} height={8} fill="#B9EDE3" opacity={0.7} />
                <rect x={20} y={24} width={((i * 17) % 30) + 24} height={8} rx={4} fill={palette.night} opacity={0.55} />
                <rect x={20} y={40} width={((i * 29) % 24) + 30} height={8} rx={4} fill={palette.night} opacity={0.4} />
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/** The running-gag tally "SURE 0 - PROOF N": a small chalkboard on the wall. (x, y) = top-left. */
export const Tally: React.FC<{ x: number; y: number; sure?: number; proof: number; tilt?: number; scale?: number }> = ({
  x,
  y,
  sure = 0,
  proof,
  tilt = 0,
  scale = 1,
}) => {
  const marks = Math.min(proof, 20);
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`}>
      <rect x={-12} y={-12} width={274} height={214} rx={10} {...inked(palette.deskDark)} />
      <rect x={0} y={0} width={250} height={190} rx={4} fill={palette.nightDeep} stroke={palette.ink} strokeWidth={4} />
      <text x={20} y={46} fontFamily={fonts.mono} fontWeight={800} fontSize={32} fill={colors.paper}>
        SURE
      </text>
      <text x={150} y={48} fontFamily={fonts.mono} fontWeight={800} fontSize={40} fill={colors.stamp} stroke={colors.ink} strokeWidth={2} paintOrder="stroke">
        {sure}
      </text>
      <text x={20} y={92} fontFamily={fonts.mono} fontWeight={800} fontSize={32} fill={colors.paper}>
        PROOF
      </text>
      <text x={150} y={94} fontFamily={fonts.mono} fontWeight={800} fontSize={40} fill={colors.paper}>
        {proof}
      </text>
      {/* chalk tally marks, gates of five */}
      {Array.from({ length: marks }).map((_, i) => {
        const gate = Math.floor(i / 5);
        const gx = 22 + (gate % 4) * 56;
        const gy = 116 + Math.floor(gate / 4) * 40;
        return i % 5 === 4 ? (
          <path key={i} d={`M ${gx - 4} ${gy + 26} L ${gx + 40} ${gy + 4}`} stroke={colors.paper} strokeWidth={4} strokeLinecap="round" />
        ) : (
          <path key={i} d={`M ${gx + (i % 5) * 9} ${gy} L ${gx + (i % 5) * 9} ${gy + 30}`} stroke={colors.paper} strokeWidth={4} strokeLinecap="round" />
        );
      })}
    </g>
  );
};

export type ShelfItem = "duck" | "globe" | "trophy" | "jar" | "crown" | "binders" | "bottle" | "feather" | "caveman";

const ShelfThing: React.FC<{ kind: ShelfItem }> = ({ kind }) => {
  switch (kind) {
    case "duck":
      return (
        <g>
          <ellipse cx={0} cy={-22} rx={30} ry={22} {...inked(palette.lamp)} />
          <circle cx={16} cy={-52} r={16} {...inked(palette.lamp)} />
          <path d="M 30 -54 L 46 -50 L 30 -44 Z" {...inked(palette.stamp, 3)} />
          <circle cx={20} cy={-56} r={3} fill={palette.ink} />
        </g>
      );
    case "globe":
      return (
        <g>
          <path d="M -20 0 L 20 0 L 4 -14 L -4 -14 Z" {...inked(palette.deskDark)} />
          <circle cx={0} cy={-46} r={32} {...inked("#7FB7C9")} />
          <path d="M -18 -60 Q -4 -70 6 -56 Q 14 -40 -6 -34 Z" fill="#8DBF7A" />
        </g>
      );
    case "trophy":
      return (
        <g>
          <rect x={-22} y={-14} width={44} height={14} {...inked(palette.deskDark)} />
          <rect x={-5} y={-34} width={10} height={20} {...inked(palette.lampDeep)} />
          <path d="M -26 -76 L 26 -76 Q 24 -36 0 -34 Q -24 -36 -26 -76 Z" {...inked(palette.lampDeep)} />
        </g>
      );
    case "jar":
      return (
        <g>
          <rect x={-22} y={-62} width={44} height={62} rx={10} {...inked("#BFD9D4")} />
          <rect x={-24} y={-72} width={48} height={12} rx={4} {...inked(palette.stamp)} />
        </g>
      );
    case "feather":
      // Case #001 souvenir: one emu feather standing in a pencil cup
      return (
        <g>
          <path d="M 2 -40 C -10 -80 -4 -120 14 -150 C 20 -118 22 -82 8 -40 Z" {...inked("#5B4A3C", 3)} />
          <path d="M 6 -44 C 2 -84 6 -116 14 -146" fill="none" stroke="#8C7A64" strokeWidth={2.5} />
          <path d="M 4 -70 L -6 -78 M 6 -92 L -4 -102 M 10 -112 L 2 -124 M 8 -80 L 16 -90 M 10 -102 L 18 -112" stroke="#46382D" strokeWidth={2.5} strokeLinecap="round" />
          <path d="M -20 0 L -16 -48 L 20 -48 L 24 0 Z" {...inked(palette.stamp)} />
          <path d="M -17 -38 L 21 -38" stroke={palette.ink} strokeWidth={3} />
        </g>
      );
    case "binders":
      return (
        <g>
          <rect x={-40} y={-92} width={24} height={92} rx={3} {...inked("#3F6E74")} />
          <rect x={-14} y={-92} width={24} height={92} rx={3} {...inked("#567F84")} />
          <rect x={12} y={-86} width={24} height={86} rx={3} transform="rotate(12 12 0)" {...inked("#3F6E74")} />
        </g>
      );
    case "bottle":
      return (
        <g>
          <path d="M -18 0 L -18 -44 Q -18 -56 -8 -60 L -8 -76 L 8 -76 L 8 -60 Q 18 -56 18 -44 L 18 0 Z" {...inked("#7FA9A4")} />
          <rect x={-18} y={-30} width={36} height={18} fill="#C9B26A" />
        </g>
      );
    case "caveman":
      // Case #005 souvenir: a tiny rubber caveman mask on a stand
      return (
        <g>
          <path d="M -6 0 L -6 -30 L 6 -30 L 6 0 Z" {...inked(palette.deskDark, 3)} />
          <g transform="translate(-6 -64) scale(0.3)"><CavemanMask empty /></g>
        </g>
      );
    case "crown":
      return <path d="M -30 0 L -30 -36 L -15 -20 L 0 -44 L 15 -20 L 30 -36 L 30 0 Z" {...inked(palette.lamp)} />;
  }
};

/** Shelf of props from past cases (one stays per episode). (x, y) = left end of the plank top. */
export const Shelf: React.FC<{ x: number; y: number; width?: number; items?: ShelfItem[] }> = ({
  x,
  y,
  width = 330,
  items = ["globe", "duck", "trophy"],
}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M 30 14 L 50 60 M ${width - 30} 14 L ${width - 50} 60`} stroke={palette.ink} strokeWidth={10} strokeLinecap="round" />
    {items.map((k, i) => (
      <g key={i} transform={`translate(${((i + 0.5) * width) / items.length} 0)`}>
        <ShelfThing kind={k} />
      </g>
    ))}
    <rect x={0} y={0} width={width} height={20} rx={5} {...inked(palette.deskTop)} />
  </g>
);
