// ArchiveStamp: a tilted mono "archive" stamp on a paper slip, e.g. "W. AUSTRALIA · 1932".
// Paper fill, stamp-red double outline over an ink line, mono type. Used on the reel hook and covers.
import React from "react";
import { colors, fonts } from "../theme";

export const ArchiveStamp: React.FC<{
  text: string;
  /** Centre, px. */
  x: number;
  y: number;
  size?: number;
  rotate?: number;
  opacity?: number;
}> = ({ text, x, y, size = 34, rotate = -5, opacity = 1 }) => {
  const w = text.length * size * 0.62 + size * 1.4;
  const h = size * 1.9;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, rotate: `${rotate}deg`, opacity }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
        <rect x={-5} y={-5} width={w + 10} height={h + 10} rx={10} fill={colors.paper} />
        <rect x={2} y={2} width={w - 4} height={h - 4} rx={8} fill="none" stroke={colors.ink} strokeWidth={size * 0.22} />
        <rect x={2} y={2} width={w - 4} height={h - 4} rx={8} fill="none" stroke={colors.stamp} strokeWidth={size * 0.12} />
        <rect x={size * 0.3} y={size * 0.3} width={w - size * 0.6} height={h - size * 0.6} rx={5} fill="none" stroke={colors.stamp} strokeWidth={2} />
        <text x={w / 2} y={h / 2 + size * 0.36} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={size} fill={colors.ink} letterSpacing={1}>
          {text}
        </text>
      </svg>
    </div>
  );
};
