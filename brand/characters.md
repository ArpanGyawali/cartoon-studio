# Character bible

Names: the clerk is **Mr. Sure**, the cat is **Proof**. (CLAUDE.md and older notes say "the clerk" and "the cat": same characters.)

## Mr. Sure (the clerk)
- Job: night clerk at a tiny office that receives odd case files.
- Core flaw: total confidence, half the facts. Has "read about this somewhere".
- Wants: to be right once. Never is.
- Catchphrase (chosen 2026-11-15, keep it forever): **"Easy."**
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
- Colours (from the Gemini concepts, refined): skin warm tan #E8A87C (NOT lamp yellow: yellow skin melts into the lamp pool and reads like an existing famous cartoon family), cream short-sleeve shirt, stamp-red tie, trousers warm brown #7A5236 (NOT night teal, which vanishes on the wall), dark shoes. Hair: only the question-mark curl plus two dark side tufts.
- Concept lessons: the question-mark curl, block brows, pear body and wide tie are the keepers. Fixes: glasses must be thicker-framed and sit LOWER on the nose; brows must rise above the head outline when raised; the tie must flip OUT past the body outline in at least the catchphrase and caught-out poses (in a true black silhouette an inside tie disappears); the pen should be larger and stick out past the head outline in every pose; tie-adjust and resting must differ more in silhouette (elbows out wide on tie-adjust).
- Key poses that must differ in silhouette: resting, catchphrase, caught out (see rig-builder silhouette test).
- Eyes at least 8% of head height, pupils that clearly travel toward what he looks at. Shape language round and soft.

### Voice
- Voice (chosen by ear 2026-11-15; brightened +5 semitones in post on 2026-11-15, formants +2.5 st, so he never sounds like the narrator (who is shifted -1.5 st); see episodes/001-emu-war/voice-v2/VOICE.md, Round 3): Chatterbox standard model, voice transfer from the synthetic Kokoro voice **am_puck** (ref /data/gpfs/projects/punim0406/cartoon_voice/refs/ref_sure_am_puck.wav). Smug lines 0.85/0.30/0.80, caught-out 0.40/0.50/0.70, setup 0.50/0.50/0.80 (exaggeration/cfg_weight/temperature). See voice/SETUP.md. Smug and warm, slows down when he is sure (~140 wpm on the wrong guess, 160-170 wpm on setup lines), deflates on the caught-out beat.
- Reaction bank, made once and reused: "huh", gulp, throat clear, tie-adjust. Logged in brand/sound-credits.md.

## Proof (the cat)
- Speaks rarely: exactly two lines per reel, the handover after Mr. Sure's guess ("He's sure. Let's check the file." or a variant) and the closing fact-check verdict ("Fact check: ..."). Otherwise silent. Always knows the answer. Unimpressed.
- Owns the final two seconds of every reel, with one reaction from the bank below.
- Look: pointed ears, long curling tail, one white paw. Ears and tail must read in silhouette (tail curl visible beside the body, ears clear of the head outline). Shape language: triangles.
- One notched ear (left), so she stays recognisable back-turned or asleep.
- Colours (from the Gemini concepts): charcoal #23262B fur with deep-teal inner ears and chest patch, lamp-yellow half-lidded eyes, one white front paw, a thin stamp-red collar (echoes Mr. Sure's tie). Charcoal on night is only 1.25:1, so she always sits in the lamp pool or gets the paper rim.
- Concept lessons: the slim, long-necked, triangular build and the spiral tail are the keepers. Fix: in silhouette her front-sitting and back-turned poses were identical. Back-turned must show the head in profile over the shoulder (nose and chin break the outline), ears swivelled back, and the tail trailing out to one side instead of curled up.
- Voice (decided 2026-11-15): a cool, dry, unimpressed woman's voice (Chatterbox standard model from the synthetic Kokoro voice **af_heart**, ref cartoon_voice/refs/ref_proof_af_heart.wav, 0.35/0.50/0.70; about 195 Hz; config in brand/sound-credits.md). Clearly distinct from the narrator (male British) and Mr. Sure (brighter male US). The chirp SFX stays for non-speaking reactions.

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

## The narrator
- Voice only, never on screen. Dry, clear, quietly amused British storyteller: Chatterbox standard model from the synthetic Kokoro voice bm_fable (auditioned 2026-11-15, clean in every take, says "Mr. Sure" correctly). Starting settings 0.35 / 0.50 / 0.70 (dry), 0.50 / 0.50 / 0.80 (setup).
- Tells only confirmed or properly hedged facts ("the story goes", "reports say"). Never jokes at the expense of the truth; the comedy comes from the facts and the pictures.

## Guests
- Real public figures: flat caricatures with 2-3 signature features (hair, glasses, jacket). Keep a library in remotion/src/rigs/guests/.
- Objects and animals from the story can talk. Real people get captions, never voices, in Shorts; long-form films may voice them with synthetic voices (see the Voice and Real people rules in CLAUDE.md).
