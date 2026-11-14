// Farm props for Case #001 v2 (W. Australia wheat belt, 1932). SVG groups in px (1080x1920 frame
// space): place them inside a full-frame <svg>. 4 px ink outline, flat fills (style.md).
// - GrowMoreWheatPoster: the government poster that slaps the farmer in the face
// - WheatSack / SackStack: the farmer's proud harvest
// - Letterbox + Moth: a kerosene-drum letterbox on a post, empty, with a moth flying out
// - Fence / FencePanel / FenceSign: rabbit-proof fence runs and the panel that topples
// - FlattenedWheat: a patch of crop squashed flat (emus rolled on it)
// - SpeedLines, DustPuff, Onomatopoeia, SmokePuff, TyreTracks: comic helpers
import React from "react";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

const BURLAP = "#C9A66B";
const BURLAP_DARK = "#A8854E";
const POST = "#6C5134";
const WIRE = "#5A4A3A";

export const GrowMoreWheatPoster: React.FC<{ x: number; y: number; w?: number; rotate?: number; curl?: number }> = ({ x, y, w = 340, rotate = 0, curl = 0 }) => {
  const k = w / 340;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${k})`}>
      {/* paper with a curling corner */}
      <path d={`M -170 -221 L 170 -221 L 170 ${221 - 50 * curl} Q ${150 - 30 * curl} ${221 - 20 * curl} ${120 - 20 * curl} 221 L -170 221 Z`} fill={colors.paper} stroke={colors.paper} strokeWidth={14} strokeLinejoin="round" />
      <path d={`M -170 -221 L 170 -221 L 170 ${221 - 50 * curl} Q ${150 - 30 * curl} ${221 - 20 * curl} ${120 - 20 * curl} 221 L -170 221 Z`} {...inked("#F2E4C0", 5)} />
      {curl > 0 ? <path d={`M 170 ${221 - 50 * curl} Q ${150 - 30 * curl} ${221 - 20 * curl} ${120 - 20 * curl} 221 Q ${140} ${200 - 20 * curl} 170 ${221 - 50 * curl} Z`} {...inked("#D9C9A0", 4)} /> : null}
      <rect x={-150} y={-201} width={300} height={402} fill="none" stroke={palette.stamp} strokeWidth={8} />
      <text x={0} y={-130} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={84} fill={palette.ink} letterSpacing={-1}>
        GROW
      </text>
      <text x={0} y={-56} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={84} fill={palette.ink} letterSpacing={-1}>
        MORE
      </text>
      <text x={0} y={22} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={84} fill={palette.stamp} stroke={palette.ink} strokeWidth={3} paintOrder="stroke" letterSpacing={-1}>
        WHEAT!
      </text>
      {/* a wheat sheaf */}
      <g transform="translate(0 130)">
        {[-36, -18, 0, 18, 36].map((a, i) => (
          <g key={i} transform={`rotate(${a})`}>
            <path d="M 0 50 L 0 -40" stroke={palette.ink} strokeWidth={9} strokeLinecap="round" />
            <path d="M 0 50 L 0 -40" stroke="#E3B54F" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx={0} cy={-52} rx={10} ry={22} {...inked("#E8BE5A", 3)} />
          </g>
        ))}
        <rect x={-30} y={18} width={60} height={14} rx={4} {...inked(palette.stamp, 3)} />
      </g>
      {/* drawing pins */}
      <circle cx={-150} cy={-200} r={9} {...inked(palette.stamp, 3)} />
      <circle cx={150} cy={-200} r={9} {...inked(palette.stamp, 3)} />
    </g>
  );
};

export const WheatSack: React.FC<{ x: number; y: number; scale?: number; rotate?: number; label?: boolean }> = ({ x, y, scale = 1, rotate = 0, label = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    <path d="M -70 0 C -84 -40 -80 -110 -58 -136 L -30 -150 L 30 -150 L 58 -136 C 80 -110 84 -40 70 0 Z" {...inked(BURLAP)} />
    <path d="M -30 -150 L -40 -176 L -10 -166 L 0 -184 L 12 -166 L 40 -176 L 30 -150 Z" {...inked(BURLAP_DARK, 3.5)} />
    <path d="M -36 -150 Q 0 -140 36 -150" fill="none" stroke={palette.ink} strokeWidth={6} />
    <path d="M -50 -40 Q 0 -30 50 -40 M -56 -96 Q 0 -86 56 -96" fill="none" stroke={BURLAP_DARK} strokeWidth={3} />
    {label ? (
      <text x={0} y={-56} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={30} fill="#5A3E22">
        WHEAT
      </text>
    ) : null}
  </g>
);

/** A proud pyramid of sacks. (x, y) = bottom centre. */
export const SackStack: React.FC<{ x: number; y: number; scale?: number; rows?: number }> = ({ x, y, scale = 1, rows = 3 }) => {
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const n = rows - r;
    for (let i = 0; i < n; i++) {
      const sx = (i - (n - 1) / 2) * 138;
      const sy = -r * 132;
      out.push(<WheatSack key={`${r}-${i}`} x={sx} y={sy} rotate={((r + i) % 3) - 1} label={r === rows - 1 || (r === 0 && i === Math.floor(n / 2))} />);
    }
  }
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>{out}</g>;
};

/** A moth with a looping dotted flight path behind it. */
export const Moth: React.FC<{ x: number; y: number; scale?: number; trail?: string; flap?: number }> = ({ x, y, scale = 1, trail, flap = 0 }) => (
  <g>
    {trail ? <path d={trail} fill="none" stroke={palette.ink} strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" /> : null}
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform={`scale(1 ${1 - flap * 0.5})`}>
        <path d="M 0 0 C -40 -50 -86 -40 -80 -6 C -76 18 -36 22 0 6 Z" {...inked("#B8A88C", 3.5)} />
        <path d="M 0 0 C 40 -50 86 -40 80 -6 C 76 18 36 22 0 6 Z" {...inked("#C6B89C", 3.5)} />
        <circle cx={-46} cy={-14} r={8} fill="#8C7C62" />
        <circle cx={46} cy={-14} r={8} fill="#8C7C62" />
        <path d="M -4 6 C -40 26 -60 54 -40 58 C -22 60 -6 34 -2 10 Z" {...inked("#A89878", 3)} />
        <path d="M 4 6 C 40 26 60 54 40 58 C 22 60 6 34 2 10 Z" {...inked("#A89878", 3)} />
      </g>
      <ellipse cx={0} cy={6} rx={8} ry={24} {...inked("#7A6A52", 3)} />
      <path d="M -3 -16 Q -14 -36 -24 -40 M 3 -16 Q 14 -36 24 -40" fill="none" stroke={palette.ink} strokeWidth={3} strokeLinecap="round" />
      {/* bored little eyes */}
      <circle cx={-4} cy={-12} r={2.5} fill={colors.paper} />
      <circle cx={4} cy={-12} r={2.5} fill={colors.paper} />
    </g>
  </g>
);

/** A 1930s farm letterbox: an old kerosene drum on a post, flap open, cobweb inside. (x, y) = post foot. */
export const Letterbox: React.FC<{ x: number; y: number; scale?: number; open?: boolean; openT?: number; name?: string }> = ({ x, y, scale = 1, open = true, openT, name }) => {
  const t = openT ?? (open ? 1 : 0);
  return (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x={-14} y={-420} width={28} height={420} {...inked(POST)} />
    {/* the drum lying on its side, mouth towards the viewer's left */}
    <rect x={-120} y={-560} width={220} height={140} rx={16} {...inked("#8FA3A6")} />
    <path d="M -110 -526 L 92 -526 M -110 -456 L 92 -456" stroke="#6E8487" strokeWidth={6} />
    {/* open mouth: dark inside, cobweb */}
    <ellipse cx={-120} cy={-490} rx={38} ry={70} {...inked("#2B2B2B")} />
    <g stroke="#DADADA" strokeWidth={2.5} fill="none">
      <path d="M -150 -540 L -96 -444 M -96 -536 L -148 -446 M -122 -556 L -122 -424 M -156 -490 L -86 -490" />
      <ellipse cx={-122} cy={-490} rx={14} ry={24} />
      <ellipse cx={-122} cy={-490} rx={26} ry={46} />
    </g>
    {t < 1 ? (
      // the lid, closed over the mouth, swinging down on its bottom hinge
      <g transform={`translate(0 -424) scale(1 ${(1 - t).toFixed(3)}) translate(0 424)`}>
        <ellipse cx={-120} cy={-490} rx={40} ry={72} {...inked("#A9BCBF")} />
      </g>
    ) : null}
    {t > 0 ? (
      // flap hanging down from its hinge at the bottom of the mouth
      <g transform={`translate(0 -424) scale(1 ${t.toFixed(3)}) translate(0 424)`}>
        <path d="M -150 -424 L -96 -424 L -84 -340 L -160 -350 Z" {...inked("#8FA3A6")} />
      </g>
    ) : null}
    {/* little red flag (down: nothing to collect) */}
    <path d="M 100 -470 L 150 -440" stroke={palette.ink} strokeWidth={10} strokeLinecap="round" />
    <path d="M 150 -440 L 176 -420 L 154 -404 Z" {...inked(palette.stamp, 3)} />
    {name ? (
      <text x={-8} y={-478} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={34} fill={palette.ink}>
        {name}
      </text>
    ) : null}
  </g>
  );
};

/** A run of fence posts with wires between x0 and x1 along ground y. */
export const Fence: React.FC<{ x0: number; x1: number; y: number; postH?: number; spacing?: number; skip?: [number, number] }> = ({ x0, x1, y, postH = 150, spacing = 130, skip }) => {
  const posts: React.ReactNode[] = [];
  for (let x = x0, i = 0; x <= x1; x += spacing, i++) {
    if (skip && x > skip[0] && x < skip[1]) continue;
    posts.push(<rect key={i} x={x - 9} y={y - postH} width={18} height={postH} {...inked(POST, 3.5)} />);
  }
  const wire = (yy: number) =>
    skip ? (
      <g key={yy}>
        <path d={`M ${x0} ${yy} L ${skip[0]} ${yy}`} stroke={WIRE} strokeWidth={4} />
        <path d={`M ${skip[1]} ${yy} L ${x1} ${yy}`} stroke={WIRE} strokeWidth={4} />
      </g>
    ) : (
      <path key={yy} d={`M ${x0} ${yy} L ${x1} ${yy}`} stroke={WIRE} strokeWidth={4} />
    );
  return (
    <g>
      {[0.2, 0.45, 0.7].map((f) => wire(y - postH * f))}
      {/* wire netting along the bottom (rabbit-proof) */}
      {skip ? null : <path d={`M ${x0} ${y - postH * 0.3} L ${x1} ${y - postH * 0.3}`} stroke={WIRE} strokeWidth={2} strokeDasharray="6 6" />}
      {posts}
    </g>
  );
};

/**
 * One fence panel (two posts + wire + netting) hinged at its foot, toppling towards the viewer.
 * `fall` 0 = upright, 1 = lying flat on the ground (drawn foreshortened: the top swings down).
 */
export const FencePanel: React.FC<{ x: number; y: number; w?: number; h?: number; fall?: number }> = ({ x, y, w = 300, h = 170, fall = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(1 ${Math.cos(fall * Math.PI * 0.78).toFixed(3)})`}>
    {/* netting */}
    <g stroke={WIRE} strokeWidth={2.5}>
      {Array.from({ length: Math.floor(w / 26) }).map((_, i) => (
        <path key={i} d={`M ${i * 26} 0 L ${i * 26 + 26} ${-h * 0.5} M ${i * 26 + 26} 0 L ${i * 26} ${-h * 0.5}`} />
      ))}
    </g>
    {[0.2, 0.45, 0.7].map((f) => (
      <path key={f} d={`M 0 ${-h * f} L ${w} ${-h * f}`} stroke={WIRE} strokeWidth={5} />
    ))}
    <rect x={-10} y={-h} width={20} height={h + 10} {...inked(POST, 3.5)} />
    <rect x={w - 10} y={-h} width={20} height={h + 10} {...inked(POST, 3.5)} />
  </g>
);

