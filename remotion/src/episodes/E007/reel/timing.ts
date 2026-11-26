// Sketch #007 "We'll Call You": every timing (30 fps, global frames), DERIVED from the voice takes (cues.ts).
// Creator rule: lines never overlap; every joke line gets at least 0.3 s (9 frames) of air. Script v1.3.
// v2 (2026-11-26): expressive takes, per-line loudness, short reaction beats for the sound gags.
import { CUES, TAKE_SECONDS, type LineId } from "./cues";

export const FPS = 30;
export const speechEnd = (id: LineId) => Math.ceil(CUES[id].reduce((e, c) => (c.value !== "X" ? c.end : e), 0) * FPS);
export type Line = { id: LineId; who: "son" | "mum" | "hr"; at: number; dur: number; gain: number; hot: string[] };
export const LINES: Line[] = [];
/** Place a line and return the frame its speech ends. */
const say = (id: LineId, at: number, hot: string[] = [], gain = 1) => {
  LINES.push({ id, who: id.split("_")[0] as Line["who"], at, dur: Math.ceil(TAKE_SECONDS[id] * FPS), gain, hot });
  return at + speechEnd(id);
};
// 1 hook
let t = say("hr_01", 5, ["weakness?"]);
export const SON1 = t + 5;
t = say("son_01", SON1, ["hard."], 0.9);
export const MUM1 = t + 9;
t = say("mum_01", MUM1, ["noon."]);
export const NOON = t;
// 2 assistant
export const S2 = t + 21; // vine boom, dead smile
t = say("hr_02", S2, ["that?"]);
export const SON2 = t + 7;
t = say("son_02", SON2, ["assistant."], 0.9);
export const ENTER = SON2 + 2; // Mum slides in behind him while he lies
export const MUM2 = Math.max(t + 15, ENTER + 23); // record scratch
t = say("mum_02", MUM2, ["Nine", "months"], 1.12);
// 3 pressure
export const S3 = t + 10;
t = say("hr_03", S3, ["pressure?"]);
export const SON3 = t + 7;
t = say("son_03", SON3, ["LOVE"], 1.15);
export const WHISTLE = t + 8; // the cooker
export const SCREAM = WHISTLE + 15; // his face, the whistle comes out
export const DIVE = SCREAM + 13; // the room: duck shorts
export const EMPTY = DIVE + 31; // back in the call, the chair spins
t = say("mum_03", EMPTY + 11, ["cooker."], 0.95);
// 4 five years
export const S4 = t + 10;
t = say("hr_04", S4, ["five", "years?"]);
export const SIP1 = { from: t + 9, drink: t + 15, down: t + 25, rest: t + 30 }; // crickets first
t = say("mum_04", SIP1.rest + 2, ["chair."]);
export const OLD = t + 4; // smash cut
export const MATCH = OLD + 38; // match cut back
export const S5 = MATCH + 13;
// 5 the offer
export const HR5 = S5 + 3;
t = say("hr_05a", HR5, ["honest."]);
export const HR5B = t + 6;
t = say("hr_05b", HR5B, ["YOU", "recruiter?"]);
export const PUSH = t + 2; // one finger
export const CRASH = PUSH + 30;
export const SIT = { from: PUSH + 22, to: PUSH + 38 };
export const MUM5 = Math.max(CRASH + 22, SIT.to + 2);
export const CLIMB = MUM5 + 6;
t = say("mum_05", MUM5, ["salary?"], 1);
export const HR6 = t + 7;
t = say("hr_06", HR6, ["Ninety", "thousand."]);
export const BROW = t + 6; // tiny pause, then one eyebrow
export const SIP2 = { from: t + 10, drink: t + 16, down: t + 25, rest: t + 30 };
export const ONLY = SIP2.rest + 2;
t = say("mum_06", ONLY, ["Only?"], 0.95);
export const ONLY_END = t;
// 6 the interview
export const AGE = t + 29; // one lonely coin
t = say("mum_07", AGE, ["Age?"]);
export const FLIP_HR = AGE + 3;
export const FLIP_MUM = AGE + 13;
export const HR7 = Math.max(t + 10, FLIP_MUM + 15);
t = say("hr_07", HR7, ["Thirty-four."]);
export const HR7_END = t;
export const MARRIED = t + 11;
t = say("mum_08", MARRIED, ["Married?"]);
export const HR8 = t + 12;
t = say("hr_08", HR8, ["aunty."], 0.6); // tiny voice
export const HR8_END = t;
// 7 the recruiter
export const HR10 = t + 27; // wah-wah
t = say("hr_10", HR10, ["recruit"]);
export const PENSTOP = t + 3;
export const GIRL = t + 14;
t = say("mum_09", GIRL, ["girl."], 0.95);
export const BURST = t + 15; // sparkle, then
t = say("hr_09", BURST + 3, ["HIRED!"], 1.2);
// 8 we'll call you
export const S8 = t + 9;
export const PING = S8 + 5;
export const SON4 = PING + 34;
t = say("son_04", SON4, ["me?"], 0.85);
export const VIOLIN = t + 2;
export const LID = { from: t + 15, shut: t + 22 };
export const CALL = LID.shut + 9;
t = say("mum_10", CALL, ["call"]);
export const CALL_END = t;
export const ZOOM = t + 8; // his face, 1 s hold, loop
export const TOTAL = ZOOM + 40;
