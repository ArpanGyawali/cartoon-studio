// ReelCover: the series cover (1080x1920) for every case. Consistent frame, varied art:
//   background scene (full frame, framed by the caller) + the yellow question card (title, subtitle)
//   + a tilted archive stamp (place/date) + a red CASE #NNN stamp + Mr. Sure peeking in, waist-up,
//   badge visible, with a tiny GUESS cloud.
// Layout rules: title, stamps, hero face and Mr. Sure inside the central 3:4 area (y 240-1680, the
// Instagram grid crop); no text in the bottom 300 px or the right 120 px (TikTok UI). Paper grain on top.
import React from "react";
import { AbsoluteFill } from "remotion";
import { colors, fonts, stroke } from "../theme";
import { MrSure } from "../rigs/MrSure";
import { ArchiveStamp } from "../text/ArchiveStamp";
import { GuessCloud } from "../text/GuessCloud";
import { Stamp } from "../text/Stamp";
import { PaperGrain } from "../text/PaperGrain";

export type ReelCoverProps = {
  /** Title; "\n" splits it into (at most) 2 lines. */
  title: string;
  subtitle?: string;
  /** Place/date archive stamp, e.g. "W. AUSTRALIA · 1932". */
  stamp?: string;
  caseNumber: number;
  /** Full-frame background art (frame it big and close: the hero face fills the middle). */
  background: React.ReactNode;
  /** Mr. Sure's guess in the tiny GUESS cloud. */
  guess?: string;
  /** Drawn over Mr. Sure's lower half so he peeks in waist-up (e.g. the story's crop or a desk edge). */
  peekCover?: React.ReactNode;
  /** Show the 3:4 crop and TikTok-UI guides (for checking only). */
  guides?: boolean;
  /** Title font size in px (default 112); lower it for a long title so each line stays on one line. */
  titleSize?: number;
};

export const ReelCover: React.FC<ReelCoverProps> = ({ title, subtitle, stamp, caseNumber, background, guess, peekCover, guides = false, titleSize = 112 }) => {
  const lines = title.split("\n").slice(0, 2);
  return (
    <AbsoluteFill style={{ backgroundColor: colors.night, overflow: "hidden" }}>
      <AbsoluteFill>{background}</AbsoluteFill>
      {/* the question card: top of the 3:4 area */}
      <div style={{ position: "absolute", left: 50, top: 392, width: 860, display: "flex", justifyContent: "center", rotate: "-2deg" }}>
        <div
          style={{
            background: colors.lamp,
            border: `${stroke.ink + 4}px solid ${colors.ink}`,
            borderRadius: 34,
            padding: "22px 44px 26px",
            boxShadow: `0 0 0 ${stroke.rim + 3}px ${colors.paper}, 14px 16px 0 ${stroke.rim}px rgba(0,0,0,0.35)`,
            textAlign: "center",
            fontFamily: fonts.display,
            color: colors.ink,
          }}
        >
          {lines.map((l, i) => (
            <div key={i} style={{ fontWeight: 800, fontSize: titleSize, lineHeight: 0.98, letterSpacing: -2, whiteSpace: "nowrap" }}>
              {l}
            </div>
          ))}
          {subtitle ? <div style={{ fontWeight: 800, fontSize: 64, lineHeight: 1.1, marginTop: 8 }}>{subtitle}</div> : null}
        </div>
      </div>
      {stamp ? <ArchiveStamp text={stamp} x={455} y={878} size={64} rotate={-3} /> : null}
      {/* case mark: a tidy small stamp in the clear sky above the title card (inside the 3:4 crop) */}
      <Stamp variant="case" caseNumber={caseNumber} at={0} x={480} y={316} rotate={-2} size={0.58} />
      {/* Mr. Sure peeking in from the bottom-left corner, waist-up (his legs fall below the frame edge) */}
      <MrSure x={190} y={1870} scale={0.86} pose="catchphrase" curlProud={1} lookAt={{ x: 0.9, y: -0.5 }} breathe={false} blinkSeed="cover-sure" />
      {peekCover ? <AbsoluteFill>{peekCover}</AbsoluteFill> : null}
      {guess ? <GuessCloud text={guess} x={190} y={1150} w={290} fontSize={58} tailTo={{ x: 200, y: 1290 }} at={-20} tilt={-4} /> : null}
      <PaperGrain />
      {guides ? (
        <>
          <div style={{ position: "absolute", left: 0, top: 240, width: 1080, height: 1440, outline: "6px dashed #E4572E" }} />
          <div style={{ position: "absolute", left: 0, top: 1620, width: 1080, height: 300, background: "rgba(228,87,46,0.25)" }} />
          <div style={{ position: "absolute", left: 960, top: 0, width: 120, height: 1920, background: "rgba(228,87,46,0.25)" }} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
