// F01 full film: the six act files in sequence (global frames = composition frames).
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ACTS } from "../roughcut/timing";
import { F01ColdOpen, F01_COLDOPEN_FROM, F01_COLDOPEN_FRAMES } from "./ColdOpen";
import { F01Act1, F01_ACT1_FROM, F01_ACT1_FRAMES } from "./Act1";
import { F01Act2, F01_ACT2_FROM, F01_ACT2_FRAMES } from "./Act2";
import { F01Act3, F01_ACT3_FROM, F01_ACT3_FRAMES } from "./Act3";
import { F01Act4, F01_ACT4_FROM, F01_ACT4_FRAMES } from "./Act4";
import { F01Payoff, F01_PAYOFF_FROM, F01_PAYOFF_FRAMES } from "./Payoff";

export const F01_FILM_FRAMES = ACTS[ACTS.length - 1].to;
export { F01ColdOpen, F01Act1, F01Act2, F01Act3, F01Act4, F01Payoff };
export { F01_COLDOPEN_FRAMES, F01_ACT1_FRAMES, F01_ACT2_FRAMES, F01_ACT3_FRAMES, F01_ACT4_FRAMES, F01_PAYOFF_FRAMES };

export const F01Film: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Sequence from={F01_COLDOPEN_FROM} durationInFrames={F01_COLDOPEN_FRAMES}><F01ColdOpen /></Sequence>
    <Sequence from={F01_ACT1_FROM} durationInFrames={F01_ACT1_FRAMES}><F01Act1 /></Sequence>
    <Sequence from={F01_ACT2_FROM} durationInFrames={F01_ACT2_FRAMES}><F01Act2 /></Sequence>
    <Sequence from={F01_ACT3_FROM} durationInFrames={F01_ACT3_FRAMES}><F01Act3 /></Sequence>
    <Sequence from={F01_ACT4_FROM} durationInFrames={F01_ACT4_FRAMES}><F01Act4 /></Sequence>
    <Sequence from={F01_PAYOFF_FROM} durationInFrames={F01_PAYOFF_FRAMES}><F01Payoff /></Sequence>
  </AbsoluteFill>
);
