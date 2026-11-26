// Set 3: Paris street, 1910-11 (re-dressed). Cream stone façades, grey mansard roofs, cobbles, the
// river wall. Variants: building site with a ladder, kerb, the Louvre front, the Porte Jean Goujon gate
// on the Quai du Louvre (ditch + bench), a sunny café street, a café terrace, the Seine at midnight.
import React from "react";
import { Glow, L, SignText, Veil, W } from "./common";
import { Plane, useSetLook } from "../../films/F01/anim/look";

export type StreetVariant = "site" | "kerb" | "louvre" | "quai" | "sunny" | "cafe" | "seine";
export const ST = { groundY: 900 } as const;

const Facade: React.FC<{ x: number; w: number; top: number; base?: number; color?: string; windows?: number; floors?: number }> = ({ x, w, top, base = 900, color = "#E8DCC2", windows = 4, floors = 4 }) => {
  const fh = (base - top - 120) / floors;
  return (
    <g>
      <path d={`M ${x - 10} ${top} L ${x + 30} ${top - 110} L ${x + w - 30} ${top - 110} L ${x + w + 10} ${top} Z`} fill="#8E97A3" {...L} />
      {Array.from({ length: windows }).map((_, i) => <rect key={i} x={x + 50 + i * ((w - 100) / windows) + 10} y={top - 80} width={36} height={50} fill="#C9D3DC" {...L} />)}
      <rect x={x} y={top} width={w} height={base - top} fill={color} {...L} />
      {Array.from({ length: floors }).map((_, f) =>
        Array.from({ length: windows }).map((__, i) => {
          const wx = x + 40 + i * ((w - 80) / windows) + 10;
          const wy = top + 30 + f * fh;
          return (
            <g key={`${f}-${i}`}>
              <rect x={wx} y={wy} width={(w - 80) / windows - 30} height={fh * 0.62} fill="#7F8E9C" {...L} />
              {f === 1 ? <path d={`M ${wx - 8} ${wy + fh * 0.62} L ${wx + (w - 80) / windows - 22} ${wy + fh * 0.62}`} stroke="#3E3A36" strokeWidth={6} /> : null}
            </g>
          );
        }),
      )}
    </g>
  );
};

/** Notre-Dame's west front as a soft silhouette: two square towers and the rose window. */
export const NotreDame: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#B9C2C6" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 0 L -230 -420 L -90 -420 L -90 -260 L 90 -260 L 90 -420 L 230 -420 L 230 0 Z" fill={color} stroke="#8E9AA0" strokeWidth={4} />
    {[-200, -150, -120, 120, 150, 200].map((dx) => <path key={dx} d={`M ${dx} -400 L ${dx} -300`} stroke="#9AA6AC" strokeWidth={8} />)}
    <circle cx={0} cy={-170} r={60} fill="#A2ACB2" stroke="#8E9AA0" strokeWidth={4} />
    {[-160, 0, 160].map((dx) => <path key={dx} d={`M ${dx - 40} 0 L ${dx - 40} -70 Q ${dx} -110 ${dx + 40} -70 L ${dx + 40} 0 Z`} fill="#9AA6AC" />)}
  </g>
);

const Tree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -12 0 L -8 -260 L 8 -260 L 12 0 Z" fill="#7A6450" {...L} />
    <ellipse cx={0} cy={-330} rx={150} ry={120} fill="#93A774" {...L} />
    <ellipse cx={-70} cy={-270} rx={90} ry={70} fill="#86996A" {...L} />
  </g>
);

const Awning: React.FC<{ x: number; y: number; w: number; c1: string; c2?: string; name?: string }> = ({ x, y, w, c1, c2 = "#F4EEE0", name }) => (
  <g>
    <path d={`M ${x} ${y} L ${x + w} ${y} L ${x + w + 30} ${y + 90} L ${x - 30} ${y + 90} Z`} fill={c2} {...L} />
    {Array.from({ length: Math.floor(w / 60) }).map((_, i) => (
      <path key={i} d={`M ${x + i * 60 + 10} ${y} L ${x + i * 60 + 40} ${y} L ${x - 30 + (i * 60 + 40) * ((w + 60) / w)} ${y + 90} L ${x - 30 + (i * 60 + 10) * ((w + 60) / w)} ${y + 90} Z`} fill={c1} />
    ))}
    <path d={`M ${x - 30} ${y + 90} q 15 18 30 0 ${Array.from({ length: Math.floor((w + 60) / 30) - 1 }).map(() => "t 30 0").join(" ")}`} fill="none" stroke="#6B5A4C" strokeWidth={3} />
    {name ? <SignText x={x + w / 2} y={y - 18} size={34} color="#F4EEE0">{name}</SignText> : null}
  </g>
);

