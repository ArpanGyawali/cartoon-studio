// Shared helpers for the Case #001 v2 storyboard scenes.
import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { colors, fonts, palette } from "../../theme";
import { CaptionPill, type CaptionWord } from "../../text/CaptionPill";

/** A full-frame SVG layer in 1080x1920 px. */
export const Layer: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => {
  const { width, height } = useVideoConfig();
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>
      {children}
    </svg>
  );
};

export type Rect = { x: number; y: number; w: number; h: number };

/**
 * A comic panel: crops a full-frame (1080x1920) scene into `rect`, centred on `focus` at `zoom`.
 * Used where one scene has two or three beats (7, 13): in the animation the panels fill in one by
 * one, so the split is a real staging device, not just a storyboard convention.
 */
export const Panel: React.FC<{ rect: Rect; focus: [number, number]; zoom?: number; children: React.ReactNode; tilt?: number }> = ({ rect, focus, zoom = 1, children, tilt = 0 }) => {
  const { width, height } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        left: rect.x,
        top: rect.y,
        width: rect.w,
        height: rect.h,
        rotate: `${tilt}deg`,
        boxShadow: `0 0 0 8px ${colors.ink}, 0 0 0 16px ${colors.paper}, 10px 14px 0 16px rgba(0,0,0,0.3)`,
        borderRadius: 6,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width,
          height,
          left: rect.w / 2 - focus[0] * zoom,
          top: rect.h / 2 - focus[1] * zoom,
          scale: String(zoom),
          transformOrigin: "0 0",
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Paper gutter behind panels. */
export const Gutter: React.FC<{ color?: string }> = ({ color = "#E9DFC9" }) => (
  <AbsoluteFill style={{ backgroundColor: color }}>
    <Layer>
      {Array.from({ length: 40 }).map((_, i) => (
        <circle key={i} cx={(i * 211) % 1080} cy={(i * 397) % 1920} r={3} fill={palette.folderDark} opacity={0.35} />
      ))}
    </Layer>
  </AbsoluteFill>
);

/**
 * Lifts a full-frame story scene by `dy` px so the horizon sits higher and the actors fill the
 * safe area (the field otherwise leaves a dead band of sky). The uncovered bottom gets `bg`.
 */
export const Lift: React.FC<{ dy: number; bg?: string; children: React.ReactNode }> = ({ dy, bg = "#E3B54F", children }) => (
  <AbsoluteFill style={{ backgroundColor: bg }}>
    <AbsoluteFill style={{ translate: `0px ${-dy}px` }}>{children}</AbsoluteFill>
  </AbsoluteFill>
);

/** A static camera punch-in on a full-frame scene: scale `k` about (x, y). */
export const Zoom: React.FC<{ k: number; x: number; y: number; children: React.ReactNode }> = ({ k, x, y, children }) => (
  <AbsoluteFill style={{ scale: String(k), transformOrigin: `${x}px ${y}px` }}>{children}</AbsoluteFill>
);

/** The solid fact pill (CaptionPill) with one active word highlighted, TikTok style. */
export const FactCaption: React.FC<{ text: string; active?: string; y?: number }> = ({ text, active, y }) => {
  const words: CaptionWord[] = text
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => ({ text: t, active: active !== undefined && t === active }));
  // one line always: long captions step the size down instead of wrapping
  const n = text.length;
  const fontSize = n > 30 ? 46 : n > 25 ? 52 : n > 21 ? 58 : 64;
  return <CaptionPill words={words} y={y} fontSize={fontSize} />;
};

/** A blue sweat drop (sheepish / panicking), px. */
export const Sweat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -22 C 10 -6 14 4 0 14 C -14 4 -10 -6 0 -22 Z" fill="#BFE3F2" stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={-3} cy={2} r={3} fill="#FFFFFF" />
  </g>
);

/** A floating "?" (confusion). */
export const Huh: React.FC<{ x: number; y: number; s?: number; rotate?: number }> = ({ x, y, s = 1, rotate = 10 }) => (
  <text
    x={x}
    y={y}
    transform={`rotate(${rotate} ${x} ${y})`}
    textAnchor="middle"
    fontFamily={fonts.display}
    fontWeight={800}
    fontSize={80 * s}
    fill={colors.lamp}
    stroke={colors.ink}
    strokeWidth={10 * s}
    paintOrder="stroke"
  >
    ?
  </text>
);
