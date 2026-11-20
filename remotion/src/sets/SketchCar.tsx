// Car interior for the joke sketches (1080x1920 world), style B softened. Camera in the passenger seat:
// the driver sits on the right facing left, windscreen and dashboard on the left, her door window
// behind her with the evening street going by. Layers: CarBack, the driver, CarFront (dash, wheel,
// phone holder). The phone screen is passed in so the shot decides what the call shows.
import React from "react";
import { PhoneScreen } from "../sketch/kit";

const L = { stroke: "#6B5A4C", strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const CAR = {
  wheel: { x: 300, y: 1090 },
  phone: { x: 170, y: 880 },
} as const;

export const CarBack: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#CDBFAE" />
    {/* roof liner */}
    <path d="M 0 0 L 1080 0 L 1080 330 Q 600 280 200 300 L 0 330 Z" fill="#DCD2C4" {...L} />
    {/* windscreen on the left */}
    <path d="M 0 360 L 170 340 Q 230 700 300 900 L 0 960 Z" fill="#F4C79A" {...L} />
    <path d="M 0 700 L 240 680 L 270 760 L 0 790 Z" fill="#B7A28C" opacity={0.8} />
    {/* her door window, the street behind her */}
    <clipPath id="carwin"><path d="M 360 380 L 1080 380 L 1080 900 L 420 900 Q 380 640 360 380 Z" /></clipPath>
    <g clipPath="url(#carwin)">
      <rect x={340} y={360} width={760} height={560} fill="#F4C79A" />
      <circle cx={980} cy={480} r={46} fill="#FBE2B0" />
      {[[380, 640, 180, 260, "#C9B6A0"], [600, 600, 200, 300, "#B9C4B0"], [840, 650, 190, 250, "#D2B7A6"]].map(([hx, hy, hw, hh, c], i) => (
        <g key={i} opacity={0.75}>
          <rect x={hx as number} y={hy as number} width={hw as number} height={hh as number} fill={c as string} />
          <path d={`M ${(hx as number) - 16} ${hy} L ${(hx as number) + (hw as number) / 2} ${(hy as number) - 90} L ${(hx as number) + (hw as number) + 16} ${hy} Z`} fill="#B07B6A" />
        </g>
      ))}
      {[480, 760, 1000].map((tx) => <circle key={tx} cx={tx} cy={640} r={70} fill="#9DB88E" opacity={0.75} />)}
      {/* speed streaks: she is driving */}
      {[560, 700, 820].map((yy, i) => <path key={yy} d={`M ${460 + i * 60} ${yy} L ${720 + i * 60} ${yy}`} stroke="#FFF3DE" strokeWidth={8} strokeLinecap="round" opacity={0.8} />)}
    </g>
    <path d="M 360 380 L 1080 380 L 1080 900 L 420 900 Q 380 640 360 380 Z" fill="none" {...L} />
    <path d="M 340 380 Q 360 650 400 920" {...L} strokeWidth={22} stroke="#B9AB98" />
    {/* door panel + seat */}
    <rect x={380} y={900} width={700} height={1020} fill="#B8A894" {...L} />
    <path d="M 420 1000 L 1080 1000" {...L} />
    <rect x={640} y={640} width={240} height={150} rx={50} fill="#6F7C88" {...L} />
    <rect x={720} y={780} width={14} height={60} fill="#55606A" />
    <rect x={800} y={780} width={14} height={60} fill="#55606A" />
    <path d="M 560 820 Q 560 800 600 800 L 940 800 Q 990 800 990 860 L 980 1500 L 560 1500 Z" fill="#6F7C88" {...L} />
    <path d="M 640 840 L 640 1480 M 910 840 L 910 1480" stroke="#62707C" strokeWidth={4} />
    {/* seat belt */}
    <path d="M 900 820 L 560 1380" stroke="#3A3D46" strokeWidth={26} strokeLinecap="round" />
  </g>
);

export const CarFront: React.FC<{ screen?: React.ReactNode }> = ({ screen }) => (
  <g>
    {/* dashboard */}
    <path d="M 0 930 L 300 900 Q 420 920 470 1040 L 520 1920 L 0 1920 Z" fill="#7C7468" {...L} />
    <path d="M 0 980 L 330 950" stroke="#6A6358" strokeWidth={6} />
    <rect x={60} y={1010} width={150} height={44} rx={14} fill="#5E574D" {...L} />
    {/* steering wheel, seen edge-on-ish */}
    <g transform={`translate(${CAR.wheel.x} ${CAR.wheel.y}) rotate(14)`}>
      <path d="M -20 60 L 40 260" stroke="#3A3D46" strokeWidth={40} strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={70} ry={230} fill="none" stroke="#1B1B1E" strokeWidth={46} />
      <ellipse cx={0} cy={0} rx={70} ry={230} fill="none" stroke="#3A3D46" strokeWidth={34} />
      <ellipse cx={8} cy={20} rx={34} ry={70} fill="#3A3D46" stroke="#1B1B1E" strokeWidth={4} />
    </g>
    {/* phone holder on the dash */}
    <path d={`M ${CAR.phone.x} ${CAR.phone.y + 100} L ${CAR.phone.x + 10} ${CAR.phone.y + 170}`} stroke="#3A3D46" strokeWidth={16} strokeLinecap="round" />
    <g transform={`translate(${CAR.phone.x} ${CAR.phone.y}) rotate(-6)`}>
      <rect x={-84} y={-40} width={20} height={80} rx={6} fill="#3A3D46" />
      <rect x={64} y={-40} width={20} height={80} rx={6} fill="#3A3D46" />
      <PhoneScreen w={140} h={240} glow>{screen}</PhoneScreen>
      <rect x={-84} y={-40} width={20} height={80} rx={6} fill="#3A3D46" opacity={0.9} />
      <rect x={64} y={-40} width={20} height={80} rx={6} fill="#3A3D46" opacity={0.9} />
    </g>
  </g>
);
