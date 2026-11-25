// Act 1 extra SFX cues (all files already logged in brand/sound-credits.md), keyed to the animation.
import type { SfxCue } from "../../anim/Shot";
import { lineOff, lineOn, rowFrom } from "../../anim/clock";
import { W } from "./parts";
import { T10 } from "./rows10_12";
import { T13 } from "./rows13_15";
import { T17, T18, T19 } from "./rows16_19";
import { T20, T21 } from "./rows20_22";
import { T26B } from "./rows23_26b";

const K = (n: string) => `sfx/${n}.wav`;
const E = (ep: string, n: string) => `episodes/${ep}/sfx/${n}.wav`;
const R12 = rowFrom("12");
const R13 = rowFrom("13");
const R14 = rowFrom("14");
const R16 = rowFrom("16");
const R17 = rowFrom("17");
const R22 = rowFrom("22");
const R23 = rowFrom("23");
const R24 = rowFrom("24");
const R25 = rowFrom("25");

/** Cues in roughcut/sfx.ts that the animation replaces (by note). */
export const ACT1_SKIP = ["the wine fizzes", "pen clatter", "clunk: frame", "glass box down", "knees click", "screws", "lock click", "boing", "plop"];

export const ACT1_SFX: SfxCue[] = [
  // 10
  { at: T10.five, file: E("005", "rubber_stretch"), gain: 0.25 },
  { at: T10.salt, file: E("002", "candy_pour"), gain: 0.28 },
  { at: T10.idea + 1, file: E("006", "idea_ting"), gain: 0.45 },
  { at: T10.fizzle + 4, file: E("006", "pfft"), gain: 0.35 },
  { at: T10.drink + 1, file: E("004", "slurp"), gain: 0.35 },
  { at: T10.drink + 8, file: E("006", "spritz"), gain: 0.45 },
  { at: T10.drink + 14, file: E("006", "spring_whoosh"), gain: 0.45 },
  // 11
  { at: lineOff("r011_peruggia") + 6, file: E("002", "crew_laugh_1"), gain: 0.35 },
  { at: lineOff("r011_peruggia") + 12, file: E("002", "crew_laugh_3"), gain: 0.28 },
  // 12
  { at: R12 + 80, file: K("v2_squeak"), gain: 0.2 },
  { at: W("r012_narrator", "knew") + 24, file: E("003", "sparkle"), gain: 0.25 },
  // 13
  { at: R13 + 9, file: E("003", "poster_slap"), gain: 0.5 },
  { at: T13.hivis, file: E("003", "sparkle"), gain: 0.25 },
  { at: T13.put + 2, file: K("pop"), gain: 0.35 },
  { at: T13.nobody + 36, file: E("002", "bin_clang"), gain: 0.22 },
  { at: T13.whopping, file: K("whoosh"), gain: 0.4 },
  { at: T13.hooks + 2, file: E("002", "case_latches"), gain: 0.35 },
  { at: T13.hooks + 23, file: E("003", "paw_tap"), gain: 0.4 },
  { at: T13.e + 34, file: E("003", "paper_flap"), gain: 0.35 },
  // 14-15
  { at: R14 + 46, file: K("tie_adjust"), gain: 0.3 },
  { at: W("r015_narrator", "monday") - 20, file: E("003", "page_flip"), gain: 0.4 },
  { at: W("r015_narrator", "monday") - 4, file: E("003", "page_flip"), gain: 0.4 },
  { at: W("r015_narrator", "either") - 4, file: K("pen_click"), gain: 0.45 },
  { at: W("r015_narrator", "either") + 31, file: E("003", "pole_bonk"), gain: 0.35 },
  { at: W("r015_narrator", "or") - 4, file: K("whoosh"), gain: 0.3 },
  // 16-17
  { at: R16 + 2, file: E("003", "paw_tap"), gain: 0.25 },
  ...[0, 9, 18, 27, 36, 45].map((d) => ({ at: R17 + 4 + d, file: E("003", "paw_tap"), gain: 0.28 })),
  { at: T17.HER1 + 9, file: K("v2_plink"), gain: 0.5 },
  { at: T17.HIM1 + 17, file: E("005", "plip"), gain: 0.35 },
  { at: T17.HER2 + 4, file: K("v2_plink"), gain: 0.4 },
  { at: rowFrom("18") - 14, file: E("002", "hide_squeak"), gain: 0.2 },
  // 18
  { at: T18.LIFT, file: E("002", "case_latches"), gain: 0.35 },
  { at: T18.WEIGHT + 4, file: E("002", "whump_buckle"), gain: 0.45 },
  { at: T18.WEIGHT + 12, file: K("pen_click"), gain: 0.4 },
  { at: W("r018_narrator", "two"), file: E("002", "tin_ping"), gain: 0.25 },
  { at: T18.FOLD + 8, file: E("002", "whump_buckle"), gain: 0.55 },
  // 19
  ...T19.SCREWS.map((t) => ({ at: t - 9, file: K("v2_squeak"), gain: 0.22 })),
  ...T19.SCREWS.map((t) => ({ at: t + 1, file: E("002", "tweezers_tink"), gain: 0.35 })),
  { at: T19.GLASS, file: K("pop"), gain: 0.4 },
  { at: T19.GLASS_L + 2, file: E("002", "mug_knock"), gain: 0.4 },
  { at: T19.FRAME, file: E("006", "spring_whoosh"), gain: 0.4 },
  { at: T19.FRAME + 5, file: E("003", "pole_bonk"), gain: 0.4 },
  { at: T19.FRAME_L + 2, file: E("006", "toss_clunk"), gain: 0.5 },
  { at: T19.HOLD + 2, file: E("003", "sparkle"), gain: 0.35 },
  { at: T19.WRAP, file: E("003", "paper_flap"), gain: 0.4 },
  { at: T19.WRAP + 14, file: E("003", "dust_poof"), gain: 0.3 },
  // 20-22
  { at: T20.rattle, file: E("002", "case_latches"), gain: 0.35 },
  { at: T20.rattle + 22, file: E("002", "case_latches"), gain: 0.4 },
  { at: lineOn("r020_narrator_b") + 18, file: E("002", "ding"), gain: 0.25 },
  { at: T21.FLICK, file: E("005", "fwip"), gain: 0.4 },
  { at: T21.B1 + 1, file: K("v2_boing"), gain: 0.4 },
  { at: T21.B2 + 1, file: K("v2_boing"), gain: 0.32 },
  { at: T21.PLOP + 1, file: E("006", "plop"), gain: 0.55 },
  { at: T21.PLOP + 38, file: E("003", "paper_flap"), gain: 0.35 },
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ at: R22 + 4 + i * 13, file: K("tick_soft"), gain: 0.22 })),
  { at: R22 + 34, file: E("003", "paper_flap"), gain: 0.25 },
  { at: R22 + 70, file: E("004", "sip"), gain: 0.25 },
  // 23-26b
  { at: R23 + 2, file: E("003", "paw_tap"), gain: 0.25 },
  ...[40, 46, 52, 58].map((d) => ({ at: R24 + d, file: K("tick_soft"), gain: 0.3 })),
  { at: W("r024_narrator", "nobody") + 3, file: K("stamp_thud"), gain: 0.3 },
  { at: R25 + 3, file: K("v2_plink"), gain: 0.25 },
  { at: lineOff("r025_guard") + 8, file: E("002", "page_flip_run"), gain: 0.2 },
  { at: T26B.JAW + 16, file: E("002", "tin_ping"), gain: 0.3 },
  { at: T26B.PEN, file: K("pen_click"), gain: 0.5 },
  { at: T26B.FALL, file: E("005", "swoop"), gain: 0.3 },
  { at: T26B.TINK, file: E("002", "tin_ping"), gain: 0.22 },
  { at: W("r026b_curator", "picture") - 2, file: E("005", "shutter"), gain: 0.35 },
  { at: W("r026b_curator", "worthless") + 15, file: E("005", "shutter"), gain: 0.4 },
].filter((c) => c.gain > 0);
