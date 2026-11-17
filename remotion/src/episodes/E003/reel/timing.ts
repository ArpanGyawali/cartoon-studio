// Case #003 v1 timing: THE one table (script-v2.1.md, v3 rules). Built from the v1 voice manifest
// (public/episodes/003/voice_v2/manifest.json; v2 = v1 takes + new N03, P01): every line is placed by its SPEECH (onset/offset), with
// 3-5 frames between one speech end and the next start, except where a gag has to land; the only
// silence is the 30-frame punchline hold (b09). Gags sync to word times (manifest `words`).
// Word matching ignores case and punctuation, so anchors use unique words (see `wordFrame` for the
// word before a unique one). Caption pages never cross a cut.
// Frames at 30 fps. Global marks first; beats are full-frame shots (M = start, B.<beat> = beat-local
// marks); VOICE = placements; CAPTIONS = word-synced pages; SFX = the sound pass; CUES = cue sheet.
import manifest from "../../../../public/episodes/003/voice_v2/manifest.json";

export const FPS = 30;
export const PUNCHLINE_HOLD = 30;
export const VOICE_DIR = "episodes/003/voice_v2";

type Word = { w: string; s: number; e: number };
type ManifestLine = { id: string; file: string; scene: number; speaker: string; text: string; duration: number; speech_onset: number; speech_offset: number; words: Word[] };
const LINES = (manifest as unknown as { lines: ManifestLine[] }).lines;
const byId: Record<string, ManifestLine> = {};
for (const l of LINES) byId[l.id ?? l.file.replace(/\.wav$/, "")] = l;
const line = (id: string) => {
  const l = byId[id];
  if (!l) throw new Error(`voice manifest has no ${id}`);
  return l;
};
/** Normalised word for matching: lower case, letters and digits only. */
export const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, "");

// ---------------------------------------------------------------- placing the lines (global frames)
const L: Record<string, number> = {};
const on = (id: string) => Math.round(line(id).speech_onset * FPS);
const off = (id: string) => Math.ceil(line(id).speech_offset * FPS);
const fileLen = (id: string) => Math.ceil(line(id).duration * FPS);
/** Place a line so its speech starts at global frame `at`. */
const put = (id: string, at: number) => {
  L[id] = at - on(id);
  return at;
};
const sEnd = (id: string) => L[id] + off(id);
const wordIdx = (id: string, word: string, nth = 1) => {
  const ws = line(id).words;
  let seen = 0;
  for (let i = 0; i < ws.length; i++) if (norm(ws[i].w) === norm(word) && ++seen === nth) return i;
  throw new Error(`${id}: no word "${word}" #${nth}`);
};
const wS = (id: string, word: string, nth = 1) => L[id] + Math.round(line(id).words[wordIdx(id, word, nth)].s * FPS);
const wordFrame = (id: string, i: number) => L[id] + Math.round(line(id).words[i].s * FPS);
/** Start of the word just before a unique anchor word ("A" before "sanctuary"). */
const before = (id: string, anchor: string) => wordFrame(id, wordIdx(id, anchor) - 1);

const GAP = 4;

