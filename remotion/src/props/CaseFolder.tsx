// The case folder: carries the case number and the three-word tease of the next case.
// There is no separate end card: this sits in shot during Proof's reaction.
// Vary `cardOn` between episodes so the case mark reads as a brand mark, not a template frame.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, palette, wordCount } from "../theme";
import { springAt } from "../lib/springs";
import { inked } from "../rigs/RigFrame";
import { caseLabel } from "../text/Stamp";

export type CaseFolderProps = {
  caseNumber: number;
  /** Exactly three words, e.g. "The talking moose". */
  tease: string;
  /** Top-left position in px. */
  x: number;
  y: number;
  width?: number;
  rotate?: number;
  /** Where the case number sits on the folder. */
  cardOn?: "tab" | "stamp" | "label";
  /** Frame (relative) it slides/pops in. */
  at?: number;
  /** Override the case mark (e.g. "FILE #005" for a fun-fact reel). */
  label?: string;
  /** Small line above the tease (default "NEXT CASE"). */
  nextLabel?: string;
};

export const CaseFolder: React.FC<CaseFolderProps> = ({
  caseNumber,
  tease,
  x,
  y,
  width = 520,
  rotate = -4,
  cardOn = "tab",
  at = 0,
  label: labelOverride,
  nextLabel = "NEXT CASE",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springAt(frame, fps, at, "pop");
  const words = wordCount(tease);
  const bad = words !== 3;
  const W = 520;
  const H = 330;
  const k = width / W;
  const label = labelOverride ?? caseLabel(caseNumber);
  // teases longer than ~18 characters do not fit one line: break after the first word
  const tw = tease.trim().split(/\s+/);
  const teaseLines = tease.length > 18 && tw.length > 1 ? [tw.slice(0, 2).join(" ").length <= 16 ? tw.slice(0, 2).join(" ") : tw[0], tw.slice(tw.slice(0, 2).join(" ").length <= 16 ? 2 : 1).join(" ")] : [tease];
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height: H * k,
        rotate: `${rotate}deg`,
        scale: String(0.6 + 0.4 * pop),
        opacity: Math.min(1, pop * 2.5),
        translate: `0px ${(1 - pop) * 80}px`,
      }}
    >
      <svg viewBox={`-10 -10 ${W + 20} ${H + 20}`} width={width} height={H * k} style={{ overflow: "visible" }}>
        {/* paper rim so the folder reads on night */}
        <path d={`M 0 40 L 0 ${H} L ${W} ${H} L ${W} 40 Z`} fill="none" stroke={colors.paper} strokeWidth={15} strokeLinejoin="round" />
        <path d="M 20 40 L 40 0 L 290 0 L 310 40 Z" fill="none" stroke={colors.paper} strokeWidth={15} strokeLinejoin="round" />
        <path d="M 20 40 L 40 0 L 290 0 L 310 40 Z" {...inked(palette.folderDark)} />
        <rect x={0} y={36} width={W} height={H - 36} rx={10} {...inked(palette.folder)} />
        {/* a paper sheet peeking out */}
        <path d={`M 30 36 L 40 18 L ${W - 40} 22 L ${W - 30} 36 Z`} {...inked(colors.paper)} />
        {cardOn === "tab" ? (
          <text x={165} y={30} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={32} fill={colors.ink}>
            {label}
          </text>
        ) : null}
        {cardOn === "stamp" ? (
          <g transform={`translate(${W - 150} 110) rotate(-10)`}>
            <rect x={-118} y={-42} width={236} height={84} rx={10} fill="none" stroke={colors.ink} strokeWidth={11} />
            <rect x={-118} y={-42} width={236} height={84} rx={10} fill="none" stroke={colors.stamp} strokeWidth={6} />
            <text x={0} y={16} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={44} fill={colors.stamp} stroke={colors.ink} strokeWidth={4} paintOrder="stroke">
              {label}
            </text>
          </g>
        ) : null}
        {cardOn === "label" ? (
          <g>
            <rect x={W - 280} y={70} width={240} height={64} rx={6} {...inked(colors.paper)} />
            <text x={W - 160} y={115} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={38} fill={colors.ink}>
              {label}
            </text>
          </g>
        ) : null}
        {/* the next-case tease, three words, big */}
        <text x={40} y={(teaseLines.length > 1 ? H - 150 : H - 112)} fontFamily={fonts.mono} fontWeight={800} fontSize={26} fill={palette.deskDark}>
          {nextLabel}
        </text>
        {teaseLines.map((l, i) => (
          <text key={i} x={40} y={teaseLines.length > 1 ? H - 88 + i * 58 : H - 40} fontFamily={fonts.display} fontWeight={800} fontSize={teaseLines.length > 1 ? 58 : tease.length > 16 ? 50 : 60} fill={colors.ink}>
            {l}
          </text>
        ))}
        {bad ? (
          <text x={40} y={H - 190} fontFamily={fonts.mono} fontWeight={800} fontSize={22} fill={colors.stamp}>
            {`TEASE MUST BE 3 WORDS (HAS ${words})`}
          </text>
        ) : null}
      </svg>
    </div>
  );
};
