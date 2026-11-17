// Case #003 v1: The Wadsworth Sheep (script-v2.1.md, v3 rules). 1080x1920, 30 fps. Timing: ./timing.ts
// (built from the v1 voice manifest). 20 full-frame beats, hard cuts; the story world is on screen from
// frame 0 (WANTED poster + card + place stamp) and Mr. Sure pops into it (b02) and once more (b04, the
// one interruption, disproved by the very next shot). The office appears once, at the end (b11); the last
// frames (b12) are the hook composition with a crowned sheep, so the reel loops.
// Sound: v1 voices, in-house SFX (timing.ts SFX), ducked ~9 dB under speech; nothing over the 30-frame
// punchline hold. No music bed. Full spoken captions on top (./Captions).
// Honesty: the roper is "a teenager" (never named or aged, back-lit, no face); no text names the sheep
// (the tag is an icon); the chicken shop is generic with a REPORTED stamp; no car near-misses.
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { PaperGrain } from "../../../text/PaperGrain";
import { SafeZone } from "../../../lib/SafeZone";
import { colors } from "../../../theme";
import { BEATS, SFX, SPEECH, TOTAL, VOICE, VOICE_DIR, type BeatId } from "./timing";
import { R01Hook, R02Guess, R03aYard, R03bPhoto, R03cBlackbelly, R04Fence, R05aFood, R05bDecoys, R05cDeputy } from "./StoryReelA";
import { R06aEvent, R06bShop, R06cDrone, R07aRoper, R07bRider, R08aChase, R08bRope, R09Punchline, R10Palace } from "./StoryReelB";
import { B12Loop, O11Verdict } from "./OfficeReel";
import { CaptionTrack } from "./Captions";

export type Case003Props = { showSafeZone: boolean };
export const CASE003_FRAMES = TOTAL;

export const COMP: Record<BeatId, React.FC> = {
  b01: R01Hook,
  b02: R02Guess,
  b03a: R03aYard,
  b03b: R03bPhoto,
  b03c: R03cBlackbelly,
  b04: R04Fence,
  b05a: R05aFood,
  b05b: R05bDecoys,
  b05c: R05cDeputy,
  b06a: R06aEvent,
  b06b: R06bShop,
  b06c: R06cDrone,
  b07a: R07aRoper,
  b07b: R07bRider,
  b08a: R08aChase,
  b08b: R08bRope,
  b09: R09Punchline,
  b10: R10Palace,
  b11: O11Verdict,
  b12: B12Loop,
};

const speaking = (g: number) => {
  let w = 0;
  for (const [a, b] of SPEECH) w = Math.max(w, Math.min(1, Math.max(0, Math.min((g - (a - 3)) / 3, (b + 3 - g) / 3))));
  return w;
};
const DUCK = 0.35;

export const Case003: React.FC<Case003Props> = ({ showSafeZone }) => (
  <AbsoluteFill style={{ backgroundColor: colors.night }}>
    {BEATS.map((b) => {
      const C = COMP[b.id];
      return (
        <Sequence key={b.id} from={b.from} durationInFrames={b.to - b.from} name={`${b.id} ${b.name}`}>
          <AbsoluteFill style={{ overflow: "hidden" }}>
            <C />
          </AbsoluteFill>
        </Sequence>
      );
    })}
    <CaptionTrack />
    {VOICE.map((v) => (
      <Sequence key={v.id} from={v.start} durationInFrames={v.frames} layout="none" name={`voice ${v.id}`}>
        <Audio src={staticFile(`${VOICE_DIR}/${v.file}`)} volume={v.speaker === "mr_sure" ? 1.06 : 1} />
      </Sequence>
    ))}
    {SFX.map((s, i) => (
      <Sequence key={`sfx${i}`} from={s.at} durationInFrames={s.max !== undefined && s.max < 9999 ? Math.max(1, s.max) : undefined} layout="none" name={`sfx ${s.src.split("/").pop()}`}>
        <Audio src={staticFile(`${s.src}.wav`)} volume={(f) => s.v * (1 - (1 - (s.duck ?? DUCK)) * speaking(s.at + f))} />
      </Sequence>
    ))}
    <PaperGrain />
    <SafeZone show={showSafeZone} />
  </AbsoluteFill>
);
