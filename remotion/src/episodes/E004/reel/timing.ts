// Episode 004 "Delete for me": every timing in one place (30 fps, global frames). Script v2.1,
// re-timed 2026-11-20 to the final voice takes (episodes/004-delete-for-me/voice/VOICE.md): shot 2 grew to fit
// Mum's 4.0 s line, shot 4 to fit "From your phone" + the full 1.4 s sip + "Not from ours".
import { TAKE_SECONDS } from "./cues";

export const FPS = 30;
export const TOTAL = 672; // 22.4 s

export const SHOTS = {
  s1: { from: 0, to: 78 }, // hook: panic close-up
  ins: { from: 30, to: 66 }, // 1.2 s insert: "Delete for me" tapped and held (inside s1); creator asked for more time to read it
  s2: { from: 78, to: 208 }, // wide: Mum doesn't look up
  s3: { from: 208, to: 272 }, // smug
  s4: { from: 272, to: 398 }, // Mum: from your phone / SIP / not from ours
  s5: { from: 398, to: 562 }, // reveal: the family group
  s6: { from: 562, to: TOTAL }, // ping, hold, loop
} as const;

export type LineId = "son_01" | "mum_01" | "son_02" | "mum_02a" | "mum_02b" | "son_03";
export type Line = { id: LineId; who: "son" | "mum"; at: number; dur: number; text: string; hot: string[]; gain: number };

const d = (id: LineId) => Math.ceil(TAKE_SECONDS[id] * FPS);
export const LINES: Line[] = [
  { id: "son_01", who: "son", at: 4, dur: d("son_01"), text: "No no no. Delete. Delete. DELETE!", hot: ["DELETE!"], gain: 1 },
  { id: "mum_01", who: "mum", at: 84, dur: d("mum_01"), text: "Beta. Why is there a beach photo in the family group?", hot: ["beach", "family"], gain: 0.9 },
  { id: "son_02", who: "son", at: 213, dur: d("son_02"), text: "There isn't. I deleted it.", hot: ["deleted"], gain: 1 },
  { id: "mum_02a", who: "mum", at: 276, dur: d("mum_02a"), text: "From your phone.", hot: ["your"], gain: 0.9 },
  { id: "mum_02b", who: "mum", at: 352, dur: d("mum_02b"), text: "Not from ours.", hot: ["ours."], gain: 0.9 },
  { id: "son_03", who: "son", at: 526, dur: d("son_03"), text: "...My boss?", hot: ["boss?"], gain: 0.5 }, // tiny voice, about -6 dB
];

/** The sip beat between mum_02a and mum_02b (creator: never rushed). 306 -> 348 = 1.4 s. */
export const SIP = { up: 306, drink: 316, down: 340, rest: 348 };

/** Chat replies pop 0.9 s apart, each one makes his face one step worse. */
export const REPLY_AT = [422, 449, 476, 503];
export const PHONE_TURN = { from: 398, to: 412 };

/** Pings: three family replies arriving after he hits the wrong button; the boss at the end. */
export const PINGS = [54, 61, 68];
export const BOSS_PING = 570;
export const EYES_TO_CAMERA = { from: 584, to: 598 };
export const SLURP = 604; // retired 2026-11-20: replaced by the "FAAAH" stinger (creator)
/** Our own "FAAAH!" meme stinger + snap zoom, the moment his eyes land on camera. */
export const STING = 598;

/** Shot-local keys used by the reel. */
export const KEYS = {
  notice: { from: 100, to: 110 }, // shot 2: he stops tapping and looks at Mum after "Beta."
  relief: { from: 208, to: 218 },
  pocket: { from: 210, to: 226 },
  smug: { from: 220, to: 232 },
};
