// "Your guess?" ring: 1.5 s (45 frames), text only, BEFORE Mr. Sure speaks.
// The ring drains clockwise; no voice, no logo.
import React from "react";
import { evolvePath } from "@remotion/paths";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, safeRect } from "../theme";
import { springAt } from "../lib/springs";

export const GUESS_RING_FRAMES = 45;

export const GuessRing: React.FC<{ text?: string; x?: number; y?: number; radius?: number }> = ({
  text = "Your guess?",
  x,
  y,
  radius = 210,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const r = safeRect(width, height);
  const cx = x ?? (r.left + r.right) / 2;
  const cy = y ?? r.top + (r.bottom - r.top) * 0.42;
  const pop = springAt(frame, fps, 0, "pop");
  const remaining = interpolate(frame, [4, GUESS_RING_FRAMES - 2], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const out = interpolate(frame, [GUESS_RING_FRAMES - 4, GUESS_RING_FRAMES], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const R = radius;
  const circle = `M 0 ${-R} A ${R} ${R} 0 1 1 0 ${R} A ${R} ${R} 0 1 1 0 ${-R}`;
  const ev = evolvePath(remaining, circle);
  const size = R * 2 + 60;
  return (
    <div
      style={{
        position: "absolute",
        left: cx - size / 2,
        top: cy - size / 2,
        width: size,
        height: size,
        scale: String(0.7 + 0.3 * pop),
        opacity: Math.min(1, pop * 2) * out,
      }}
    >
      <svg viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} width={size} height={size}>
        <circle r={R} fill={colors.ink} opacity={0.72} />
        <circle r={R} fill="none" stroke={colors.paper} strokeWidth={10} opacity={0.25} />
        <path
          d={circle}
          fill="none"
          stroke={colors.lamp}
          strokeWidth={22}
          strokeLinecap="round"
          strokeDasharray={ev.strokeDasharray}
          strokeDashoffset={ev.strokeDashoffset}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          fontFamily: fonts.display,
          fontWeight: 800,
          fontSize: 84,
          lineHeight: 0.95,
          color: colors.paper,
          padding: 70,
        }}
      >
        {text}
      </div>
    </div>
  );
};
