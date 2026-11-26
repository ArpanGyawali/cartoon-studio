// Sketch #008 "My Single Friend": every timing (30 fps, global frames), DERIVED from the voice takes (cues.ts).
// Lines never overlap. Every punch gets air; the reel ends on Bunty's last word and loops to frame 0.
import { CUES, TAKE_SECONDS, WORDS, type LineId } from "./cues";

export const FPS = 30;
export const speechEnd = (id: LineId) => Math.ceil(CUES[id].reduce((e, c) => (c.value !== "X" ? c.end : e), 0) * FPS);
export type Who = "bunty" | "pinky";
export type Line = { id: LineId; who: Who; at: number; dur: number; gain: number; hot: string[] };
export const LINES: Line[] = [];
const say = (id: LineId, at: number, hot: string[] = [], gain = 1) => {
  LINES.push({ id, who: id.split("_")[0] as Who, at, dur: Math.ceil(TAKE_SECONDS[id] * FPS), gain, hot });
  return at + speechEnd(id);
};
export const wordAt = (id: LineId, i: number) => (LINES.find((l) => l.id === id)?.at ?? 0) + Math.round((WORDS[id][Math.min(i, WORDS[id].length - 1)]?.start ?? 0) * FPS);

export type Shot = { from: number; kind: "bunty" | "pinky" | "callScreen" | "contacts" };
export const SHOTS: Shot[] = [];
const cut = (from: number, kind: Shot["kind"]) => { SHOTS.push({ from, kind }); return from; };

// v1.2 (creator): COLD OPEN on her rejection, so Bunty's last line ("...why won't you be my girlfriend?") loops straight
// into it. His opening ask (bunty_01) is no longer used.
// 1 sweet no
export const P1 = cut(0, "pinky");
let t = say("pinky_01", 3, ["can't"], 1);
// 2 what's lacking in YOU
export const B2 = cut(t + 5, "bunty");
export const WIGGLE = B2 + 1; // still flirting: it hasn't landed yet
export const FREEZE = B2 + 9; // grin freezes
export const MELT = B2 + 20; // melts into sympathy
export const PAD = B2 + 24; // notepad up, pen click
t = say("bunty_02", B2 + 33, ["lacking", "you?"]);
// 4 the straw stops
export const P2 = cut(t + 4, "pinky");
export const STRAW_STOP = P2 + 6;
export const BLINKS = [P2 + 12, P2 + 24];
export const TEDDY1 = P2 + 20; // teddy's eyes slide to her
t = say("pinky_02", P2 + 38, ["earn."]);
// 5 the lightbulb
export const B3 = cut(t + 5, "bunty");
export const BULB = B3 + 2;
export const SPIN = { from: B3 + 7, to: B3 + 15 };
t = say("bunty_03", B3 + 15, ["YOU", "you", "earn!", "job!"], 1.05);
// 6 not my standard
export const P3 = cut(t + 5, "pinky");
export const LOOK_TEDDY = P3 + 3;
export const TEDDY2 = P3 + 10; // teddy looks back at her
export const LOOK_BACK = P3 + 22;
t = say("pinky_03", P3 + 28, ["standard."]);
// 7 raise your standard
export const B4 = cut(t + 5, "bunty");
t = say("bunty_04", B4 + 8, ["RAISE", "STANDARD!", "raise", "standard!"], 1.1);
export const BELIEVE = { from: wordAt("bunty_04", 1) - 2, to: t + 12 };
// 8 hang up
export const P4 = cut(t + 15, "pinky");
export const LOWER = { from: P4 + 4, to: P4 + 14 };
export const INSERT = cut(P4 + 16, "callScreen");
export const PRESS = INSERT + 16;
export const ENDED = PRESS + 3;
// 9 dead air, then the contacts
export const DEAD = cut(ENDED + 18, "bunty");
export const CRICKET = DEAD + 10;
export const CONTACTS = cut(DEAD + 40, "contacts");
export const TAP = CONTACTS + 26;
// 10 loop
export const B5 = cut(CONTACTS + 36, "bunty");
t = say("bunty_05", B5 + 3, ["Pinky!", "girlfriend?"]);
export const TOTAL = t + 2;

export const shotAt = (f: number) => [...SHOTS].reverse().find((s) => f >= s.from) ?? SHOTS[0];