// s1 hook: frame 0 = the WANTED poster, the card and the place stamp; the narrator starts at once.
L.N01 = 0;
const convoy = wS("N01", "entire"); // the search convoy rolls past on "entire search operation"
const peek = wS("N01", "ONE"); // she peeks out from behind the pole on "ONE sheep"
// s2 Mr. Sure pops in (<= 2.2 s): sleeves on "sheep", lunge on "grab", hugs the pole, poster on his face
const b02At = sEnd("N01") - 2;
put("S01", sEnd("N01") + GAP);
const lunge = wS("S01", "grab") - 2;
const hug = lunge + 8;
const flap = hug + 5;
const tap = Math.max(flap + 10, sEnd("S01") + 2);
// s3 the yard (N02 spans b03a, b03b, b03c)
const b03aAt = tap + 8;
put("N02", b03aAt + 3);
const goatTag = wS("N02", "goat");
const b03bAt = before("N02", "sanctuary") - 2;
const flip = wS("N02", "not");
const b03cAt = wS("N02", "An") - 2;
const sept = wS("N02", "September");
// s4 the one interruption: Mr. Sure on the fence. Then HARD CUT (record scratch) to the bowl.
const b04At = sEnd("N02") + 3;
put("S02", sEnd("N02") + GAP + 3);
const wave = wS("S02", "Shell");
// s5 the fails (N03 spans b05a/b/c)
const b05aAt = sEnd("S02") + 3;
put("N03", b05aAt + 2);
const bolt = wS("N03", "bolted") - 3;
const failFood = wS("N03", "bolted") + 4;
const b05bAt = Math.max(wS("N03", "They", 2) - 2, failFood + 14);
const decoys = wS("N03", "another");
const goatIn = wS("N03", "goat");
const bait = Math.min(wS("N03", "bait"), goatIn + 6); // the sign pops once both decoys are in, so it reads before the stamp
const failBackup = wS("N03", "Nothing");
const b05cAt = wS("N03", "Even") - 2;
const popUp = wS("N03", "sheriffs");
const turn = wS("N03", "attempt") + 4;
const nogo = wS("N03", "nogo");
// s6 event card -> chicken shop -> drone (N04)
const b06aAt = Math.max(sEnd("N03") + 3, nogo + 18);
put("N04", b06aAt + 3);
const avatars = [wS("N04", "made"), wS("N04", "an"), wS("N04", "event") + 2, wS("N04", "Catching")];
const sheepAvatar = wS("N04", "Sheep");
const b06bAt = wS("N04", "Then") - 2;
const reported = wS("N04", "KFC");
const b06cAt = wS("N04", "Out") - 2;
const droneIn = wS("N04", "drone");
const chase = wS("N04", "chase");
// s7 the call for a roper -> the rider and her horse (N05)
const b07aAt = sEnd("N04") + 6;
put("N05", b07aAt + 3);
const post = wS("N05", "call");
const ropeWord = wS("N05", "rope");
const b07bAt = wS("N05", "Enter") - 2;
const mount = wS("N05", "teenage");
const cat = wS("N05", "Cat");
// s8 the chase (N06 spans b08a, b08b)
const b08aAt = sEnd("N05") + 5;
put("N06", b08aAt + 2);
const miss1 = wS("N06", "close");
const miss2 = wS("N06", "turned");
const b08bAt = wS("N06", "Until") - 4;
const swing = wS("N06", "finally");
const thrown = wS("N06", "SHE");
const landed = wS("N06", "GOT", 2) + 3; // "got" #1 is "they got close"
// s9 the punchline: the wide shot IS the silent hold
const b09At = sEnd("N06") + 3;
const holdFrom = b09At;
const holdTo = holdFrom + PUNCHLINE_HOLD;
// s10 the princess palace (N07)
const b10At = holdTo;
put("N07", b10At + 4);
const leaf = wS("N07", "treatment");
const tagSwing = wS("N07", "new") - 4;
// s11 the office, one shot: cloud back, S03, the photo, P01, the lasso, the tally
const b11At = sEnd("N07") + 3;
const cloudBack = 0;
put("S03", b11At + 14);
const photoIn = sEnd("S03") - 4;
const reach = photoIn + 12;
put("P01", Math.max(sEnd("S03") + 8, photoIn + 8));
const pill = wS("P01", "Fortyfive");
const tailFlick = sEnd("P01") + 2;
const ropeDrop = tailFlick + 5;
const snap = ropeDrop + 6;
/** He has settled into the caught-out squash; nothing moves until `chalk`. */
const caughtSettle = snap + 6;
const CAUGHT_HOLD = 18;
const chalk = caughtSettle + CAUGHT_HOLD;
const b12At = chalk + 20;
const end = b12At + 9;

export const TOTAL = end;
export const HOLD = { from: holdFrom, to: holdTo };
export const CAUGHT = { settle: caughtSettle, next: chalk, frames: CAUGHT_HOLD };

