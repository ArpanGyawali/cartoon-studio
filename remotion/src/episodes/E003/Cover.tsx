// Case #003 cover: the hook (the WANTED poster on the pole, her side-eye peek) framed bigger, in the
// series ReelCover frame: "They chased ONE sheep / for 45 days" + "Who caught her?", WADSWORTH, OHIO
// stamp, CASE #003, Mr. Sure peeking in with his GUESS cloud. Must read at 270 px and in a 3:4 crop.
import React from "react";
import { AbsoluteFill } from "remotion";
import { ReelCover } from "../../compositions/ReelCover";
import { palette } from "../../theme";
import { HookWorld, POLE_X } from "./reel/StoryReelA";

/** The poster and her peek, punched in (Freeze does not apply in a Still: HookWorld takes `f`). */
const CloseHook: React.FC = () => (
  <AbsoluteFill style={{ transformOrigin: `${POLE_X}px 1200px`, scale: "1.35", translate: "60px 400px" }}>
    <HookWorld f={60} convoyAt={20} peekAt={30} />
  </AbsoluteFill>
);

/** A fence rail in front of Mr. Sure's legs, so he peeks in waist-up from the bottom-left corner. */
const FenceFront: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <path key={i} d={`M ${i * 70 - 20} 1960 L ${i * 70 - 20} 1720 L ${i * 70 + 4} 1696 L ${i * 70 + 28} 1720 L ${i * 70 + 28} 1960 Z`} fill="#F7F3E9" stroke={palette.ink} strokeWidth={7} strokeLinejoin="round" />
    ))}
    <rect x={-30} y={1760} width={600} height={26} fill="#F7F3E9" stroke={palette.ink} strokeWidth={7} />
  </svg>
);

export const Case003Cover: React.FC<{ guides: boolean }> = ({ guides }) => (
  <ReelCover
    title={"They chased ONE\nsheep for 45 days"}
    titleSize={90}
    subtitle="Who caught her?"
    stamp="WADSWORTH, OHIO · 2026"
    caseNumber={3}
    background={<CloseHook />}
    guess="Just grab it."
    peekCover={<FenceFront />}
    guides={guides}
  />
);
