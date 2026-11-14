// StoryWorldPreview: every Case #001 story-world piece in context, plus the punchline staging.
// Timeline (30 fps, 24 s):
//   0-34     office; the wall screen shows the standoff (emu nose to nose with the gun); push in
//   34-150   standoff, then the field: flock in home spots, truck drives in with dust, map tag
//   150-164  pull back out to the office
//   166-250  ammo crate pops open beside two guns; 10,000 ROUNDS counter
//   250-344  tie-adjust -> catchphrase; heroic ThoughtBubble (truck charges, emus flee in a line,
//            soldiers salute, Mr. Sure in the general's hat); bubble pops
//   350/368  WITHDRAWN stamps (the second lands beside the first), stamp shake
//   362-545  push in: punchline staging. Emus duck; the truck turns and leaves; dust clears; every
//            emu pops back up in exactly its old spot, one still chewing; 36-frame hold (no caption)
//   545-720  pull out: caught out; Proof walks in and sits on the case file (CASE #001 + tease)
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera } from "../camera/Camera";
import { StoryScreen } from "../camera/StoryScreen";
import { NightOffice, SET } from "../sets/NightOffice";
import { MrSure } from "../rigs/MrSure";
import { Proof } from "../rigs/Proof";
import { Stamp } from "../text/Stamp";
import { ThoughtBubble } from "../text/ThoughtBubble";
import { PaperGrain } from "../text/PaperGrain";
import { CaseFolder } from "../props/CaseFolder";
import { Crate1932, MapTag, RoundsCounter } from "../props/Case001Props";
import { SafeZone } from "../lib/SafeZone";
import { springAt } from "../lib/springs";
import { EmuField, EmuStandoff, HeroicFantasy } from "../episodes/E001/StoryWorld";

export type StoryWorldPreviewProps = { showSafeZone: boolean; caseNumber: number; tease: string };

const PUNCH = { push: 362, duck: 392, leaveAt: 404, leaveEnd: 444, popAt: 492, pull: 545 };
const PROOF_IN = 566;
const PROOF_SIT = 622;

const Sure: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <MrSure
      x={330}
      y={SET.standY}
      scale={1}
      poseKeys={[
        { at: 0, value: "resting" },
        { at: 176, value: "point" },
        { at: 250, value: "tieAdjust" },
        { at: 264, value: "catchphrase" },
        { at: 352, value: "shrug" },
        { at: 372, value: "catchphrase" },
        { at: 560, value: "caughtOut" },
      ]}
      lookAt={frame < 250 ? { x: 0.7, y: -0.4 } : frame < 560 ? { x: 0.4, y: -0.6 } : { x: 1, y: 0.2 }}
      blinkSeed="swp-sure"
    />
  );
};

const ProofActor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const walking = frame >= PROOF_IN && frame < PROOF_SIT;
  // walks in from the right, settles onto the file
  const k = Math.min(1, springAt(frame, fps, PROOF_IN, "settle", PROOF_SIT - PROOF_IN));
  const x = frame < PROOF_IN ? 770 : 1220 - (1220 - 690) * k;
  const visible = frame < 150 || frame >= PROOF_IN;
  if (!visible) return null;
  return (
    <Proof
      x={x}
      y={SET.deskY + 2}
      scale={0.9}
      facing={-1}
      poseKeys={
        frame < 150
          ? [{ at: 0, value: "sit" }, { at: 60, value: "look" }]
          : [
              { at: PROOF_IN, value: "walkOut" },
              { at: PROOF_SIT, value: "sitOnFile" },
            ]
      }
      lookAt={walking ? { x: 0.6, y: 0 } : { x: 0.2, y: 0 }}
      slowBlinkAt={PROOF_SIT + 20}
      blinkSeed="swp-proof"
    />
  );
};

const Office: React.FC<{ caseNumber: number; tease: string }> = ({ caseNumber, tease }) => {
  const frame = useCurrentFrame();
  const clearDesk = (frame >= 160 && frame < 362) || frame >= PROOF_IN - 10;
  return (
  <AbsoluteFill>
    <Camera drift={24} shakes={[350, 368]}>
      <NightOffice
        hide={clearDesk ? ["mug", "stamp"] : []}
        tally={{ sure: 0, proof: caseNumber }}
        shelf={["globe", "duck", "feather"]}
        behindDesk={<Sure />}
        onDesk={
          <>
            <Sequence from={166} durationInFrames={196} layout="none" name="Crate + guns">
              <Crate1932 x={600} y={SET.deskY + 4} scale={0.62} rounds={10000} at={0} openAt={12} guns />
            </Sequence>
            <Sequence from={170} durationInFrames={192} layout="none" name="Map tag on the file">
              <MapTag x={110} y={1330} at={0} scale={0.62} rotate={-4} />
            </Sequence>
            <Sequence from={PROOF_IN - 10} layout="none" name="Case folder">
              <CaseFolder caseNumber={caseNumber} tease={tease} x={130} y={1232} width={360} rotate={-4} cardOn="tab" />
            </Sequence>
            <ProofActor />
          </>
        }
      />
    </Camera>
  </AbsoluteFill>
  );
};

const Story: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={72} name="Standoff (frame-1 anchor)">
      <EmuStandoff />
    </Sequence>
    <Sequence from={72} durationInFrames={PUNCH.push - 72} name="Field: truck drives in">
      <EmuField
        truck={[
          { at: 0, x: -420 },
          { at: 46, x: 560 },
        ]}
        showTag
        tagAt={4}
      />
    </Sequence>
    <Sequence from={PUNCH.push} name="Punchline staging">
      <EmuField
        truck={[
          { at: 0, x: 560 },
          { at: PUNCH.leaveAt - PUNCH.push, x: 560 },
          { at: PUNCH.leaveEnd - PUNCH.push, x: 1600 },
        ]}
        duckAt={PUNCH.duck - PUNCH.push}
        popAt={PUNCH.popAt - PUNCH.push}
        chewer="e7"
      />
    </Sequence>
  </AbsoluteFill>
);

export const StoryWorldPreview: React.FC<StoryWorldPreviewProps> = ({ showSafeZone, caseNumber, tease }) => (
  <AbsoluteFill style={{ backgroundColor: "#0E3B43" }}>
    <StoryScreen
      office={<Office caseNumber={caseNumber} tease={tease} />}
      story={<Story />}
      pushes={[{ at: 20 }, { at: PUNCH.push }]}
      pulls={[{ at: 150 }, { at: PUNCH.pull }]}
    />
    {/* graphics over the office (screen space, outside the camera zoom) */}
    <Sequence from={190} durationInFrames={56} name="10,000 rounds" layout="none">
      <RoundsCounter x={540} y={560} at={0} frames={26} />
    </Sequence>
    <Sequence from={250} durationInFrames={100} name="Imagined version (heroic bubble)" layout="none">
      <ThoughtBubble x={70} y={262} w={880} h={560} tailTo={{ x: 330, y: 860 }} variant="heroic" at={14} popAt={90} focusY={0.6}>
        <HeroicFantasy />
      </ThoughtBubble>
    </Sequence>
    <Sequence from={346} durationInFrames={44} name="WITHDRAWN x2" layout="none">
      <Stamp variant="withdrawn" at={4} x={420} y={640} rotate={-8} until={40} />
      <Stamp variant="withdrawn" at={22} x={600} y={800} rotate={5} until={40} />
    </Sequence>
    <PaperGrain />
    <SafeZone show={showSafeZone} />
  </AbsoluteFill>
);