// ---------------------------------------------------------------- beats
export type BeatId = "b01" | "b02" | "b03a" | "b03b" | "b03c" | "b04" | "b05a" | "b05b" | "b05c" | "b06a" | "b06b" | "b06c" | "b07a" | "b07b" | "b08a" | "b08b" | "b09" | "b10" | "b11" | "b12";
export const ORDER: { id: BeatId; scene: number; place: "story" | "office"; name: string; at: number }[] = [
  { id: "b01", scene: 1, place: "story", name: "hook: WANTED poster, the convoy, she peeks", at: 0 },
  { id: "b02", scene: 2, place: "story", name: "Mr. Sure lunges, hugs the pole (JUST GRAB IT)", at: b02At },
  { id: "b03a", scene: 3, place: "story", name: "the yard: a goat? eating the flowers", at: b03aAt },
  { id: "b03b", scene: 3, place: "story", name: "the volunteer checks the photo: SHEEP!", at: b03bAt },
  { id: "b03c", scene: 3, place: "story", name: "Blackbelly close-up, since SEPTEMBER", at: b03cAt },
  { id: "b04", scene: 4, place: "story", name: "Mr. Sure on the fence: SHE'LL COME HOME", at: b04At },
  { id: "b05a", scene: 5, place: "story", name: "food bowl: dust cloud (FOOD: FAILED)", at: b05aAt },
  { id: "b05b", scene: 5, place: "story", name: "decoy sheep and a goat as BAIT (BAIT: FAILED)", at: b05bAt },
  { id: "b05c", scene: 5, place: "story", name: "the deputy and the bush (SHERIFF: NO-GO)", at: b05cAt },
  { id: "b06a", scene: 6, place: "story", name: "the event card; her own face pops in", at: b06aAt },
  { id: "b06b", scene: 6, place: "story", name: "by the chicken shop (REPORTED)", at: b06bAt },
  { id: "b06c", scene: 6, place: "story", name: "the drone chases her back", at: b06cAt },
  { id: "b07a", scene: 7, place: "story", name: "NEED A ROPER!", at: b07aAt },
  { id: "b07b", scene: 7, place: "story", name: "the teen roper and her horse, CAT", at: b07bAt },
  { id: "b08a", scene: 8, place: "story", name: "the chase: MISS! MISS!", at: b08aAt },
  { id: "b08b", scene: 8, place: "story", name: "HOURS LATER: the rope lands", at: b08bAt },
  { id: "b09", scene: 9, place: "story", name: "punchline: silent hold (search party flat, Proof on the saddle)", at: b09At },
  { id: "b10", scene: 10, place: "story", name: "the princess palace", at: b10At },
  { id: "b11", scene: 11, place: "office", name: "office: cloud, photo, verdict, lasso, tally", at: b11At },
  { id: "b12", scene: 11, place: "story", name: "loop frame: the WANTED poster, now with a crown", at: b12At },
];
export const M = {} as Record<BeatId, number>;
const LEN = {} as Record<BeatId, number>;
ORDER.forEach((o, i) => {
  M[o.id] = o.at;
  LEN[o.id] = (i + 1 < ORDER.length ? ORDER[i + 1].at : TOTAL) - o.at;
});
for (const o of ORDER) if (LEN[o.id] <= 0) throw new Error(`beat ${o.id} has length ${LEN[o.id]}`);
export const BEATS = ORDER.map((o) => ({ id: o.id, scene: o.scene, place: o.place, name: o.name, from: M[o.id], to: M[o.id] + LEN[o.id] }));

const loc = (beat: BeatId, g: number) => g - M[beat];
const lineAt = (beat: BeatId, id: string) => loc(beat, L[id]);

