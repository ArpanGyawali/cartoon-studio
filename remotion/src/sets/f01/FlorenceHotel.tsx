// Set 5: the Hotel Tripoli, Florence, December 1913. Room 20 (narrow bed, dim shuttered window,
// washstand), the small lobby (counter, key board, bell, glazed door), and the street front with its
// sign (TRIPOLI, later HOTEL LA GIOCONDA) and a window for the postcard.
import React from "react";
import { Glow, L, SignText, Veil, W } from "./common";
import { Plane, useSetLook } from "../../films/F01/anim/look";

export const HOTEL = {
  floorY: 880,
  bed: { x: 140, y: 600, w: 720 },
  counter: { x: 900, y: 560, w: 900 },
  sign: { x: 960, y: 190 },
  shopWin: { x: 1240, y: 420, w: 380, h: 330 },
  door: { x: 520, y: 380, w: 300, h: 500 },
} as const;

export const FlorenceHotel: React.FC<{ v: "room" | "lobby" | "front"; sign?: "TRIPOLI" | "GIOCONDA" | "repaint"; dim?: boolean }> = ({ v, sign = "TRIPOLI", dim = true }) => {
  const f = HOTEL.floorY;
  useSetLook(v === "front" ? "florence" : dim ? "florenceDim" : "florence");
  if (v === "room") {
    const b = HOTEL.bed;
    return (
      <g>
        <rect x={-400} y={-400} width={W + 800} height={2000} fill="#D9C08E" />
        <rect x={-400} y={560} width={W + 800} height={320} fill="#CBAF7C" />
        <path d={`M -400 560 L ${W + 400} 560`} {...L} />
        {/* dim shuttered window */}
        <rect x={1300} y={160} width={300} height={400} fill="#8E8A7A" {...L} />
        <rect x={1360} y={200} width={180} height={320} fill="#B8B4A0" />
        {/* look v2.1: Florence roofs through the gap in the shutters (far plane) */}
        <clipPath id="hotWin"><rect x={1360} y={200} width={180} height={320} /></clipPath>
        <g clipPath="url(#hotWin)">
          <Plane k={0.3} far>
            <path d="M 1200 420 L 1380 380 L 1440 400 L 1470 330 Q 1500 300 1530 330 L 1560 400 L 1700 380 L 1700 700 L 1200 700 Z" fill="#A08E7A" />
          </Plane>
        </g>
        <rect x={1150} y={150} width={150} height={420} fill="#5E7A5A" {...L} />
        <rect x={1600} y={150} width={150} height={420} fill="#5E7A5A" {...L} />
        {[200, 260, 320, 380, 440, 500].map((y) => <path key={y} d={`M 1160 ${y} L 1290 ${y} M 1610 ${y} L 1740 ${y}`} stroke="#4A6046" strokeWidth={4} />)}
        <path d="M 1360 520 L 1540 520 L 1640 880 L 1260 880 Z" fill="#F2E6C0" opacity={0.18} />
        {/* washstand */}
        <rect x={1720} y={560} width={200} height={320} fill="#8E6A48" {...L} />
        <ellipse cx={1820} cy={556} rx={70} ry={18} fill="#EDE6D6" {...L} />
        <rect x={-400} y={f} width={W + 800} height={600} fill="#B5835A" {...L} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M ${-200 + i * 280} ${f} L ${-260 + i * 300} ${f + 200}`} stroke="#A57650" strokeWidth={3} />)}
        {/* narrow iron bed */}
        <path d={`M ${b.x} ${b.y - 220} L ${b.x} ${f + 20}`} stroke="#3E3A36" strokeWidth={10} />
        <path d={`M ${b.x} ${b.y - 200} Q ${b.x + 40} ${b.y - 250} ${b.x + 80} ${b.y - 200} L ${b.x + 80} ${b.y}`} stroke="#3E3A36" strokeWidth={8} fill="none" />
        <rect x={b.x} y={b.y} width={b.w} height={100} rx={14} fill="#ECE4D2" {...L} />
        <rect x={b.x + 120} y={b.y - 20} width={b.w - 120} height={70} rx={14} fill="#B88A5A" {...L} />
        <path d={`M ${b.x + b.w} ${b.y + 40} L ${b.x + b.w} ${f + 20}`} stroke="#3E3A36" strokeWidth={10} />
        {dim ? <rect x={-400} y={-400} width={W + 800} height={2000} fill="#3A3448" opacity={0.18} /> : null}
        <Veil />
      </g>
    );
  }
  if (v === "lobby") {
    const c = HOTEL.counter;
    return (
      <g>
        <rect x={-400} y={-400} width={W + 800} height={2000} fill="#D8B98A" />
        {/* key board + pigeonholes */}
        <rect x={1060} y={150} width={560} height={300} fill="#8A6040" {...L} />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i}>
            <circle cx={1110 + (i % 6) * 92} cy={210 + Math.floor(i / 6) * 120} r={8} fill="#3E3A36" />
            {i !== 7 ? <path d={`M ${1110 + (i % 6) * 92} ${218 + Math.floor(i / 6) * 120} l 0 40`} stroke="#C9A04A" strokeWidth={6} /> : null}
          </g>
        ))}
        {/* glazed street door on the left */}
        <rect x={120} y={260} width={320} height={620} fill="#6E4A30" {...L} />
        <rect x={160} y={300} width={240} height={300} fill="#CFE0E2" {...L} />
        <SignText x={280} y={460} size={34} color="#6E4A30" spacing={2}>ILOPIRT</SignText>
        <rect x={-400} y={f} width={W + 800} height={600} fill="#B48A5E" {...L} />
        {/* counter */}
        <rect x={c.x} y={c.y} width={c.w} height={30} rx={6} fill="#6E4A30" {...L} />
        <rect x={c.x + 20} y={c.y + 30} width={c.w - 40} height={f - c.y - 30} fill="#8A6040" {...L} />
        {[0, 1, 2].map((i) => <rect key={i} x={c.x + 60 + i * 280} y={c.y + 70} width={220} height={200} fill="none" stroke="#6E4A30" strokeWidth={4} />)}
        <g transform={`translate(${c.x + 120} ${c.y})`}>
          <ellipse cx={0} cy={-6} rx={34} ry={8} fill="#3E3A36" />
          <path d="M -26 -8 Q -26 -44 0 -44 Q 26 -44 26 -8 Z" fill="#D9B45A" {...L} />
        </g>
        <path d="M 1800 880 L 1780 700 Q 1700 600 1760 520 Q 1860 600 1840 700 L 1860 880 Z" fill="#6E8A5A" {...L} />
        <Veil />
      </g>
    );
  }
  // front
  const s = HOTEL.sign;
  const sw = HOTEL.shopWin;
  const dr = HOTEL.door;
  return (
    <g>
      <rect x={-400} y={-400} width={W + 800} height={2000} fill="#C6DAE2" />
      {/* the Duomo's dome far behind, so we know it's Florence (look v2.1: far plane) */}
      <Plane k={0.4} far>
      <path d="M 1620 300 Q 1620 120 1760 110 Q 1900 120 1900 300 Z" fill="#C9886A" />
      <rect x={1740} y={70} width={40} height={50} fill="#EDE6D6" />
      </Plane>
      <rect x={-400} y={40} width={1950} height={f - 40} fill="#E2C28E" {...L} />
      {/* upper windows with green shutters */}
      {[120, 1300].map((x) => (
        <g key={x}>
          <rect x={x} y={-20} width={180} height={150} fill="#6E7E86" {...L} />
          <rect x={x - 70} y={-20} width={70} height={150} fill="#5E7A5A" {...L} />
          <rect x={x + 180} y={-20} width={70} height={150} fill="#5E7A5A" {...L} />
        </g>
      ))}
      {/* the sign board */}
      <rect x={s.x - 420} y={s.y - 70} width={840} height={130} rx={10} fill="#2E4A3E" stroke="#C9A04A" strokeWidth={8} />
      {sign === "TRIPOLI" ? <SignText x={s.x} y={s.y + 22} size={76} color="#F2E2B0" spacing={12}>HOTEL TRIPOLI</SignText> : null}
      {sign === "GIOCONDA" ? <SignText x={s.x} y={s.y + 20} size={64} color="#F2E2B0" spacing={6}>HOTEL LA GIOCONDA</SignText> : null}
      {sign === "repaint" ? (
        <g>
          <SignText x={s.x} y={s.y + 20} size={64} color="#F2E2B0" spacing={6}>HOTEL LA GIOCONDA</SignText>
          <path d={`M ${s.x - 400} ${s.y - 50} L ${s.x + 400} ${s.y - 50}`} stroke="#F2E2B0" strokeWidth={4} strokeDasharray="12 10" opacity={0.6} />
        </g>
      ) : null}
      {/* door */}
      <rect x={dr.x} y={dr.y} width={dr.w} height={dr.h} fill="#6E4A30" {...L} />
      <rect x={dr.x + 30} y={dr.y + 30} width={dr.w - 60} height={220} fill="#9FB4BC" {...L} />
      <path d={`M ${dr.x} ${dr.y} Q ${dr.x + dr.w / 2} ${dr.y - 90} ${dr.x + dr.w} ${dr.y}`} fill="#D2B07A" {...L} />
      {/* street window (the postcard goes here) */}
      <rect x={sw.x - 20} y={sw.y - 20} width={sw.w + 40} height={sw.h + 40} fill="#6E4A30" {...L} />
      <rect x={sw.x} y={sw.y} width={sw.w} height={sw.h} fill="#AEC2C8" {...L} />
      <Glow id="winGlow" cx={sw.x + sw.w / 2} cy={sw.y + sw.h / 2} r={220} color="#FFFFFF" o={0.25} />
      <rect x={sw.x - 40} y={sw.y + sw.h + 16} width={sw.w + 80} height={30} fill="#C9A880" {...L} />
      <rect x={-400} y={f} width={W + 800} height={600} fill="#C2B7A6" {...L} />
      <Veil />
    </g>
  );
};
