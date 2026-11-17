// Case #002 v2 timing: THE one table (script-v2.md, v3 rules). Built from the v2 voice manifest
// (public/episodes/002/voice_v2/manifest.json): every line is placed by its SPEECH (onset/offset), so
// lines follow each other with 3-6 frames between speech end and next speech start, except where a
// gag has to land; the only silence is the 36-frame punchline hold. Gags sync to word times
// (manifest `words`: script words with s/e in seconds from the file start).
// Frames at 30 fps. Global marks are computed first (G); beats are full-frame shots (M = start,
// B.<beat> = beat-local marks for the components); VOICE = placements; CAPTIONS = word-synced pages;
// SFX = the sound pass (file + level); CUES = the human-readable cue sheet (cues.json).
import manifest from "../../../../public/episodes/002/voice_v2/manifest.json";

export const FPS = 30;
export const PUNCHLINE_HOLD = 36;

type Word = { w: string; s: number; e: number };
type ManifestLine = { id: string; file: string; scene: number; speaker: string; text: string; duration: number; speech_onset: number; speech_offset: number; words: Word[] };
const LINES = (manifest as unknown as { lines: ManifestLine[] }).lines;
const byId: Record<string, ManifestLine> = {};
for (const l of LINES) byId[l.id ?? l.file.replace(/\.wav$/, "")] = l;
const line = (id: string) => {
  const l = byId[id];
  if (!l) throw new Error(`voice_v2 manifest has no ${id}`);
  return l;
};
/** Normalised word for matching: lower case, letters and digits only ("M&M's." -> "mms"). */
export const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, "");

// ---------------------------------------------------------------- placing the lines (global frames)
/** Global frame each voice file starts at. */
const L: Record<string, number> = {};
const on = (id: string) => Math.round(line(id).speech_onset * FPS);
const off = (id: string) => Math.ceil(line(id).speech_offset * FPS);
const fileLen = (id: string) => Math.ceil(line(id).duration * FPS);
/** Place a line so its speech starts at global frame `at`. */
const put = (id: string, at: number) => {
  L[id] = at - on(id);
  return at;
};
/** Global frame the line's speech ends. */
const sEnd = (id: string) => L[id] + off(id);
const wordIdx = (id: string, word: string, nth = 1) => {
  const ws = line(id).words;
  let seen = 0;
  for (let i = 0; i < ws.length; i++) if (norm(ws[i].w) === norm(word) && ++seen === nth) return i;
  throw new Error(`${id}: no word "${word}" #${nth}`);
};
/** Global frame a word starts / ends. */
const wS = (id: string, word: string, nth = 1) => L[id] + Math.round(line(id).words[wordIdx(id, word, nth)].s * FPS);
const wE = (id: string, word: string, nth = 1) => L[id] + Math.round(line(id).words[wordIdx(id, word, nth)].e * FPS);

/** Speech gap (frames between one line's speech end and the next line's speech start). */
const GAP = 5;

