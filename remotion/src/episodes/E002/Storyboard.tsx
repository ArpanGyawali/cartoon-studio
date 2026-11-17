// Case #002 STORYBOARD: one key frame per beat of episodes/002-brown-mms/script-v1.md (v1.2), for the
// creator's approval before any animation. Frame N shows SCENE_DEFS[N]: the 15 scenes, with scenes
// 4, 10 and 12 split into their two sequential full-frame beats (a/b) instead of stacked panels.
// Captions come from storyboard.json: facts in the solid pill, Mr. Sure's guesses in the GuessCloud
// (drawn by the scene), the question on the card.
import React from "react";
import { AbsoluteFill, Freeze, useCurrentFrame } from "remotion";
import { colors } from "../../theme";
import { QuestionCard } from "../../text/QuestionCard";
import { PaperGrain } from "../../text/PaperGrain";
import { SafeZone } from "../../lib/SafeZone";
import data from "./storyboard.json";
import { FactCaption } from "../E001v2/sb";
import { S01Hook, S03Rider, S04aHeadings, S04bPage40, S06TanPanic, S07Pueblo, S08Bowl } from "./StoryScenesA";
import { S09FoodFight, S10bDent, S11Banned, S12aTest, S12bRecheck, S13SafetyJar, S14Scales } from "./StoryScenesB";
import { S02Guess, S05ToldYou, S10Alleged, S15HalfRight } from "./OfficeScenes";

export type Case002StoryboardProps = { showSafeZone: boolean };

type SceneDef = { id: string; comp: React.FC; key: number };

/** Scene components in script order (ids match storyboard.json), with the frame each is frozen at. */
export const SCENE_DEFS: SceneDef[] = [
  { id: "01", comp: S01Hook, key: 20 },
  { id: "02", comp: S02Guess, key: 30 },
  { id: "03", comp: S03Rider, key: 30 },
  { id: "04", comp: S04aHeadings, key: 30 },
  { id: "04b", comp: S04bPage40, key: 30 },
  { id: "05", comp: S05ToldYou, key: 30 },
  { id: "06", comp: S06TanPanic, key: 30 },
  { id: "07", comp: S07Pueblo, key: 30 },
  { id: "08", comp: S08Bowl, key: 30 },
  { id: "09", comp: S09FoodFight, key: 30 },
  { id: "10", comp: S10Alleged, key: 30 },
  { id: "10b", comp: S10bDent, key: 30 },
  { id: "11", comp: S11Banned, key: 30 },
  { id: "12", comp: S12aTest, key: 30 },
  { id: "12b", comp: S12bRecheck, key: 30 },
  { id: "13", comp: S13SafetyJar, key: 30 },
  { id: "14", comp: S14Scales, key: 30 },
  { id: "15", comp: S15HalfRight, key: 30 },
];

export const CASE002_STORYBOARD_FRAMES = SCENE_DEFS.length;

type Caption = { kind: string; text: string; active?: string; size?: number };

export const Case002Storyboard: React.FC<Case002StoryboardProps> = ({ showSafeZone }) => {
  const frame = useCurrentFrame();
  const i = Math.max(0, Math.min(SCENE_DEFS.length - 1, frame));
  const { comp: Scene, key, id } = SCENE_DEFS[i];
  const scene = data.scenes.find((s) => s.id === id);
  const cap = (scene?.caption ?? { kind: "none", text: "" }) as Caption;
  return (
    <AbsoluteFill style={{ backgroundColor: colors.night }}>
      <Freeze frame={key}>
        <Scene />
        {cap.kind === "fact" ? <FactCaption text={cap.text} active={cap.active} /> : null}
        {cap.kind === "question" ? <QuestionCard text={cap.text} fontSize={cap.size} /> : null}
      </Freeze>
      <PaperGrain />
      <SafeZone show={showSafeZone} />
    </AbsoluteFill>
  );
};
