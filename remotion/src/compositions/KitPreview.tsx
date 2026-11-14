// KitPreview: every piece of the kit in one 12 s shot. Poses cycle, props pop, camera moves.
// Timeline (30 fps):
//   0-75     question card, CASE stamp thud + shake, Mr. Sure resting, Proof sit -> look
//   50-140   tie-adjust (anticipation) -> catchphrase with Rhubarb lip-sync test + TikTok captions
//   140-185  "Your guess?" ring (1.5 s); Mr. Sure points, Proof yawns -> tail flick
//   185-240  shrug; THIS ACTUALLY HAPPENED stamp + punch-in; Proof paw-push -> paw-tap
//   240-300  caught out; REPORTED stamp; whip pan to the screens and back (motion blur on those frames)
//   290-360  ALLEGED stamp; Proof stare -> back turned -> asleep -> sits on file -> walks out;
//            the case folder carries the case number and the three-word tease
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera } from "../camera/Camera";
import { NightOffice, SET } from "../sets/NightOffice";
import { MrSure } from "../rigs/MrSure";
import { Proof } from "../rigs/Proof";
import { QuestionCard } from "../text/QuestionCard";
import { Stamp } from "../text/Stamp";
import { GuessRing, GUESS_RING_FRAMES } from "../text/GuessRing";
import { TikTokCaptions } from "../text/TikTokCaptions";
import { PaperGrain } from "../text/PaperGrain";
import { CaseFolder } from "../props/CaseFolder";
import { SafeZone } from "../lib/SafeZone";
import { mouthAtFrame } from "../lib/lipsync";
import { springAt } from "../lib/springs";
import demoCues from "../../public/lipsync/demo-easy.json";

export type KitPreviewProps = {
  showSafeZone: boolean;
  caseNumber: number;
  tease: string;
};

const LIPSYNC_AT = 78;
const PROOF_WALK_AT = 330;

const SureActor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const talking = frame >= LIPSYNC_AT && frame < LIPSYNC_AT + 2 * fps;
  return (
    <MrSure
      x={330}
      y={SET.standY}
      scale={1}
      poseKeys={[
        { at: 0, value: "resting" },
        { at: 50, value: "tieAdjust" },
        { at: 75, value: "catchphrase" },
        { at: 140, value: "point" },
        { at: 185, value: "shrug" },
        { at: 240, value: "caughtOut" },
        { at: 318, value: "resting" },
      ]}
      mouth={talking ? mouthAtFrame(demoCues, frame, fps, LIPSYNC_AT) : undefined}
      lookAt={frame < 140 ? { x: 0.6, y: 0.1 } : frame < 240 ? { x: 1, y: 0 } : { x: 0.9, y: -0.2 }}
      blinkSeed="kit-sure"
    />
  );
};

const ProofActor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const walking = frame >= PROOF_WALK_AT;
  const walkX = walking ? (frame - PROOF_WALK_AT) * 9 * Math.min(1, springAt(frame, fps, PROOF_WALK_AT, "settle")) : 0;
  return (
    <Proof
      x={770 + walkX}
      y={SET.deskY + 2}
      scale={0.9}
      facing={walking || frame < 0 ? 1 : -1}
      poseKeys={[
        { at: 0, value: "sit" },
        { at: 40, value: "look" },
        { at: 100, value: "yawn" },
        { at: 145, value: "tailFlick" },
        { at: 185, value: "pawPush" },
        { at: 212, value: "pawTap" },
        { at: 240, value: "stareCamera" },
        { at: 262, value: "backTurned" },
        { at: 284, value: "asleep" },
        { at: 306, value: "sitOnFile" },
        { at: PROOF_WALK_AT - 4, value: "walkOut" },
      ]}
      lookAt={frame >= 240 && frame < 262 ? { x: 0, y: 0 } : { x: 0.9, y: 0 }}
      slowBlinkAt={248}
      blinkSeed="kit-proof"
    />
  );
};

export const KitPreview: React.FC<KitPreviewProps> = ({ showSafeZone, caseNumber, tease }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0E3B43" }}>
      <Camera
        drift={30}
        shakes={[18, 200, 250, 296]}
        punchIns={[{ at: 200, scale: 1.18, origin: [460, 900], until: 236 }]}
        whips={[
          { at: 262, dx: -320, frames: 7 },
          { at: 280, dx: 320, frames: 7 },
        ]}
      >
        <NightOffice
          tally={{ sure: 0, proof: caseNumber }}
          behindDesk={<SureActor />}
          onDesk={
            <>
              <Sequence from={300} name="Case folder" layout="none">
                <CaseFolder caseNumber={caseNumber} tease={tease} x={150} y={1225} width={360} rotate={-5} cardOn="tab" />
              </Sequence>
              <ProofActor />
            </>
          }
        />
      </Camera>
      {/* text in screen space, outside the camera zoom, so it stays inside the safe area */}
      <Sequence durationInFrames={78} name="Question card" layout="none">
        <QuestionCard text="Why do cats knock things over?" />
      </Sequence>
      <Sequence durationInFrames={80} name="CASE stamp" layout="none">
        <Stamp variant="case" caseNumber={caseNumber} at={18} x={300} y={700} rotate={-9} size={0.8} until={70} />
      </Sequence>
      <Sequence from={196} durationInFrames={44} name="HAPPENED stamp" layout="none">
        <Stamp variant="happened" at={4} x={500} y={720} rotate={-7} until={38} />
      </Sequence>
      <Sequence from={246} durationInFrames={16} name="REPORTED stamp" layout="none">
        <Stamp variant="reported" at={4} x={520} y={700} rotate={6} until={14} />
      </Sequence>
      <Sequence from={292} durationInFrames={32} name="ALLEGED stamp" layout="none">
        <Stamp variant="alleged" at={4} x={500} y={700} rotate={-6} until={28} />
      </Sequence>
      <Sequence from={LIPSYNC_AT} durationInFrames={2 * fps} name="Captions (TikTok style)">
        <TikTokCaptions
          captions={[
            { text: "Easy.", startMs: 100, endMs: 420, timestampMs: 260, confidence: null },
            { text: " I", startMs: 700, endMs: 860, timestampMs: 780, confidence: null },
            { text: " know", startMs: 860, endMs: 1080, timestampMs: 970, confidence: null },
            { text: " this", startMs: 1080, endMs: 1300, timestampMs: 1190, confidence: null },
            { text: " one.", startMs: 1300, endMs: 1560, timestampMs: 1430, confidence: null },
          ]}
          combineMs={500}
        />
      </Sequence>
      <Sequence from={140} durationInFrames={GUESS_RING_FRAMES} name="Guess ring">
        <GuessRing />
      </Sequence>
      <PaperGrain />
      <SafeZone show={showSafeZone} />
    </AbsoluteFill>
  );
};