// s1 hook: frame 0 = the pour, the tweezers and the card; the narrator starts at once.
L.N01 = 0;
const hookTink = wS("N01", "hand");
// s2 Mr. Sure pops into the story frame (<= 2 s): lean in, shades down, GUESS cloud, paw taps them off.
const b02At = sEnd("N01") - 2;
const s01 = put("S01", sEnd("N01") + GAP);
const tap = sEnd("S01") - 1;
// s3 the DANGER tin
const b02bAt = tap + 7;
const n02 = put("N02", b02bAt + 2);
const dangerDrop = wS("N02", "safety");
// s4 convoy -> the rider lands (N03 spans both)
const b03aAt = sEnd("N02") + 2;
put("N03", sEnd("N02") + GAP);
const b03bAt = wS("N03", "and") - 2;
const whump = wS("N03", "match");
// s5 the pages (N04 spans both). v2.2: "Power. Rigging. Weight limits. Even the forks needed four prongs.
// Then page forty: Munchies. No brown M&M's." Page 40 from "Then"; the scratch and tab land on "page".
const b04aAt = sEnd("N03") + 2;
put("N04", sEnd("N03") + GAP);
const heads = [wS("N04", "Power"), wS("N04", "Rigging"), wS("N04", "Weight"), wS("N04", "Even")];
const fork = wS("N04", "forks");
const b04bAt = wS("N04", "Then") - 2;
const scratch = wS("N04", "page");
const glow = wS("N04", "No");
const underline = wS("N04", "brown");
// s6 the tan one
const b06At = sEnd("N04") + 2;
put("N05", sEnd("N04") + GAP);
const tanFreeze = wS("N05", "tan");
const tanSweat = wS("N05", "Good");
const tanHover = wS("N05", "sorting");
const tanBack = tanHover + 12;
// s7 Pueblo (N06 spans b07 and b08). v2.2 text: "1980: a college gym in Pueblo, Colorado, got the
// contract. The crew reportedly laughed at the candy rule. The brown ones stayed."
// Word matching is case-insensitive, so the anchors use neighbours of unique words ("crew", "brown").
const b07At = Math.max(sEnd("N05") + 2, tanBack + 6);
put("N06", Math.max(sEnd("N05") + GAP, b07At + 3));
const wordFrame = (id: string, i: number) => L[id] + Math.round(line(id).words[i].s * FPS);
const contract = wS("N06", "got"); // the contract arrives at the gym door
const inside = wordFrame("N06", wordIdx("N06", "crew") - 1) - 2; // "The crew"
const reported7 = wS("N06", "reportedly");
const pass0 = Math.max(inside + 6, wS("N06", "reportedly") + 2);
const passes = [pass0, pass0 + 9, pass0 + 18, pass0 + 27];
const thrown = passes[3] + 12;
// b08 starts on "The brown ones stayed." (v2.2: the word before "brown")
const b08At0 = wordFrame("N06", wordIdx("N06", "brown") - 1) - 2;
const bin = Math.max(thrown + 24, b08At0 - 6);
const b08At = Math.max(b08At0, bin + 6);
// s7 (cont.) the bowl: dun-dun's second hit lands on "stayed"
const dunDun = wS("N06", "stayed") - 11;
// s8 the one interruption (v2.1): Mr. Sure pops in beside the bowl, "Relax. They'll just eat them."
const b08bAt = sEnd("N06") + 2;
const s02 = put("S02", sEnd("N06") + GAP + 2);
// s9 HARD CUT to the food fight: the next shot proves him wrong (record scratch on the cut)
const b09At = sEnd("S02") + 3;
put("N07", sEnd("S02") + GAP + 1);
const splat = Math.max(b09At + 8, wS("N07", "fight"));
const burst = wS("N07", "Lasagna");
const doorClick = sEnd("N07") + 4; // the latch click is 41 frames into door_creak_click.wav
const doorOpen = doorClick - 41;
// s10 BANNED (N08 v2.1: "Days later, the university banned rock concerts.")
const b11At = doorClick + 1;
put("N08", Math.max(sEnd("N07") + GAP, b11At + 2));
const banned = wS("N08", "banned");
// s11 reveal (N09 spans b12a and b12b; b12b from "including")
const b12aAt = Math.max(sEnd("N08") + 2, banned + 34);
put("N09", Math.max(sEnd("N08") + GAP, b12aAt + 2));
const siren = wS("N09", "brown");
const b12bAt = wS("N09", "including") - 2;
const ticks = [wS("N09", "power"), wS("N09", "weight"), wS("N09", "everything")];
// s12 the punchline: case doors open in 6 frames, then the silent hold
const b13At = sEnd("N09") + 4;
const holdFrom = b13At + 6;
// s13 the office, one shot
const b15At = holdFrom + PUNCHLINE_HOLD;
put("S03", b15At + 10);
const deflate = wE("S03", "brown") - 4;
put("P01", sEnd("S03") + GAP);
const flick = wS("P01", "pretzels");
const plop = flick + 9;
const chalk = Math.max(plop + 8, sEnd("P01") + 2);
const end = Math.max(sEnd("P01"), chalk + 8) + 22;

export const TOTAL = end;
export const HOLD = { from: holdFrom, to: b15At };