/** Hanging tin sign. */
export const FenceSign: React.FC<{ x: number; y: number; text: string; rotate?: number; size?: number }> = ({ x, y, text, rotate = 0, size = 30 }) => {
  const w = text.length * size * 0.66 + 36;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M ${-w / 2 + 14} -36 L 0 -60 L ${w / 2 - 14} -36`} fill="none" stroke={palette.ink} strokeWidth={4} />
      <rect x={-w / 2} y={-36} width={w} height={size + 26} rx={6} fill={colors.paper} stroke={colors.paper} strokeWidth={10} />
      <rect x={-w / 2} y={-36} width={w} height={size + 26} rx={6} {...inked("#E9DCC0", 4)} />
      <text x={0} y={size - 16} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={size} fill={palette.ink}>
        {text}
      </text>
    </g>
  );
};

/** A patch of crop squashed flat: pale oval with stalks lying every which way. */
export const FlattenedWheat: React.FC<{ cx: number; cy: number; rx: number; ry: number }> = ({ cx, cy, rx, ry }) => (
  <g>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#EDCB76" stroke="#C9973A" strokeWidth={4} />
    {Array.from({ length: 22 }).map((_, i) => {
      const a = (i * 137.5 * Math.PI) / 180;
      const r = 0.25 + ((i * 37) % 70) / 100;
      const px = cx + Math.cos(a) * rx * r * 0.8;
      const py = cy + Math.sin(a) * ry * r * 0.8;
      const dir = (i * 53) % 180;
      return (
        <g key={i} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${dir})`}>
          <path d="M -34 0 L 30 0" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" />
          <path d="M -34 0 L 30 0" stroke="#D9A33A" strokeWidth={3.5} strokeLinecap="round" />
          <ellipse cx={40} cy={0} rx={12} ry={5} fill="#E8BE5A" stroke={palette.ink} strokeWidth={2.5} />
        </g>
      );
    })}
  </g>
);