// ---------------------------------------------------------------- beat-local marks
export const B = {
  b01: { len: LEN.b01, convoy: loc("b01", convoy), peek: loc("b01", peek) },
  b02: { len: LEN.b02, s01: lineAt("b02", "S01"), say: loc("b02", L.S01 + on("S01")), lunge: loc("b02", lunge), hug: loc("b02", hug), flap: loc("b02", flap), cloud: loc("b02", L.S01 + on("S01")) + 2, pawIn: loc("b02", tap) - 10, tap: loc("b02", tap) },
  b03a: { len: LEN.b03a, goat: loc("b03a", goatTag), stamp: 3 },
  b03b: { len: LEN.b03b, flip: loc("b03b", flip) },
  b03c: { len: LEN.b03c, sept: loc("b03c", sept) },
  b04: { len: LEN.b04, s02: lineAt("b04", "S02"), say: loc("b04", L.S02 + on("S02")), wave: loc("b04", wave), cloud: loc("b04", L.S02 + on("S02")) + 2 },
  b05a: { len: LEN.b05a, bolt: loc("b05a", bolt), fail: loc("b05a", failFood) },
  b05b: { len: LEN.b05b, decoys: loc("b05b", decoys), goat: loc("b05b", goatIn), bait: loc("b05b", bait), fail: loc("b05b", failBackup) },
  b05c: { len: LEN.b05c, pop: loc("b05c", popUp), turn: loc("b05c", turn), nogo: loc("b05c", nogo) },
  b06a: { len: LEN.b06a, avatars: avatars.map((a) => loc("b06a", a)), sheep: loc("b06a", sheepAvatar) },
  b06b: { len: LEN.b06b, reported: loc("b06b", reported) },
  b06c: { len: LEN.b06c, drone: loc("b06c", droneIn), chase: loc("b06c", chase) },
  b07a: { len: LEN.b07a, post: loc("b07a", post), rope: loc("b07a", ropeWord) },
  b07b: { len: LEN.b07b, mount: loc("b07b", mount), cat: loc("b07b", cat) },
  b08a: { len: LEN.b08a, miss: [loc("b08a", miss1), loc("b08a", miss2)] },
  b08b: { len: LEN.b08b, swing: loc("b08b", swing), throw: loc("b08b", thrown), land: loc("b08b", landed) },
  b09: { len: LEN.b09 },
  b10: { len: LEN.b10, leaf: loc("b10", leaf), tag: loc("b10", tagSwing) },
  b11: {
    len: LEN.b11,
    cloud: cloudBack,
    s03: lineAt("b11", "S03"),
    say: loc("b11", L.S03 + on("S03")),
    photo: loc("b11", photoIn),
    reach: loc("b11", reach),
    p01: lineAt("b11", "P01"),
    p01say: loc("b11", L.P01 + on("P01")),
    p01end: loc("b11", sEnd("P01")),
    pill: loc("b11", pill),
    flick: loc("b11", tailFlick),
    drop: loc("b11", ropeDrop),
    snap: loc("b11", snap),
    settle: loc("b11", caughtSettle),
    chalk: loc("b11", chalk),
  },
  b12: { len: LEN.b12 },
};

// ---------------------------------------------------------------- voice placements
const PLACED: [string, BeatId][] = [
  ["N01", "b01"],
  ["S01", "b02"],
  ["N02", "b03a"],
  ["S02", "b04"],
  ["N03", "b05a"],
  ["N04", "b06a"],
  ["N05", "b07a"],
  ["N06", "b08a"],
  ["N07", "b10"],
  ["S03", "b11"],
  ["P01", "b11"],
];
export const VOICE = PLACED.map(([id, beat]) => {
  const l = line(id);
  const full = fileLen(id);
  // nothing (not even a room-tone tail) may run into the punchline hold
  const max = L[id] < holdFrom ? Math.min(full, holdFrom - L[id]) : full;
  return { id, beat, file: `${id}.wav`, speaker: l.speaker, text: l.text, start: L[id], end: L[id] + full, frames: max, speechFrom: L[id] + on(id), speechTo: sEnd(id) };
});
export const SPEECH = VOICE.map((v) => [v.speechFrom, v.speechTo] as [number, number]);