// ---------------------------------------------------------------- beats
export type BeatId = "b01" | "b02" | "b02b" | "b03a" | "b03b" | "b04a" | "b04b" | "b06" | "b07" | "b08" | "b08b" | "b09" | "b11" | "b12a" | "b12b" | "b13" | "b15";
export const ORDER: { id: BeatId; scene: number; place: "story" | "office"; name: string; at: number }[] = [
  { id: "b01", scene: 1, place: "story", name: "hook: tweezers and the candy mountain", at: 0 },
  { id: "b02", scene: 2, place: "story", name: "Mr. Sure pops in: Diva. Obviously.", at: b02At },
  { id: "b02b", scene: 3, place: "story", name: "the DANGER tin", at: b02bAt },
  { id: "b03a", scene: 4, place: "story", name: "the convoy", at: b03aAt },
  { id: "b03b", scene: 4, place: "story", name: "the rider lands", at: b03bAt },
  { id: "b04a", scene: 5, place: "story", name: "power, rigging, weight... forks", at: b04aAt },
  { id: "b04b", scene: 5, place: "story", name: "page 40: no brown ones", at: b04bAt },
  { id: "b06", scene: 6, place: "story", name: "the tan one", at: b06At },
  { id: "b07", scene: 7, place: "story", name: "Pueblo: the contract, they laughed", at: b07At },
  { id: "b08", scene: 7, place: "story", name: "the brown ones stayed", at: b08At },
  { id: "b08b", scene: 8, place: "story", name: "Mr. Sure: Relax. They'll just eat them.", at: b08bAt },
  { id: "b09", scene: 9, place: "story", name: "food fight", at: b09At },
  { id: "b11", scene: 10, place: "story", name: "BANNED", at: b11At },
  { id: "b12a", scene: 11, place: "story", name: "it was a test", at: b12aAt },
  { id: "b12b", scene: 11, place: "story", name: "re-checked", at: b12bAt },
  { id: "b13", scene: 12, place: "story", name: "punchline: SAFETY EQUIPMENT (silent hold)", at: b13At },
  { id: "b15", scene: 13, place: "office", name: "office: verdict, mug, tally", at: b15At },
];
export const M = {} as Record<BeatId, number>;
const LEN = {} as Record<BeatId, number>;
ORDER.forEach((o, i) => {
  M[o.id] = o.at;
  LEN[o.id] = (i + 1 < ORDER.length ? ORDER[i + 1].at : TOTAL) - o.at;
});
export const BEATS = ORDER.map((o) => ({ id: o.id, scene: o.scene, place: o.place, name: o.name, from: M[o.id], to: M[o.id] + LEN[o.id] }));

/** Global voice placement -> beat-local frame. */
const loc = (beat: BeatId, g: number) => g - M[beat];
const lineAt = (beat: BeatId, id: string) => loc(beat, L[id]);

// ---------------------------------------------------------------- beat-local marks
export const B = {
  b01: { len: LEN.b01, drop: hookTink - 10, tink: hookTink, pick: hookTink + 18, back: hookTink + 30 },
  b02: (() => {
    const s = loc("b02", s01);
    return { len: LEN.b02, s01: lineAt("b02", "S01"), lean: 0, shades: Math.max(4, s - 2), cloud: s + 2, pawIn: loc("b02", tap) - 12, tap: loc("b02", tap) };
  })(),
  b02b: { len: LEN.b02b, n02: lineAt("b02b", "N02"), drop: loc("b02b", dangerDrop), say: loc("b02b", n02) },
  b03a: { len: LEN.b03a },
  b03b: { len: LEN.b03b, whump: loc("b03b", whump) },
  b04a: { len: LEN.b04a, heads: heads.map((h) => loc("b04a", h)), fork: loc("b04a", fork) },
  b04b: { len: LEN.b04b, skrrt: loc("b04b", scratch), glow: loc("b04b", glow), underline: loc("b04b", underline) },
  b06: (() => {
    const freeze = loc("b06", tanFreeze);
    return { len: LEN.b06, freeze, card: freeze + 6, sweat: loc("b06", tanSweat), hover: loc("b06", tanHover), back: loc("b06", tanBack) };
  })(),
  b07: { len: LEN.b07, stamp: 4, contract: loc("b07", contract), inside: loc("b07", inside), reported: loc("b07", reported7), pass: passes.map((p) => loc("b07", p)), thrown: loc("b07", thrown), bin: loc("b07", bin) },
  b08: { len: LEN.b08, spot: 2, dun: loc("b08", dunDun), glint: loc("b08", sEnd("N06")) },
  b08b: { len: LEN.b08b, s02: lineAt("b08b", "S02"), say: loc("b08b", s02), cloud: loc("b08b", s02) + 2, wave: loc("b08b", wS("S02", "Theyll")) },
  b09: { len: LEN.b09, splat: loc("b09", splat), burst: loc("b09", burst), open: loc("b09", doorOpen), blink: loc("b09", doorOpen) + 14, close: loc("b09", doorOpen) + 29, click: loc("b09", doorClick) },
  b11: (() => {
    const stamp = loc("b11", banned);
    return { len: LEN.b11, stamp, lookUp: stamp + 6, lower: stamp + 8 };
  })(),
  b12a: { len: LEN.b12a, siren: loc("b12a", siren), tag: loc("b12a", wS("N09", "test")) },
  b12b: { len: LEN.b12b, ticks: ticks.map((t) => loc("b12b", t)) },
  b13: { len: LEN.b13, open: 6 },
  b15: { len: LEN.b15, cloud: 0, s03: lineAt("b15", "S03"), perk: loc("b15", L.S03 + on("S03")) - 4, deflate: loc("b15", deflate), p01: lineAt("b15", "P01"), p01say: loc("b15", L.P01 + on("P01")), p01end: loc("b15", sEnd("P01")), page: loc("b15", L.P01 + on("P01")) - 12, flick: loc("b15", flick), plop: loc("b15", plop), chalk: loc("b15", chalk) },
};

