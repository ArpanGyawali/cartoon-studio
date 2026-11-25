// F01 Act 4: THE RETURN AND THE TRIAL (rows 57b, 59-68b). Global frames ACTS[4].from..to (roughcut/timing.ts).
// Scenes live in acts/act4/: Return (59-61), Court (62-66), Verdict (67-68b); speech bubbles in bubbles.ts.
import React from "react";
import { ACTS } from "../roughcut/timing";
import { Film } from "../anim/Shot";
import { BUBBLES } from "./act4/bubbles";
import { COURT_SFX, CourtShots } from "./act4/Court";
import { RETURN_SFX, ReturnShots } from "./act4/Return";
import { Rows57b, SLURP2 } from "./act3/rows56_58";
import { VERDICT_SFX, VerdictShots } from "./act4/Verdict";

export const F01_ACT4_FROM = ACTS[4].from;
export const F01_ACT4_FRAMES = ACTS[4].to - ACTS[4].from;

export const F01Act4: React.FC = () => (
  <Film
    offset={F01_ACT4_FROM}
    from={F01_ACT4_FROM}
    to={ACTS[4].to}
    rows={["57b", "59", "60", "61", "62", "63", "64", "64b", "65", "66", "67", "68", "68b"]}
    skipSfx={["passport"]}
    bubbles={BUBBLES}
    sfx={[{ at: SLURP2, file: "episodes/004/sfx/slurp.wav", gain: 0.35 }, ...RETURN_SFX, ...COURT_SFX, ...VERDICT_SFX]}
  >
    <Rows57b />
    {ReturnShots()}
    {CourtShots()}
    {VerdictShots()}
  </Film>
);
