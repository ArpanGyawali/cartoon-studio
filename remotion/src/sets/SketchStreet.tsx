// Suburban street for the joke sketches (1080x1920 world), style B softened: two front yards side by
// side at golden hour. His house on the left (front door), the neighbour's on the right (roses, a low
// garden wall with a gateway), the pavement and the kerb where her car pulls up. Layers: StreetBack,
// the characters, StreetFront (the wall pieces that sit in front of the yard).
import React from "react";
import { FoamSplat } from "../sketch/kit";

const L = { stroke: "#6B5A4C", strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const ST = {
  yard: 1320, // where people stand in the yards
  wallTop: 1205,
  pavement: 1440,
  kerb: 1500,
  door: { x: 250, y: 1150 },
  gate: { x0: 770, x1: 950 },
} as const;

const Rose: React.FC<{ x: number; y: number; r?: number; foam?: boolean }> = ({ x, y, r = 46, foam }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#86A877" {...L} />
    <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.2} fill="#D9606A" stroke="#A84650" strokeWidth={2} />
    <circle cx={x + r * 0.35} cy={y - r * 0.1} r={r * 0.18} fill="#D9606A" stroke="#A84650" strokeWidth={2} />
    <circle cx={x - r * 0.05} cy={y + r * 0.35} r={r * 0.17} fill="#D9606A" stroke="#A84650" strokeWidth={2} />
    {foam ? <ellipse cx={x + 6} cy={y - r * 0.7} rx={r * 0.7} ry={r * 0.3} fill="#FFFFFF" stroke="#A9B6C0" strokeWidth={3} /> : null}
  </g>
);

/** Grow-in for one foam splat: 0 before `at`, overshoots to 1 over 0.12 of the foam progress. */
const pop = (t: number, at: number) => {
  const k = Math.max(0, Math.min(1, (t - at) / 0.12));
  return k <= 0 ? 0 : k < 1 ? 1.15 * Math.sin((k * Math.PI) / 2) : 1;
};
const Grow: React.FC<{ x: number; y: number; k: number; children: React.ReactNode }> = ({ x, y, k, children }) =>
  k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>{children}</g>;