// ---------------------------------------------------------------- voice placements
const PLACED: [string, BeatId][] = [
  ["N01", "b01"],
  ["S01", "b02"],
  ["N02", "b02b"],
  ["N03", "b03a"],
  ["N04", "b04a"],
  ["N05", "b06"],
  ["N06", "b07"],
  ["N07", "b09"],
  ["S02", "b08b"],
  ["N08", "b11"],
  ["N09", "b12a"],
  ["S03", "b15"],
  ["P01", "b15"],
];
export const VOICE = PLACED.map(([id, beat]) => {
  const l = line(id);
  // nothing (not even a room-tone tail) may run into the punchline hold
  const full = fileLen(id);
  const max = L[id] < holdFrom ? Math.min(full, holdFrom - L[id]) : full;
  return { id, beat, file: `${id}.wav`, speaker: l.speaker, text: l.text, start: L[id], end: L[id] + full, frames: max, speechFrom: L[id] + on(id), speechTo: sEnd(id) };
});
/** Global frame ranges where someone is speaking (for ducking the SFX under the voice). */
export const SPEECH = VOICE.map((v) => [v.speechFrom, v.speechTo] as [number, number]);

// ---------------------------------------------------------------- full spoken captions
/** Key words (highlight colour), per line, as word runs from script-v2.md's bold words. */
const KEYS: Record<string, string[]> = {
  N01: ["every brown", "By hand"],
  N02: ["safety"],
  N03: ["monster", "forty pages"],
  N04: ["Power", "Rigging", "Weight", "prongs", "forty", "No brown M&M's"],
  N05: ["tan", "Good luck"],
  N06: ["1980", "Pueblo", "laughed", "stayed"],
  N07: ["food fight", "Lasagna"],
  N08: ["banned"],
  N09: ["a test", "the rules", "power", "weight", "everything again"],
  P01: ["Page forty", "pretzels"],
};
/** Lines whose words are already on screen as a GUESS cloud (captioning them again would double the text). */
const CLOUD_LINES = new Set(["S01", "S02"]);
export type CapWord = { text: string; from: number; to: number; key: boolean };
export type CapPage = { line: string; from: number; to: number; words: CapWord[]; solid: boolean };
const keyMask = (id: string, ws: Word[]) => {
  const n = ws.map((w) => norm(w.w));
  const mask = n.map(() => false);
  for (const phrase of KEYS[id] ?? []) {
    const p = phrase.split(/\s+/).map(norm);
    for (let i = 0; i + p.length <= n.length; i++) {
      if (p.every((t, k) => n[i + k] === t)) {
        for (let k = 0; k < p.length; k++) mask[i + k] = true;
        break;
      }
    }
  }
  return mask;
};
const pages: CapPage[] = [];
for (const v of VOICE) {
  if (CLOUD_LINES.has(v.id)) continue;
  const ws = line(v.id).words;
  const mask = keyMask(v.id, ws);
  const words: CapWord[] = ws.map((w, i) => ({ text: w.w.replace(/…$/, "..."), from: L[v.id] + Math.round(w.s * FPS), to: L[v.id] + Math.round(w.e * FPS), key: mask[i] }));
  const groups: CapWord[][] = [];
  let cur: CapWord[] = [];
  // cut points; a word starting up to 2 frames before a cut (ASR starts run early) counts as after it
  const cuts = ORDER.map((o) => o.at - 2);
  /** Close a page; a lone word joins the previous page (or takes its last word) so pages stay 2-4 words. */
  const close = () => {
    if (!cur.length) return;
    const prev = groups[groups.length - 1];
    const sameShot = prev && !cuts.some((c) => c > prev[0].from && c <= cur[0].from);
    if (cur.length === 1 && prev && sameShot && prev.length < 4) prev.push(...cur);
    else if (cur.length === 1 && prev && sameShot && prev.length === 4) groups.push([prev.pop()!, ...cur]);
    else groups.push(cur);
    cur = [];
  };
  for (const w of words) {
    // never let a page run across a cut
    if (cur.length && cuts.some((c) => c > cur[0].from && c <= w.from)) close();
    cur.push(w);
    const prev = groups[groups.length - 1];
    const canJoinBack = prev && prev.length < 4 && !cuts.some((c) => c > prev[0].from && c <= cur[0].from);
    if (cur.length >= 4 || (/[.,:!?;]$|\.\.\.$/.test(w.text) && (cur.length >= 2 || canJoinBack))) close();
  }
  close();
  for (const g of groups) pages.push({ line: v.id, from: g[0].from - 2, to: g[g.length - 1].to + 8, words: g, solid: v.id === "P01" });
}
pages.sort((a, b) => a.from - b.from);
for (let i = 0; i < pages.length; i++) {
  const next = pages[i + 1];
  if (next && pages[i].to > next.from) pages[i].to = next.from;
  if (pages[i].from < holdFrom && pages[i].to > holdFrom) pages[i].to = holdFrom;
}
export const CAPTIONS = pages;

