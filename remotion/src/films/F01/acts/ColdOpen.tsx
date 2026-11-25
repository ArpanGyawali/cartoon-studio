// F01 ColdOpen: global frames ACTS[0].from..ACTS[0].to (roughcut/timing.ts), rows 1-9.
//  rows 1-2  coldopen/handle.tsx   the screw, the handle comes off, his own face in the brass
//  rows 3-6  coldopen/doorGag.tsx  the plumber opens the door (the approved ActTemplate scene)
//  row 7     coldopen/photo.tsx    the doorway freezes into a photo; the plumber comes back to life
//  rows 8-9  coldopen/salon.tsx    the empty wall, the guard, the title card, hero / thief / rich
import React from "react";
import { ACTS } from "../roughcut/timing";
import { A, lineOff, rowFrom } from "../anim/clock";
import { Film } from "../anim/Shot";
import { HandleStage } from "./coldopen/handle";
import { G1, LOOK_US, R3, StageA, StageB } from "./coldopen/doorGag";
import { PhotoStage } from "./coldopen/photo";
import { BUBBLES } from "./coldopen/bubbles";
import { CARD_BONK, CARD_HIT, CARD_UP, SALON, SalonStage } from "./coldopen/salon";

export const F01_COLDOPEN_FROM = ACTS[0].from;
export const F01_COLDOPEN_FRAMES = ACTS[0].to - ACTS[0].from;

const MONA = A("7", { line: "r007_narrator_a", word: "Mona" });

export const F01ColdOpen: React.FC = () => (
  <Film
    offset={F01_COLDOPEN_FROM}
    from={F01_COLDOPEN_FROM}
    to={ACTS[0].to}
    rows={["1", "2", "3", "4", "5", "6", "7", "8"]}
    skipSfx={["plucked"]}
    bubbles={BUBBLES}
    sfx={[
      { at: R3 + 8, file: "episodes/006/sfx/plop.wav", gain: 0.35 }, // he plops down on the step
      { at: LOOK_US + 1, file: "sfx/v2_plink.wav", gain: 0.5 }, // her eyes land on us
      { at: lineOff(G1) + 12, file: "sfx/v2_boing.wav", gain: 0.22 }, // the hop up
      { at: rowFrom("7"), file: "episodes/005/sfx/shutter.wav", gain: 0.5 }, // the photo
      { at: MONA - 1, file: "sfx/v2_chalk.wav", gain: 0.4 }, // grease pencil
      { at: SALON.MORE - 6, file: "sfx/whoosh.wav", gain: 0.2 },
      { at: SALON.MORE + 8, file: "sfx/whoosh.wav", gain: 0.2 },
      { at: SALON.MORE + 24, file: "sfx/whoosh.wav", gain: 0.2 },
      { at: CARD_HIT, file: "episodes/003/sfx/poster_slap.wav", gain: 0.4 }, // the card lands on the hooks
      { at: SALON.CLUMSY + 9, file: "sfx/v2_squeak.wav", gain: 0.3 }, // one wire slips
      { at: SALON.PERFECT + 2, file: "episodes/006/sfx/idea_ting.wav", gain: 0.3 }, // straight again
      { at: CARD_UP, file: "sfx/whoosh.wav", gain: 0.3 },
      { at: SALON.HERO - 2, file: "sfx/pop.wav", gain: 0.4 },
      { at: SALON.THIEF - 2, file: "sfx/pop.wav", gain: 0.4 },
      { at: SALON.MAN - 2, file: "sfx/pop.wav", gain: 0.4 },
      { at: SALON.RICH - 2, file: "episodes/003/sfx/sparkle.wav", gain: 0.3 },
      { at: CARD_BONK, file: "episodes/003/sfx/pole_bonk.wav", gain: 0.5 }, // on the thief's head
    ]}
  >
    <HandleStage />
    <StageA />
    <StageB />
    <PhotoStage />
    <SalonStage />
  </Film>
);