// ---------------------------------------------------------------- full spoken captions
/** Key words (highlight colour), per line, as word runs from script-v2.1's bold words. */
const KEYS: Record<string, string[]> = {
  N01: ["forty-five days", "ONE sheep"],
  S01: ["grab"],
  N02: ["goat", "not a goat", "September"],
  S02: ["hungry"],
  N03: ["bolted", "another sheep", "a goat", "bait", "no-go"],
  N04: ["event", "KFC", "drone"],
  N05: ["rope", "teenage roper", "Cat"],
  N06: ["hours", "turned", "GOT HER"],
  N07: ["princess", "new name", "the girl who caught her"],
  S03: ["grab"],
  P01: ["forty-five days", "teenager"],
};
export type CapWord = { text: string; from: number; to: number; key: boolean };
export type CapPage = { line: string; from: number; to: number; words: CapWord[]; solid: boolean; guess: boolean };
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
const cuts = ORDER.map((o) => o.at - 2);
// a word that starts in the last SNAP frames before a cut is captioned in the next shot
const SNAP = 3;
const at = (w: CapWord) => w.from + SNAP;
// first frame of the shot that holds (snapped) frame f, same cut convention as `cuts`
// (a page never starts before its shot, so never inside the hold)
const shotStart = (f: number) => Math.max(0, ...ORDER.filter((o) => o.at - 2 <= f).map((o) => o.at));
for (const v of VOICE) {
  const ws = line(v.id).words;
  const mask = keyMask(v.id, ws);
  const words: CapWord[] = ws.map((w, i) => ({ text: w.w.replace(/…$/, "..."), from: L[v.id] + Math.round(w.s * FPS), to: L[v.id] + Math.round(w.e * FPS), key: mask[i] }));
  const groups: CapWord[][] = [];
  let cur: CapWord[] = [];
  const close = () => {
    if (!cur.length) return;
    const prev = groups[groups.length - 1];
    const sameShot = prev && !cuts.some((c) => c > at(prev[0]) && c <= at(cur[0]));
    if (cur.length === 1 && prev && sameShot && prev.length < 4) prev.push(...cur);
    else if (cur.length === 1 && prev && sameShot && prev.length === 4) groups.push([prev.pop()!, ...cur]);
    else groups.push(cur);
    cur = [];
  };
  for (const w of words) {
    if (cur.length && cuts.some((c) => c > at(cur[0]) && c <= at(w))) close();
    cur.push(w);
    const prev = groups[groups.length - 1];
    const canJoinBack = prev && prev.length < 4 && !cuts.some((c) => c > at(prev[0]) && c <= at(cur[0]));
    if (cur.length >= 4 || (/[.,:!?;]$|\.\.\.$|'$/.test(w.text) && (cur.length >= 2 || canJoinBack))) close();
  }
  close();
  for (const g of groups) pages.push({ line: v.id, from: Math.max(g[0].from - 2, shotStart(at(g[0]))), to: g[g.length - 1].to + 8, words: g, solid: v.id === "P01", guess: v.speaker === "mr_sure" });
}
pages.sort((a, b) => a.from - b.from);
for (let i = 0; i < pages.length; i++) {
  const next = pages[i + 1];
  if (next && pages[i].to > next.from) pages[i].to = next.from;
  // pages never run across a cut or into the hold
  const cut = cuts.find((c) => c + 2 > pages[i].from + 2 && c + 2 < pages[i].to);
  if (cut !== undefined) pages[i].to = cut + 2;
  if (pages[i].from < holdFrom && pages[i].to > holdFrom) pages[i].to = holdFrom;
}
export const CAPTIONS = pages;

// ---------------------------------------------------------------- sound pass: SFX
// src: under public/ ("sfx/..." = the shared kit, "episodes/003/sfx/..." = this episode's synthesised kit).
// v: level before ducking; every SFX is ducked ~9 dB while a voice is speaking (Case003.tsx).
export type Sfx = { at: number; src: string; v: number; beat: BeatId; cue: string; max?: number; duck?: number };
const E = "episodes/003/sfx/";
const K = "sfx/";
const g = (beat: BeatId, local: number) => M[beat] + local;
const SFX0: Sfx[] = [
  { at: 0, src: `${E}poster_slap`, v: 0.7, beat: "b01", cue: "WANTED poster slaps onto the pole on frame 0" },
  { at: g("b01", B.b01.convoy) - 6, src: `${E}convoy_pass`, v: 0.45, beat: "b01", cue: "the search convoy rolls past (siren chirps, drone buzz)" },
  { at: g("b01", B.b01.peek), src: `${E}boop`, v: 0.45, beat: "b01", cue: "she peeks out from behind the pole" },
  { at: g("b02", 0), src: `${K}whoosh`, v: 0.4, beat: "b02", cue: "Mr. Sure pops in" },
  { at: g("b02", B.b02.cloud), src: `${E}boop`, v: 0.35, beat: "b02", cue: "GUESS cloud pops" },
  { at: g("b02", B.b02.lunge), src: `${K}whoosh`, v: 0.55, beat: "b02", cue: "the lunge" },
  { at: g("b02", B.b02.hug), src: `${E}pole_bonk`, v: 0.75, beat: "b02", cue: "he hugs the pole (bonk)" },
  { at: g("b02", B.b02.flap), src: `${E}paper_flap`, v: 0.6, beat: "b02", cue: "the poster flaps onto his face" },
  { at: g("b02", B.b02.flap) + 3, src: `${K}wrong_buzz`, v: 0.6, beat: "b02", cue: "wrong-answer buzz (signature)" },
  { at: g("b02", B.b02.tap), src: `${E}paw_tap`, v: 0.6, beat: "b02", cue: "Proof's paw taps the poster" },
  { at: g("b02", B.b02.tap) + 3, src: `${K}cat_chirp`, v: 0.8, beat: "b02", cue: "cat chirp (signature)" },
  { at: g("b03a", 6), src: `${E}munch`, v: 0.5, beat: "b03a", cue: "munching flowers" },
  { at: g("b03a", B.b03a.goat), src: `${E}boop`, v: 0.4, beat: "b03a", cue: "label GOAT? pops" },
  { at: g("b03b", B.b03b.flip) - 2, src: `episodes/002/sfx/record_scratch`, v: 0.6, beat: "b03b", cue: "record scratch: GOAT? flips to SHEEP!" },
  { at: g("b03c", 4), src: `${E}bleat`, v: 0.45, beat: "b03c", cue: "a smug little bleat" },
  { at: g("b03c", B.b03c.sept) - 4, src: `${E}page_flip`, v: 0.55, beat: "b03c", cue: "calendar flips back to SEPTEMBER" },
  { at: g("b04", 0), src: `${K}whoosh`, v: 0.35, beat: "b04", cue: "Mr. Sure pops onto the fence" },
  { at: g("b04", B.b04.cloud), src: `${E}boop`, v: 0.35, beat: "b04", cue: "GUESS cloud pops" },
  { at: g("b05a", 0) - 3, src: `episodes/002/sfx/record_scratch`, v: 0.6, beat: "b05a", cue: "record scratch on the HARD CUT: the next shot proves him wrong", max: 14 },
  { at: g("b05a", 4), src: `${E}bowl_clunk`, v: 0.5, beat: "b05a", cue: "bowl set down" },
  { at: g("b05a", B.b05a.bolt), src: `${E}dust_poof`, v: 0.7, beat: "b05a", cue: "she bolts: dust poof, bowl spins" },
  { at: g("b05a", B.b05a.fail), src: `${K}stamp_thud`, v: 0.75, beat: "b05a", cue: "FOOD: FAILED (stamp thud)" },
  { at: g("b05b", B.b05b.decoys), src: `${E}bleat`, v: 0.35, beat: "b05b", cue: "the decoy sheep bleats hello" },
  { at: g("b05b", B.b05b.bait), src: `${E}boop`, v: 0.45, beat: "b05b", cue: "BAIT sign pops, arrows to both decoys" },
  { at: g("b05b", B.b05b.fail), src: `${K}stamp_thud`, v: 0.75, beat: "b05b", cue: "BAIT: FAILED (stamp thud)" },
  { at: g("b05c", B.b05c.pop), src: `${E}boop`, v: 0.45, beat: "b05c", cue: "she pops up behind the deputy" },
  { at: g("b05c", B.b05c.turn), src: `${K}whoosh`, v: 0.35, beat: "b05c", cue: "he spins round: nothing" },
  { at: g("b05c", B.b05c.nogo), src: `${K}stamp_thud`, v: 0.8, beat: "b05c", cue: "SHERIFF: NO-GO (stamp thud)" },
  ...B.b06a.avatars.map((a) => ({ at: g("b06a", a), src: `${E}boop`, v: 0.3, beat: "b06a" as BeatId, cue: "an avatar pops into Going" })),
  { at: g("b06a", B.b06a.sheep), src: `${E}bleat`, v: 0.55, beat: "b06a", cue: "her own face pops into Going (bleat)" },
  { at: g("b06b", B.b06b.reported), src: `${K}stamp_thud`, v: 0.75, beat: "b06b", cue: "REPORTED (stamp thud)" },
  { at: g("b06c", B.b06c.drone) - 6, src: `${E}drone_buzz`, v: 0.5, beat: "b06c", cue: "drone buzz", max: LEN.b06c - B.b06c.drone + 6 },
  { at: g("b06c", B.b06c.chase), src: `${K}whoosh`, v: 0.45, beat: "b06c", cue: "she bolts back across the field" },
  { at: g("b07a", B.b07a.post), src: `${E}boop`, v: 0.4, beat: "b07a", cue: "the post pops up" },
  { at: g("b07b", 0), src: `${E}western_sting`, v: 0.6, beat: "b07b", cue: "western whistle sting" },
  { at: g("b07b", B.b07b.mount), src: `${K}whoosh`, v: 0.35, beat: "b07b", cue: "she swings into the saddle" },
  { at: g("b07b", B.b07b.cat), src: `${E}tag_jingle`, v: 0.5, beat: "b07b", cue: "the nameplate CAT swings into view" },
  { at: g("b08a", 0), src: `${E}hoofbeats`, v: 0.45, beat: "b08a", cue: "galloping hooves", max: LEN.b08a },
  ...B.b08a.miss.map((m) => ({ at: g("b08a", m), src: `${E}lasso_swish`, v: 0.55, beat: "b08a" as BeatId, cue: "MISS! (swish)" })),
  { at: g("b08b", 0), src: `${K}whoosh`, v: 0.5, beat: "b08b", cue: "the sun whips across the sky: HOURS LATER" },
  { at: g("b08b", B.b08b.swing), src: `${E}lasso_swish`, v: 0.5, beat: "b08b", cue: "the loop spins" },
  { at: g("b08b", B.b08b.land), src: `${E}lasso_snap`, v: 0.8, beat: "b08b", cue: "the rope lands (snap), then SILENCE for the hold" },
  { at: g("b10", 2), src: `${E}sparkle`, v: 0.4, beat: "b10", cue: "fairy-light sparkle" },
  { at: g("b10", B.b10.leaf), src: `${E}munch`, v: 0.4, beat: "b10", cue: "one leaf, hand-fed" },
  { at: g("b10", B.b10.tag), src: `${E}tag_jingle`, v: 0.45, beat: "b10", cue: "the name tag (icon) swings into view" },
  { at: g("b11", B.b11.cloud), src: `${K}whoosh`, v: 0.3, beat: "b11", cue: "his GUESS cloud floats back" },
  { at: g("b11", B.b11.photo), src: `${E}paper_slide`, v: 0.55, beat: "b11", cue: "Proof slides the photo across the desk" },
  { at: g("b11", B.b11.pill), src: `${E}boop`, v: 0.3, beat: "b11", cue: "fact pill 45 DAYS · 1 TEENAGER" },
  { at: g("b11", B.b11.flick), src: `${E}lasso_swish`, v: 0.5, beat: "b11", cue: "tail flick: the loop drops" },
  { at: g("b11", B.b11.snap), src: `${E}lasso_snap`, v: 0.85, beat: "b11", cue: "lasso snap: arms pinned" },
  { at: g("b11", B.b11.snap) + 2, src: `${K}wrong_buzz`, v: 0.4, beat: "b11", cue: "wrong-answer buzz (small)" },
  { at: g("b11", B.b11.chalk), src: `${K}v2_chalk`, v: 0.6, beat: "b11", cue: "chalk: PROOF 3" },
  { at: g("b11", B.b11.chalk) + 8, src: `${K}stamp_thud`, v: 0.5, beat: "b11", cue: "CASE #003 stamp on the folder (stamp thud)" },
  { at: g("b11", B.b11.chalk) + 14, src: `${K}cat_chirp`, v: 0.7, beat: "b11", cue: "cat chirp (signature), then cut" },
];
// No SFX may sound over the punchline hold: clip anything that would run into it.
export const SFX: Sfx[] = SFX0.map((s) => (s.at < holdFrom ? { ...s, max: Math.min(s.max ?? 9999, holdFrom - s.at) } : s)).sort((a, b) => a.at - b.at);

// ---------------------------------------------------------------- cue sheet
const sceneOf = (b: BeatId) => ORDER.find((o) => o.id === b)!.scene;
export const CUES = [
  ...SFX.map((s) => ({ frame: s.at, beat: s.beat, scene: sceneOf(s.beat), cue: s.cue, file: `${s.src}.wav`, level: s.v, ...(s.max !== undefined && s.max < 9999 ? { maxFrames: s.max } : {}) })),
  ...VOICE.map((v) => ({ frame: v.start, beat: v.beat, scene: sceneOf(v.beat), cue: `voice:${v.id}`, file: `${VOICE_DIR}/${v.file}`, note: `${v.speaker}: ${v.text} (speech ${v.speechFrom}-${v.speechTo})` })),
  { frame: holdFrom, beat: "b09" as BeatId, scene: 9, cue: "PUNCHLINE HOLD: silence", note: `${PUNCHLINE_HOLD} frames, no caption, no SFX` },
].sort((a, b) => a.frame - b.frame);
