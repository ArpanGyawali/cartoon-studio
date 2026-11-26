// Sketch #008 sound effects (global frames). Files: public/episodes/008/sfx (reused #007 files + scripts/make_sfx_sketch008.py).
import * as T from "./timing";

export type SfxCue = { file: string; at: number; frames: number; gain: number };
export const SFX: SfxCue[] = [
  { file: "wind.wav", at: T.B2, frames: T.P2 - T.B2, gain: 0.28 },
  { file: "record_scratch.wav", at: T.FREEZE, frames: 12, gain: 0.35 },
  { file: "slurp.wav", at: T.P2, frames: T.STRAW_STOP - T.P2, gain: 0.55 },
  { file: "bulb.wav", at: T.BULB, frames: 16, gain: 0.6 },
  { file: "whoosh.wav", at: T.SPIN.from, frames: 12, gain: 0.45 },
  { file: "boing.wav", at: T.TEDDY2, frames: 14, gain: 0.3 },
  { file: "sparkle.wav", at: T.BELIEVE.from - 4, frames: 26, gain: 0.5 },
  { file: "tap.wav", at: T.PRESS, frames: 4, gain: 0.7 },
  { file: "call_end.wav", at: T.ENDED, frames: 21, gain: 0.55 },
  { file: "wind.wav", at: T.DEAD, frames: T.CONTACTS - T.DEAD, gain: 0.35 },
  { file: "crickets.wav", at: T.CRICKET, frames: 24, gain: 0.55 },
  { file: "tap.wav", at: T.TAP, frames: 4, gain: 0.7 },
  { file: "ring.wav", at: T.TAP + 4, frames: 10, gain: 0.3 },
];
