// Toggleable safe-zone overlay (style.md): keep text and faces out of the shaded bands.
// Render it last, with `show` bound to a composition prop so it can be switched in Studio.
import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { colors, fonts, safeRect } from "../theme";

export const SafeZone: React.FC<{ show?: boolean }> = ({ show = true }) => {
  const { width, height } = useVideoConfig();
  if (!show) return null;
  const r = safeRect(width, height);
  const band: React.CSSProperties = {
    position: "absolute",
    background: "rgba(228, 87, 46, 0.28)",
    backgroundImage:
      "repeating-linear-gradient(45deg, rgba(228,87,46,0.35) 0 12px, rgba(228,87,46,0.12) 12px 24px)",
  };
  const label: React.CSSProperties = {
    position: "absolute",
    fontFamily: fonts.mono,
    fontSize: 22,
    color: colors.paper,
    textShadow: `0 0 4px ${colors.ink}`,
  };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ ...band, left: 0, top: 0, width, height: r.top }} />
      <div style={{ ...band, left: 0, top: r.bottom, width, height: height - r.bottom }} />
      <div style={{ ...band, left: r.right, top: r.top, width: width - r.right, height: r.bottom - r.top }} />
      <div
        style={{
          position: "absolute",
          left: r.left,
          top: r.top,
          width: r.right - r.left,
          height: r.bottom - r.top,
          outline: `3px dashed ${colors.paper}`,
          outlineOffset: -2,
        }}
      />
      <div style={{ ...label, left: 16, top: r.top - 34 }}>SAFE TOP {r.top}px</div>
      <div style={{ ...label, left: 16, top: r.bottom + 10 }}>SAFE BOTTOM {height - r.bottom}px</div>
      <div style={{ ...label, left: r.right + 6, top: r.top + 8, width: width - r.right - 10 }}>
        RIGHT {width - r.right}
      </div>
    </AbsoluteFill>
  );
};
