// Caption pill: paper fill, ink text, max 7 words, pops 0.8 -> 1.0 over 4-6 frames. No per-letter animation.
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, safeRect, stroke, type as typeScale, wordCount } from "../theme";

export type CaptionWord = { text: string; active?: boolean };

export const CaptionPill: React.FC<{
  /** Plain text, or words with one marked active (TikTok-style highlight). */
  text?: string;
  words?: CaptionWord[];
  /** Frame (relative) of the pop-in. */
  at?: number;
  /** Centre line y in px; default sits over the desk band, inside the safe area. */
  y?: number;
  fontSize?: number;
}> = ({ text, words, at = 0, y, fontSize = typeScale.caption }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const r = safeRect(width, height);
  const list: CaptionWord[] = words ?? (text ?? "").split(/\s+/).filter(Boolean).map((t) => ({ text: t }));
  const n = wordCount(list.map((w) => w.text).join(" "));
  const over = n > 7;
  const pop = interpolate(frame, [at, at + 5], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 1.6, 0.4, 1),
  });
  // default: over the desk band, bottom edge just above the bottom safe line (grows upwards)
  const anchorBottom = y === undefined;
  const cy = y ?? r.bottom - 14;
  return (
    <div
      style={{
        position: "absolute",
        left: r.left + 40,
        width: r.right - r.left - 80,
        top: cy,
        display: "flex",
        justifyContent: "center",
        translate: anchorBottom ? "0px -100%" : "0px -50%",
        opacity: frame < at ? 0 : 1,
      }}
    >
      <div
        style={{
          scale: String(pop),
          background: colors.paper,
          border: `${stroke.ink}px solid ${over ? colors.stamp : colors.ink}`,
          borderRadius: 999,
          padding: "10px 34px 14px",
          fontFamily: fonts.display,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.05,
          color: colors.ink,
          display: "flex",
          gap: "0.28em",
          flexWrap: "wrap",
          justifyContent: "center",
          boxShadow: `6px 8px 0 rgba(0,0,0,0.35)`,
        }}
      >
        {list.map((w, i) => (
          <span
            key={i}
            style={{
              background: w.active ? colors.lamp : "transparent",
              borderRadius: 14,
              padding: "0 0.12em",
              margin: "0 -0.12em",
            }}
          >
            {w.text}
          </span>
        ))}
      </div>
    </div>
  );
};
