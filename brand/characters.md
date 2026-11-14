# Character bible

Names: the clerk is **Mr. Sure**, the cat is **Proof**. (CLAUDE.md and older notes say "the clerk" and "the cat": same characters.)

## Mr. Sure (the clerk)
- Job: night clerk at a tiny office that receives odd case files.
- Core flaw: total confidence, half the facts. Has "read about this somewhere".
- Wants: to be right once. Never is.
- Catchphrase (pick one, keep it forever): "Easy." / "Obviously." / "I know this one."
- Physical tic: adjusts his tie before every wrong guess.
- Never: mean, crude, or cruel about real people. The joke is on him.
- Small, side or three-quarter view, readable at phone size.

### Silhouette spec (he must read as a solid black shape, in greyscale, and at 98 px)
- Hair: one bold question-mark-shaped curl, clearly visible above the head.
- Head: bigger relative to the body, about 1 : 2 head-to-body (carries eye and brow acting at 98 px).
- Glasses: tiny, perched low on the face, thick frame so they still read when small.
- Tie: short but wide and triangular, so it sticks out from the body outline.
- Eyebrows: thick blocks that sit above the head outline when raised.
- Pen behind the ear: angled out so it breaks the outline.
- Key poses that must differ in silhouette: resting, catchphrase, caught out (see rig-builder silhouette test).
- Eyes at least 8% of head height, pupils that clearly travel toward what he looks at. Shape language round and soft.

### Voice
- Chatterbox (standard model) voice transfer from a synthetic Kokoro reference; final voice chosen by ear from voice/audition/ (see voice/SETUP.md). Smug and warm, slows down when he is sure (~140 wpm on the wrong guess, 160-170 wpm on setup lines), deflates on the caught-out beat.
- Reaction bank, made once and reused: "huh", gulp, throat clear, tie-adjust. Logged in brand/sound-credits.md.

## Proof (the cat)
- Silent. Always knows the answer. Unimpressed.
- Owns the final two seconds of every reel, with one reaction from the bank below.
- Look: pointed ears, long curling tail, one white paw. Ears and tail must read in silhouette (tail curl visible beside the body, ears clear of the head outline). Shape language: triangles.
- One notched ear (left), so she stays recognisable back-turned or asleep.
- Voice: none. A chirp SFX only.

### Proof's reaction bank (replaces the fixed ending)
1. Slow unimpressed blink
2. Yawns mid-reveal
3. Turns her back on him
4. Pushes the correct book or photo into frame
5. Sits on the case file
6. One paw-tap on the right answer
7. Stares straight at the camera
8. Sleeps through the whole thing
9. A single tail flick
10. Walks out of the room

Rules:
- A reaction must not repeat within the last 3 reels. beat-sheet reads the last three `brief.md` files to check.
- Knocking something off the desk (the old signature move) stays, but at most once every 5 reels. It is not one of the ten; log it as "knock-off" in the "Proof reaction" field.
- Pick for the joke, not just for variety: the reaction is the last beat of the punchline.

## The office
- One desk lamp, an in-tray of case files, a wall of small screens, a rubber stamp, a mug.
- Same room every time. Small changes per episode (a prop from the last case stays on the shelf) reward returning viewers.
- Running-gag ledger (logged in each brief.md): a wall tally "SURE 0 - PROOF N" that ticks up every case, the shelf of props from past cases, and Mr. Sure's small grudges. Gags can be copied; a character people know cannot.
- Characters always stand in front of the lamp pool or a lighter shape, never bare night wall (see style.md contrast).

## Guests
- Real public figures: flat caricatures with 2-3 signature features (hair, glasses, jacket). Keep a library in remotion/src/rigs/guests/.
- Objects and animals from the story can talk. Real people get captions, never voices (see the Voice rule in CLAUDE.md).
