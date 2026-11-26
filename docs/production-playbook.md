# Production playbook: how a reel reaches "top notch" (learned on Case #001, 2026-11-15)

Case #001 (the Great Emu War) took three versions. This file records what made the final one work, so every later reel starts from it. The skills in `.claude/skills/` point here.

## 1. What went wrong first, and the fix
| Version | What happened | Lesson |
| --- | --- | --- |
| v1 (26 s) | Mr. Sure took about two-thirds of the screen; the story was squeezed into captions and office props; the creator "didn't understand what happened" | **Story first.** The viewer must be able to retell the story. Length follows the story. |
| v1 fix | Opened on Mr. Sure in the office, not on the strangest image | Frame 0 = the question card over the strangest image **from the story world** |
| v2 (77 s) | Story-first with narrator; liked, but narrator and Mr. Sure sounded the same (measured 115 vs 112 Hz) | **Three measurably distinct voices** |
| v2 final (81 s) | Proof speaks the handover and the verdict; pitch-separated voices; MR. SURE name badge | Approved |

## 1b. Case #001 results and the v3 format (2026-11-17)
YouTube, first 36 h: about 40 views; 66.7% stayed vs 33.3% swiped; retention fell fast until about 10 s, then stayed flat to the end. Creator and friends: visuals and SFX good; voice too slow and flat; Mr. Sure's interruptions felt like skip points; captions too sparse for muted viewers; hook not strong enough.
What we measured: narrator about 159 wpm (lines as slow as 85-114 wpm), one sentence per TTS call (flat starts and ends), deliberate pauses, 8 s of question + guess + handover before the story, emus first seen at about 22 s, 82 s total.
**The v3 rules, which override section 2 below where they conflict:**
1. Hook = the most absurd true outcome ("Australia sent machine guns after emus. The army retreated. Twice."), so the viewer asks how. Not a question a meme already answers.
2. Mr. Sure's guess: a 2 s or shorter visual gag. No spoken handover from Proof. The story is running by 4 s.
3. Narrator: storytelling energy, about 180-190 wpm. Generate a paragraph (one scene) per call, then a pitch-preserving tempo of about 1.1x if needed. No pauses except the punchline hold.
4. Mr. Sure: at most one interruption, and only a setup the next shot disproves, popped into the story world.
5. Full spoken captions (2-4 words at a time, word-synced, key words highlighted).
6. 50-60 s for a history or odd story; remove any line that repeats an earlier one.
7. Proof delivers the punchline (she produces or acts out the evidence) and speaks only the verdict.
8. Keep the look; tighten timing and transitions.

