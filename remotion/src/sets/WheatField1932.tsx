// WheatField1932: the story-world backdrop for Case #001 (Western Australia wheat belt, 1932).
// Three parallax planes (sky + red-earth hills 0.2x, field 0.5x, foreground wheat 1.0x) of the
// <Camera> drift plus an optional manual `pan`. Actors sit in depth rows; each row gets its own
// strip of wheat in front of it, so emus can pop up out of the crop and trucks sink into it.
// Wheat sways with @remotion/noise plus a rolling gust. `variant="heroic"` is the warmer, glossier
// palette for Mr. Sure's imagined version.
import React from "react";
import { noise2D } from "@remotion/noise";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { useParallax } from "../camera/Camera";
import { palette } from "../theme";

const PALETTES = {
  normal: {
    sky: "#F6E3B6",
    skyLow: "#F1D49A",
    sun: "#FFF2CC",
    hillFar: "#D29A6A",
    hill: "#B9764A",
    tree: "#5E5A3A",
    field: "#E3B54F",
    fieldRow: "#C9973A",
    stalk: "#D9A33A",
    stalkDark: "#B5832A",
    head: "#E8BE5A",
    fence: "#6C5134",
  },
  heroic: {
    sky: "#FFD98A",
    skyLow: "#FFC266",
    sun: "#FFF6D8",
    hillFar: "#F0A868",
    hill: "#D9804A",
    tree: "#7A5A32",
    field: "#F6C64E",
    fieldRow: "#E0A83A",
    stalk: "#F2B83E",
    stalkDark: "#D1922C",
    head: "#FFD970",
    fence: "#8A6034",
  },
} as const;

export type WheatVariant = keyof typeof PALETTES;
type Pal = (typeof PALETTES)[WheatVariant];

export const FIELD = {
  horizon: 900,
  /** Suggested ground lines (px, 1080x1920) for far / mid / near rows. */
  rows: { far: 1150, mid: 1300, near: 1470 },
} as const;

const PlaneDiv: React.FC<{ depth: number; pan: number; children: React.ReactNode }> = ({ depth, pan, children }) => {
  const o = useParallax(depth);
  return <AbsoluteFill style={{ translate: `${o.x + pan * depth}px ${o.y}px` }}>{children}</AbsoluteFill>;
};

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width, height } = useVideoConfig();
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", overflow: "visible" }}>
      {children}
    </svg>
  );
};

/** A band of swaying stalks along ground line `y`, `h` tall, from x0 to x1. */
const WheatStrip: React.FC<{ y: number; h: number; x0: number; x1: number; spacing: number; pal: Pal; seed: string; weight?: number }> = ({
  y,
  h,
  x0,
  x1,
  spacing,
  pal,
  seed,
  weight = 4,
}) => {
  const frame = useCurrentFrame();
  const stalks: React.ReactNode[] = [];
  let i = 0;
  for (let x = x0; x <= x1; x += spacing) {
    const r = random(`${seed}-${i}`);
    const hh = h * (0.75 + r * 0.35);
    const gust = Math.sin(frame / 22 - x / 160) * 4;
    const sway = noise2D(`${seed}-sw`, i * 0.31, frame / 40) * 6 + gust;
    const rad = (sway * Math.PI) / 180;
    const bx = x + (r - 0.5) * spacing * 0.6;
    const tx = bx + Math.sin(rad) * hh;
    const ty = y - Math.cos(rad) * hh;
    const cx = bx + Math.sin(rad) * hh * 0.4;
    const cy = y - hh * 0.55;
    const dark = r > 0.55;
    stalks.push(
      <g key={i}>
        <path d={`M ${bx} ${y + 4} Q ${cx} ${cy} ${tx} ${ty}`} fill="none" stroke={palette.ink} strokeWidth={weight + 3} strokeLinecap="round" />
        <path d={`M ${bx} ${y + 4} Q ${cx} ${cy} ${tx} ${ty}`} fill="none" stroke={dark ? pal.stalkDark : pal.stalk} strokeWidth={weight} strokeLinecap="round" />
        <ellipse
          cx={tx}
          cy={ty - weight * 2.2}
          rx={weight * 1.5}
          ry={weight * 4}
          transform={`rotate(${sway} ${tx} ${ty - weight * 2.2})`}
          fill={pal.head}
          stroke={palette.ink}
          strokeWidth={2.5}
        />
      </g>,
    );
    i++;
  }
  return (
    <g>
      {/* solid crop body under the stalk tops, so whatever is behind is hidden */}
      <rect x={x0 - 40} y={y - h * 0.5} width={x1 - x0 + 80} height={h * 0.5 + 400} fill={pal.field} />
      <path d={`M ${x0 - 40} ${y - h * 0.5} L ${x1 + 40} ${y - h * 0.5}`} stroke={pal.fieldRow} strokeWidth={4} />
      {stalks}
    </g>
  );
};

