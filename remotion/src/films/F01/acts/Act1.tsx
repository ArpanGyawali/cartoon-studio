// F01 Act 1: THE JOB (rows 10-26b): global frames ACTS[1].from..ACTS[1].to (roughcut/timing.ts).
// One file per group of rows in acts/act1/; every frame number is keyed to timing.ts lines and words.
import React from "react";
import { ACTS } from "../roughcut/timing";
import { Film } from "../anim/Shot";
import { BUBBLES } from "./act1/bubbles";
import { Row10, Row11, Row12 } from "./act1/rows10_12";
import { Row13, Row14, Row15 } from "./act1/rows13_15";
import { Row16, Row17, Row18, Row19 } from "./act1/rows16_19";
import { Row20, Row21, Row22 } from "./act1/rows20_22";
import { Row23, Row24, Row25, Row26, Row26b } from "./act1/rows23_26b";
import { ACT1_SFX, ACT1_SKIP } from "./act1/sfx";

export const F01_ACT1_FROM = ACTS[1].from;
export const F01_ACT1_FRAMES = ACTS[1].to - ACTS[1].from;

export const F01Act1: React.FC = () => (
  <Film
    offset={F01_ACT1_FROM}
    from={F01_ACT1_FROM}
    to={ACTS[1].to}
    rows={["10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "26b"]}
    sfx={ACT1_SFX}
    skipSfx={ACT1_SKIP}
    bubbles={BUBBLES}
  >
    <Row10 /><Row11 /><Row12 /><Row13 /><Row14 /><Row15 /><Row16 /><Row17 /><Row18 /><Row19 /><Row20 /><Row21 /><Row22 /><Row23 /><Row24 /><Row25 /><Row26 /><Row26b />
  </Film>
);