**Narrator voice v3 (locked 2026-11-17 by ear test, `episodes/002-brown-mms/voice/v3test/`):**
- Ref: new Kokoro bm_fable ref rendered at speed 1.15 from lively storytelling text (`refs/ref_narrator_bm_fable.wav`, sha256 1c640ddb8f27...). The old dry ref is in `refs/archive/`.
- Chatterbox std, one call per scene paragraph (`tts.py --whole` or job key `"split": false`), exaggeration 0.65 / cfg 0.50 / temperature 0.80.
- Post: SoX tempo per line (target about 190 wpm, clamped 0.85-1.10; Case #002 found a fixed 1.1 gave 214-262 wpm on long lines) plus `pitch -150` (WSOLA), then the usual loudness master. Do NOT use the librosa/torchaudio phase vocoder for stretch or pitch: it made the voice sound noisy and watery (creator, A/B test).
- Avoid possessives that mush together ("a rock band's" was heard as "Rotband's"); rephrase.

## 1c. Case #002 learnings (the v3 format in practice, 2026-11-17)
Final: `renders/case002/case002-v2.2-final.mp4`, 56.2 s, -14 LUFS. Script `episodes/002-brown-mms/script-v2.2.md` (template for the next reel). Three script rounds after the first draft: plan for them.

**Script**
- When the story jumps to a place or time, say who they are and why we're there ("a college gym in Pueblo, Colorado, got the contract"). "Pueblo, Colorado, 1980." alone lost the creator.
- Cut fact-check detours. If a famous detail is only alleged (the stage "sinking through the floor"), leave it out; a myth + debunk mid-story ("one dent") confused the story.
- The best interruption is a confident prediction the very next shot contradicts ("Relax. They'll just eat them." → lasagna sliding down the wall).
- The creator's tightening edits worked: concrete funny specifics ("Even the forks needed four prongs", "Good luck sorting those") and softer, more accurate hedges ("someone might have skipped the rules").
- Proof keeps her one spoken verdict and gets a physical gag (points at the page, flicks the candy into his mug).
- Save every revision as a new file (script-v2.md, -v2.1, -v2.2) and every render with its version (case002-v2.2-draft.mp4). Editing the approved file in place confused the creator.

**Voice** (`episodes/002-brown-mms/voice/voice_v2.py` + `run_v2.sh`: one GPU job of about 5-8 min renders, posts, ASR-picks, writes word timings and runs Rhubarb)
- Lively narrator lines with long flowing sentences come out fast; tempo per line to about 190 wpm. If a line needs tempo below 0.85, re-render it at exaggeration 0.5 with sentence calls joined by 0.12 s.
- Re-running a line: delete its raw takes (`cartoon_voice/ep002/v2_raw/<id>_*.wav`); tts.py skips files that exist.
- Crowd reactions: Chatterbox Turbo `[laugh]`/`[chuckle]` tags from the synthetic refs, wordless (real people never get words), SoX pitch variety per "person", about 7.5 dB under the narrator.
- Spartan modules: SoX needs `GCCcore/11.3.0`, FFmpeg 7.1.1 needs `GCCcore/13.3.0`; that FFmpeg has no rubberband. Batch scripts that load modules must not use `set -u` (Lmod).

**Animation** (`remotion/src/episodes/E002/reel/` + `remotion/scripts/render-case002v2.sh`: tsc, stills, video, master, hold check)
- Everything is timed from the manifest's word times. Word matching ignores case, so anchor on a unique neighbouring word ("The" also matched "the candy"). Caption pages never cross a cut.
- SVG groups must sit inside a `<Layer>` or they don't draw (the b15 page was missing in one render).
- Motion-smear on scrolling headings showed as ghost copies; keep `smear={0}` on text.
- Cover: `remotion/src/episodes/E002/Cover.tsx` (reuses the hook scene), `render-cover-case002.sh`. Keep the title and face inside the 3:4 crop.

**Process**
- One Opus subagent with a precise brief rebuilt the Remotion reel; the main session kept voices, review and the creator's decisions, and checked the stills itself before reporting.

**Publishing** (`episodes/002-brown-mms/PUBLISH.md` is the template)
- Goal for now: monetization (views and subscribers from anywhere), not earnings per view. Post at the evening of the story's home audience: Case #002 (a US story) at 04:45 NPT = 18:00 ET, an hour before the US peak. South Asian slots (13:00-16:15 and 20:00-21:00 NPT) are also being tested. Log the slot and the top 3 countries per reel.

## 1d. Look v2.1 and the music bed (Sketch #008, 2026-11-27)
Source: mromidev/claude-animated-shorts (MIT; YouTube OtbLL6OBNE4). We took its MEASURED camera/light/depth rules, not its three.js pipeline (3D stays on hold: ~2-3x the credits per reel, new 3D set per story, ~20 GB free on punim0401). Library: `remotion/src/lib/look.tsx` (portrait default; films pass `frame={LANDSCAPE}`). Reference implementation: `remotion/src/episodes/E008/reel/Sketch008.tsx` (`look` prop) + `E008/scene.tsx` (Depth-wrapped set layers, TulsiPot, FairyFore). Camera rules: brand/motion.md.
Measured on #008 (v1 -> v2.1): dead-still frames 18 % -> 0 %, shadows lifted off black (darks p2 .065 -> .121), saturation .361 -> .378; the creator liked the depth and shadows.
**Mistakes not to repeat**
- A 2-3 px blur on mid props read as "low resolution". Blur only far background and near foreground; never a joke prop or sign.
- Character sharpness: a second copy of a character under a filter, clip-path or group opacity (a silhouette shadow) made Chrome render the WHOLE frame ~30 % softer; the creator saw "blur on the main character". Shadows are gradient blobs; light overlays skip ink and black hair. After any look change run `python3 remotion/scripts/sharpness.py BEFORE.png AFTER.png x y w h` on a face crop: AFTER must be within ~10 % of BEFORE.
- Key light above ~0.2 washes out ink and faces. Cast shadows only on a surface.
- Whip pan: render both scenes in one continuous pan (`whipAt`), or black shows for ~3 frames.
- A/B any look change: `scripts/ab-sketch008.sh` pattern (stills + half-res side-by-side + `short_qa.py` for both versions; Remotion's ffmpeg lacks scale/hstack, so `scripts/ffpipe.py` + `ab_compose.py`).
**Music bed (creator, 2026-11-27): every joke sketch gets one.** CC0 only (FreePD tracks in `/data/gpfs/projects/punim0406/std/cart/f01_music/wav/`, licences in brand/sound-credits.md "F01 music"). Make 2-3 quick preview mixes for the creator to pick (pattern: #008 `Sound` component). Level: about 12 dB under the dialogue, a further ~5 dB dip under every line (`talkAmt`). It cuts DEAD for silence gags (dead air, hang-ups) and before punchlines, and comes back for the loop line. #008 uses "Managing Mischief" (Bryan Teoh); vary tracks between consecutive sketches.
**Names in TTS:** ASR can't tell "Pinky" from "Vicky". Spell names with hard consonants ("Pink-ee") and let the creator's ear decide.

## 2. The format that worked for v2 (superseded in part by 1b and 1c)
1. **Hook (0-2.5 s):** question card (≤ 7 words) over the strangest story-world image, plus a place/date stamp, **and the narrator speaks the question** ("Machine guns... versus emus. Who won?"). Silent hooks lose sound-on viewers. Start on a sound cue at frame 0 (the gun-cock click) and motion in the very first frame. No filler openers ("Wait...", "You won't believe..."): the first second delivers the strange thing itself. Add one tiny gag under it (the emu plugs the gun barrel with its stalk).
2. **Guess (about 2-4 s):** Mr. Sure's confident wrong answer in a **GUESS thought cloud**, then **Proof's handover** in her own voice ("He's sure. Let's check the file."), side-eyeing him.
3. **Story (most of the reel):** the narrator tells the true chain (context → problem → attempt → complications → outcome), each step a full-frame story-world scene with its own gag. Mr. Sure interrupts at most twice (office cut, about 2 s each).
4. **Reveal:** a primary-source moment if there is one (the Hansard "No.").
5. **Punchline:** visual, silent, 36-frame protected hold (every emu pops back up).
6. **Ending:** the guess cloud returns and **pops**; Mr. Sure: "Huh."; **Proof's verdict** ("Fact check: ..." from confirmed facts); she chalks the tally (SURE 0 - PROOF N); she sits on the case file showing CASE #NNN and the next-case tease; the last frame loops into the first.
7. **Screen share:** office about 16-20%, story world about 80%.

## 3. Research depth (fact-check)
- Build a **10-14 beat story spine** with sources, not just the reveal. The funniest material lived in the middle beats (the gun jam, the truck chase, the "No.").
- **Primary sources first.** Historic Hansard (historichansard.net) is fully readable and settled the crew size, the reasons and the "No.". Trove (nla.gov.au) refuses connections from Spartan, so note it and ask the creator to spot-check by hand.
- WebFetch truncates long pages. To verify a quote, `curl` the page and grep the text.
- Dates: sources that "disagree" are often describing different events (12 Nov = redeployment approved; 13 Nov = soldiers back in the field). Check which event each source means before calling it a conflict.
- Keep three lists: **myths to avoid** ("the emus won"), **unverified quotes** (Meredith's "tanks" line, the medal quip), **cruelty beats to keep off screen** (shooting, wounded birds, bounty piles, the kill counts).
- Real people: generic figures only (the Minister and the official were not caricatures of Pearce or any MP).

## 4. Script
- Write a **scene table**: # | time | what you SEE + the gag | who speaks + exact line | caption | facts.
- **Word budget:** the narrator ran at about 166 wpm → seconds ≈ words ÷ 2.75, then add about 10% for gaps and holds. The first estimate (135 words) was really 154 words, so count, don't guess.
- Cut lines that neither move the story nor land a laugh ("They did." was cut).
- Hedge reported beats in speech ("Reportedly, ...") and with a REPORTED stamp.
- The creator approves the script. Ask the creator whether they want to see the storyboard or go straight to the full render.

## 5. Visual grammar
- **GUESS cloud** (wobbly, lamp-yellow, GUESS tag) = Mr. Sure's claims. **Solid paper pill** = facts. **Stamps** = status (REPORTED, WITHDRAWN, APPROVED, CASE #).
- **MR. SURE badge** on his chest ("never wrong*", footnote "*so far") so new viewers know who he is.
- Characters always in front of the lamp pool or with a paper rim (ink on night is 1.41:1).
- No stacked panels: they are too small on a phone. Use sequential full-frame beats (scenes 7 and 13).

## 6. Storyboard
- One polished key frame per scene, plus a contact sheet with the narrator line under each thumbnail. Ask the agent for its honest 3 weakest scenes.
- The common weak spots: an empty sky above small subjects (punch in), a gag that only exists in motion (describe the motion), clutter (cut props).

## 7. Animation and comedy pass (the creator's bar: "interesting and funny, people hook and love it")
- Something delightful every 1.5-3 s; never more than about 0.8 visual changes per second on average.
- Checklist per scene: a clear subject; one readable gag; anticipation on every pose change; squash on impacts; secondary motion (curl, tail, hats, wheat); a deadpan guest stealing the scene (the emu's slow blink).
- Running devices: **Mr. Sure's curl as a mood meter** (springs up on "Easy.", boings on stamps, wilts on the count, droops on "Huh."); tie flips; glasses slide; sweat drop; the badge swinging.
- The still-shot rule fails on talky scenes; fix it with slow camera punch-ins, not new cuts.
- No animal is ever shown hurt: shots miss, scatter or jam.

## 8. Voices (all local, Chatterbox from synthetic Kokoro refs)
| Role | Kokoro ref | Settings (exag/cfg/temp) | Post | Median pitch |
| --- | --- | --- | --- | --- |
| Narrator | bm_fable | 0.35/0.50/0.70 dry, 0.50/0.50/0.80 setup | -1.5 st (formants -0.75) | about 95-120 Hz |
| Mr. Sure | am_puck | 0.85/0.30/0.80 smug, 0.40/0.50/0.70 caught out | +5 st (formants +2.5) | about 145 Hz |
| Proof | af_heart | 0.35/0.50/0.70 | none | about 190 Hz |
- **Chatterbox pulls different refs toward the same low delivery.** Always measure median pitch after recording; the voices need clear gaps (around 3 semitones or more).
- v2 used one sentence per call (flat, slow; see 1b). From v3: one scene paragraph per call; 3-6 seeds; faster-whisper WER 0; keep the top 2 per line.
- Fragile lines: short catchphrases at exaggeration 0.85 ("Easy.", 3 clean of 8), "No." (3 of 8), "Sent back." (1 of 10), "Twice." (often "Voice"/"Guice"). Render more seeds for these.
- "Huh." is a blip on the standard model; Turbo with "Huh... [sigh]" works.
- (v2 only, dropped in v3 except before the punchline hold) Deadpan pauses came from separate calls or edit gaps (0.4-0.5 s before "...and three soldiers.", "Then the gun jammed.", "No.").
- Rhubarb lip-sync for every on-screen speaker (Mr. Sure and Proof), never for the narrator.

## 9. Sound
- SFX: synthesised in-house (`remotion/scripts/make_sfx_v2.py`: kazoo, fanfare, rat-a-CLUNK, balloon pop, squeak, cup rattle, chalk...) plus the CC0 kit. Log every file.
- No music bed so far; dry delivery plus foley carried it.
- Silence under the punchline hold (checked below -50 dB).
- Mastering: true-peak limiter (`remotion/scripts/limit_audio.py`), then **linear** two-pass loudnorm to -14 LUFS / ≤ -1 dBTP. Fail the QA if loudnorm falls back to dynamic.

## 10. QA (render-qa)
- Mechanical script (template: `remotion/scripts/qa_case001v2.py`): full captions present for every voice line, 2-4 words per page; hook on frame 0; story running by 4 s; runtime 50-60 s; punchline hold 30-45 frames, no caption, silent; caught-out hold 15-20 frames; safe area; still-shot ≤ 75 frames; loudness/peak/linear; every voice line present (no placeholders); office share.
- Human review: every on-screen string with timestamps, checked against sources.md; stills of each scene start; a final look for clarity and funniness.

## 10b. Cover and publishing
- Every reel gets a designed cover (ReelCover): the hero image from the hook framed bigger, a 2-line title plus a "Who won?"-style subtitle, a place/date archive stamp, a CASE #NNN stamp, and Mr. Sure peeking in with his badge and a GUESS cloud. It must read at 270 px wide and survive Instagram's 3:4 grid crop.
- The hook frame carries the same place/date stamp, so apps that only let you pick a frame still get a good cover.
- PUBLISH.md (template: episodes/001-emu-war/PUBLISH.md) covers all four platforms: posting time, titles, captions, settings, AI labels, alt text, pinned comment, first hour, logging.

## 11. Infrastructure that bites
- Everything runs as Slurm jobs. This shell already sits inside an interactive allocation, so `srun` queues behind it: use `sbatch` after clearing the `SLURM_*` variables (`remotion/scripts/slurm.sh` does this).
- Set `OMP_NUM_THREADS=$SLURM_CPUS_PER_TASK` or Remotion sees 1 CPU.
- punim0401 is about 96% full; punim0406 is near its 1M file limit. Write few files, keep the voice env packed as a tar, and delete rejected takes once approved.
- Remotion's glibc 2.35 warning is harmless on Spartan; its bundled ffmpeg has no EQ, so voice separation is done with pitch.
- `claude update` failed on Spartan (checksum mismatch). Use the official installer for Fable 5.2 before Case #002.

## 12. Reusable library (remotion/src)
Rigs: MrSure (badge, curl mood meter, count/sip poses), Proof (talking mouth, poses incl. chalk), Emu, EmuFlop, Farmer, GenericSoldier, Official, Rabbit. Sets: NightOffice, WheatField1932, Interior1932. Props: ArmyTruck1932, FarmProps, StageProps, Case001Props, CaseFolder, GeneralHat. Text: QuestionCard, CaptionPill, GuessCloud, Stamp (approved, withdrawn, reported, alleged, case), ThoughtBubble. Camera: Camera (punch-in, whip, parallax, shake), StoryScreen.

Funny moves (`remotion/src/rigs/moves/`, added 2026-11-24 for F01; each `move({ at, intensity })`, frame-driven, layered on a Performer via `moves={[...]}`):
- `freeze` (realisation: eyes pop, pupils shrink, 2-frame jolt, held) · `doubleTake` (glance, beat, snap: squash, jump, hat lift) · `slowTurn` (eyes slide to camera, deadpan, held)
- `collapse` (stiffen, sag, arms dangle, one bounce) · `hop` (squash, stretch, parabola, land squash) · `sweatDrop` (forms, slides, falls; gulp) · `jawDrop` (chin hangs below the head, bounce, held)
- `deflate` (patriotic balloon: flutter, shrink, sag, stays small) · `shrug` · `smugThumb` (lean back, thumb jerks over the shoulder; draws its own fist) · `tiptoe` (high steps on toes, hunch, eyes dart)
- `punchlineHold` (30-45 frames, no blinks/idle, slow 3% push) · helpers: `walkCycle`, `nod`, `headTilt`, `impact`, `tremble`
- Camera (`rigs/moves/camera.ts`): keyed `cut`/`push`/`pan` over a stage, fx `punchIn`, `whip` (with motion blur), `shake`, `drift`, and `matchView` for match cuts. F01 performer, shot and act scaffolding: `remotion/src/films/F01/anim/` (reference scene: `ActTemplate.tsx`).

## 13. Long-form films (8-10 min, 1920x1080; decided 2026-11-21)
Identity: **True story. Movie treatment. Comedy delivery.** The step-by-step pipeline is the `film` skill (`.claude/skills/film/`). One extraordinary true story told like a comedy movie. Shorts stay the discovery engine (3-5 a week); about one film a month (expect ~6 weeks for film one).
- **Slate:** Mona Lisa theft (1911), Timothy Dexter, Operation Mincemeat (LOCKED as F02, creator 2026-11-25; restrained: never joke about Glyndwr Michael), Great Diamond Hoax of 1872 (pending creator OK; backup Cardiff Giant), then Mr. Sure's first original mini-movie (not Dexter's "fool keeps winning" plot).
- **Story gate:** 10+ developments that change what the viewer believes (a surprising fact is not a beat), 3+ major reversals, a midpoint twist, a payoff. No invented events to fill time. Minimum 8 min (mid-rolls); otherwise as long as the story needs.
- **Shape (guide, not formula):** cold open 0-0:30 on the most absurd moment, characters, the plan, escalation, midpoint twist ~4:30-5:30, things get worse, final confrontation, ironic payoff.
- **Packaging first:** title + thumbnail written before the script; if nobody would click, the story isn't ready. Use YouTube Test & Compare with 2-3 thumbnails.
- **Cast:** historical characters carry the film, with synthetic voices and dramatised dialogue allowed (real quotes where they exist; invented lines must not add events or claims; "dramatised" in the description). The creator may record some voices live. Mr. Sure: at most one interruption, a setup the next shot disproves, plus one short subscribe boast and the end scene. Proof: sparing reality checks.
- **Comedy:** from the events and in-world animation, not narrator gags. Every script line has a visual-gag column ([[quality-bar-funny]] bar).
- **Gates:** fact-check -> beat list -> title/thumbnail -> script (approve) -> storyboard (approve) -> **rough cut**: stills timed to the real TTS voices, watched end to end; cut wherever it drags -> animation -> sound -> render-qa.
- **Mid-rolls:** only once monetized; one by hand at the midpoint cliffhanger, a second if retention holds; never inside a punchline or just before a subscribe beat (film skill, `defaults.md`).
- **Music:** spotted CC0 music, 15-25% of the film (chosen after the F01 A/B).
- **F01 learnings (2026-11-25):** every decision on script, engagement, music, captions, voices and workflow is in `.claude/skills/film/defaults.md`. Read it first; decide engagement rows, music cues and the tease at the script, before voices.
- **Kit:** per-era 16:9 sets and crowd rigs plus stock types (inspector, banker, journalist, crowd), built once and reused.
- **Shorts from the film:** 3-4 vertical reels, each re-hooked as a complete mini-story, linked to the film via the related-video link.
- **Review after two films:** average percentage viewed >= 40% and thumbnail CTR >= 4-6%. If both films miss, change the format before film three.
