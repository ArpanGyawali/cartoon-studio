// University campus lawn (Case #005), style B softened for the joke-format look: thin, low-contrast
// brown-grey lines and pale fills so the inked cast stays the focus. 1080x1920 world: a brick
// university hall with a clock tower, two big trees with bare perching limbs, two lamp posts, a
// path across the lawn, a bench. Crows perch on CL.perches (branch and lamp-post tops).
// Pieces: CampusBack (everything), CampusBranch (a big foreground limb for close-ups), LampPost.
import React from "react";

const L = { stroke: "#8A7D72", strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const LT = { ...L, strokeWidth: 2 };

export const CL = {
  lawnTop: 1180,
  ground: 1400, // where people stand
  /** Perch points (crow feet) on the trees and lamp posts. */
  perches: {
    leftLimb: [[170, 968], [255, 952], [340, 940]] as [number, number][],
    rightLimb: [[905, 948], [820, 930], [735, 916]] as [number, number][],
    leftHigh: [[90, 700], [200, 640]] as [number, number][],
    rightHigh: [[990, 690], [880, 630]] as [number, number][],
    lampL: [300, 952] as [number, number],
    lampR: [790, 952] as [number, number],
  },
  lamps: [300, 790],
} as const;

const Window: React.FC<{ x: number; y: number; w?: number; h?: number; arch?: boolean }> = ({ x, y, w = 56, h = 90, arch }) => (
  <g>
    <path d={arch ? `M ${x} ${y + h} L ${x} ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} L ${x + w} ${y + h} Z` : `M ${x} ${y} h ${w} v ${h} h ${-w} Z`} fill="#B9CBD0" {...LT} />
    <path d={`M ${x + w / 2} ${y + (arch ? 6 : 0)} L ${x + w / 2} ${y + h} M ${x} ${y + h * 0.55} L ${x + w} ${y + h * 0.55}`} {...LT} />
  </g>
);

export const LampPost: React.FC<{ x: number; base: number; top: number; lit?: boolean }> = ({ x, base, top, lit }) => (
  <g>
    <path d={`M ${x - 18} ${base} L ${x + 18} ${base} L ${x + 10} ${base - 40} L ${x - 10} ${base - 40} Z`} fill="#4F5A5E" {...L} />
    <rect x={x - 6} y={top + 60} width={12} height={base - 40 - top - 60} fill="#55615F" {...L} />
    <path d={`M ${x - 26} ${top + 60} L ${x + 26} ${top + 60} L ${x + 18} ${top + 6} L ${x - 18} ${top + 6} Z`} fill={lit ? "#FFE3A3" : "#E8E2CF"} {...L} />
    <path d={`M ${x - 32} ${top + 6} L ${x + 32} ${top + 6} L ${x} ${top - 16} Z`} fill="#4F5A5E" {...L} />
    <rect x={x - 22} y={top + 60} width={44} height={10} fill="#4F5A5E" {...L} />
  </g>
);

const Canopy: React.FC<{ cx: number; cy: number; r: number; seed: number }> = ({ cx, cy, r, seed }) => {
  const blobs = [[-0.55, 0.15, 0.6], [0.5, 0.2, 0.62], [0, -0.35, 0.7], [-0.3, -0.05, 0.6], [0.32, -0.1, 0.6], [0, 0.35, 0.55]];
  return (
    <g>
      {blobs.map(([dx, dy, k], i) => <circle key={i} cx={cx + dx * r} cy={cy + dy * r} r={r * k} fill={i % 2 ? "#93B883" : "#88AE79"} {...L} />)}
      {blobs.map(([dx, dy, k], i) => <path key={`h${i}`} d={`M ${cx + dx * r - r * k * 0.4} ${cy + dy * r - r * k * 0.2 + seed} q ${r * 0.15} ${-r * 0.1} ${r * 0.3} 0`} fill="none" stroke="#A9C99A" strokeWidth={4} strokeLinecap="round" />)}
    </g>
  );
};

const Tree: React.FC<{ x: number; base: number; dir: 1 | -1 }> = ({ x, base, dir }) => (
  <g>
    <Canopy cx={x + dir * 20} cy={560} r={250} seed={4} />
    <path d={`M ${x - 34} ${base} C ${x - 26} ${base - 200} ${x - 30} ${base - 420} ${x - 14} ${base - 640} L ${x + 18} ${base - 640} C ${x + 30} ${base - 420} ${x + 30} ${base - 200} ${x + 40} ${base} Z`} fill="#8C6B52" {...L} />
    {/* the long low perching limb */}
    <path d={`M ${x + dir * 20} ${base - 280} C ${x + dir * 120} ${base - 320} ${x + dir * 230} ${base - 340} ${x + dir * 300} ${base - 345} L ${x + dir * 302} ${base - 330} C ${x + dir * 220} ${base - 322} ${x + dir * 120} ${base - 300} ${x + dir * 24} ${base - 250} Z`} fill="#8C6B52" {...L} />
    <path d={`M ${x + dir * 10} ${base - 560} C ${x - dir * 40} ${base - 600} ${x - dir * 90} ${base - 620} ${x - dir * 120} ${base - 625} L ${x - dir * 118} ${base - 612} C ${x - dir * 80} ${base - 606} ${x - dir * 40} ${base - 590} ${x + dir * 12} ${base - 540} Z`} fill="#8C6B52" {...L} />
    <path d={`M ${x + dir * 6} ${base - 600} C ${x + dir * 60} ${base - 640} ${x + dir * 120} ${base - 660} ${x + dir * 190} ${base - 668} L ${x + dir * 190} ${base - 655} C ${x + dir * 120} ${base - 648} ${x + dir * 60} ${base - 625} ${x + dir * 8} ${base - 580} Z`} fill="#8C6B52" {...L} />
    <path d={`M ${x - 4} ${base - 120} q 6 -40 0 -80 M ${x + 10} ${base - 330} q 6 -30 0 -60`} fill="none" stroke="#6F5440" strokeWidth={2.5} />
  </g>
);

/** The whole campus. `crowdOnTrees` dims nothing; extras go on top in the episode. */
export const CampusBack: React.FC<{ dusk?: boolean }> = ({ dusk }) => (
  <g>
    {/* sky */}
    <rect x={-600} y={-800} width={2280} height={3600} fill={dusk ? "#E9C9A8" : "#D4E6EC"} />
    <rect x={-600} y={-800} width={2280} height={1220} fill={dusk ? "#E2B998" : "#C7DEE6"} />
    {[[180, 300, 80], [760, 210, 100], [960, 420, 60]].map(([x, y, r], i) => (
      <g key={i} fill="#EEF5F7" opacity={0.85}>
        <ellipse cx={x} cy={y} rx={r * 1.6} ry={r * 0.5} />
        <ellipse cx={x - r * 0.5} cy={y - r * 0.25} rx={r * 0.7} ry={r * 0.45} />
        <ellipse cx={x + r * 0.4} cy={y - r * 0.32} rx={r * 0.8} ry={r * 0.5} />
      </g>
    ))}
    {/* distant trees */}
    <path d="M -600 1000 L 0 1000 Q 80 900 170 960 Q 240 880 330 950 Q 420 890 520 960 Q 620 880 720 950 Q 820 890 920 960 Q 1000 900 1080 950 L 1680 950 L 1680 1200 L -600 1200 Z" fill="#B7CDAE" {...LT} />
    {/* the university hall */}
    <rect x={460} y={420} width={160} height={260} fill="#CFA591" {...L} />
    <circle cx={540} cy={500} r={48} fill="#F3EEE2" {...L} />
    <path d="M 540 500 L 540 468 M 540 500 L 562 512" stroke="#6E6258" strokeWidth={4} strokeLinecap="round" />
    <path d="M 450 420 L 630 420 L 540 330 Z" fill="#7F8E8E" {...L} />
    <path d="M 540 330 L 540 290" {...L} />
    <rect x={200} y={760} width={680} height={430} fill="#D4AC97" {...L} />
    <path d="M 180 760 L 900 760 L 540 610 Z" fill="#E6DCCB" {...L} />
    <path d="M 240 744 L 840 744 L 540 628 Z" fill="none" {...LT} />
    <rect x={180} y={756} width={720} height={22} fill="#E6DCCB" {...L} />
    {[300, 380, 460, 620, 700, 780].map((x) => <rect key={x} x={x - 14} y={800} width={28} height={330} fill="#EEE6D6" {...LT} />)}
    {[220, 820].map((x) => (
      <g key={x}>
        <Window x={x} y={820} w={48} h={90} arch />
        <Window x={x} y={980} w={48} h={90} />
      </g>
    ))}
    <path d="M 500 1190 L 500 1020 A 40 40 0 0 1 580 1020 L 580 1190 Z" fill="#8B6B57" {...L} />
    {[0, 1, 2].map((i) => <rect key={i} x={440 - i * 30} y={1130 + i * 20} width={200 + i * 60} height={20} fill="#E3DACA" {...LT} />)}
    {/* lawn with mowing stripes and the path */}
    <rect x={-600} y={CL.lawnTop} width={2280} height={2800 - CL.lawnTop} fill="#A9CB8C" {...L} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-100 + i * 300} ${CL.lawnTop} L ${-300 + i * 340} 1920 L ${-140 + i * 340} 1920 L ${30 + i * 300} ${CL.lawnTop} Z`} fill="#B3D296" />)}
    <path d={`M 470 ${CL.lawnTop + 10} L 610 ${CL.lawnTop + 10} C 680 1400 780 1600 980 2800 L 260 2800 C 420 1600 450 1400 470 ${CL.lawnTop + 10} Z`} fill="#E6DCC8" {...L} />
    {/* bench */}
    <g>
      <rect x={760} y={1250} width={200} height={16} fill="#A07A58" {...LT} />
      <rect x={760} y={1210} width={200} height={14} fill="#A07A58" {...LT} />
      <path d="M 776 1266 L 776 1300 M 944 1266 L 944 1300" stroke="#5E5A56" strokeWidth={8} />
    </g>
    <LampPost x={CL.lamps[0]} base={1310} top={952} />
    <LampPost x={CL.lamps[1]} base={1310} top={952} />
    <Tree x={110} base={1260} dir={1} />
    <Tree x={985} base={1250} dir={-1} />
  </g>
);

/** A big foreground limb for close-ups: from the frame edge (x0, y0) to the tip (x1, y1). */
export const CampusBranch: React.FC<{ x0: number; y0: number; x1: number; y1: number; w?: number; leaves?: boolean }> = ({ x0, y0, x1, y1, w = 46, leaves = true }) => {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const mid = [x0 + dx * 0.5, y0 + dy * 0.5 - 14];
  const d = `M ${x0 + nx * w / 2} ${y0 + ny * w / 2} Q ${mid[0] + nx * w * 0.35} ${mid[1] + ny * w * 0.35} ${x1 + nx * 6} ${y1 + ny * 6} L ${x1 - nx * 6} ${y1 - ny * 6} Q ${mid[0] - nx * w * 0.35} ${mid[1] - ny * w * 0.35} ${x0 - nx * w / 2} ${y0 - ny * w / 2} Z`;
  return (
    <g>
      <path d={d} fill="#8C6B52" stroke="#6F5440" strokeWidth={3} strokeLinejoin="round" />
      <path d={`M ${x0 + dx * 0.15} ${y0 + dy * 0.15 - 6} q ${dx * 0.1} -6 ${dx * 0.2} 0 M ${x0 + dx * 0.55} ${y0 + dy * 0.55 - 10} q ${dx * 0.08} -4 ${dx * 0.14} 0`} fill="none" stroke="#6F5440" strokeWidth={3} strokeLinecap="round" />
      {leaves
        ? [0.3, 0.62, 0.92].map((t, i) => {
            const px = x0 + dx * t;
            const py = y0 + dy * t - 18;
            return (
              <g key={i} transform={`translate(${px} ${py}) rotate(${-30 + i * 25})`}>
                <path d="M 0 0 C 14 -26 44 -30 60 -14 C 40 0 20 6 0 0 Z" fill="#93B883" stroke="#6F8E64" strokeWidth={2.5} />
                <path d="M 0 0 C -10 -30 -2 -56 16 -66 C 22 -44 18 -20 0 0 Z" fill="#88AE79" stroke="#6F8E64" strokeWidth={2.5} />
              </g>
            );
          })
        : null}
    </g>
  );
};
