# Production playbook: how a reel reaches "top notch" (learned on Case #001, 2026-11-15)

Case #001 (the Great Emu War) took three versions. This file records what made the final one work, so every later reel starts from it. The skills in `.claude/skills/` point here.

## 1. What went wrong first, and the fix
| Version | What happened | Lesson |
| --- | --- | --- |
| v1 (26 s) | Mr. Sure took about two-thirds of the screen; the story was squeezed into captions and office props; the creator "didn't understand what happened" | **Story first.** The viewer must be able to retell the story. Length follows the story. |
| v1 fix | Opened on Mr. Sure in the office, not on the strangest image | Frame 0 = the question card over the strangest image **from the story world** |
| v2 (77 s) | Story-first with narrator; liked, but narrator and Mr. Sure sounded the same (measured 115 vs 112 Hz) | **Three measurably distinct voices** |
| v2 final (81 s) | Proof speaks the handover and the verdict; pitch-separated voices; MR. SURE name badge | Approved |

## 2. The format that works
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
- One sentence per call; 3-6 seeds; faster-whisper WER 0; keep the top 2 per line.
- Fragile lines: short catchphrases at exaggeration 0.85 ("Easy.", 3 clean of 8), "No." (3 of 8), "Sent back." (1 of 10), "Twice." (often "Voice"/"Guice"). Render more seeds for these.
- "Huh." is a blip on the standard model; Turbo with "Huh... [sigh]" works.
- Deadpan pauses come from separate calls or edit gaps (0.4-0.5 s before "...and three soldiers.", "Then the gun jammed.", "No.").
- Rhubarb lip-sync for every on-screen speaker (Mr. Sure and Proof), never for the narrator.

## 9. Sound
- SFX: synthesised in-house (`remotion/scripts/make_sfx_v2.py`: kazoo, fanfare, rat-a-CLUNK, balloon pop, squeak, cup rattle, chalk...) plus the CC0 kit. Log every file.
- No music bed so far; dry delivery plus foley carried it.
- Silence under the punchline hold (checked below -50 dB).
- Mastering: true-peak limiter (`remotion/scripts/limit_audio.py`), then **linear** two-pass loudnorm to -14 LUFS / ≤ -1 dBTP. Fail the QA if loudnorm falls back to dynamic.

## 10. QA (render-qa)
- Mechanical script (template: `remotion/scripts/qa_case001v2.py`): captions ≤ 7 words; question on frame 0; punchline hold 30-45 frames, no caption, silent; caught-out hold 15-20 frames; safe area; still-shot ≤ 75 frames; loudness/peak/linear; every voice line present (no placeholders); office share.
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