/** Parallel speed lines trailing behind something moving along `angle` (deg, 0 = moving right). */
export const SpeedLines: React.FC<{ x: number; y: number; len?: number; count?: number; gap?: number; angle?: number; color?: string; width?: number }> = ({
  x,
  y,
  len = 160,
  count = 4,
  gap = 26,
  angle = 0,
  color = palette.ink,
  width = 6,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    {Array.from({ length: count }).map((_, i) => {
      const l = len * (0.6 + ((i * 7) % 5) / 10);
      const yy = (i - (count - 1) / 2) * gap;
      return <path key={i} d={`M ${-l} ${yy} L 0 ${yy}`} stroke={color} strokeWidth={width} strokeLinecap="round" />;
    })}
  </g>
);

export const DustPuff: React.FC<{ x: number; y: number; r?: number; color?: string; opacity?: number }> = ({ x, y, r = 40, color = "#E6CFA0", opacity = 0.95 }) => (
  <g opacity={opacity}>
    <circle cx={x} cy={y} r={r} fill={color} stroke="#C9AE7A" strokeWidth={3} />
    <circle cx={x + r * 0.8} cy={y + r * 0.2} r={r * 0.7} fill={color} stroke="#C9AE7A" strokeWidth={3} />
    <circle cx={x - r * 0.75} cy={y + r * 0.25} r={r * 0.6} fill={color} stroke="#C9AE7A" strokeWidth={3} />
  </g>
);

/** Comic sound word in a jagged badge (reads on mute). */
export const Onomatopoeia: React.FC<{ x: number; y: number; text: string; size?: number; rotate?: number; fill?: string; badge?: boolean }> = ({
  x,
  y,
  text,
  size = 80,
  rotate = -8,
  fill = palette.lamp,
  badge = true,
}) => {
  const w = text.length * size * 0.62 + 60;
  const h = size * 1.5;
  const pts = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const r = i % 2 ? 1 : 1.22;
    return `${((Math.cos(a) * w) / 2) * r},${((Math.sin(a) * h) / 2) * r}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {badge ? <polygon points={pts} fill={colors.paper} stroke={palette.ink} strokeWidth={6} strokeLinejoin="round" /> : null}
      <text x={0} y={size * 0.35} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size} fill={fill} stroke={palette.ink} strokeWidth={size / 7} paintOrder="stroke" letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};

/** A sad puff of gun smoke: a ring plus a drooping wisp. */
export const SmokePuff: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle cx={0} cy={0} r={46} fill="#E8E4DA" stroke={palette.ink} strokeWidth={5} />
    <circle cx={44} cy={-26} r={34} fill="#EEEAE0" stroke={palette.ink} strokeWidth={5} />
    <circle cx={-36} cy={-34} r={30} fill="#EEEAE0" stroke={palette.ink} strokeWidth={5} />
    <circle cx={12} cy={-58} r={22} fill="#F2EFE6" stroke={palette.ink} strokeWidth={5} />
    {/* the smoke ring floating off */}
    <ellipse cx={96} cy={-110} rx={30} ry={20} fill="none" stroke={palette.ink} strokeWidth={14} />
    <ellipse cx={96} cy={-110} rx={30} ry={20} fill="none" stroke="#EEEAE0" strokeWidth={7} />
  </g>
);

/** Two tyre ruts curving away to the right edge (the truck has gone). */
export const TyreTracks: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => (
  <g fill="none" strokeLinecap="round">
    {[0, 30].map((o) => (
      <g key={o}>
        <path d={`M ${x0} ${y0 + o} Q ${(x0 + x1) / 2} ${y0 + o + 30} ${x1} ${y1 + o * 0.4}`} stroke="#B5832A" strokeWidth={16} />
        <path d={`M ${x0} ${y0 + o} Q ${(x0 + x1) / 2} ${y0 + o + 30} ${x1} ${y1 + o * 0.4}`} stroke="#9C6E22" strokeWidth={4} strokeDasharray="8 10" />
      </g>
    ))}
  </g>
);
