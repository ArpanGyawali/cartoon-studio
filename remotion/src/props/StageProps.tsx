// Stage and government props for Case #001 v2. SVG groups in px (1080x1920 frame space).
// - TheatreCurtains: red velvet curtains + fringed valance for the "grand reveal" (scene 8)
// - Spotlight: flat cone of light
// - PartyHorn: the fanfare that deflates (a party blower drooping)
// - Bush: a round outback shrub the soldiers hide in (scene 11)
// - MinisterDesk: big desk with a title plate (no names, no insignia)
// - Lectern: Parliament lectern with a 1930s microphone
// - Bunting: little flags (generic colours, no national flags)
import React from "react";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

const VELVET = "#A3302A";
const VELVET_DARK = "#7C2420";
const VELVET_LIGHT = "#C24A3A";
const GOLD = "#E2B54A";

/** Curtains framing the whole frame; `open` 0 = closed, 1 = fully parted to the sides. */
export const TheatreCurtains: React.FC<{ open?: number; top?: number; width?: number; height?: number }> = ({ open = 1, top = 0, width = 1080, height = 1920 }) => {
  const half = width / 2;
  const gap = half * (0.15 + 0.85 * (1 - open)); // how much each side covers
  const side = (dir: 1 | -1) => {
    const x0 = dir === 1 ? 0 : width;
    const inner = dir === 1 ? gap : width - gap;
    const folds = 5;
    const d = `M ${x0} ${top} L ${inner + dir * 40} ${top} C ${inner - dir * 10} ${top + height * 0.3} ${inner + dir * 60} ${top + height * 0.55} ${inner - dir * 30} ${height} L ${x0} ${height} Z`;
    return (
      <g>
        <path d={d} fill={VELVET} stroke={palette.ink} strokeWidth={6} strokeLinejoin="round" />
        {Array.from({ length: folds }).map((_, i) => {
          const fx = x0 + ((inner - x0) * (i + 0.6)) / (folds + 0.4);
          return <path key={i} d={`M ${fx} ${top + 40} C ${fx + dir * 12} ${top + height * 0.35} ${fx - dir * 8} ${top + height * 0.6} ${fx + dir * 6} ${height}`} fill="none" stroke={i % 2 ? VELVET_DARK : VELVET_LIGHT} strokeWidth={10} strokeLinecap="round" />;
        })}
        {/* gold tie-back */}
        <path d={`M ${x0} ${top + height * 0.5} Q ${(x0 + inner) / 2} ${top + height * 0.47} ${inner + dir * 34} ${top + height * 0.5}`} fill="none" stroke={palette.ink} strokeWidth={22} strokeLinecap="round" />
        <path d={`M ${x0} ${top + height * 0.5} Q ${(x0 + inner) / 2} ${top + height * 0.47} ${inner + dir * 34} ${top + height * 0.5}`} fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" />
        <circle cx={inner + dir * 34} cy={top + height * 0.5 + 34} r={18} {...inked(GOLD)} />
      </g>
    );
  };
  return (
    <g>
      {side(1)}
      {side(-1)}
      {/* valance with a scalloped fringe */}
      <rect x={-20} y={top - 40} width={width + 40} height={150} fill={VELVET_DARK} stroke={palette.ink} strokeWidth={6} />
      <path
        d={`M -20 ${top + 110} ${Array.from({ length: 12 })
          .map((_, i) => `Q ${-20 + (i + 0.5) * ((width + 40) / 12)} ${top + 190} ${-20 + (i + 1) * ((width + 40) / 12)} ${top + 110}`)
          .join(" ")} Z`}
        fill={VELVET}
        stroke={palette.ink}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx={-20 + (i + 0.5) * ((width + 40) / 12)} cy={top + 156} r={9} {...inked(GOLD, 3)} />
      ))}
    </g>
  );
};

export const Spotlight: React.FC<{ x: number; y: number; w: number; h: number; opacity?: number }> = ({ x, y, w, h, opacity = 0.35 }) => (
  <g opacity={opacity}>
    <path d={`M ${x - 60} ${y} L ${x + 60} ${y} L ${x + w / 2} ${y + h} L ${x - w / 2} ${y + h} Z`} fill="#FFF6D8" />
    <ellipse cx={x} cy={y + h} rx={w / 2} ry={w * 0.09} fill="#FFF6D8" />
  </g>
);

