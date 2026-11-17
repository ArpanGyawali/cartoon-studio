// Candy-coated chocolate, drawn generically: plain round lentils with NO print, NO logo, no mascot.
// Colours are the 1980 mix only: brown, tan, yellow, green, orange (never red or blue).
// Candy, CandyMountain (a heap), CandyBowl, CandyJar (a labelled glass jar), CandyTin, SwatchCard.
import React from "react";
import { random } from "remotion";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

export const CANDY_COLORS = {
  brown: "#6B4226",
  tan: "#C9A06C",
  yellow: "#F4C430",
  green: "#57A64A",
  orange: "#F0822B",
} as const;
export type CandyColor = keyof typeof CANDY_COLORS;
export const CANDY_MIX: CandyColor[] = ["brown", "tan", "yellow", "green", "orange"];

/** One candy. (x, y) = centre, r = long radius. `glints` = two small spotlight speculars (a streak and a dot). */
export const Candy: React.FC<{ x: number; y: number; r?: number; color: CandyColor; rotate?: number; flat?: number; glints?: boolean; glintDx?: number; ink?: number }> = ({
  x,
  y,
  r = 26,
  color,
  rotate = 0,
  flat = 0.8,
  glints = false,
  glintDx = 0,
  ink = 4,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <ellipse cx={0} cy={0} rx={r} ry={r * flat} fill={CANDY_COLORS[color]} stroke={palette.ink} strokeWidth={ink} />
    {glints ? (
      // two small speculars catching a spotlight: one streak, one dot, off to one side (never a face)
      <g fill="#FFFFFF" transform={`translate(${glintDx} 0)`}>
        <ellipse cx={-r * 0.38} cy={-r * 0.36} rx={r * 0.17} ry={r * 0.065} transform={`rotate(-32 ${-r * 0.38} ${-r * 0.36})`} />
        <circle cx={-r * 0.1} cy={-r * 0.5} r={r * 0.05} />
      </g>
    ) : (
      <path d={`M ${-r * 0.62} ${-r * 0.2} Q ${-r * 0.36} ${-r * 0.6} ${r * 0.1} ${-r * 0.58}`} fill="none" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={Math.max(2.5, r * 0.14)} strokeLinecap="round" />
    )}
  </g>
);

/**
 * A heap of candy. (x, y) = centre of the base; the heap rises `h` px and is `w` px wide at the base.
 * Deterministic for a given seed. `mix` sets which colours appear (repeat a colour to weight it).
 */
export const CandyMountain: React.FC<{ x: number; y: number; w: number; h: number; r?: number; seed?: string; mix?: CandyColor[]; power?: number }> = ({
  x,
  y,
  w,
  h,
  r = 26,
  seed = "heap",
  mix = CANDY_MIX,
  power = 0.8,
}) => {
  const rows = Math.max(1, Math.round(h / (r * 1.05)));
  const items: React.ReactNode[] = [];
  // top rows first, so lower (nearer) rows overlap them
  for (let i = 0; i < rows; i++) {
    const t = (i + 0.5) / rows;
    const hw = (w / 2) * Math.pow(t, power);
    const n = Math.max(1, Math.round((hw * 2) / (r * 1.55)));
    for (let j = 0; j < n; j++) {
      const k = `${seed}-${i}-${j}`;
      const u = n === 1 ? 0.5 : j / (n - 1);
      const cx = x - hw + u * hw * 2 + (random(`${k}x`) - 0.5) * r * 0.7;
      const cy = y - h + t * h + (random(`${k}y`) - 0.5) * r * 0.5;
      const c = mix[Math.floor(random(`${k}c`) * mix.length)];
      items.push(<Candy key={k} x={cx} y={cy} r={r * (0.92 + random(`${k}r`) * 0.16)} color={c} rotate={(random(`${k}a`) - 0.5) * 70} />);
    }
  }
  return <g>{items}</g>;
};

/** A bowl of candy, front view. (x, y) = centre of the bowl's foot. The heap rises above the rim. */
export const CandyBowl: React.FC<{ x: number; y: number; w?: number; h?: number; r?: number; heap?: number; seed?: string; fill?: string; children?: React.ReactNode }> = ({
  x,
  y,
  w = 700,
  h = 280,
  r = 44,
  heap = 240,
  seed = "bowl",
  fill = "#E9EEF0",
  children,
}) => (
  <g>
    {/* back rim */}
    <ellipse cx={x} cy={y - h} rx={w / 2} ry={w * 0.07} {...inked("#C4CDD1")} />
    <CandyMountain x={x} y={y - h + r * 0.9} w={w * 0.88} h={heap} r={r} seed={seed} power={0.55} />
    {children}
    {/* bowl body and foot */}
    <path d={`M ${x - w / 2} ${y - h} C ${x - w / 2} ${y - h * 0.3} ${x - w * 0.22} ${y - 26} ${x - w * 0.16} ${y - 26} L ${x + w * 0.16} ${y - 26} C ${x + w * 0.22} ${y - 26} ${x + w / 2} ${y - h * 0.3} ${x + w / 2} ${y - h} C ${x + w * 0.2} ${y - h + w * 0.09} ${x - w * 0.2} ${y - h + w * 0.09} ${x - w / 2} ${y - h} Z`} {...inked(fill)} />
    <path d={`M ${x - w * 0.34} ${y - h * 0.55} C ${x - w * 0.3} ${y - h * 0.3} ${x - w * 0.22} ${y - h * 0.2} ${x - w * 0.16} ${y - h * 0.16}`} fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
    <rect x={x - w * 0.2} y={y - 28} width={w * 0.4} height={28} rx={8} {...inked("#C4CDD1")} />
  </g>
);

/** A glass jar of candy with a paper label. (x, y) = centre of the base. Label lines in mono caps. */
export const CandyJar: React.FC<{ x: number; y: number; w?: number; h?: number; label?: string[]; mix?: CandyColor[]; seed?: string; labelSize?: number }> = ({
  x,
  y,
  w = 340,
  h = 430,
  label = [],
  mix = ["brown"],
  seed = "jar",
  labelSize = 50,
}) => {
  const lh = labelSize * 1.08;
  const labelH = label.length * lh + 34;
  const ly = y - h * 0.5 - labelH / 2 + 30;
  return (
    <g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={34} {...inked("#DDEDEB")} />
      <g>
        {Array.from({ length: 7 }).map((_, row) =>
          Array.from({ length: 5 }).map((__, col) => {
            const k = `${seed}-${row}-${col}`;
            const r = w * 0.1;
            return (
              <Candy
                key={k}
                x={x - w / 2 + r * 1.5 + col * ((w - r * 3) / 4) + (random(`${k}x`) - 0.5) * 12}
                y={y - r * 1.1 - row * r * 1.45 + (random(`${k}y`) - 0.5) * 8}
                r={r}
                color={mix[Math.floor(random(`${k}c`) * mix.length)]}
                rotate={(random(`${k}a`) - 0.5) * 70}
                ink={3.5}
              />
            );
          }),
        )}
      </g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={34} fill="none" stroke={palette.ink} strokeWidth={5} />
      <path d={`M ${x - w / 2 + 22} ${y - h + 50} L ${x - w / 2 + 22} ${y - 60}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
      {/* lid */}
      <rect x={x - w / 2 - 10} y={y - h - 44} width={w + 20} height={56} rx={12} {...inked("#B9BEC4")} />
      <path d={`M ${x - w / 2 + 6} ${y - h - 16} L ${x + w / 2 - 6} ${y - h - 16}`} stroke={palette.ink} strokeWidth={3} />
      {label.length ? (
        <g transform={`rotate(-2 ${x} ${ly + labelH / 2})`}>
          <rect x={x - w / 2 + 14} y={ly} width={w - 28} height={labelH} rx={8} {...inked(colors.paper)} />
          <rect x={x - w / 2 + 24} y={ly + 10} width={w - 48} height={labelH - 20} rx={4} fill="none" stroke={colors.stamp} strokeWidth={4} />
          {label.map((l, i) => (
            <text key={i} x={x} y={ly + 17 + lh * (i + 0.82)} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={labelSize} fill={colors.ink}>
              {l}
            </text>
          ))}
        </g>
      ) : null}
    </g>
  );
};

/** A small tin for the rejects. (x, y) = centre of the base. */
export const CandyTin: React.FC<{ x: number; y: number; w?: number; label?: string; count?: number }> = ({ x, y, w = 190, label = "BROWN", count = 4 }) => (
  <g>
    <ellipse cx={x} cy={y - 96} rx={w / 2} ry={18} {...inked("#8C949A")} />
    {Array.from({ length: count }).map((_, i) => (
      <Candy key={i} x={x - w * 0.28 + i * ((w * 0.56) / Math.max(1, count - 1))} y={y - 104 - (i % 2) * 10} r={w * 0.13} color="brown" rotate={i * 37 - 30} />
    ))}
    <path d={`M ${x - w / 2} ${y - 96} L ${x - w / 2 + 8} ${y - 6} Q ${x} ${y + 8} ${x + w / 2 - 8} ${y - 6} L ${x + w / 2} ${y - 96} Q ${x} ${y - 70} ${x - w / 2} ${y - 96} Z`} {...inked("#B9C0C5")} />
    <rect x={x - w * 0.36} y={y - 62} width={w * 0.72} height={42} rx={5} {...inked(colors.paper, 3.5)} />
    <text x={x} y={y - 30} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={w * 0.17} fill={colors.ink}>
      {label}
    </text>
  </g>
);

/** A paint-chip swatch card for telling brown from tan. (x, y) = centre. */
export const SwatchCard: React.FC<{ x: number; y: number; w?: number; rotate?: number; title?: string }> = ({ x, y, w = 210, rotate = 6, title = "BROWN?" }) => {
  const h = w * 1.36;
  const chips = ["#6B4226", "#8A5A36", "#C9A06C"];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} {...inked(colors.paper)} />
      <text x={0} y={-h / 2 + w * 0.26} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={w * 0.2} fill={colors.ink}>
        {title}
      </text>
      {chips.map((c, i) => (
        <rect key={c} x={-w / 2 + 18} y={-h / 2 + w * 0.36 + i * ((h - w * 0.36 - 18) / 3)} width={w - 36} height={(h - w * 0.36 - 18) / 3 - 10} rx={6} {...inked(c, 3.5)} />
      ))}
    </g>
  );
};
