// Episode 004 sound effects: where each one plays (global frames). Files: public/episodes/004/sfx/,
// made by scripts/make_sfx_sketch004.py (licences in brand/sound-credits.md). AVAILABLE lists the files that
// exist, so the reel renders before the kit lands.
import { BOSS_PING, PHONE_TURN, PINGS, REPLY_AT, SIP, STING } from "./timing";

export type SfxCue = { file: string; at: number; frames: number; gain: number };
export const SFX: SfxCue[] = [
  { file: "tap_tap.wav", at: 8, frames: 24, gain: 0.55 },
  { file: "tap_tap.wav", at: 46, frames: 20, gain: 0.5 },
  ...PINGS.map((at) => ({ file: "notif_ping.wav", at, frames: 15, gain: 0.7 })),
  { file: "sip.wav", at: SIP.drink - 4, frames: 40, gain: 0.85 },
  { file: "mug_clink.wav", at: SIP.rest - 4, frames: 15, gain: 0.5 },
  { file: "phone_whoosh.wav", at: PHONE_TURN.from, frames: 12, gain: 0.6 },
  ...REPLY_AT.map((at) => ({ file: "msg_pop.wav", at, frames: 10, gain: 0.6 })),
  { file: "notif_big.wav", at: BOSS_PING, frames: 30, gain: 0.85 },
  // Remotion SFX "fah" (viral meme); its voice starts 0.08 s in, so trigger 2 frames early to land on the eyes
  { file: "fah.wav", at: STING - 2, frames: 58, gain: 0.85 },
];

export const AVAILABLE: string[] = ["fah.wav", "msg_pop.wav", "mug_clink.wav", "notif_big.wav", "notif_ping.wav", "phone_whoosh.wav", "sip.wav", "slurp.wav", "tap_tap.wav"];
export const existsSfx = (file: string) => AVAILABLE.includes(file);
