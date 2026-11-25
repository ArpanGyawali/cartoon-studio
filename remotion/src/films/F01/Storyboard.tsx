// Film F01 (The Mona Lisa Job) storyboard: one 1920x1080 still per PLAN.md row (SB01-SB49, T1, T2).
// Frame N renders storyboard.json frames[N]. Render: scripts/render-f01-storyboard.sh (through Slurm).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fonts } from "../../theme";
import data from "./storyboard.json";
import { SCENES_A } from "./sb/actA";
import { SCENES_B } from "./sb/actB";
import { SCENES_C } from "./sb/actC";
import { SCENES_D } from "./sb/actD";

export const F01_SB = data.frames;
export const F01_STORYBOARD_FRAMES = F01_SB.length;
const SCENES: Record<string, React.FC> = { ...SCENES_A, ...SCENES_B, ...SCENES_C, ...SCENES_D };

export const F01Storyboard: React.FC<{ badge?: boolean }> = ({ badge = true }) => {
  const f = useCurrentFrame();
  const fr = F01_SB[Math.min(f, F01_SB.length - 1)];
  const Scene = SCENES[fr.id];
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ background: "#141414" }}>
      <clipPath id="f01frame"><rect width={1920} height={1080} /></clipPath>
      <g clipPath="url(#f01frame)">
        {Scene ? <Scene /> : <text x={960} y={540} textAnchor="middle" fill="#fff" fontSize={60}>{fr.id} (todo)</text>}
      </g>
      {badge ? (
        <g>
          <rect x={18} y={18} width={fr.id.length * 26 + 30 + (fr.key ? 40 : 0)} height={54} rx={12} fill="#1B1B1E" opacity={0.78} />
          <text x={34} y={58} fontFamily={fonts.display} fontWeight={800} fontSize={36} fill="#FFC857">{fr.id}{fr.key ? " ★" : ""}</text>
        </g>
      ) : null}
    </svg>
  );
};
