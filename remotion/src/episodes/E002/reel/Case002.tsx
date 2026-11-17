// Case #002 v2: The Brown M&M's Clause (script-v2.md, v3 rules). 1080x1920, 30 fps. Timing: ./timing.ts
// (built from the v2 voice manifest). 18 full-frame beats, hard cuts; the story world is on screen from
// frame 0 and Mr. Sure pops into it (b02, b08b); the office appears once, at the end (b15). The last
// frame cuts straight back to frame 0 (the hook), so the reel loops.
// Sound: v2 voices, SFX from the licensed kit (timing.ts SFX), every SFX ducked ~9 dB under speech,
// nothing over the 36-frame punchline hold. Full spoken captions on top (./Captions).
// Honesty: the safety-test reason is always "the band says"; reported claims carry REPORTED (v2.1: the
// floor/dent beat is cut); candy is generic (no print, 1980 colours); nobody is a
// likeness of a real person.
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { PaperGrain } from "../../../text/PaperGrain";
import { SafeZone } from "../../../lib/SafeZone";
import { colors } from "../../../theme";
import { BEATS, SFX, SPEECH, TOTAL, VOICE, type BeatId } from "./timing";
import { R01Hook, R02bDanger, R02Guess, R03aConvoy, R03bRider, R04aHeadings, R04bPage40, R06TanPanic, R07Pueblo, R08Bowl, R08bSure } from "./StoryReelA";
import { R09FoodFight, R11Banned, R12aTest, R12bRecheck, R13SafetyJar } from "./StoryReelB";
import { O15Verdict } from "./OfficeReel";
import { CaptionTrack } from "./Captions";

export type Case002Props = { showSafeZone: boolean };
export const CASE002_FRAMES = TOTAL;

const COMP: Record<BeatId, React.FC> = {
  b01: R01Hook,
  b02: R02Guess,
  b02b: R02bDanger,
  b03a: R03aConvoy,
  b03b: R03bRider,
  b04a: R04aHeadings,
  b04b: R04bPage40,
  b06: R06TanPanic,
  b07: R07Pueblo,
  b08: R08Bowl,
  b08b: R08bSure,
  b09: R09FoodFight,
  b11: R11Banned,
  b12a: R12aTest,
  b12b: R12bRecheck,
  b13: R13SafetyJar,
  b15: O15Verdict,
};

/** 0..1: how much a voice is speaking at global frame g (3-frame ramps either side). */
const speaking = (g: number) => {
  let w = 0;
  for (const [a, b] of SPEECH) w = Math.max(w, Math.min(1, Math.max(0, Math.min((g - (a - 3)) / 3, (b + 3 - g) / 3))));
  return w;
};
/** SFX duck under the voice: 0.35 = about -9 dB. */
const DUCK = 0.35;

export const Case002: React.FC<Case002Props> = ({ showSafeZone }) => (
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
        <Audio src={staticFile(`episodes/002/voice_v2/${v.file}`)} volume={v.speaker === "mr_sure" ? 1.06 : 1} />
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
