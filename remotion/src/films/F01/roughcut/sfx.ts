// F01 rough cut: key SFX from the script's SFX column, using ONLY files already in the licensed kit and logged in
// brand/sound-credits.md (our own synthesised kits from earlier episodes, the Kenney/Freesound CC0 kit, and the
// Remotion SFX record scratch logged for #006). Paths are relative to remotion/public/. No music: there is no
// CC0/purchased music logged in sound-credits.md yet (see films/F01-mona-lisa/ROUGHCUT.md).
// Timing rules (film sound.md): impacts +2..+5 frames after contact; build-ups start early; one good sound per gag.
import type { Anchor } from "./anchors";

export type Cue = { row: string; at?: Anchor; file: string; gain: number; note: string };

const K = (n: string) => `sfx/${n}.wav`;
const E2 = (n: string) => `episodes/002/sfx/${n}.wav`;
const E3 = (n: string) => `episodes/003/sfx/${n}.wav`;
const E4 = (n: string) => `episodes/004/sfx/${n}.wav`;
const E5 = (n: string) => `episodes/005/sfx/${n}.wav`;
const E6 = (n: string) => `episodes/006/sfx/${n}.wav`;
const L = (line: string, off = 0): Anchor => ({ line, off });
const Wd = (line: string, word: number | string, off = 0.08): Anchor => ({ line, word, off });
const End = (line: string, off = 0): Anchor => ({ line, end: true, off });