/** A party blower, drooping sadly. (x, y) = mouthpiece. */
export const PartyHorn: React.FC<{ x: number; y: number; scale?: number; droop?: number }> = ({ x, y, scale = 1, droop = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x={-8} y={-8} width={34} height={16} rx={4} {...inked(GOLD, 3)} />
    <path d={`M 26 0 C 70 ${-10 + 20 * droop} 100 ${30 * droop} 96 ${80 * droop}`} fill="none" stroke={palette.ink} strokeWidth={24} strokeLinecap="round" />
    <path d={`M 26 0 C 70 ${-10 + 20 * droop} 100 ${30 * droop} 96 ${80 * droop}`} fill="none" stroke="#5FA3C9" strokeWidth={15} strokeLinecap="round" />
    <path d={`M 40 ${-2 + 8 * droop} L 52 ${14 * droop} M 70 ${8 * droop} L 82 ${26 * droop}`} stroke={palette.paper} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Round outback shrub made of leafy scallops. (x, y) = bottom centre. */
export const Bush: React.FC<{ x: number; y: number; w?: number; h?: number; front?: boolean }> = ({ x, y, w = 420, h = 320, front = false }) => {
  const n = 14;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const a = Math.PI + (i / n) * Math.PI;
    const px = x + Math.cos(a) * (w / 2);
    const py = y - Math.abs(Math.sin(a)) * h;
    pts.push(`${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  let d = `M ${x - w / 2} ${y}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i].split(" ").map(Number);
    const [qx, qy] = pts[i - 1].split(" ").map(Number);
    const mx = (px + qx) / 2;
    const my = (py + qy) / 2;
    const ox = mx - x;
    const oy = my - (y - h * 0.3);
    const ol = Math.hypot(ox, oy) || 1;
    d += ` Q ${mx + (ox / ol) * 34} ${my + (oy / ol) * 34} ${px} ${py}`;
  }
  d += " Z";
  return (
    <g>
      <path d={d} fill={front ? "#6E8B3D" : "#5E7A33"} stroke={palette.ink} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({ length: 9 }).map((_, i) => {
        const lx = x + (((i * 47) % 100) / 100 - 0.5) * w * 0.7;
        const ly = y - h * (0.2 + ((i * 31) % 60) / 100);
        return <path key={i} d={`M ${lx} ${ly} q 14 -18 28 0`} fill="none" stroke="#4A6228" strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** A big polished desk with a title plate. (x, y) = top-left of the desktop. */
export const MinisterDesk: React.FC<{ x: number; y: number; w?: number; plate?: string }> = ({ x, y, w = 760, plate = "MINISTER" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={34} rx={6} {...inked("#8A5A3C")} />
    <rect x={20} y={34} width={w - 40} height={300} {...inked("#6E4630")} />
    <rect x={50} y={64} width={(w - 140) / 2} height={240} rx={8} fill="none" stroke="#583725" strokeWidth={6} />
    <rect x={w / 2 + 20} y={64} width={(w - 140) / 2} height={240} rx={8} fill="none" stroke="#583725" strokeWidth={6} />
    {/* nameplate */}
    <g transform={`translate(${w * 0.68} -6)`}>
      <path d="M -110 0 L -96 -46 L 96 -46 L 110 0 Z" {...inked("#3B2A1E")} />
      <rect x={-86} y={-40} width={172} height={30} rx={3} fill={GOLD} stroke={palette.ink} strokeWidth={3} />
      <text x={0} y={-17} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={22} fill={palette.ink}>
        {plate}
      </text>
    </g>
    {/* inkwell + blotter */}
    <rect x={60} y={-10} width={150} height={12} rx={3} {...inked("#2E5E3A", 3)} />
    <path d="M 240 -6 L 246 -36 L 274 -36 L 280 -6 Z" {...inked(palette.ink, 3)} />
  </g>
);

/** Parliament lectern with a round 1930s microphone. (x, y) = bottom centre. Tall on purpose. */
export const Lectern: React.FC<{ x: number; y: number; scale?: number; plate?: string; micX?: number }> = ({ x, y, scale = 1, plate, micX = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M -170 0 L -140 -440 L 140 -440 L 170 0 Z" {...inked("#6E4630")} />
    <path d="M -120 -60 L -104 -380 L 104 -380 L 120 -60 Z" fill="none" stroke="#583725" strokeWidth={8} />
    <path d="M -196 -440 L 196 -440 L 176 -486 L -176 -486 Z" {...inked("#8A5A3C")} />
    {plate ? (
      <g transform="translate(0 -250)">
        <rect x={-96} y={-26} width={192} height={44} rx={4} fill={GOLD} stroke={palette.ink} strokeWidth={4} />
        <text x={0} y={8} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={28} fill={palette.ink}>
          {plate}
        </text>
      </g>
    ) : null}
    {/* microphone on a gooseneck */}
    <g transform={`translate(${micX} 0)`}>
    <path d="M 60 -486 Q 70 -560 30 -600" fill="none" stroke={palette.ink} strokeWidth={14} strokeLinecap="round" />
    <path d="M 60 -486 Q 70 -560 30 -600" fill="none" stroke="#6E6E6A" strokeWidth={7} strokeLinecap="round" />
    <circle cx={22} cy={-616} r={30} {...inked("#B8B8B0")} />
    <circle cx={22} cy={-616} r={18} fill="none" stroke={palette.ink} strokeWidth={4} strokeDasharray="5 5" />
    </g>
  </g>
);

export const Bunting: React.FC<{ x0: number; x1: number; y: number; sag?: number }> = ({ x0, x1, y, sag = 40 }) => {
  const n = 9;
  const cols = [palette.stamp, colors.lamp, "#5FA3C9", colors.paper];
  return (
    <g>
      <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`} fill="none" stroke={palette.ink} strokeWidth={4} />
      {Array.from({ length: n }).map((_, i) => {
        const u = (i + 0.5) / n;
        const px = x0 + (x1 - x0) * u;
        const py = y + sag * 2 * 2 * u * (1 - u);
        return <path key={i} d={`M ${px - 20} ${py} L ${px + 20} ${py} L ${px} ${py + 44} Z`} {...inked(cols[i % cols.length], 3)} />;
      })}
    </g>
  );
};
