// Case #009 "The Locked Door": every timing (30 fps, global frames), DERIVED from the voice takes (cues.ts).
// Script v2.3. The reel ends on the frozen thief and loops into frame 0 (the same thief, the same door).
import { TAKE_SECONDS, WORDS, type LineId } from "./cues";

export const FPS = 30;
const lastWord = (id: LineId) => Math.ceil((WORDS[id][WORDS[id].length - 1]?.end ?? TAKE_SECONDS[id]) * FPS);
export type Line = { id: LineId; at: number; dur: number; gain: number; hot: string[] };
export const LINES: Line[] = [];
const say = (id: LineId, at: number, hot: string[] = [], gain = 1) => {
  LINES.push({ id, at, dur: Math.ceil(TAKE_SECONDS[id] * FPS), gain, hot });
  return at + lastWord(id);
};
const lineOf = (id: LineId) => LINES.find((l) => l.id === id);
/** Frame where word i of a line starts (or a word by its text, first match). */
export const wordAt = (id: LineId, w: number | string) => {
  const ws = WORDS[id];
  const i = typeof w === "number" ? w : Math.max(0, ws.findIndex((x) => x.text.toLowerCase().startsWith(w.toLowerCase())));
  return (lineOf(id)?.at ?? 0) + Math.round((ws[Math.min(i, ws.length - 1)]?.start ?? 0) * FPS);
};
export const wordEnd = (id: LineId, w: number | string) => {
  const ws = WORDS[id];
  const i = typeof w === "number" ? w : Math.max(0, ws.findIndex((x) => x.text.toLowerCase().startsWith(w.toLowerCase())));
  return (lineOf(id)?.at ?? 0) + Math.round((ws[Math.min(i, ws.length - 1)]?.end ?? 0) * FPS);
};

// 1 HOOK: frame 0 is the predicament (back to the locked door, her smile peeking out)
export const HOOK = 0;
let t = say("N01", 3, ["Mona", "Lisa...", "locked."]);
export const LOCKED = wordAt("N01", "locked");
// 2 flashback (v2.4): sign ~2 s, then the smock stroll + the lift, then the stairs. Soft dips between shots, no flashes.
export const FB_A = t + 6;
t = say("N02", FB_A + 4, ["1911.", "closed.", "smock,", "twice.", "frame,", "stairs."]);
export const FB_B = wordAt("N02", "He") - 2;
export const LIFT = wordAt("N02", "grabs") - 2;
export const FB_C = wordAt("N02", "ditches") - 3;
export const THROW = FB_C + 8; // he flings the empty frame over his shoulder
export const CLANG = Math.max(wordAt("N02", "frame") + 2, THROW + 14); // ...it lands on the pile
// 3 the knob, told as a close-up insert (rattle -> screws -> off, the hole left), then the stare
export const DOOR = t + 8;
t = say("N03", DOOR + 8, ["locked", "knob."]);
export const RATTLE = [wordAt("N03", "locked"), wordAt("N03", "door") + 2];
export const DRIVER = wordAt("N03", "So") - 6; // the screwdriver comes in
export const SCREWS = [wordAt("N03", "unscrews") + 2, wordAt("N03", "knob") + 2];
export const TURNS = [DRIVER + 6, SCREWS[0] - 6, SCREWS[1] - 8];
export const POP = Math.max(t + 6, SCREWS[1] + 14); // the knob comes off: the reel's ONE snap zoom
export const STARE = POP + 16; // cut to him, the knob held up beside his face
t = say("N03B", STARE + 14, ["knob."]);
// 4 footsteps: the music cuts dead, then tap... tap... TAP, the shadow grows (not rushed)
export const SILENT = t + 20; // the punchline hold on the knob (protected), then the music cuts dead
export const STEPS = t + 30;
export const TAPS = [STEPS, STEPS + 15, STEPS + 27, STEPS + 37, STEPS + 46];
t = say("N04", STEPS + 22, ["someone's", "footsteps."]);
export const SHADOW_END = Math.max(t + 20, STEPS + 80);
// 5 Mr. Sure pops in, Proof cuts in on his tail (~2 s together)
export const SURE = SHADOW_END + 2;
t = say("S01", SURE + 5, ["Obviously."]);
export const PROOF = wordAt("S01", "Obviously") + 4;
t = say("P01", Math.max(t + 2, PROOF + 6), ["idea."]);
export const DEFLATE = wordAt("P01", 0);
// 6 freeze, the folder beside him, the arrow to the Related-video link
export const END = t + 8;
t = say("N05", END + 8, ["door?", "dumbest", "perfect", "heist", "next?", "full", "film!"]);
export const TOTAL = t + 40;
