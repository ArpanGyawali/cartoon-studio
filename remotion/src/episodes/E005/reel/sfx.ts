// #005 sound effects: where each one plays (global frames). Paths are relative to public/.
// episodes/005/sfx/*: original, scripts/make_sfx_episode005.py. sfx/* (the signature kit) and episodes/002|003/sfx/*:
// earlier original kits. Every file is logged in brand/sound-credits.md. No music bed (none in the kit fits).
import { K, SHOTS } from "./timing";

export type SfxCue = { file: string; at: number; frames: number; gain: number };
const E = (n: string) => `episodes/005/sfx/${n}.wav`;

export const SFX: SfxCue[] = [
  // 1 hook: the crows land on him; one tiny gulp
  // v1.1 opening: the villain mask-on (stretch, snap on "mask", a low dun)
  { file: E("rubber_stretch"), at: K.maskOn - 12, frames: 13, gain: 0.55 },
  { file: E("rubber_snap"), at: K.maskOn, frames: 7, gain: 0.7 },
  { file: E("villain_dun"), at: K.maskOn, frames: 33, gain: 0.8 },
  { file: E("flap_land"), at: K.land1 - 8, frames: 15, gain: 0.5 },
  { file: E("flap_land"), at: K.land2 - 8, frames: 15, gain: 0.45 },
  { file: "sfx/tick_soft.wav", at: K.gulp, frames: 8, gain: 0.5 },
  { file: E("caw_3"), at: K.pull + 4, frames: 10, gain: 0.3 },
  { file: E("caw_1"), at: K.pull + 14, frames: 10, gain: 0.25 },
  // 2 Mr. Sure pops in; the crow turns; CAW; wrong-answer buzz on his guess
  { file: "sfx/pop.wav", at: SHOTS.s2.from, frames: 10, gain: 0.5 },
  { file: E("whip"), at: K.turn2 + 8, frames: 4, gain: 0.45 },
  { file: E("caw_big"), at: K.caw2, frames: 16, gain: 0.75 },
  { file: "sfx/wrong_buzz.wav", at: K.buzz, frames: 24, gain: 0.5 },
  // 3a the net, the band
  { file: E("net_whoosh"), at: K.net - 2, frames: 18, gain: 0.7 },
  { file: E("caw_2"), at: K.netLand + 3, frames: 22, gain: 0.45 },
  { file: E("band_click"), at: K.band, frames: 4, gain: 0.7 },
  // 3b release, the stare, CLICK
  { file: E("flap"), at: SHOTS.s3b.from, frames: 14, gain: 0.5 },
  { file: E("flap_land"), at: K.perch3 - 8, frames: 15, gain: 0.4 },
  { file: E("whip"), at: K.stop3 + 8, frames: 4, gain: 0.35 },
  { file: E("shutter"), at: K.click3, frames: 9, gain: 0.8 },
  // 4 two years later: calendar pages, humming, CAW!
  { file: "episodes/002/sfx/page_flip_run.wav", at: SHOTS.s4.from, frames: 26, gain: 0.5 },
  { file: E("hum"), at: SHOTS.s4.from + 2, frames: 24, gain: 0.35 },
  { file: E("caw_big"), at: K.caw4, frames: 16, gain: 0.85 },
  // 5 the mob
  { file: E("flap"), at: K.five5, frames: 14, gain: 0.5 },
  { file: E("caw_3"), at: K.five5 + 6, frames: 9, gain: 0.35 },
  { file: E("flap_land"), at: K.twenty5, frames: 15, gain: 0.55 },
  { file: E("flap"), at: K.twenty5 + 4, frames: 14, gain: 0.5 },
  { file: E("caw_storm"), at: K.storm5, frames: 67, gain: 0.55 },
  { file: E("swoop"), at: K.storm5 + 14, frames: 15, gain: 0.5 },
  { file: E("swoop"), at: K.storm5 + 34, frames: 15, gain: 0.45 },
  { file: "episodes/003/sfx/paper_flap.wav", at: K.storm5 + 4, frames: 20, gain: 0.45 },
  { file: "sfx/v2_flutter.wav", at: K.storm5 + 10, frames: 30, gain: 0.35 },
  // 6 the mask test
  { file: E("fwip"), at: K.swap1 + 1, frames: 5, gain: 0.6 },
  { file: E("scritch"), at: K.swap1 + 16, frames: 17, gain: 0.45 },
  { file: E("fwip"), at: K.swap2 + 1, frames: 5, gain: 0.6 },
  { file: E("whip"), at: K.snap6, frames: 4, gain: 0.7 },
  { file: E("plip"), at: K.snap6 + 12, frames: 3, gain: 0.6 },
  { file: E("caw_storm"), at: K.storm6, frames: 67, gain: 0.6 },
  { file: E("fwip"), at: K.swap3 + 1, frames: 5, gain: 0.6 },
  { file: E("scritch"), at: K.swap3 + 14, frames: 17, gain: 0.45 },
  // 7 passing it on
  { file: E("caw_1"), at: K.point7 - 14, frames: 10, gain: 0.35 },
  { file: E("chicks_scream"), at: K.scream7, frames: 22, gain: 0.6 },
  // 8 the peace treaty (the CAW lands BEFORE the hold; the hold is silent)
  { file: E("bag_rustle"), at: K.grab8 + 8, frames: 21, gain: 0.6 },
  { file: E("swoop"), at: K.grab8, frames: 15, gain: 0.45 },
  { file: E("flap_land"), at: K.landChick - 10, frames: 14, gain: 0.45 },
  { file: E("chick_caw"), at: K.caw8, frames: 11, gain: 0.85 },
  // 9 the office
  { file: "episodes/003/sfx/paper_slide.wav", at: K.photo, frames: 18, gain: 0.5 },
  { file: E("flap_land"), at: K.winLand - 10, frames: 14, gain: 0.35 },
  { file: E("shutter"), at: K.click9, frames: 9, gain: 0.8 },
  { file: "sfx/stamp_thud.wav", at: K.stamp9, frames: 20, gain: 0.7 },
];

export const AVAILABLE: string[] = Array.from(new Set(SFX.map((s) => s.file)));
export const existsSfx = (file: string) => AVAILABLE.includes(file);
