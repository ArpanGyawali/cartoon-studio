// Case #001 v2 STORYBOARD: one key frame per scene of episodes/001-emu-war/script-v2.md, for the
// creator's approval before any animation (CLAUDE.md "Story first", scene-composer step 0).
// Frame N (0..16) shows scene N+1. Each scene is frozen at its own key frame so idle loops,
// blinks and pops land on the most readable pose. Captions come from storyboard.json: facts in the
// solid pill, Mr. Sure's guesses in the GuessCloud (drawn by the scene), the question on the card.
import React from "react";
import { AbsoluteFill, Freeze, useCurrentFrame } from "remotion";
import { colors } from "../../theme";
import { QuestionCard } from "../../text/QuestionCard";
import { PaperGrain } from "../../text/PaperGrain";
import { SafeZone } from "../../lib/SafeZone";
import data from "./storyboard.json";
import { FactCaption } from "./sb";
import { S01Hook, S03Farmer, S04Letterbox, S05Horde, S06Fence, S07Minister, S08Reveal } from "./StoryScenesA";
import { S10DayOne, S11Dam, S12Chase, S13Withdrawn, S15Parliament, S16PopBack } from "./StoryScenesB";
import { S02Guess, S09Sip, S14Count, S17CaughtOut } from "./OfficeScenes";

export type Case001v2StoryboardProps = { showSafeZone: boolean };

type SceneDef = { comp: React.FC; key: number };

/** Scene components in script order, with the frame each one is frozen at. */
export const SCENE_DEFS: SceneDef[] = [
  { comp: S01Hook, key: 20 },
  { comp: S02Guess, key: 30 },
  { comp: S03Farmer, key: 30 },
  { comp: S04Letterbox, key: 30 },
  { comp: S05Horde, key: 30 },
  { comp: S06Fence, key: 24 },
  { comp: S07Minister, key: 12 },
  { comp: S08Reveal, key: 30 },
  { comp: S09Sip, key: 30 },
  { comp: S10DayOne, key: 9 },
  { comp: S11Dam, key: 30 },
  { comp: S12Chase, key: 26 },
  { comp: S13Withdrawn, key: 20 },
  { comp: S14Count, key: 30 },
  { comp: S15Parliament, key: 14 },
  { comp: S16PopBack, key: 40 },
  { comp: S17CaughtOut, key: 0 },
];

export const STORYBOARD_FRAMES = SCENE_DEFS.length;

export const Case001v2Storyboard: React.FC<Case001v2StoryboardProps> = ({ showSafeZone }) => {
  const frame = useCurrentFrame();
  const i = Math.max(0, Math.min(SCENE_DEFS.length - 1, frame));
  const { comp: Scene, key } = SCENE_DEFS[i];
  const cap = data.scenes[i].caption as { kind: string; text: string; active?: string };
  return (
    <AbsoluteFill style={{ backgroundColor: colors.night }}>
      <Freeze frame={key}>
        <Scene />
        {cap.kind === "fact" ? <FactCaption text={cap.text} active={cap.active} /> : null}
        {cap.kind === "question" ? <QuestionCard text={cap.text} /> : null}
      </Freeze>
      <PaperGrain />
      <SafeZone show={showSafeZone} />
    </AbsoluteFill>
  );
};
