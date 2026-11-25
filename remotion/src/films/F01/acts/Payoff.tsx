// F01 Payoff: global frames ACTS[5].from..ACTS[5].to (roughcut/timing.ts), rows 69-71 (71 = the end scene). 0.4 s of black before 71.
//  row 69  payoff/hotel.tsx   the hotel named after her; the clerk and the front page; two tiny lawyers
//  row 71  payoff/endscene.tsx Mr. Sure, the plumber, Proof rings the bell (end-screen slots)
//  row 70  payoff/window.tsx  hero / thief / rich in the window's reflection; the postcard; Proof
import React from "react";
import { ACTS } from "../roughcut/timing";
import { Film } from "../anim/Shot";
import { ARRIVE, FOLD, HotelStage, LAWYERS } from "./payoff/hotel";
import { useFilmFrame } from "../anim/clock";
import { EndStage, END_BUBBLES, END_SFX, E0 } from "./payoff/endscene";
import { BLACK, CHIRP, FLAT, PATRIOT, PLUCK, ReflectionStage, RICH, THIEF, WindowStage } from "./payoff/window";

export const F01_PAYOFF_FROM = ACTS[5].from;
export const F01_PAYOFF_FRAMES = ACTS[5].to - ACTS[5].from;

const Black: React.FC = () => {
  const f = useFilmFrame();
  return f >= BLACK && f < E0 ? <rect width={1920} height={1080} fill="#000" /> : null;
};

export const F01Payoff: React.FC = () => (
  <Film
    offset={F01_PAYOFF_FROM}
    from={F01_PAYOFF_FROM}
    to={ACTS[5].to}
    rows={["69", "70", "71"]}
    bubbles={END_BUBBLES}
    skipSfx={["doorbell", "Proof on the sill", "plucked"]}
    sfx={[
      { at: ARRIVE, file: "episodes/002/sfx/ding.wav", gain: 0.3 },
      { at: FOLD, file: "episodes/003/sfx/paper_flap.wav", gain: 0.35 },
      { at: LAWYERS + 4, file: "sfx/pop.wav", gain: 0.4 },
      { at: PATRIOT - 1, file: "episodes/003/sfx/sparkle.wav", gain: 0.22 },
      { at: THIEF - 1, file: "sfx/pop.wav", gain: 0.4 },
      { at: RICH - 1, file: "episodes/006/sfx/idea_ting.wav", gain: 0.25 },
      { at: CHIRP, file: "sfx/cat_chirp.wav", gain: 0.45 },
      { at: FLAT + 1, file: "episodes/003/sfx/paw_tap.wav", gain: 0.6 },
      { at: PLUCK, file: "sfx/v2_plink.wav", gain: 0.5 },
      ...END_SFX,
    ]}
  >
    <HotelStage />
    <ReflectionStage />
    <WindowStage />
    <Black />
    <EndStage />
  </Film>
);
