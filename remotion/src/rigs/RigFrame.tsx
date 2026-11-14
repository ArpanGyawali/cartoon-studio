import React, { useId } from "react";
import { palette, stroke } from "../theme";

export type RenderMode = "color" | "silhouette" | "grey";

export type RigPlacement = {
  /** Position of the character's ground point (between the feet) in the parent, px. */
  x: number;
  y: number;
  /** px per rig unit. Mr. Sure is ~760 units tall, Proof ~380 sitting. */
  scale?: number;
  /** 1 = faces right (default), -1 = faces left. */
  facing?: 1 | -1;
  /** Paper rim outside the ink line (style.md). On by default; off for silhouette tests. */
  rim?: boolean;
  rimColor?: string;
  mode?: RenderMode;
  style?: React.CSSProperties;
};

type Props = RigPlacement & {
  /** Rig-space bounds: [minX, minY, width, height] with the ground point at (0, 0). */
  bounds: [number, number, number, number];
  name: string;
  children: React.ReactNode;
};

/** Hosts a rig: positions it, flips it for `facing`, and applies the rim / silhouette treatment. */
export const RigFrame: React.FC<Props> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  rim = true,
  rimColor = palette.paper,
  mode = "color",
  bounds,
  name,
  style,
  children,
}) => {
  const rawId = useId();
  const id = `rim${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const [minX, minY, w, h] = bounds;
  const useRim = rim && mode !== "silhouette";
  const cssFilter =
    mode === "silhouette" ? "brightness(0)" : mode === "grey" ? "grayscale(1)" : undefined;
  return (
    <svg
      data-rig={name}
      viewBox={`${minX} ${minY} ${w} ${h}`}
      style={{
        position: "absolute",
        left: x + minX * scale,
        top: y + minY * scale,
        width: w * scale,
        height: h * scale,
        overflow: "visible",
        filter: cssFilter,
        ...style,
      }}
    >
      {useRim ? (
        <defs>
          <filter id={id} x="-60%" y="-30%" width="220%" height="160%" colorInterpolationFilters="sRGB">
            {/* ink line is centred on the path, so it already extends ink/2 outside; grow by rim */}
            <feMorphology in="SourceAlpha" operator="dilate" radius={stroke.rim} result="grown" />
            <feFlood floodColor={rimColor} result="rimColor" />
            <feComposite in="rimColor" in2="grown" operator="in" result="rimShape" />
            <feMerge>
              <feMergeNode in="rimShape" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      ) : null}
      <g filter={useRim ? `url(#${id})` : undefined}>
        <g transform={facing === -1 ? "scale(-1 1)" : undefined}>{children}</g>
      </g>
    </svg>
  );
};

/** Ink-outlined thick stroke (limbs, curl): an ink stroke under a fill stroke. */
export const InkStroke: React.FC<{
  d: string;
  width: number;
  color: string;
  ink?: number;
  cap?: "round" | "butt";
}> = ({ d, width, color, ink = stroke.ink, cap = "round" }) => (
  <>
    <path d={d} fill="none" stroke={palette.ink} strokeWidth={width + ink * 2} strokeLinecap={cap} strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap={cap} strokeLinejoin="round" />
  </>
);

/** Common fill + ink outline props. */
export const inked = (fill: string, w: number = stroke.ink) => ({
  fill,
  stroke: palette.ink,
  strokeWidth: w,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
});