export type FieldRow = {
  /** Ground line of this row, px. */
  y: number;
  /** Stalk height in front of the row (bigger for nearer rows). */
  wheat: number;
  content: React.ReactNode;
  /** Content drawn in front of this row's wheat (e.g. dust). */
  over?: React.ReactNode;
};

export type WheatField1932Props = {
  variant?: WheatVariant;
  /** Manual pan in px (multiplied by each plane's depth). */
  pan?: number;
  rows?: FieldRow[];
  /** Content over everything (labels, map tag...). */
  overlay?: React.ReactNode;
  /** Height of the foreground stalks along the bottom (0 = none). */
  frontWheat?: number;
  /** x of the lone gum tree on the horizon (default 230), or false to leave it out. */
  tree?: number | false;
  /** false = the far plane (sky, hills) ignores `pan` (for endless wrapped tracking shots). */
  panFar?: boolean;
};

export const WheatField1932: React.FC<WheatField1932Props> = ({ variant = "normal", pan = 0, rows = [], overlay, frontWheat = 420, tree = 230, panFar = true }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const pal = PALETTES[variant];
  const H = FIELD.horizon;
  const sorted = [...rows].sort((a, b) => a.y - b.y);
  return (
    <AbsoluteFill style={{ backgroundColor: pal.sky, overflow: "hidden" }}>
      {/* ---- far plane: sky, sun, red-earth hills, a lone gum tree (0.2x) ---- */}
      <PlaneDiv depth={0.2} pan={panFar ? pan : 0}>
        <Svg>
          <rect x={-400} y={0} width={width + 800} height={H} fill={pal.sky} />
          <rect x={-400} y={H - 260} width={width + 800} height={260} fill={pal.skyLow} />
          <circle cx={780} cy={420} r={variant === "heroic" ? 150 : 96} fill={pal.sun} />
          {variant === "heroic"
            ? Array.from({ length: 12 }).map((_, i) => {
                const a = (i / 12) * Math.PI * 2 + frame / 120;
                return (
                  <path
                    key={i}
                    d={`M ${780 + Math.cos(a) * 180} ${420 + Math.sin(a) * 180} L ${780 + Math.cos(a + 0.12) * 520} ${420 + Math.sin(a + 0.12) * 520} L ${780 + Math.cos(a - 0.12) * 520} ${420 + Math.sin(a - 0.12) * 520} Z`}
                    fill="#FFF0C0"
                    opacity={0.45}
                  />
                );
              })
            : null}
          <path d={`M -400 ${H} C -200 ${H - 70} 60 ${H - 40} 260 ${H - 80} C 460 ${H - 120} 700 ${H - 50} 900 ${H - 90} C 1100 ${H - 120} 1300 ${H - 60} 1480 ${H - 40} L 1480 ${H + 20} L -400 ${H + 20} Z`} fill={pal.hillFar} />
          <path d={`M -400 ${H + 10} C -100 ${H - 30} 200 ${H - 10} 420 ${H - 40} C 640 ${H - 66} 860 ${H - 20} 1480 ${H - 30} L 1480 ${H + 40} L -400 ${H + 40} Z`} fill={pal.hill} />
          {/* lone gum tree */}
          {tree === false ? null : <g transform={`translate(${tree} ${H - 40})`}>
            <path d="M 0 0 L 4 -70 L -16 -110 M 4 -70 L 26 -104" stroke={pal.tree} strokeWidth={9} strokeLinecap="round" fill="none" />
            <ellipse cx={-18} cy={-122} rx={34} ry={20} fill={pal.tree} />
            <ellipse cx={24} cy={-116} rx={30} ry={18} fill={pal.tree} />
          </g>}
        </Svg>
      </PlaneDiv>
      {/* ---- mid plane: the field with rows and a fence line (0.5x) ---- */}
      <PlaneDiv depth={0.5} pan={pan}>
        <Svg>
          <rect x={-400} y={H + 20} width={width + 800} height={height - H} fill={pal.field} />
          {Array.from({ length: 14 }).map((_, i) => {
            const yy = H + 50 + i * i * 6 + i * 20;
            return (
              <path
                key={i}
                d={`M -400 ${yy} Q ${width / 2} ${yy - 14 - i} ${width + 400} ${yy}`}
                fill="none"
                stroke={pal.fieldRow}
                strokeWidth={3 + i * 0.4}
              />
            );
          })}
          {/* fence */}
          <path d={`M -400 ${H + 70} L ${width + 400} ${H + 60}`} stroke={pal.fence} strokeWidth={4} />
          <path d={`M -400 ${H + 52} L ${width + 400} ${H + 42}`} stroke={pal.fence} strokeWidth={4} />
          {Array.from({ length: 16 }).map((_, i) => (
            <rect key={i} x={-380 + i * 130} y={H + 30} width={10} height={54} fill={pal.fence} />
          ))}
        </Svg>
      </PlaneDiv>
      {/* ---- actor rows, each followed by its own wheat strip ---- */}
      {sorted.map((row, i) => {
        const depth = 0.55 + (i / Math.max(1, sorted.length)) * 0.4;
        return (
          <PlaneDiv key={i} depth={depth} pan={pan}>
            <AbsoluteFill>{row.content}</AbsoluteFill>
            <Svg>
              {row.wheat > 0 ? <WheatStrip y={row.y} h={row.wheat} x0={-300} x1={width + 300} spacing={Math.max(10, row.wheat / 5)} pal={pal} seed={`row${i}`} weight={Math.max(3, row.wheat / 40)} /> : null}
            </Svg>
            {row.over ? <AbsoluteFill>{row.over}</AbsoluteFill> : null}
          </PlaneDiv>
        );
      })}
      {/* ---- foreground plane: tall stalks along the bottom (1.0x) ---- */}
      <PlaneDiv depth={1} pan={pan}>
        <Svg>
          {frontWheat > 0 ? <WheatStrip y={height + 20} h={frontWheat} x0={-300} x1={width + 300} spacing={42} pal={pal} seed="front" weight={9} /> : null}
        </Svg>
      </PlaneDiv>
      {variant === "heroic" ? (
        // glossy highlight sweep across the whole picture
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <Svg>
            <path
              d={`M ${-600 + ((frame * 14) % 2600)} 0 L ${-380 + ((frame * 14) % 2600)} 0 L ${-1080 + ((frame * 14) % 2600)} ${height} L ${-1300 + ((frame * 14) % 2600)} ${height} Z`}
              fill="#FFFFFF"
              opacity={0.18}
            />
          </Svg>
        </AbsoluteFill>
      ) : null}
      {overlay ? <AbsoluteFill>{overlay}</AbsoluteFill> : null}
    </AbsoluteFill>
  );
};