// ---------------------------------------------------------------- sound pass: SFX from the kit
// src: under public/ ("sfx/..." = the shared kit, "episodes/002/sfx/..." = this episode's kit).
// v: level before ducking; every SFX is ducked ~9 dB while a voice is speaking (Case002.tsx).
export type Sfx = { at: number; src: string; v: number; beat: BeatId; cue: string; max?: number; duck?: number };
const E = "episodes/002/sfx/";
/**
 * Crew laughs: ~7.5 dB under the narrator while he speaks. Measured active RMS (2026-11-17): narrator
 * N06 -21.7 dBFS; crew_laugh_1..4 -22.9 / -20.1 / -22.7 / -18.6 dBFS. Laughs use a lighter duck (0.5 =
 * -6 dB), so level = 10^((-29.5 - laugh) / 20) / 0.5.
 */
const LAUGH_V = [0.94, 0.68, 0.91, 0.57];
const LAUGH_DUCK = 0.5;
const K = "sfx/";
const g = (beat: BeatId, local: number) => M[beat] + local;
const SFX0: Sfx[] = [
  { at: 0, src: `${E}candy_pour`, v: 0.6, beat: "b01", cue: "candy pour rattle from frame 0" },
  { at: 40, src: `${E}candy_pour`, v: 0.35, beat: "b01", cue: "pour continues", max: 40 },
  { at: B.b01.tink - 4, src: `${E}tweezers_tink`, v: 0.6, beat: "b01", cue: "tweezers tink" },
  { at: B.b01.tink + 2, src: `${E}tin_ping`, v: 0.55, beat: "b01", cue: "brown candy into the BROWN tin" },
  { at: g("b02", 0), src: `${K}whoosh`, v: 0.3, beat: "b02", cue: "Mr. Sure leans into the frame" },
  { at: g("b02", B.b02.shades), src: `${K}pen_click`, v: 0.5, beat: "b02", cue: "sunglasses flip down" },
  { at: g("b02", B.b02.cloud), src: `${K}pop`, v: 0.4, beat: "b02", cue: "GUESS cloud pops" },
  { at: g("b02", B.b02.cloud) + 2, src: `${K}wrong_buzz`, v: 0.5, beat: "b02", cue: "wrong-answer buzz (signature) on the first GUESS cloud" },
  { at: g("b02", B.b02.tap), src: `${E}shades_tap`, v: 0.7, beat: "b02", cue: "paw taps the sunglasses off" },
  { at: g("b02", B.b02.tap) + 3, src: `${K}cat_chirp`, v: 0.85, beat: "b02", cue: "cat chirp (signature)" },
  { at: g("b02b", 4), src: `${E}tweezers_tink`, v: 0.45, beat: "b02b", cue: "grips the brown candy like a grenade" },
  { at: g("b02b", B.b02b.drop) + 2, src: `${E}tin_ping`, v: 0.6, beat: "b02b", cue: "candy into the DANGER tin" },
  { at: g("b03a", 0), src: `${E}truck_rumble`, v: 0.45, beat: "b03a", cue: "convoy rumble", max: LEN.b03a + 6 },
  { at: g("b03a", Math.max(0, LEN.b03a - 22)), src: `${E}air_brake`, v: 0.4, beat: "b03a", cue: "air brake as the convoy arrives" },
  { at: g("b03b", B.b03b.whump), src: `${E}whump_buckle`, v: 0.85, beat: "b03b", cue: "WHUMP: rider on the desk, legs buckle" },
  { at: g("b03b", B.b03b.whump) + 22, src: `${K}v2_plink`, v: 0.45, beat: "b03b", cue: "coffee drops back into its cup" },
  { at: g("b04a", 0), src: `${E}page_flip_run`, v: 0.35, beat: "b04a", cue: "page riffle", max: LEN.b04a },
  ...B.b04a.heads.slice(1).map((h) => ({ at: g("b04a", h - 1), src: `${K}tick_soft`, v: 0.3, beat: "b04a" as BeatId, cue: "heading holds" })),
  { at: g("b04a", B.b04a.fork), src: `${E}slink`, v: 0.55, beat: "b04a", cue: "the three-prong fork slinks off" },
  { at: g("b04b", B.b04b.skrrt), src: `${E}record_scratch`, v: 0.6, beat: "b04b", cue: "record-scratch stop on page 40" },
  { at: g("b04b", B.b04b.glow), src: `${K}v2_squeak`, v: 0.25, beat: "b04b", cue: "highlighter squeak" },
  { at: g("b04b", B.b04b.underline), src: `${K}whoosh`, v: 0.25, beat: "b04b", cue: "red underline swipe" },
  { at: g("b06", B.b06.freeze), src: `${K}v2_plink`, v: 0.4, beat: "b06", cue: "freeze: the tan one" },
  { at: g("b06", B.b06.hover), src: `${K}tick_soft`, v: 0.35, beat: "b06", cue: "puts it back" },
  { at: g("b06", B.b06.back), src: `${K}tick_soft`, v: 0.35, beat: "b06", cue: "takes it out again" },
  { at: g("b07", B.b07.stamp), src: `${K}stamp_thud`, v: 0.4, beat: "b07", cue: "place stamp PUEBLO, COLORADO 1980 (soft)" },
  { at: g("b07", B.b07.inside), src: `${E}gym_roomtone`, v: 0.25, beat: "b07", cue: "gym room tone", max: LEN.b07 - B.b07.inside },
  { at: g("b07", B.b07.contract), src: `${K}v2_slap`, v: 0.45, beat: "b07", cue: "the contract slaps onto the gym door" },
  ...B.b07.pass.map((p, i) => ({ at: g("b07", p + 5), src: `${E}crew_laugh_${i + 1}`, v: LAUGH_V[i], duck: LAUGH_DUCK, beat: "b07" as BeatId, cue: `student ${i + 1} laughs` })),
  { at: g("b07", B.b07.reported), src: `${K}stamp_thud`, v: 0.75, beat: "b07", cue: "REPORTED (stamp thud)" },
  { at: g("b07", B.b07.thrown), src: `${E}plane_whoosh_loop`, v: 0.5, beat: "b07", cue: "paper plane loop" },
  { at: g("b07", B.b07.bin), src: `${E}bin_clang`, v: 0.6, beat: "b07", cue: "plane lands in the bin" },
  { at: g("b08", B.b08.spot), src: `${K}pen_click`, v: 0.45, beat: "b08", cue: "spotlight clunk" },
  { at: g("b08", B.b08.dun), src: `${E}dun_dun`, v: 0.75, beat: "b08", cue: "dun-dun (second hit on 'stayed')" },
  { at: g("b08", B.b08.glint), src: `${K}tick_soft`, v: 0.3, beat: "b08", cue: "glint" },
  { at: g("b08b", 0), src: `${K}whoosh`, v: 0.3, beat: "b08b", cue: "Mr. Sure pops in beside the bowl" },
  { at: g("b08b", B.b08b.cloud), src: `${K}pop`, v: 0.4, beat: "b08b", cue: "GUESS cloud pops" },
  { at: g("b09", 0) - 3, src: `${E}record_scratch`, v: 0.55, beat: "b09", cue: "record scratch on the hard cut: the next shot proves him wrong", max: 14 },
  { at: g("b09", B.b09.splat), src: `${E}splat`, v: 0.7, beat: "b09", cue: "lasagna splat" },
  { at: g("b09", B.b09.splat) + 4, src: `${E}slide_squelch`, v: 0.35, beat: "b09", cue: "slow lasagna slide" },
  { at: g("b09", B.b09.burst), src: `${E}cushion_pop_feathers`, v: 0.55, beat: "b09", cue: "cushion bursts into feathers" },
  { at: g("b09", B.b09.open), src: `${E}door_creak_click`, v: 0.7, beat: "b09", cue: "door creak; latch click on the cut" },
  { at: g("b11", 0), src: `${E}air_guitar_twang`, v: 0.4, beat: "b11", cue: "tinny guitar from the poster, cut by the stamp", max: Math.max(1, B.b11.stamp) },
  { at: g("b11", B.b11.stamp), src: `${K}stamp_thud`, v: 0.9, beat: "b11", cue: "BANNED (stamp thud)" },
  { at: g("b11", B.b11.lower + 16), src: `${K}tick_soft`, v: 0.35, beat: "b11", cue: "guitar set down" },
  { at: g("b12a", B.b12a.siren), src: `${E}siren_whoop`, v: 0.55, beat: "b12a", cue: "the candy becomes a warning light" },
  { at: g("b12b", B.b12b.ticks[0]), src: `${E}check_tick_1`, v: 0.6, beat: "b12b", cue: "power: tick" },
  { at: g("b12b", B.b12b.ticks[1]), src: `${E}check_tick_2`, v: 0.6, beat: "b12b", cue: "weight: tick" },
  { at: g("b12b", B.b12b.ticks[2]), src: `${E}check_tick_3`, v: 0.6, beat: "b12b", cue: "rigging / everything: tick" },
  { at: g("b13", 0) - 4, src: `${E}case_latches`, v: 0.7, beat: "b13", cue: "case latches (two snaps), then SILENCE for the hold" },
  { at: g("b15", B.b15.cloud), src: `${K}v2_flutter`, v: 0.3, beat: "b15", cue: "his guess cloud floats back" },
  { at: g("b15", B.b15.deflate), src: `${E}balloon_wheeze`, v: 0.55, beat: "b15", cue: "the cloud half deflates" },
  { at: g("b15", B.b15.flick), src: `${K}tick_soft`, v: 0.5, beat: "b15", cue: "Proof flicks a brown candy" },
  { at: g("b15", B.b15.plop), src: `${E}candy_plop`, v: 0.7, beat: "b15", cue: "plop into his mug" },
  { at: g("b15", B.b15.plop) + 2, src: `${E}coffee_splash`, v: 0.55, beat: "b15", cue: "coffee splash onto his sunglasses" },
  { at: g("b15", B.b15.chalk), src: `${K}v2_chalk`, v: 0.6, beat: "b15", cue: "chalk: PROOF 2" },
  { at: TOTAL - 16, src: `${K}cat_chirp`, v: 0.7, beat: "b15", cue: "cat chirp (signature), then cut" },
];
// No SFX may sound over the punchline hold: clip anything that would run into it.
export const SFX: Sfx[] = SFX0.map((s) => (s.at < holdFrom ? { ...s, max: Math.min(s.max ?? 9999, holdFrom - s.at) } : s)).sort((a, b) => a.at - b.at);

// ---------------------------------------------------------------- cue sheet (cues.json)
const sceneOf = (b: BeatId) => ORDER.find((o) => o.id === b)!.scene;
export const CUES = [
  ...SFX.map((s) => ({ frame: s.at, beat: s.beat, scene: sceneOf(s.beat), cue: s.cue, file: `${s.src}.wav`, level: s.v, ...(s.max !== undefined && s.max < 9999 ? { maxFrames: s.max } : {}) })),
  ...VOICE.map((v) => ({ frame: v.start, beat: v.beat, scene: sceneOf(v.beat), cue: `voice:${v.id}`, file: `episodes/002/voice_v2/${v.file}`, note: `${v.speaker}: ${v.text} (speech ${v.speechFrom}-${v.speechTo})` })),
  { frame: holdFrom, beat: "b13" as BeatId, scene: 12, cue: "PUNCHLINE HOLD: silence", note: `${PUNCHLINE_HOLD} frames, no caption, no SFX` },
].sort((a, b) => a.frame - b.frame);
