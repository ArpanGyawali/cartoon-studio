// Case #002 cover: the hook, framed bigger and closer (the stagehand's magnified glaring eye and the one
// brown candy in his tweezers are the hero), in the series ReelCover frame. Plain candy, no print.
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { palette } from "../../theme";
import { ReelCover } from "../../compositions/ReelCover";
import { HookScene } from "./reel/StoryReelA";

export const COVER = { frame: 90, origin: "470px 860px", scale: "1.45", translate: "130px 400px" };

/** Hook frame 90: the brown candy is up at the loupe, the glare has built (Freeze does not apply in a Still). */
const CloseGlare: React.FC = () => (
  <AbsoluteFill style={{ transformOrigin: COVER.origin, scale: COVER.scale, translate: COVER.translate }}>
    <Sequence from={-COVER.frame} layout="none">
      <HookScene />
    </Sequence>
  </AbsoluteFill>
);

/** A road-case lid in front of Mr. Sure's legs, so he peeks in waist-up from the bottom-left corner. */
const CaseFront: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    <rect x={-30} y={1700} width={560} height={260} rx={14} fill="#2E3138" stroke={palette.ink} strokeWidth={8} />
    <path d="M -30 1740 L 530 1740" stroke="#4A505A" strokeWidth={10} />
    {[40, 440].map((x) => (
      <rect key={x} x={x} y={1760} width={50} height={34} rx={6} fill="#B9BEC6" stroke={palette.ink} strokeWidth={5} />
    ))}
  </svg>
);

export const Case002Cover: React.FC<{ guides: boolean }> = ({ guides }) => (
  <ReelCover
    title={"BANNED:\nBROWN M&M'S"}
    subtitle="For SAFETY?"
    stamp="USA · 1980s"
    caseNumber={2}
    background={<CloseGlare />}
    guess="Diva."
    peekCover={<CaseFront />}
    guides={guides}
  />
);
