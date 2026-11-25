// F01 Act 3 (STUCK): global frames ACTS[3].from..ACTS[3].to (roughcut/timing.ts), rows 45-58. Scenes in acts/act3/.
import React from "react";
import { ACTS } from "../roughcut/timing";
import { Film, type SfxCue } from "../anim/Shot";
import { lineOff } from "../anim/clock";
import { BUBBLES } from "./act3/bubbles";
import { BACK, BOTTOM, DRIP, HANG, HITS, Rows45to47, SAW_STROKES, SIGN, SIN, BOAST } from "./act3/rows45_47";
import { KISS, Rows48to51 } from "./act3/rows48_51";
import { Rows52to55 } from "./act3/rows52_55";
import { CLICK57, DROOP1, DROOP2, POPCLOUD, Rows56to58 } from "./act3/rows56_58";

export const F01_ACT3_FROM = ACTS[3].from;
export const F01_ACT3_FRAMES = ACTS[3].to - ACTS[3].from;

// act-only cues (licensed files logged in brand/sound-credits.md; the rows' own cues come from roughcut/sfx.ts)
const SFX: SfxCue[] = [
  { at: F01_ACT3_FROM + 12, file: "sfx/v2_plink.wav", gain: 0.4 }, // her eyes land on us
  { at: SIGN, file: "sfx/whoosh.wav", gain: 0.25 }, // the subscribe sign drops
  { at: SIGN + 7, file: "episodes/003/sfx/pole_bonk.wav", gain: 0.35 },
  { at: SIN, file: "sfx/whoosh.wav", gain: 0.22 }, // Mr. Sure leans in
  { at: BOAST + 10, file: "sfx/v2_plink.wav", gain: 0.35 }, // Peruggia looks at us
  { at: DRIP, file: "episodes/005/sfx/plip.wav", gain: 0.55 },
  { at: BACK - 3, file: "episodes/006/sfx/door_bang.wav", gain: 0.3 }, // the friend gives her back
  ...SAW_STROKES.map((at) => ({ at, file: "episodes/005/sfx/scritch.wav", gain: 0.35 })), // saw
  ...HITS.map((at) => ({ at, file: "episodes/002/sfx/mug_knock.wav", gain: 0.4 })), // hammer
  { at: HANG, file: "episodes/003/sfx/poster_slap.wav", gain: 0.45 }, // the Raphael lands on the hooks
  { at: KISS, file: "episodes/006/sfx/pfft.wav", gain: 0.3 },
  { at: POPCLOUD, file: "sfx/pop.wav", gain: 0.5 },
  { at: DROOP1, file: "episodes/005/sfx/rubber_stretch.wav", gain: 0.3 },
  { at: DROOP2, file: "episodes/005/sfx/rubber_stretch.wav", gain: 0.3 },
];
void BOTTOM; void CLICK57; void lineOff;




export const F01Act3: React.FC = () => (
  <Film
    offset={F01_ACT3_FROM}
    from={F01_ACT3_FROM}
    to={ACTS[3].to}
    rows={["45", "46", "47", "48", "49", "49b", "50", "51", "52", "53", "54", "55", "56", "57", "58"]}
    sfx={SFX}
    bubbles={BUBBLES}
  >
    <Rows45to47 />
    <Rows48to51 />
    <Rows52to55 />
    <Rows56to58 />
  </Film>
);
