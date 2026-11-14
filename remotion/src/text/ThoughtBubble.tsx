// ThoughtBubble: a wobbly cloud frame for Mr. Sure's IMAGINED version of events. The frame makes
// it unmistakably imagination, not a factual claim. variant="heroic" adds a warmer palette, gold
// rim, sparkles, a glossy highlight and slow motion inside. Pops in, then pops out with a burst.
import React from "react";
import { noise2D } from "@remotion/noise";
import { Freeze, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../theme";
import { springAt } from "../lib/springs";

export type ThoughtBubbleProps = {
  /** Cloud box in px. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Where the little trail of bubbles points (the thinker's head), px. */
  tailTo?: { x: number; y: number };
  variant?: "plain" | "heroic";
  /** Frame (relative) it pops in. */
  at?: number;
  /** Frame (relative) it pops out. */
  popAt?: number;
  /** Speed of time inside (heroic default 0.6 = slow motion). */
  timeScale?: number;
  /** Which part of the full-frame content to show vertically: 0 = top, 0.5 = middle, 1 = bottom. */
  focusY?: number;
  /** Full-frame content, cover-fitted inside the cloud. */
  children: React.ReactNode;
};

const cloudPath = (w: number, h: number, frame: number, bumps = 14) => {
  const cx = w / 2;
  const cy = h / 2;
  const rx = w / 2 - 22;
  const ry = h / 2 - 22;
  const pts = Array.from({ length: bumps }, (_, i) => {
    const a = (i / bumps) * Math.PI * 2;
    const wob = 1 + noise2D("cloud", i * 0.8, frame / 24) * 0.025;
    return { x: cx + Math.cos(a) * rx * wob, y: cy + Math.sin(a) * ry * wob };
  });
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < bumps; i++) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % bumps];
    const mx = (p0.x + p1.x) / 2;
    const my = (p0.y + p1.y) / 2;
    const ox = mx - cx;
    const oy = my - cy;
    const ol = Math.hypot(ox, oy) || 1;
    const bulge = 30 + noise2D("bulge", i, frame / 30) * 4;
    d += ` Q ${mx + (ox / ol) * bulge} ${my + (oy / ol) * bulge} ${p1.x} ${p1.y}`;
  }
  return d + " Z";
};

