// Set 6: the Florence courtroom, June 1914. Warm wood panelling, the high judges' bench, the iron
// rail/cage for the accused, press cameras, packed benches (backs of heads in the foreground).
import React from "react";
import { L, Veil, W } from "./common";
import { useSetLook } from "../../films/F01/anim/look";

export const COURT = {
  floorY: 900,
  bench: { x: 560, y: 360, w: 800, h: 220 },
  cage: { x: 80, y: 360, w: 460, h: 540 },
} as const;

export const FlorenceCourt: React.FC<{ cage?: boolean; bench?: boolean; press?: boolean; crowd?: boolean }> = ({ cage = true, bench = true, press = true, crowd = true }) => {
  const b = COURT.bench;
  useSetLook("court");
  const c = COURT.cage;
  return (
    <g>
      <rect x={-400} y={-400} width={W + 800} height={2000} fill="#C9A27A" />
      {[-300, 100, 500, 900, 1300, 1700, 2100].map((x) => <rect key={x} x={x} y={80} width={340} height={460} fill="none" stroke="#B08A62" strokeWidth={5} />)}
      <rect x={-400} y={-400} width={W + 800} height={440} fill="#D9BC92" />
      <rect x={-400} y={40} width={W + 800} height={24} fill="#8A6040" {...L} />
      {/* high window light */}
      <path d="M 1500 40 L 1700 40 L 1500 900 L 1100 900 Z" fill="#FFF4D6" opacity={0.18} />
      <rect x={-400} y={COURT.floorY} width={W + 800} height={600} fill="#9A7050" {...L} />
      {bench ? (
        <g>
          <rect x={b.x - 40} y={b.y - 230} width={b.w + 80} height={20} fill="#6E4A30" {...L} />
          <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="#7A5236" {...L} />
          <rect x={b.x - 30} y={b.y - 20} width={b.w + 60} height={30} rx={6} fill="#5E3E28" {...L} />
          {[0, 1, 2].map((i) => <rect key={i} x={b.x + 40 + i * 260} y={b.y + 40} width={200} height={140} fill="none" stroke="#5E3E28" strokeWidth={4} />)}
          <rect x={b.x} y={b.y + b.h} width={b.w} height={COURT.floorY - b.y - b.h} fill="#6E4A30" {...L} />
        </g>
      ) : null}
      {press ? (
        <g>
          {[1500, 1720].map((x, i) => (
            <g key={x} transform={`translate(${x} ${560 + i * 30})`}>
              <path d="M 0 60 L -40 340 M 0 60 L 40 340 M 0 60 L 0 340" stroke="#3E3A36" strokeWidth={6} />
              <rect x={-60} y={-20} width={120} height={90} rx={6} fill="#3A3634" {...L} />
              <rect x={-60} y={-60} width={120} height={36} fill="#6E4A30" {...L} />
              <circle cx={50} cy={24} r={26} fill="#5A5654" {...L} />
            </g>
          ))}
        </g>
      ) : null}
      {crowd ? (
        <g>
          {/* backs of heads on the front benches: soft silhouettes */}
          <rect x={-400} y={980} width={W + 800} height={140} fill="#6E4A30" />
          {Array.from({ length: 12 }).map((_, i) => {
            const x = -40 + i * 175;
            return (
              <g key={i}>
                <path d={`M ${x - 90} 1100 Q ${x - 90} 960 ${x} 960 Q ${x + 90} 960 ${x + 90} 1100 Z`} fill={["#5A5148", "#4B4A52", "#5E5247", "#3E4A60"][i % 4]} />
                <circle cx={x} cy={920} r={58} fill={["#3A2A22", "#6A5A50", "#2B211C", "#8A6A4A"][i % 4]} />
                {i % 3 === 0 ? <ellipse cx={x} cy={878} rx={70} ry={14} fill="#2B2A30" /> : null}
              </g>
            );
          })}
        </g>
      ) : null}
      {cage ? (
        <g>
          <rect x={c.x} y={c.y + c.h - 30} width={c.w} height={30} fill="#3E3A36" />
          <path d={`M ${c.x} ${c.y} L ${c.x + c.w} ${c.y}`} stroke="#3E3A36" strokeWidth={12} />
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${c.x + i * (c.w / 8)} ${c.y} L ${c.x + i * (c.w / 8)} ${c.y + c.h}`} stroke="#3E3A36" strokeWidth={9} />)}
        </g>
      ) : null}
      <Veil />
    </g>
  );
};

/** The cage bars drawn in FRONT of the accused (call after placing him). */
export const CageFront: React.FC<{ from?: number; to?: number }> = ({ from = 0, to = 8 }) => {
  const c = COURT.cage;
  return (
    <g opacity={0.9}>
      {Array.from({ length: to - from + 1 }).map((_, k) => {
        const i = from + k;
        return <path key={i} d={`M ${c.x + i * (c.w / 8)} ${c.y} L ${c.x + i * (c.w / 8)} ${c.y + c.h}`} stroke="#3E3A36" strokeWidth={9} />;
      })}
      <path d={`M ${c.x} ${c.y + 300} L ${c.x + c.w} ${c.y + 300}`} stroke="#3E3A36" strokeWidth={10} />
    </g>
  );
};
