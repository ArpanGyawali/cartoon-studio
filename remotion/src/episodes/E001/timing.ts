// Case #001 final timing, in frames at 30 fps, retimed to the real voice files.
// Source of truth for the composition AND for episodes/001-emu-war/beats.final.json
// (written by scripts/write-beats-final.mjs). beats.json is the approved draft; do not edit it.
//
// Voice files (s): L01 3.22, L02 2.30, L03 1.68, L04 2.95, L05 2.47, L06 2.64, L07 2.02, L08 0.83.
// Each file carries ~0.07 s of margin + room tone at each end, so back-to-back setup lines may
// overlap by up to ~0.12 s without the speech touching.

export const FPS = 30;
export const TOTAL = 788; // 26.27 s

/** Voice line start frames. */
export const LINES = {
  L01: 0, // question, 0.00-3.22
  L02: 93, // setup1, 3.10-5.40
  L03: 159, // setup2, 5.30-6.98
  L04: 244, // wrongGuess, 8.13-11.08 ("Easy." lands 8.23)
  L05: 362, // reveal1, 12.07-14.53 (after the stamp thud and the buzz)
  L06: 440, // doubleDown, 14.67-17.31
  L07: 530, // reveal2, 17.67-19.69
  L08: 700, // caughtOut "Huh.", 23.33-24.16
} as const;

/** The reel OPENS inside the story on the standoff (hook = strangest image, question card over it).
 * StoryScreen pushes (office -> story) and pulls (story -> office), 12-14 frames each. */
export const START_IN_STORY = true;
/** The push into the punchline (no pause before it). */
export const PUNCH_PUSH = 604;
/** The loop push toward the standoff tile at the end. */
export const LOOP_PUSH = 774;
export const PUSHES = [
  { at: 156, frames: 12 },
  { at: 350, frames: 12 },
  { at: PUNCH_PUSH, frames: 12 },
  { at: LOOP_PUSH, frames: 14 }, // loop: push toward the standoff tile; f787 ~= f0
];
export const PULLS = [
  { at: 90, frames: 12 },
  { at: 228, frames: 12 },
  { at: 428, frames: 12 },
  { at: 694, frames: 12 },
];

export const F = {
  questionCardEnd: 92,
  crateIn: 100,
  crateOpen: 110,
  emusFill: 166, // setup2: the field fills, emu by emu
  ring: 202, // 45 frames, ends 247
  tie1: 236,
  catchphrase1: 254,
  bubbleIn: 258,
  bubblePop: 330,
  withdrawn1: 336, // thud
  buzz: 347, // 0.37 s after the thud, 0.59 s after the guess ends (speech ends ~f329)
  truckLeaves1: 366,
  emusScatter: 368,
  tie2: 436,
  calendar13Nov: 444, // "NOV 13" on "Round two!" (return to the field, S6)
  fistPump: 452,
  truckBack: 446,
  emusDuck2: 480,
  calendarDec: 591, // "DEC 10" flips in on the second WITHDRAWN (S6)
  countBoard: 526,
  reported: 540, // thud
  shrink: 528,
  withdrawn2: 595, // thud, lands beside the first
  truckOut: 610, // drives out of frame 610-632
  punchInStart: 614,
  punchInEnd: 644,
  emusPop: 646, // every emu pops back in its old spot (staggered 0-8 frames)
  holdStart: 658,
  holdEnd: 694, // 36-frame protected hold: no caption, no cut, no sound
  caughtOut: 696,
  proofIn: 726, // 18 frames after the caught-out pose settles (~f708)
  proofStop: 742, // stops, turns to Mr. Sure
  proofBlink: 743, // slow unimpressed blink at him
  proofSit: 756, // sits squarely on the case file
  folderIn: 730,
  chirpSync: 768, // tiny satisfied tail flick + chirp; chirp file starts 3 frames earlier (sync ~0.1 s in)
} as const;

/** Caption pills: [from, to) frames and the exact beats.json text (max 7 words). */
export const CAPTIONS: { beat: string; from: number; to: number; text: string }[] = [
  { beat: "setup1", from: 96, to: 158, text: "2 guns. 10,000 rounds." },
  { beat: "setup2", from: 162, to: 201, text: "About 20,000 emus." },
  { beat: "wrongGuess", from: 250, to: 332, text: "The army wins. Easy." },
  { beat: "reveal1", from: 338, to: 430, text: "Six days in: guns withdrawn." },
  { beat: "doubleDown", from: 442, to: 518, text: "They went back. Round two!" },
  { beat: "reveal2", from: 524, to: 592, text: "Army's own count: 10 bullets per emu" },
  { beat: "reveal2", from: 594, to: 634, text: "December: withdrawn again." },
];

/** Beat windows for the final timing table (frames). */
export const BEATS: { id: string; from: number; to: number; note: string }[] = [
  { id: "question", from: 0, to: 93, note: "frame 0: the standoff full frame (emu nose to nose with the gun, chewing, staring at camera) with the question card over it; pull out to the office at f90" },
  { id: "setup1", from: 93, to: 159, note: "pull to office; crate pops open beside two guns; W. AUSTRALIA 1932 tab" },
  { id: "setup2", from: 159, to: 202, note: "push in; the field fills with emus" },
  { id: "guessRing", from: 202, to: 247, note: "1.5 s ring; pull back to the office under it" },
  { id: "wrongGuess", from: 236, to: 332, note: "tie-adjust f236, L04 f244, heroic bubble f258-f330 (imagined)" },
  { id: "reveal1", from: 332, to: 436, note: "WITHDRAWN f336, buzz f347, push in: truck leaves, emus scatter" },
  { id: "doubleDown", from: 436, to: 522, note: "tie-adjust, calendar NOV 13 on Round two!, truck reverses back on the screen" },
  { id: "reveal2", from: 522, to: 604, note: "counts on fingers, curl wilts; ARMY'S OWN COUNT + REPORTED; calendar DEC 10 + WITHDRAWN #2 beside #1 (tie flips, sweat drop)" },
  { id: "punchlineSetup", from: 604, to: 658, note: "push in (no pause): truck drives out, dust, punch-in, emus pop back" },
  { id: "punchline", from: 658, to: 694, note: "36-frame hold, the chewer slow-blinks; no caption, no cut, no sound" },
  { id: "caughtOut", from: 694, to: 726, note: "pull out; caught out f696 (curl droops to a limp hook); Huh. f700; 18-frame hold to f726" },
  { id: "proofReaction", from: 726, to: 788, note: "#5: walks in, slow blink at him, sits on the case file, tail flick + chirp; CASE #001 + Why no brown?; f774 push toward the standoff tile (loops to f0)" },
];