export const ThoughtBubble: React.FC<ThoughtBubbleProps> = ({
  x,
  y,
  w,
  h,
  tailTo,
  variant = "plain",
  at = 0,
  popAt,
  timeScale,
  focusY = 0.5,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, width: W, height: H } = useVideoConfig();
  if (frame < at) return null;
  const heroic = variant === "heroic";
  const ts = timeScale ?? (heroic ? 0.6 : 1);
  const popIn = springAt(frame, fps, at, "pop");
  const outT = popAt !== undefined ? interpolate(frame, [popAt, popAt + 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  if (outT >= 1 && popAt !== undefined && frame > popAt + 10) return null;
  const scale = (0.25 + 0.75 * popIn) * (1 + outT * 0.18);
  const opacity = Math.min(1, popIn * 2) * (1 - outT);
  const d = cloudPath(w, h, frame);
  const fit = Math.max(w / W, h / H);
  const rim = heroic ? "#E2B54A" : colors.paper;
  const inner = (
    <Freeze frame={at + (frame - at) * ts}>
      <div
        style={{
          position: "absolute",
          width: W,
          height: H,
          left: (w - W * fit) / 2,
          top: Math.min(0, Math.max(h - H * fit, h / 2 - H * fit * focusY)),
          scale: String(fit),
          transformOrigin: "0 0",
        }}
      >
        {children}
      </div>
    </Freeze>
  );
  // trail of three bubbles from the cloud towards the thinker
  const trail = tailTo
    ? [0.25, 0.55, 0.8].map((u, i) => {
        const bx = x + w * 0.3 + (tailTo.x - (x + w * 0.3)) * u;
        const by = y + h - 10 + (tailTo.y - (y + h - 10)) * u;
        const r = 26 - i * 7;
        const show = springAt(frame, fps, at + 2 + i * 2, "pop");
        return { bx, by, r: r * show };
      })
    : [];
  return (
    <>
      <svg
        width={W}
        height={H}
        style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none", opacity: (1 - outT) }}
      >
        {trail.map((t, i) => (
          <g key={i}>
            <circle cx={t.bx} cy={t.by} r={t.r + 6} fill={rim} />
            <circle cx={t.bx} cy={t.by} r={t.r} fill={colors.paper} stroke={colors.ink} strokeWidth={4} />
          </g>
        ))}
      </svg>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: w,
          height: h,
          scale: String(scale),
          opacity,
          transformOrigin: tailTo ? `${((tailTo.x - x) / w) * 100}% 100%` : "50% 50%",
        }}
      >
        {heroic ? (
          <svg width={w} height={h} style={{ position: "absolute", overflow: "visible" }}>
            {/* rays behind the heroic cloud */}
            {Array.from({ length: 16 }).map((_, i) => {
              const a = (i / 16) * Math.PI * 2 + frame / 90;
              const cx = w / 2;
              const cy = h / 2;
              return (
                <path
                  key={i}
                  d={`M ${cx} ${cy} L ${cx + Math.cos(a - 0.06) * w} ${cy + Math.sin(a - 0.06) * h} L ${cx + Math.cos(a + 0.06) * w} ${cy + Math.sin(a + 0.06) * h} Z`}
                  fill="#FFD970"
                  opacity={0.35}
                />
              );
            })}
          </svg>
        ) : null}
        <div style={{ position: "absolute", inset: 0, clipPath: `path('${d}')` }}>
          {inner}
          {heroic ? (
            <>
              <div style={{ position: "absolute", inset: 0, background: "rgba(255,190,80,0.16)" }} />
              {/* glossy highlight */}
              <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
                <path d={`M ${w * 0.12} ${h * 0.3} Q ${w * 0.3} ${h * 0.08} ${w * 0.62} ${h * 0.1}`} fill="none" stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" opacity={0.5} />
                <circle cx={w * 0.7} cy={h * 0.1} r={9} fill="#FFFFFF" opacity={0.55} />
              </svg>
            </>
          ) : null}
        </div>
        <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d={d} fill="none" stroke={colors.ink} strokeWidth={heroic ? 14 : 11} strokeLinejoin="round" />
          <path d={d} fill="none" stroke={rim} strokeWidth={heroic ? 7 : 5} strokeLinejoin="round" />
          {heroic
            ? [
                [0.08, 0.12],
                [0.94, 0.2],
                [0.9, 0.86],
                [0.05, 0.8],
              ].map(([u, v], i) => {
                const tw = 0.6 + 0.4 * Math.abs(Math.sin(frame / 6 + i));
                const sx = u * w;
                const sy = v * h;
                const r = 22 * tw;
                return (
                  <path
                    key={i}
                    d={`M ${sx} ${sy - r} L ${sx + r * 0.25} ${sy - r * 0.25} L ${sx + r} ${sy} L ${sx + r * 0.25} ${sy + r * 0.25} L ${sx} ${sy + r} L ${sx - r * 0.25} ${sy + r * 0.25} L ${sx - r} ${sy} L ${sx - r * 0.25} ${sy - r * 0.25} Z`}
                    fill="#FFF3C4"
                    stroke={colors.ink}
                    strokeWidth={3}
                  />
                );
              })
            : null}
        </svg>
      </div>
      {/* pop burst */}
      {popAt !== undefined && frame >= popAt && frame < popAt + 9 ? (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const f = (frame - popAt) / 9;
            const cx = x + w / 2;
            const cy = y + h / 2;
            const r0 = Math.max(w, h) * (0.45 + f * 0.25);
            const r1 = r0 + 60 * (1 - f);
            return (
              <path
                key={i}
                d={`M ${cx + Math.cos(a) * r0} ${cy + Math.sin(a) * r0 * (h / w)} L ${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1 * (h / w)}`}
                stroke={colors.ink}
                strokeWidth={8 * (1 - f) + 2}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      ) : null}
    </>
  );
};