export const CUES: Cue[] = [
  // cold open
  { row: "1", at: 0.4, file: K("v2_squeak"), gain: 0.35, note: "screw squeak" },
  { row: "1", at: 1.6, file: K("v2_squeak"), gain: 0.35, note: "squeak" },
  { row: "1", at: 2.8, file: K("v2_squeak"), gain: 0.3, note: "squeak" },
  { row: "2", at: 0.1, file: E2("tin_ping"), gain: 0.5, note: "SIGNATURE: the doorknob comes off, tiny clink" },
  { row: "3", at: 0.2, file: E3("paw_tap"), gain: 0.45, note: "footsteps (stand-in)" },
  { row: "3", at: 0.8, file: E3("paw_tap"), gain: 0.5, note: "footsteps" },
  { row: "3", at: 1.4, file: E3("paw_tap"), gain: 0.55, note: "footsteps" },
  { row: "5", at: { line: "r005_plumber", end: true, off: 0.1 }, file: E2("case_latches"), gain: 0.45, note: "clunk: the lock" },
  { row: "5", at: { line: "r005_plumber", end: true, off: 0.35 }, file: E6("door_creak"), gain: 0.6, note: "SIGNATURE: door creak" },
  { row: "6", at: 0.6, file: K("v2_plink"), gain: 0.45, note: "single plucked note on the eyes" },
  { row: "7", at: Wd("r007_narrator_b", "door", 0.25), file: E3("tag_jingle"), gain: 0.4, note: "comic chord on 'door'" },
  { row: "8", at: 0.0, file: E2("check_tick_1"), gain: 0.25, note: "room clock" },
  { row: "8", at: 1.0, file: E2("check_tick_2"), gain: 0.25, note: "room clock" },
  // act 1
  { row: "10", at: End("r010_coworker", 0.25), file: E6("spritz"), gain: 0.5, note: "the wine fizzes" },
  { row: "12", at: 1.0, file: K("v2_squeak"), gain: 0.25, note: "glass squeak" },
  { row: "13", at: 0.15, file: K("pop"), gain: 0.5, note: "sting 1" },
  { row: "13", at: Wd("r013_narrator", "inside", -0.1), file: K("pop"), gain: 0.5, note: "sting 2" },
  { row: "13", at: Wd("r013_narrator", "fewer", -0.1), file: K("pop"), gain: 0.5, note: "sting 3" },
  { row: "13", at: Wd("r013_narrator", "paintings", -0.1), file: K("pop"), gain: 0.5, note: "sting 4" },
  { row: "13", at: Wd("r013_narrator", "photographers", -0.1), file: K("pop"), gain: 0.5, note: "sting 5" },
  { row: "14", at: End("r014_official", 0.1), file: E2("ding"), gain: 0.45, note: "one bell from Notre-Dame" },
  { row: "15", at: 0.1, file: K("pen_click"), gain: 0.45, note: "lock click" },
  { row: "16", at: End("r016_chief", 0.3), file: K("tick_soft"), gain: 0.3, note: "footsteps fade (tick)" },
  { row: "18", at: 0.3, file: E6("door_creak"), gain: 0.4, note: "creak under the weight" },
  { row: "18", at: 0.9, file: K("pen_click"), gain: 0.4, note: "his knees click" },
  { row: "19", at: 0.6, file: K("v2_squeak"), gain: 0.25, note: "screws" },
  { row: "19", at: 2.2, file: E3("bowl_clunk"), gain: 0.5, note: "clunk: brace" },
  { row: "19", at: 3.6, file: E6("toss_clunk"), gain: 0.5, note: "clunk: frame" },
  { row: "19", at: 5.0, file: E2("mug_knock"), gain: 0.4, note: "glass box down" },
  { row: "19", at: 6.6, file: E5("hum"), gain: 0.3, note: "satisfied exhale (stand-in)" },
  { row: "20", at: End("r020_narrator_a", 0.05), file: K("v2_squeak"), gain: 0.35, note: "(squeak)" },
  { row: "20", at: L("r020_narrator_b", -0.45), file: K("whoosh"), gain: 0.45, note: "callback sting: the plumber's smile" },
  { row: "21", at: Wd("r021_narrator_a", "ditch", 0.0), file: K("v2_boing"), gain: 0.4, note: "boing" },
  { row: "21", at: Wd("r021_narrator_a", "ditch", 0.45), file: K("v2_boing"), gain: 0.3, note: "boing" },
  { row: "21", at: End("r021_narrator_b", 0.1), file: E6("plop"), gain: 0.55, note: "plop" },
  { row: "24", at: 0.1, file: E2("page_flip_run"), gain: 0.3, note: "time-lapse (clock tick stand-in)" },
  { row: "25", at: L("r025_guard", 0.15), file: K("whoosh"), gain: 0.4, note: "same thumb-jerk as row 8" },
  { row: "26", at: L("r026_narrator", -0.1), file: E5("villain_dun"), gain: 0.55, note: "one low hit: she's gone" },
  { row: "26b", at: 0.25, file: K("pen_click"), gain: 0.5, note: "pen clatter" },
  { row: "26b", at: Wd("r026b_curator", "private", -0.3), file: E5("shutter"), gain: 0.4, note: "flashbulb" },
  // act 2
  { row: "27", at: 0.0, file: E3("poster_slap"), gain: 0.5, note: "doors slam" },
  { row: "27", at: Wd("r027_narrator", "leaflets", 0), file: E3("paper_flap"), gain: 0.45, note: "leaflets flutter" },
  { row: "29", at: Wd("r029_narrator", "bertillon", 0.1), file: E2("dun_dun"), gain: 0.4, note: "detective sting" },
  { row: "30", at: Wd("r030_narrator_a", "couldn't", 0), file: E2("mug_slide"), gain: 0.45, note: "drawer runner sliding forever" },
  { row: "31", at: Wd("r031_narrator", "brazil", 0.05), file: E6("pin_ping"), gain: 0.35, note: "pok (pin)" },
  { row: "31", at: Wd("r031_narrator", "russia", 0.05), file: E6("pin_ping"), gain: 0.35, note: "pok (pin)" },
  { row: "31", at: Wd("r031_narrator", "japan", 0.05), file: E6("pin_ping"), gain: 0.35, note: "pok (pin)" },
  { row: "32", at: 0.0, file: K("pop"), gain: 0.5, note: "Mr. Sure pops in" },
  { row: "32", at: 0.15, file: K("tie_adjust"), gain: 0.5, note: "his tie-adjust (signature confident sting)" },
  { row: "33", at: 0.0, file: K("wrong_buzz"), gain: 0.45, note: "SIGNATURE: wrong-answer buzz (soft) on the smash cut" },
  { row: "33", at: 0.7, file: E4("mug_clink"), gain: 0.5, note: "spoon clink" },
  { row: "35", at: Wd("r035_narrator", "picasso", 0.0), file: E6("record_scratch"), gain: 0.55, note: "SIGNATURE: record scratch on 'Picasso'" },
  { row: "38", at: End("r038_narrator", 0.1), file: E2("balloon_wheeze"), gain: 0.4, note: "deflating trombone (wheeze stand-in)" },
  { row: "39", at: Wd("r039_singers", "mondays", 0.05), file: K("v2_clang"), gain: 0.4, note: "cymbal on 'Mondays' (clang stand-in)" },
  { row: "40", at: 0.0, file: E2("mug_knock"), gain: 0.6, note: "knock" },
  { row: "40", at: 0.3, file: E2("mug_knock"), gain: 0.6, note: "knock" },
  { row: "41", at: L("r041_peruggia", 0.1), file: K("v2_cup_rattle"), gain: 0.35, note: "the cup rattles on its saucer" },
  { row: "43", at: End("r043_peruggia", 0.2), file: E6("idea_ting"), gain: 0.35, note: "music-box note (money motif)" },
  // act 3
  { row: "45", at: Wd("r045_narrator_c", "bottom", 0.1), file: E2("case_latches"), gain: 0.45, note: "false bottom closes: click" },
  { row: "47", at: End("r047_narrator_a", 0.2), file: K("pen_click"), gain: 0.5, note: "posh little door click" },
  { row: "48", at: L("r048_peruggia", 0.0), file: K("v2_chalk"), gain: 0.3, note: "pen scratch" },
  { row: "48", at: End("r048_peruggia", 0.0), file: K("v2_fanfare"), gain: 0.35, note: "proud trumpet note on the signature" },
  { row: "48", at: Wd("r048_narrator_b", "discount", 0.15), file: E2("ding"), gain: 0.45, note: "cash-register ding on 'discount'" },
  { row: "49b", at: End("r049b_narrator", 0.05), file: K("v2_kazoo"), gain: 0.25, note: "smaller trumpet note" },
  { row: "50", at: 0.0, file: E2("ding"), gain: 0.35, note: "shop bell" },
  { row: "50", at: 0.6, file: E3("paper_slide"), gain: 0.45, note: "blinds rattle down" },
  { row: "51", at: End("r051_peruggia", 0.3), file: K("tick_soft"), gain: 0.5, note: "a clock ticks once" },
  { row: "51", at: End("r051_geri_b", 0.2), file: E6("idea_ting"), gain: 0.35, note: "money motif, one note" },
  { row: "52", at: End("r052_narrator", 0.1), file: E2("mug_slide"), gain: 0.4, note: "case scrape" },
  // row 53: the trunk, one sound per object, speeding up, hold on the twang
  { row: "53", at: 0.6, file: E3("pole_bonk"), gain: 0.5, note: "broken shoes: clop" },
  { row: "53", at: 1.9, file: E3("dust_poof"), gain: 0.5, note: "mangled hat: flump" },
  { row: "53", at: 3.0, file: E2("tweezers_tink"), gain: 0.6, note: "pliers: clink" },
  { row: "53", at: 3.9, file: K("v2_clang"), gain: 0.45, note: "plastering tools: clank" },
  { row: "53", at: 4.6, file: E2("whump_buckle"), gain: 0.4, note: "smock: fwump" },
  { row: "53", at: 5.2, file: K("v2_cup_rattle"), gain: 0.4, note: "paintbrushes: rattle" },
  { row: "53", at: -2.2, file: E2("air_guitar_twang"), gain: 0.6, note: "SIGNATURE: the mandolin, twang (hold)" },
  { row: "55", at: End("r055_geri", 0.3), file: E3("sparkle"), gain: 0.3, note: "he beams and hands her over" },
  { row: "56", at: 0.0, file: K("whoosh"), gain: 0.4, note: "running-gag sting (as 'Photographers')" },
  { row: "57", at: Wd("r057_narrator", "matched", 0.2), file: K("pen_click"), gain: 0.5, note: "the cracks align: click" },
  { row: "57b", at: 0.3, file: E4("slurp"), gain: 0.35, note: "soup slurp" },
  { row: "58", at: End("r058_narrator_w", 0.17), file: E2("mug_knock"), gain: 0.55, note: "a knock" },
  { row: "58", at: End("r058_narrator_w", 0.42), file: E2("mug_knock"), gain: 0.55, note: "second knock" },
  { row: "58", at: Wd("r058_narrator_b", "disagreed", 0.1), file: E2("case_latches"), gain: 0.6, note: "cuffs click on 'disagreed'" },
  // act 4
  { row: "59", at: 0.2, file: K("v2_fanfare"), gain: 0.35, note: "triumphant (fanfare stand-in for the march)" },
  { row: "59", at: L("r059_narrator_b", -0.2), file: K("whoosh"), gain: 0.35, note: "cut: second passport" },
  { row: "59", at: L("r059_narrator_c", -0.2), file: K("whoosh"), gain: 0.35, note: "cut: third passport" },
  { row: "59", at: End("r059_narrator_d", 0.2), file: E2("ding"), gain: 0.5, note: "DAYS MISSING stops at 867: ding" },
  { row: "62", at: 0.2, file: E5("shutter"), gain: 0.45, note: "flashbulb pop" },
  { row: "62", at: 0.7, file: E5("shutter"), gain: 0.35, note: "flashbulb pop" },
  { row: "64", at: End("r064_prosecutor", 0.2), file: E2("balloon_wheeze"), gain: 0.45, note: "the patriotic balloon deflates" },
  { row: "64b", at: End("r064b_peruggia_b", 0.15), file: E2("record_scratch"), gain: 0.5, note: "needle scratch after 'easier to carry'" },
  { row: "65", at: End("r065_peruggia_b", 0.1), file: E2("crew_laugh_1"), gain: 0.5, note: "the courtroom laughs" },
  { row: "65", at: End("r065_peruggia_b", 0.4), file: E2("crew_laugh_3"), gain: 0.45, note: "the courtroom laughs" },
  { row: "65", at: End("r065_peruggia_b", 0.7), file: E2("crew_laugh_4"), gain: 0.4, note: "the courtroom laughs" },
  { row: "68", at: 0.05, file: E3("pole_bonk"), gain: 0.6, note: "SIGNATURE: gavel" },
  { row: "68", at: Wd("r068_narrator", "appeal", 0.0), file: K("stamp_thud"), gain: 0.7, note: "SIGNATURE: stamp thud: SEVEN MONTHS" },
  { row: "68b", at: 0.2, file: K("v2_flutter"), gain: 0.45, note: "paper flutter" },
  // payoff
  { row: "69", at: 0.2, file: E2("ding"), gain: 0.35, note: "hotel doorbell" },
  { row: "69", at: Wd("r069_narrator", "lawyers", 0.0), file: K("pop"), gain: 0.5, note: "two tiny lawyers pop in" },
  { row: "70", at: 0.6, file: K("cat_chirp"), gain: 0.45, note: "SIGNATURE: Proof on the sill (cast on screen)" },
  { row: "70", at: -1.3, file: K("v2_plink"), gain: 0.45, note: "the single plucked note from row 6, then black" },
];
