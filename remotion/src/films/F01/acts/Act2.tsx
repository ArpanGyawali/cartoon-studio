// F01 Act 2: THE HUNT, rows 27-44. Global frames ACTS[2].from..ACTS[2].to (roughcut/timing.ts).
// Row stages live in acts/act2/. Rows 40-42 are played straight (tension in the animation).
import React from "react";
import "./act2/fixWords";
import { ACTS } from "../roughcut/timing";
import { Film } from "../anim/Shot";
import { BUBBLES } from "./act2/bubbles";
import { Rows27_28, SFX27 } from "./act2/rows27_28";
import { Rows29_30, SFX29 } from "./act2/rows29_30";
import { Rows31_33, SFX31 } from "./act2/rows31_33";
import { Rows34_39, SFX34 } from "./act2/rows34_39";
import { Rows40_44, SFX40 } from "./act2/rows40_44";

export const F01_ACT2_FROM = ACTS[2].from;
export const F01_ACT2_FRAMES = ACTS[2].to - ACTS[2].from;
const ROWS2 = ["27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"];

export const F01Act2: React.FC = () => (
  <Film
    offset={F01_ACT2_FROM}
    from={F01_ACT2_FROM}
    to={ACTS[2].to}
    rows={ROWS2}
    bubbles={BUBBLES}
    skipSfx={["doors slam", "drawer runner"]}
    sfx={[...SFX27, ...SFX29, ...SFX31, ...SFX34, ...SFX40]}
  >
    <Rows27_28 />
    <Rows29_30 />
    <Rows31_33 />
    <Rows34_39 />
    <Rows40_44 />
  </Film>
);
