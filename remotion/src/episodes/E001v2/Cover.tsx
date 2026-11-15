// Case #001 v2 cover: the hook standoff, framed bigger and closer (the emu's deadpan face and the
// plugged Lewis-gun barrel are the hero), in the series ReelCover frame.
import React from "react";
import { AbsoluteFill, random, Sequence } from "remotion";
import { palette } from "../../theme";
import { ReelCover } from "../../compositions/ReelCover";
import { R01Hook } from "./reel/StoryReelA";

/** Emu face ~ (350, 1175) and muzzle ~ (486, 1163) in the hook frame: scale about them, move up-centre. */
const CloseStandoff: React.FC = () => (
  <AbsoluteFill style={{ transformOrigin: "420px 1170px", scale: "1.9", translate: "60px -150px" }}>
    {/* frame 62 of the hook: the stalk is plugged in the muzzle and drooping (Freeze does not apply in a Still) */}
    <Sequence from={-62} layout="none">
      <R01Hook />
    </Sequence>
  </AbsoluteFill>
);

/** Tall wheat in front of Mr. Sure's legs, so he peeks in waist-up from the bottom-left corner. */
const WheatFront: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    {Array.from({ length: 30 }).map((_, i) => {
      const x = -10 + i * 17 + random(`cw${i}`) * 12;
      const top = 1700 + random(`ch${i}`) * 50;
      const lean = (random(`cl${i}`) - 0.5) * 30;
      return (
        <g key={i}>
          <path d={`M ${x} 1930 Q ${x + lean * 0.4} ${top + 120} ${x + lean} ${top}`} fill="none" stroke={palette.ink} strokeWidth={13} strokeLinecap="round" />
          <path d={`M ${x} 1930 Q ${x + lean * 0.4} ${top + 120} ${x + lean} ${top}`} fill="none" stroke={i % 2 ? "#D9A33A" : "#B5832A"} strokeWidth={8} strokeLinecap="round" />
          <ellipse cx={x + lean} cy={top - 26} rx={13} ry={32} fill="#E8BE5A" stroke={palette.ink} strokeWidth={3} />
        </g>
      );
    })}
  </svg>
);

export const Case001v2Cover: React.FC<{ guides: boolean }> = ({ guides }) => (
  <ReelCover
    title={"MACHINE GUNS\nvs. EMUS"}
    subtitle="Who won?"
    stamp="W. AUSTRALIA · 1932"
    caseNumber={1}
    background={<CloseStandoff />}
    guess="Easy."
    peekCover={<WheatFront />}
    guides={guides}
  />
);