export const ParisStreet: React.FC<{ v: StreetVariant }> = ({ v }) => {
  const g = ST.groundY;
  useSetLook(v === "seine" ? "streetNight" : v === "sunny" || v === "cafe" ? "streetSun" : "street");
  if (v === "seine") {
    return (
      <g>
        <rect x={-400} y={-400} width={W + 800} height={2000} fill="#1F2E4E" />
        <Plane k={0.25}>
        <circle cx={1500} cy={170} r={70} fill="#F2E8C8" />
        <Glow id="moon" cx={1500} cy={170} r={260} color="#F2E8C8" o={0.25} />
        </Plane>
        <Plane k={0.4} far>
        {/* Notre-Dame towers far away, a silhouette */}
        <NotreDame x={420} y={570} s={0.62} color="#2E3D5E" />
        <path d="M -400 560 L 2320 560 L 2320 620 L -400 620 Z" fill="#2A3858" />
        </Plane>
        <rect x={-400} y={600} width={W + 800} height={200} fill="#2E4870" />
        {[640, 690, 740].map((y, i) => <path key={y} d={`M ${200 + i * 300} ${y} l 160 0 M ${1200 - i * 200} ${y + 20} l 120 0`} stroke="#6A86B0" strokeWidth={4} strokeLinecap="round" />)}
        <path d="M 1350 600 L 1650 600 L 1500 800 Z" fill="#E8DDB0" opacity={0.15} />
        {/* the stone parapet in front */}
        <rect x={-400} y={760} width={W + 800} height={120} fill="#8C8A90" {...L} />
        <rect x={-400} y={740} width={W + 800} height={30} fill="#A2A0A6" {...L} />
        <rect x={-400} y={880} width={W + 800} height={400} fill="#4A4A58" />
        {/* lamp post */}
        <path d="M 1740 880 L 1740 380" stroke="#22222A" strokeWidth={14} />
        <path d="M 1700 380 L 1780 380 L 1766 320 L 1714 320 Z" fill="#F7E3A0" stroke="#22222A" strokeWidth={4} />
        <Glow id="lamp" cx={1740} cy={360} r={360} color="#FFD98A" o={0.35} />
        <Veil color="#1A2440" o={0.12} />
      </g>
    );
  }
  return (
    <g>
      <rect x={-400} y={-400} width={W + 800} height={2000} fill="#BFD3DC" />
      <Plane k={0.25}><Glow id="sky" cx={1500} cy={0} r={900} color="#FFF6DA" o={0.6} /></Plane>
      {v === "site" ? (
        <g>
          <rect x={-400} y={60} width={W + 800} height={g - 60} fill="#E2D6BE" {...L} />
          <rect x={-400} y={60} width={1300} height={g - 60} fill="#F2E7CF" />
          <path d="M 900 60 Q 880 300 910 500 Q 890 700 905 900" fill="none" stroke="#D9C9A8" strokeWidth={6} />
          {/* scaffold poles */}
          {[200, 1500].map((x) => <path key={x} d={`M ${x} -100 L ${x} ${g}`} stroke="#9A7A56" strokeWidth={18} />)}
          <path d="M 120 280 L 1620 280" stroke="#9A7A56" strokeWidth={14} />
          <rect x={-400} y={g} width={W + 800} height={400} fill="#BCA98A" {...L} />
        </g>
      ) : null}
      {v === "kerb" || v === "sunny" ? (
        <g>
          <Facade x={-100} w={700} top={180} />
          <Facade x={620} w={680} top={140} color="#E2D4B8" />
          <Facade x={1320} w={760} top={200} />
          {v === "sunny" ? (
            <g>
              <Awning x={60} y={560} w={420} c1="#B8574A" name="CAFÉ" />
              <Awning x={760} y={560} w={420} c1="#4E7A6A" name="TABAC" />
              <Awning x={1460} y={560} w={420} c1="#C8913A" name="BOULANGERIE" />
            </g>
          ) : null}
          <rect x={-400} y={g - 60} width={W + 800} height={60} fill="#C7BFB0" {...L} />
          <rect x={-400} y={g} width={W + 800} height={18} fill="#A9A196" {...L} />
          <rect x={-400} y={g + 18} width={W + 800} height={400} fill="#9C958C" />
        </g>
      ) : null}
      {v === "louvre" ? (
        <g>
          {/* the Louvre: long pale wing, arched windows, a domed pavilion; Notre-Dame towers far away */}
          <Plane k={0.4} far><NotreDame x={1640} y={560} s={0.62} /></Plane>
          <rect x={-400} y={300} width={1800} height={g - 300} fill="#E9DFC8" {...L} />
          <path d="M -400 300 L -360 200 L 1360 200 L 1400 300 Z" fill="#8E97A3" {...L} />
          <path d="M 380 300 L 380 120 Q 560 0 740 120 L 740 300 Z" fill="#8E97A3" {...L} />
          <rect x={380} y={300} width={360} height={g - 300} fill="#E2D6BC" {...L} />
          {[-300, -100, 100, 820, 1020, 1220].map((x) => (
            <g key={x}>
              <path d={`M ${x} 700 L ${x} 450 Q ${x + 50} 390 ${x + 100} 450 L ${x + 100} 700 Z`} fill="#8E9CA8" {...L} />
            </g>
          ))}
          <path d={`M 480 ${g} L 480 520 Q 560 440 640 520 L 640 ${g} Z`} fill="#6E7A86" {...L} />
          {[420, 700].map((x) => <rect key={x} x={x} y={380} width={20} height={g - 380} fill="#D6C9AC" {...L} />)}
          <rect x={-400} y={g} width={W + 800} height={400} fill="#D3C7B0" {...L} />
        </g>
      ) : null}
      {v === "quai" ? (
        <g>
          {/* river side: parapet + the far bank */}
          <Plane k={0.45} far>
          <rect x={-400} y={560} width={W + 800} height={120} fill="#9FB8C4" />
          <rect x={800} y={480} width={1400} height={90} fill="#C9BFAA" />
          </Plane>
          <rect x={-400} y={650} width={W + 800} height={70} fill="#C9C1B2" {...L} />
          <Tree x={1180} y={720} s={0.9} />
          <Tree x={1700} y={720} s={0.85} />
          {/* the Louvre's riverside wall and the Porte Jean Goujon, a side gate */}
          <rect x={-400} y={80} width={1060} height={640} fill="#E4D9C0" {...L} />
          <path d="M 220 720 L 220 360 Q 340 250 460 360 L 460 720 Z" fill="#8C7A60" {...L} />
          {[260, 300, 340, 380, 420].map((x) => <path key={x} d={`M ${x} 330 L ${x} 720`} stroke="#3E3A36" strokeWidth={6} />)}
          <path d="M 220 720 L 220 360 Q 340 250 460 360 L 460 720" fill="none" stroke="#6B5A4C" strokeWidth={10} />
          <SignText x={340} y={230} size={30} color="#7A6A54" spacing={4}>PORTE JEAN GOUJON</SignText>
          <rect x={-400} y={720} width={W + 800} height={400} fill="#CDBFA6" {...L} />
          {/* the ditch (roadworks): a dark trench with a dirt mound and a plank */}
          <path d="M 860 930 Q 1000 900 1180 930 L 1160 980 Q 1000 1000 880 980 Z" fill="#5A4A3A" {...L} />
          <path d="M 1180 930 Q 1240 880 1300 930 Z" fill="#9A7A56" {...L} />
          <rect x={820} y={890} width={200} height={14} rx={4} fill="#B08A5A" {...L} transform="rotate(-6 920 897)" />
          {/* bench */}
          <g transform="translate(1480 860)">
            <rect x={0} y={0} width={340} height={22} rx={6} fill="#4E6A4A" {...L} />
            <rect x={0} y={-90} width={340} height={20} rx={6} fill="#4E6A4A" {...L} />
            <path d="M 30 22 L 30 80 M 310 22 L 310 80" stroke="#3A3A36" strokeWidth={10} />
          </g>
        </g>
      ) : null}
      {v === "cafe" ? (
        <g>
          <rect x={-400} y={60} width={W + 800} height={g - 60} fill="#E6DAC0" {...L} />
          <rect x={120} y={300} width={760} height={520} fill="#8C9AA6" {...L} />
          <rect x={1060} y={300} width={760} height={520} fill="#8C9AA6" {...L} />
          {[500, 1440].map((x) => <path key={x} d={`M ${x} 300 L ${x} 820`} stroke="#E6DAC0" strokeWidth={10} />)}
          <SignText x={960} y={260} size={60} color="#7A3A30" spacing={10}>CAFÉ DU LOUVRE</SignText>
          <Awning x={-60} y={60} w={2040} c1="#B8574A" />
          <rect x={-400} y={g - 40} width={W + 800} height={500} fill="#CBBFA8" {...L} />
        </g>
      ) : null}
      <Veil />
    </g>
  );
};
