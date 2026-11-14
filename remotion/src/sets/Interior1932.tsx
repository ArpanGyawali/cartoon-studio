// Interiors for Case #001 v2, flat SVG in 1080x1920 frame space.
// - MinistryOffice: a wood-panelled 1930s government office (scene 7, the farmers ask for guns)
// - ParliamentChamber: green chamber, wood dado, benches, one tall arched window whose view is a
//   slot for content (scene 15: emus strolling past outside). Generic: no real room is copied.
import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { colors, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width, height } = useVideoConfig();
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {children}
    </svg>
  );
};

export const MinistryOffice: React.FC<{ floorY?: number }> = ({ floorY = 1500 }) => (
  <AbsoluteFill style={{ backgroundColor: "#D8C3A0" }}>
    <Svg>
      {/* wallpaper stripes */}
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={i * 80} y={0} width={36} height={floorY} fill="#CFB892" />
      ))}
      {/* picture rail and dado panelling */}
      <rect x={0} y={floorY - 420} width={1080} height={420} fill="#8A5A3C" />
      <rect x={0} y={floorY - 434} width={1080} height={20} {...inked("#6E4630", 4)} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={30 + i * 210} y={floorY - 380} width={170} height={330} rx={8} fill="none" stroke="#6E4630" strokeWidth={7} />
      ))}
      {/* a window with a sky and a little wheat */}
      <g transform="translate(640 330)">
        <rect x={-14} y={-14} width={328} height={428} rx={10} {...inked("#6E4630")} />
        <rect x={0} y={0} width={300} height={400} fill="#F6E3B6" stroke={palette.ink} strokeWidth={4} />
        <rect x={0} y={300} width={300} height={100} fill="#E3B54F" />
        <path d="M 0 300 Q 150 280 300 300" fill="#B9764A" />
        <path d="M 150 0 L 150 400 M 0 200 L 300 200" stroke="#6E4630" strokeWidth={12} />
      </g>
      {/* framed portrait of a prize sheep (generic office art) */}
      <g transform="translate(120 420)">
        <rect x={0} y={0} width={240} height={190} rx={6} {...inked("#B88A2E")} />
        <rect x={18} y={18} width={204} height={154} fill="#BFD9D4" stroke={palette.ink} strokeWidth={3} />
        <ellipse cx={120} cy={110} rx={60} ry={36} fill={colors.paper} stroke={palette.ink} strokeWidth={4} />
        <ellipse cx={180} cy={96} rx={18} ry={14} fill={palette.ink} />
        <path d="M 90 140 L 90 160 M 150 140 L 150 160" stroke={palette.ink} strokeWidth={6} />
      </g>
      {/* floor */}
      <rect x={0} y={floorY} width={1080} height={1920 - floorY} fill="#3E5E46" />
      <rect x={0} y={floorY} width={1080} height={14} fill="#2E4634" />
    </Svg>
  </AbsoluteFill>
);

export const ParliamentChamber: React.FC<{ view?: React.ReactNode; floorY?: number }> = ({ view, floorY = 1500 }) => {
  // tall arched window, centre-back
  const wx = 300;
  const wy = 330;
  const ww = 480;
  const wh = 820;
  const arch = `M ${wx} ${wy + wh} L ${wx} ${wy + ww / 2} A ${ww / 2} ${ww / 2} 0 0 1 ${wx + ww} ${wy + ww / 2} L ${wx + ww} ${wy + wh} Z`;
  return (
    <AbsoluteFill style={{ backgroundColor: "#3F6B4E" }}>
      <Svg>
        {/* wall pilasters */}
        {[60, 1000].map((x) => (
          <rect key={x} x={x - 30} y={0} width={60} height={floorY} fill="#36604A" stroke="#2E5240" strokeWidth={6} />
        ))}
        {/* the window frame */}
        <path d={arch} fill="none" stroke="#6E4630" strokeWidth={48} strokeLinejoin="round" />
        <path d={arch} fill="none" stroke={palette.ink} strokeWidth={56} strokeLinejoin="round" opacity={0.25} />
      </Svg>
      {/* the view through the window (content in frame space, clipped to the arch) */}
      <AbsoluteFill style={{ clipPath: `path('${arch}')` }}>
        <Svg>
          <rect x={0} y={0} width={1080} height={1920} fill="#F6E3B6" />
          <rect x={0} y={wy + wh - 230} width={1080} height={400} fill="#E3B54F" />
          <path d={`M 0 ${wy + wh - 230} C 300 ${wy + wh - 270} 600 ${wy + wh - 210} 1080 ${wy + wh - 240} L 1080 ${wy + wh - 200} L 0 ${wy + wh - 200} Z`} fill="#B9764A" />
          <circle cx={680} cy={wy + 260} r={60} fill="#FFF2CC" />
        </Svg>
        {view}
      </AbsoluteFill>
      <Svg>
        {/* muntins over the view */}
        <path d={arch} fill="none" stroke="#6E4630" strokeWidth={30} strokeLinejoin="round" />
        <path d={arch} fill="none" stroke={palette.ink} strokeWidth={5} />
        <path d={`M ${wx + ww / 2} ${wy} L ${wx + ww / 2} ${wy + wh}`} stroke="#6E4630" strokeWidth={14} />
        <path d={`M ${wx} ${wy + wh * 0.55} L ${wx + ww} ${wy + wh * 0.55}`} stroke="#6E4630" strokeWidth={14} />
        <rect x={wx - 40} y={wy + wh} width={ww + 80} height={30} {...inked("#8A5A3C", 4)} />
        {/* wood dado */}
        <rect x={0} y={floorY - 330} width={1080} height={330} fill="#7A4E34" />
        <rect x={0} y={floorY - 344} width={1080} height={20} {...inked("#5C3524", 4)} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={30 + i * 210} y={floorY - 300} width={170} height={260} rx={8} fill="none" stroke="#5C3524" strokeWidth={7} />
        ))}
        {/* green leather benches, left and right, with a few tiny generic members */}
        {[
          [-40, 1],
          [760, -1],
        ].map(([bx, dir]) => (
          <g key={bx}>
            {[0, 1].map((row) => (
              <g key={row}>
                {[0, 1, 2].map((m) => {
                  const mx = bx + 70 + m * 110 + row * 30;
                  const my = floorY - 220 + row * 110;
                  return (
                    <g key={m} opacity={0.95}>
                      <path d={`M ${mx - 34} ${my} C ${mx - 34} ${my - 60} ${mx + 34} ${my - 60} ${mx + 34} ${my} Z`} fill="#2C313B" stroke={palette.ink} strokeWidth={4} />
                      <circle cx={mx} cy={my - 76} r={22} fill="#D9A882" stroke={palette.ink} strokeWidth={4} />
                      <circle cx={mx + dir * 8} cy={my - 78} r={3} fill={palette.ink} />
                    </g>
                  );
                })}
                <rect x={bx} y={floorY - 220 + row * 110} width={360} height={70} rx={14} {...inked("#2F6B45", 5)} />
              </g>
            ))}
          </g>
        ))}
        {/* floor */}
        <rect x={0} y={floorY} width={1080} height={1920 - floorY} fill="#2F6B45" />
        <rect x={0} y={floorY} width={1080} height={14} fill="#245236" />
      </Svg>
    </AbsoluteFill>
  );
};
