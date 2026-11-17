// The opening question over the strangest image. Lamp card, ink type, 7 words max.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, safeRect, stroke, type as typeScale, wordCount } from "../theme";
import { springAt } from "../lib/springs";

export type QuestionCardProps = {
  text: string;
  /** Frame (relative) the card pops in. Frame 0 = already on screen (the 0-1 s rule). */
  at?: number;
  /** Top edge in px; defaults to just inside the top safe band. */
  top?: number;
  tilt?: number;
  /** Type size, px (default: the question size). Use "\n" in `text` for a chosen line break. */
  fontSize?: number;
};

export const QuestionCard: React.FC<QuestionCardProps> = ({ text, at = 0, top, tilt = -2, fontSize = typeScale.question }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const words = wordCount(text);
  const over = words > 7;
  const r = safeRect(width, height);
  // frame 0 must already show the question: start at 0.92 scale, not 0
  const pop = at <= 0 ? 1 : springAt(frame, fps, at, "pop");
  const scale = at <= 0 ? 1 : 0.6 + 0.4 * pop;
  const maxW = r.right - 120;
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: top ?? r.top + 24,
        width: maxW,
        display: "flex",
        justifyContent: "center",
        opacity: at <= 0 ? 1 : Math.min(1, pop * 3),
        scale: String(scale),
        rotate: `${tilt}deg`,
      }}
    >
      <div
        style={{
          background: colors.lamp,
          border: `${stroke.ink + 2}px solid ${over ? colors.stamp : colors.ink}`,
          borderRadius: 28,
          padding: "22px 40px 26px",
          boxShadow: `0 0 0 ${stroke.rim + 1}px ${colors.paper}, 10px 12px 0 ${stroke.rim}px rgba(0,0,0,0.35)`,
          fontFamily: fonts.display,
          fontWeight: 800,
          fontSize,
          whiteSpace: "pre-line",
          lineHeight: 1.0,
          color: colors.ink,
          textAlign: "center",
          letterSpacing: -1,
        }}
      >
        {text}
        {over ? (
          <div style={{ fontFamily: fonts.mono, fontSize: 26, color: colors.stamp }}>
            {`${words} WORDS: MAX 7`}
          </div>
        ) : null}
      </div>
    </div>
  );
};
