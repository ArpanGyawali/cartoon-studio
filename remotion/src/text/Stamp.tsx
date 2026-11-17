// Rubber stamps: CASE #NNN, THIS ACTUALLY HAPPENED, REPORTED, ALLEGED, WITHDRAWN, APPROVED, BANNED.
// Stamp red only on large heavy type with an ink stroke (style.md: stamp on paper is 3.32:1).
// Slams in over STAMP_LEAD frames, squashes on impact (volume-preserving), and exposes a shake hook.
import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { colors, fonts } from "../theme";
import { impactSquash, squash } from "../lib/springs";
import { stampShake } from "../camera/Camera";

export type StampVariant = "case" | "happened" | "reported" | "alleged" | "withdrawn" | "approved" | "banned";

/** Frames between the stamp appearing and the thud. Put the camera shake / thud SFX on `at`. */
export const STAMP_LEAD = 4;

const LABEL: Record<Exclude<StampVariant, "case">, string[]> = {
  happened: ["THIS ACTUALLY", "HAPPENED"],
  reported: ["REPORTED"],
  alleged: ["ALLEGED"],
  withdrawn: ["WITHDRAWN"],
  approved: ["APPROVED"],
  banned: ["BANNED"],
};

export const caseLabel = (n: number) => `CASE #${String(n).padStart(3, "0")}`;

/** Shake offset for a stamp that thuds at `at` (relative frame). Use on whatever should jolt. */
export const useStampShake = (at: number, amp = 14) => {
  const frame = useCurrentFrame();
  return stampShake(frame, at, amp);
};

export const Stamp: React.FC<{
  variant: StampVariant;
  caseNumber?: number;
  /** Frame (relative) of the impact. The stamp drops in during the STAMP_LEAD frames before. */
  at?: number;
  /** Centre position in px. */
  x: number;
  y: number;
  rotate?: number;
  size?: number;
  /** Frame (relative) to lift it off again (optional). */
  until?: number;
  /** Custom label lines (e.g. ["FOOD:", "FAILED"]); overrides the variant's words, keeps its look. */
  text?: string[];
}> = ({ variant, caseNumber = 1, at = STAMP_LEAD, x, y, rotate = -8, size = 1, until, text }) => {
  const frame = useCurrentFrame();
  if (frame < at - STAMP_LEAD) return null;
  if (until !== undefined && frame > until + 4) return null;
  const lines = text ?? (variant === "case" ? [caseLabel(caseNumber)] : LABEL[variant]);
  const drop = interpolate(frame, [at - STAMP_LEAD, at], [1.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const appear = interpolate(frame, [at - STAMP_LEAD, at - STAMP_LEAD + 2], [0, 1], { extrapolateRight: "clamp" });
  const out = until !== undefined ? interpolate(frame, [until, until + 4], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const sq = squash(impactSquash(frame, at, { depth: 0.24 }));
  const fs = (variant === "happened" ? 62 : 84) * size;
  const lh = fs * 1.02;
  const longest = Math.max(...lines.map((l) => l.length));
  const w = longest * fs * 0.62 + 70 * size;
  const h = lines.length * lh + 44 * size;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        rotate: `${rotate}deg`,
        scale: `${drop * sq.scaleX} ${drop * sq.scaleY}`,
        opacity: appear * out,
        transformOrigin: "50% 100%",
      }}
    >
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
        {/* paper backing so the stamp reads on the night wall */}
        <rect x={-6} y={-6} width={w + 12} height={h + 12} rx={18} fill={colors.paper} opacity={0.92} />
        <rect x={4} y={4} width={w - 8} height={h - 8} rx={14} fill="none" stroke={colors.ink} strokeWidth={13} />
        <rect x={4} y={4} width={w - 8} height={h - 8} rx={14} fill="none" stroke={colors.stamp} strokeWidth={7} />
        <rect x={18} y={18} width={w - 36} height={h - 36} rx={8} fill="none" stroke={colors.stamp} strokeWidth={3} />
        {lines.map((l, i) => (
          <text
            key={i}
            x={w / 2}
            y={22 * size + lh * (i + 0.8)}
            textAnchor="middle"
            fontFamily={fonts.mono}
            fontWeight={800}
            fontSize={fs}
            fill={colors.stamp}
            stroke={colors.ink}
            strokeWidth={5 * size}
            paintOrder="stroke"
            letterSpacing={-1}
          >
            {l}
          </text>
        ))}
      </svg>
    </div>
  );
};
