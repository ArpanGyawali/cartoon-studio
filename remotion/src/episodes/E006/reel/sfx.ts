// Sketch #006 sound effects: where each one plays (global frames). Files: public/episodes/006/sfx/, made by
// scripts/make_sfx_sketch006.py, except record_scratch.wav (Remotion SFX library, logged in brand/sound-credits.md).
// AVAILABLE lists the files that exist, so the reel renders before the kit lands.
import { K } from "./timing";

export type SfxCue = { file: string; at: number; frames: number; gain: number };
export const SFX: SfxCue[] = [
  { file: "phone_ring.wav", at: K.ring.from, frames: 16, gain: 0.5 },
  { file: "phone_pickup.wav", at: K.ring.pick, frames: 8, gain: 0.45 },
  { file: "spring_whoosh.wav", at: K.spring.from, frames: 14, gain: 0.55 },
  { file: "chips_scatter.wav", at: K.spring.from + 2, frames: 36, gain: 0.55 },
  { file: "match_strike.wav", at: K.match.strike - 1, frames: 24, gain: 0.6 },
  { file: "spritz.wav", at: K.spritzA.mist - 1, frames: 12, gain: 0.55 },
  { file: "spritz.wav", at: K.spritzB.mist - 1, frames: 12, gain: 0.55 },
  { file: "spritz.wav", at: K.spritzB.mist + 11, frames: 12, gain: 0.45 },
  // Remotion SFX "record-scratch" on "period"
  { file: "record_scratch.wav", at: K.scratch, frames: 38, gain: 0.7 },
  { file: "candle_fff.wav", at: K.candleOut - 1, frames: 24, gain: 0.6 },
  { file: "idea_ting.wav", at: K.ting, frames: 30, gain: 0.6 },
  { file: "car_stop.wav", at: K.carIn.from + 2, frames: 24, gain: 0.35 },
  { file: "door_bang.wav", at: K.yank - 4, frames: 12, gain: 0.45 },
  { file: "pin_ping.wav", at: K.pin, frames: 18, gain: 0.6 },
  { file: "foam_whoosh.wav", at: K.blast - 1, frames: 31, gain: 0.8 },
  { file: "door_creak.wav", at: K.door.from, frames: 24, gain: 0.5 },
  { file: "foam_whoosh.wav", at: K.spray - 1, frames: 30, gain: 0.6 },
  { file: "foam_whoosh.wav", at: K.spray + 26, frames: 24, gain: 0.5 },
  { file: "can_pour.wav", at: K.hits[0], frames: 39, gain: 0.45 },
  { file: "can_dribble.wav", at: K.snowBlink - 4, frames: 16, gain: 0.4 },
  { file: "pfft.wav", at: K.pfft, frames: 14, gain: 0.7 },
  { file: "foam_flick.wav", at: K.shake.from + 4, frames: 10, gain: 0.45 },
  { file: "car_door.wav", at: K.walkIn.from, frames: 16, gain: 0.5 },
  { file: "plop.wav", at: K.cap.from + 3, frames: 12, gain: 0.7 },
];

export const AVAILABLE: string[] = ["candle_fff.wav", "can_dribble.wav", "can_pour.wav", "car_door.wav", "car_stop.wav", "chips_scatter.wav", "door_bang.wav", "door_creak.wav", "foam_flick.wav", "foam_whoosh.wav", "idea_ting.wav", "match_strike.wav", "pfft.wav", "phone_pickup.wav", "phone_ring.wav", "pin_ping.wav", "plop.wav", "record_scratch.wav", "spring_whoosh.wav", "spritz.wav", "toss_clunk.wav"];
export const existsSfx = (file: string) => AVAILABLE.includes(file);