/** `foam` (0..1) grows the splats in one by one as the jet lands (the reel); `foamOnHouse` = all of them. */
export const StreetBack: React.FC<{ foamOnHouse?: boolean; neighbourDoorOpen?: boolean; foam?: number; doorOpen?: number }> = ({ foamOnHouse, neighbourDoorOpen, foam, doorOpen }) => {
  const ft = foam ?? (foamOnHouse ? 1 : 0);
  const door = doorOpen ?? (neighbourDoorOpen ? 1 : 0);
  return (
  <g>
    {/* golden-hour sky */}
    <rect width={1080} height={1920} fill="#F4C79A" />
    <rect y={0} width={1080} height={300} fill="#EFB78C" />
    <circle cx={880} cy={300} r={60} fill="#FBE2B0" />
    <path d="M 0 700 Q 200 640 400 700 T 1080 690 L 1080 900 L 0 900 Z" fill="#D7B99A" opacity={0.6} />
    {/* his house (left) */}
    <path d="M -40 640 L 230 430 L 520 640 Z" fill="#8E6F87" {...L} />
    <rect x={-20} y={630} width={520} height={560} fill="#D9C9AE" {...L} />
    <rect x={40} y={720} width={130} height={130} fill="#F6E5B8" {...L} />
    <path d="M 105 720 L 105 850 M 40 785 L 170 785" {...L} />
    <rect x={190} y={890} width={130} height={260} fill="#5F7F94" {...L} />
    <circle cx={300} cy={1030} r={8} fill="#E8C47A" {...L} />
    <rect x={160} y={1150} width={190} height={24} fill="#CFC6B8" {...L} />
    <rect x={360} y={720} width={110} height={130} fill="#F6E5B8" {...L} />
    {/* the neighbour's house (right), perfectly fine */}
    <path d="M 520 660 L 800 450 L 1110 660 Z" fill="#A86B5B" {...L} />
    <rect x={540} y={650} width={560} height={540} fill="#C9B6A0" {...L} />
    <rect x={600} y={730} width={150} height={140} fill="#F6E5B8" {...L} />
    <path d="M 675 730 L 675 870 M 600 800 L 750 800" {...L} />
    <rect x={860} y={730} width={150} height={140} fill="#F6E5B8" {...L} />
    <path d="M 935 730 L 935 870 M 860 800 L 1010 800" {...L} />
    {door > 0 ? (
      <g>
        <rect x={800} y={930} width={110} height={260} fill="#4A3F3A" {...L} />
        <path d={`M ${910 - 110 * (1 - door)} 930 L ${910 + 50 * door - 110 * (1 - door) * 0.9} ${930 - 16 * door} L ${910 + 50 * door - 110 * (1 - door) * 0.9} ${1190 + 16 * door} L ${910 - 110 * (1 - door)} 1190 Z`} fill="#7E8C9A" {...L} />
      </g>
    ) : (
      <rect x={800} y={930} width={110} height={260} fill="#7E8C9A" {...L} />
    )}
    {ft > 0 ? (
      <g>
        {/* messy splats where the jet hit: wall, window, door, with thick runs down to the ground */}
        <Grow x={660} y={810} k={pop(ft, 0.05)}><FoamSplat x={660} y={810} r={95} seed={3} drips={3} dripLen={1.3 * Math.min(1, 0.3 + ft)} /></Grow>
        <Grow x={940} y={780} k={pop(ft, 0.35)}><FoamSplat x={940} y={780} r={32} seed={19} drips={1} dripLen={1.3} /></Grow>
        <Grow x={870} y={990} k={pop(ft, 0.6)}><FoamSplat x={870} y={990} r={44} seed={15} drips={2} dripLen={1.6} rot={8} /></Grow>
      </g>
    ) : null}
    {/* yards */}
    <rect x={0} y={1180} width={1080} height={280} fill="#A9BF8E" {...L} />
    <path d="M 160 1180 L 120 1440 L 380 1440 L 350 1180 Z" fill="#D6CBB8" {...L} />
    {/* roses along the neighbour's house */}
    {[580, 670, 740, 1000, 1070].map((x, i) => <Rose key={x} x={x} y={1150 + (i % 2) * 14} foam={ft >= 0.85 && i < 3} />)}
    {ft > 0 ? (
      <g>
        <Grow x={640} y={1186} k={pop(ft, 0.75)}><FoamSplat x={640} y={1186} r={90} seed={31} drips={0} squash={0.28} /></Grow>
        <Grow x={820} y={1192} k={pop(ft, 0.85)}><FoamSplat x={820} y={1192} r={70} seed={37} drips={0} squash={0.3} /></Grow>
      </g>
    ) : null}
    {/* pavement, kerb, road */}
    <rect x={0} y={ST.pavement} width={1080} height={ST.kerb - ST.pavement} fill="#D6CEC2" {...L} />
    {[220, 480, 740, 1000].map((x) => <path key={x} d={`M ${x} ${ST.pavement} L ${x - 10} ${ST.kerb}`} stroke="#BDB3A6" strokeWidth={3} />)}
    <rect x={0} y={ST.kerb} width={1080} height={22} fill="#BDB3A6" {...L} />
    <rect x={0} y={ST.kerb + 22} width={1080} height={420} fill="#8E8E94" />
    <path d="M 60 1760 L 260 1760 M 460 1760 L 660 1760 M 860 1760 L 1060 1760" stroke="#D8D4CC" strokeWidth={14} />
  </g>
  );
};

/** The low garden wall in front of the neighbour's yard, with a gateway. Proof sits on the right piece. */
export const StreetWall: React.FC = () => (
  <g>
    {[[500, ST.gate.x0], [ST.gate.x1, 1100]].map(([x0, x1]) => (
      <g key={x0}>
        <rect x={x0} y={ST.wallTop} width={x1 - x0} height={140} fill="#C9A88A" {...L} />
        <rect x={x0 - 8} y={ST.wallTop - 18} width={x1 - x0 + 16} height={22} fill="#DCC1A6" {...L} />
        {[ST.wallTop + 45, ST.wallTop + 95].map((y) => <path key={y} d={`M ${x0} ${y} L ${x1} ${y}`} stroke="#B48F70" strokeWidth={2.5} />)}
        {Array.from({ length: Math.floor((x1 - x0) / 70) }).map((_, i) => (
          <path key={i} d={`M ${x0 + 35 + i * 70} ${ST.wallTop + 4} L ${x0 + 35 + i * 70} ${ST.wallTop + 45} M ${x0 + 70 + i * 70} ${ST.wallTop + 45} L ${x0 + 70 + i * 70} ${ST.wallTop + 95}`} stroke="#B48F70" strokeWidth={2.5} />
        ))}
      </g>
    ))}
  </g>
);
