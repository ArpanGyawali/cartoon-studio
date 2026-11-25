# Film F01 rough cut v1 (animatic, stage 6)

`renders/F01-roughcut-v1.mp4` (gitignored): 1920x1080, 30 fps, h264 crf 28 (low quality, for timing only), AAC 160k stereo. Built from the approved `script-v1.3.md`, the approved storyboard v1.1 and the final voices v3 (113 lines in `remotion/public/films/F01/voice/`). Composition `F01RoughCut` (Remotion, folder FilmF01).

The creator chose to go straight on to animation, so this cut is the **timing reference and a checkpoint, not a gate**. `remotion/src/films/F01/roughcut/timing.ts` is the single timing source that the act animation imports.

## Runtime: 9:53.8 (17,815 frames), under the 10:00 cap

| part | in | out | length |
|---|---|---|---|
| Cold open | 0:00.0 | 0:38.3 | 0:38.3 |
| Act 1: The Job | 0:38.3 | 2:45.3 | 2:07.0 |
| Act 2: The Hunt | 2:45.3 | 5:17.9 | 2:32.6 |
| Act 3: Stuck | 5:17.9 | 7:35.9 | 2:18.0 |
| Act 4: The Return and the Trial | 7:35.9 | 9:29.3 | 1:53.3 |
| Payoff (ends with 1 s of black) | 9:29.3 | 9:53.8 | 0:24.6 |

**How the timing is built.**
- Every time comes from the real voice files: their measured speech start and end, plus the script's own pauses.
- Pauses: "(beat)" 0.5 s, long beats 1.0 s, "(squeak)" 0.6 s, 0.3 s between speakers, and 0.35 s before each "(button)" aside.
- Each spoken row gets 0.25 s of picture before its first line. After its last line it gets the script's hold, then 0.8 s of picture.
- Rows with a visual gag after the words get a little extra (0.4-1.2 s): 10, 21, 23, 26, 26b, 38, 42, 55, 56, 58, 59, 60, 64, 66, 68, 68b, 69.
- Visual-only rows keep their planned slot: 1, 2, 3, 6, 17, 19, 22 and 53.
- The pad after each line was cut from 1.0 s to 0.8 s to get under 10:00. No line was cut, and 57b stays.

**Mid-rolls (marked in the cut, top right):**
- MID-ROLL 1 at **5:17.9**, after row 44, the midpoint button ("a veeery expensive tablecloth" + 1.5 s hold).
- MID-ROLL 2 at **7:35.9**, after row 58 ("Italian law disagreed.").
- They are 2:18 apart and both after 2:00. Neither falls inside a joke or a held punchline.
- Both land later than the script's estimates (5:01 and 7:17), because the v3 voices are slower. Put these exact timecodes in PUBLISH.md, and re-check them if the timing changes during animation.

## Per minute

Laughs: ★ are the script's planned laughs (★★ counts 2), counted in the minute where the row's midpoint falls. "+a" counts the narrator asides and buttons added in v1.3, which the script's ★ count doesn't include.

| min | rows | laughs | loops opened / closed | pattern interrupts | why keep watching now? |
|---|---|---|---|---|---|
| 0:00 | 1-12 | 5★ +1a (r10 aside) = **6** | opens: what's in the smock? closes at 0:16 ("stolen the Mona Lisa"); opens: nobody noticed for a day; opens the central question (0:28) | 0:22 smash cut to the empty wall, 0:28 title, 0:38 Paris 1910 | a man is stealing something and he's stuck |
| 1:00 | 13-19 | 4★ +1a (r14 "Yeah... about that.") = **5** | opens: "worth a million and a half" (1:40); opens: how does he get it out? | 1:00 quick-cut grid, 1:20 the official, 1:31 split screen, 1:44 silent heist beat | how will he do it? |
| 2:00 | 20-28 | 6★ = **6** | closes: the plumber callback (2:03), "million and a half" (2:21), "will anyone notice?" (2:33 "gone"); opens: "worthless" (2:38) | 2:07 out of the side gate, 2:17 street, 2:38 office, 2:45 newsreel | will anyone notice? |
| 3:00 | 29-36 | 3★ +1a (r30 "no search bar") = **4** | opens: who will they catch? opens the Picasso run (3:45) | 3:36 Mr. Sure, 3:42 smash cut to his room, 3:45 arrest | who will they catch? |
| 4:00 | 37-44 | 5★ +1a (r37 "Friendship.") = **6** | closes the Picasso run (4:16); opens and closes the police at the door (4:36-4:50, played straight); opens: the money question (4:50) | 4:22 cabaret, 4:36 the knock, 4:59 midpoint pull-back | the police are at his door |
| 5:00 | 44-48 | 5★ +2a (r45, r47) = **7** | closes: "worthless" pays off ("the curator had been right"), the leaflets on every wall; opens: the wooden case | 5:18 seasons montage, 5:30 the Raphael, 5:35 London | what can he do with it? |
| 6:00 | 48-55 | 4★ +1a (r48 "A discount. On the Mona Lisa.") = **5** | closes: the case is the trunk (6:33-6:43); opens: will the sting work? | 6:08 Florence, 6:33 the trunk, 6:43 the reveal (straight) | is the dealer's sting going to work? |
| 7:00 | 56-61 | 4★ +3a (r58 button, r59 "La Joconde" / "three passports") = **7** | closes: the sting (7:29 arrest); closes the queue callback (7:52) | 7:16 Paris dinner, 7:29 arrest, 7:36 three-passport cuts, 7:58 leaflet wall | he's caught: what happens to her, and to him? |
| 8:00 | 62-67 | 6★ +1a (r64b "Patriotism. Travel size.") = **7** | feeds the central question; hands it to the viewer at 8:49 | 8:03 courtroom, 8:49 split screen (straight) | the verdict on him, and on our question |
| 9:00 | 67-70 | 4★ = **4** | closes the central question ("You decide."); closes "the hotel named after her" | 9:13 the sentence card, 9:22 Sarajevo paper, 9:29 hotel, 9:41 Proof | how does it end for him? |

Total: 46 ★ + 13 asides/buttons. Every minute has at least 4.

## The 3 weakest minutes (my judgement from the frame grabs and the timing)

1. **3:00-4:00 (4 laughs).**
   - Problem: rows 29-31 are about 30 s of process narration (thumbprint, filing system, rumours) on three mostly static stills. Mr. Sure's one interruption doesn't come until 3:36.
   - In the cut: the r30 aside ("a phone with a million contacts... and no search bar") lands on a push-in to the endless drawer. The camera pans across the rumour bubbles.
   - For animation: make the drawer slide out gag by gag, so it escalates. Pop the rumour bubbles in on each named theory, with the map pins on "Brazil / Russia / Japan" as visual beats. If the minute still drags, the script's cut order already names the map pins (row 31).
2. **1:00-2:00 (5 laughs, but two dead-air stretches).**
   - Problem: row 13 is an 18-second list. In the cut it cuts grid cell to grid cell on the narrator's words. Row 17 (5 s, "she glances at him") and row 19 (8 s, wordless dismantling) were written to sit on the heist theme. With no music they play as near-silence: 5.7 s at 1:44 is quieter than -50 dBFS.
   - For animation: the script's fifth row-13 gag (a hand lifting a painting off its hooks like a coat) needs an insert. Rows 17 and 19 need their action animated: the glance, then screws, brace, frame and glass piling up. They also need the music bed, which isn't licensed yet.
3. **9:00-9:54 (4 laughs).**
   - Problem: row 67, the central question, is 24 s of narration over one split-screen still. It is played straight on purpose and ends just after 9:00. Then come the sentence, the Sarajevo button and the hotel.
   - In the cut: a push-in on the "for money" half and a wide hold on "You decide."
   - For animation: the two Peruggias look at each other and shrug, and her eyes flick between them (the script's licence). Those small moves carry the 24 s; no lines need cutting. The payoff minute itself (hotel sign, tiny lawyers, Proof) reads well.

Also watch: the 4:36-4:50 police visit and the 6:43 reveal are played straight by design. In stills they read as slow, and animation (the latch hand, the trembling cup, the silk unfolding) is what will make them tense.

## What differs from the script / storyboard

- **Runtime:** 9:54 against the script's estimate of about 9:08. The v3 voices are slower (narrator about 170 wpm). The picture pad is 0.25 + 0.8 s per row instead of the estimate's 1.5 s.
- **Rows with no storyboard frame borrow a still:**
  - 7 → SB03, a punch-in on the plumber at "held the door".
  - 17 → SB12, pushed in on her.
  - 20 → SB01, then a cut to SB03's plumber smile for "You know who opened it". The cut holds about 2 s, not the script's 1-second flash.
  - 22 → SB15.
  - 26 → SB18.
  - 32 → SB23.
  - 35 → the sepia inset of SB25.
  - 38 → SB27, pulled back wide.
  - 41-42 → SB29.
  - 49b → SB35, on the ROMA letter.
  - 52-53 → SB38, with the mandolin kept out of frame until the twang.
  - 56 and 57b → the right panels of SB40 and SB41.
  - 60 → the right panel of SB43.
  - 61 → a pan across SB31's leaflet wall ("her face multiplies").
  - 62-66 → SB44 and SB45, cutting between the judge, Peruggia, the prosecutor and the laughing room.
  - 68b → the right panel of SB47.
- **Row 59, the "three passports" gag:** there is no parade still. It is three quick cuts on her face, each with a period name card: LA GIOCONDA on SB39, LA JOCONDE on a SB31 leaflet, THE MONA LISA on SB12. Then it cuts to SB43, her back on the wall at 867. The cards are a rough-cut framing prop (`NameCard` in RoughCut.tsx).
- **Row 9:** the title card fades up over the empty wall. This is SB05 rebuilt live without the card, then the card fades in.
- **Row 13:** the four grid cells are cut on the narrator's words, with the whole grid on "The paintings? On four hooks." The fifth gag (the hand lifting a painting) has no still.
- **DAYS MISSING** comes from the stills (1, 8, 17, 123, 842, 867). There is no extra overlay.
- **Her eye glances** (rows 6, 17, 33, 39, 67) and every other in-frame movement wait for animation. The stills are static, with camera moves only.
- **Captions:**
  - House pill as a 16:9 lower third (centred at y 968), 2-4 words per page, synced word by word, key words in stamp red.
  - An upcoming key word stays hidden until it is spoken, so the pill sometimes shows a gap where the punch word will appear. Sometimes that gap is visible, e.g. "at ___" in row 36.
  - The pill can cover text at the bottom of a still (e.g. SB22's "...and out...", SB24's hedge line, SB46's letter labels). The animated layouts should leave that band clear.
- **Rough-cut-only overlays:** a timecode/row/SB label (top left) and the mid-roll markers (top right). `{review:false}` turns both off.
- **Captions vs script:** the captions use the script's spelling (from words.json), e.g. "veeery", "Peruggia", "lire".

## Audio

**Used:**
- All 113 final voice lines at their timings.
- 100 SFX cues (`roughcut/sfx.ts`), all already logged in `brand/sound-credits.md`:
  - our own synthesised kits from #001 v2 and #002-#006;
  - the Kenney / Freesound CC0 house kit;
  - the Remotion SFX record scratch logged for #006.
- Signature sounds:
  - doorknob clink (row 2) and door creak (row 5);
  - the soft wrong-answer buzz on the smash cut after Mr. Sure (row 33);
  - record scratch on "Picasso" (row 35);
  - one sound per trunk object, speeding up, ending on the mandolin twang (row 53);
  - gavel and stamp thud on SEVEN MONTHS (row 68);
  - cat chirp when Proof is on screen (row 70).

**Stand-ins (licensed, but not the sound the script asks for):**

| row | script asks for | stand-in |
|---|---|---|
| 3 | footsteps | paw taps |
| 7 | comic chord | tag_jingle |
| 14 | Notre-Dame bell | ding |
| 24 | clock time-lapse | page-flip run |
| 38, 64 | deflating trombone | balloon wheeze |
| 39 | cymbal | clang |
| 59 | triumphant march | v2_fanfare |
| 65 | courtroom laughter | synthetic crew laughs |

**Missing:**
- **Music, all of it.** There is no CC0 or purchased music logged in sound-credits.md, so there is no temp music and no ducking. That covers the heist theme, the waltz, the patriotic swell, the chase music and the music-box motif; the motif is approximated by one "idea_ting" note. The row 64b needle scratch plays as a plain SFX, since there is no music for it to stop.
- **SFX:** morning birds (15), water lapping and the dog bark (36), saw and hammer (45), crowd roar (60), applause (66), doorbell (69, a ding stand-in), pen-clatter variety.
- **Silent stretches** of 1.5 s or more under -50 dBFS, measured: 0:04.7, 0:14.0, 0:51.7, 1:44.0 (5.7 s), 2:16.5 (5.0 s), 2:36.7, 4:14.6, 4:48.9, 5:15.7, 8:12.7, 8:47.4, 9:11.1, 9:20.8, 9:39.2. Most are holds and visual beats that the score will cover.

**Audio checks (from measurements; I can't listen):**
- Mix length 593.83 s, exactly the timeline length.
- 113 voice lines: no overlaps. Every line is present at its slot (the RMS in each line's speech window is above -40 dBFS).
- The longest gap between lines is 11.0 s: the trunk row (53), which has SFX.
- Per-minute RMS level -17.4 to -18.4 dBFS, so the level is even across the film.
- Master:
  - a gentle compressor (4:1 above -28 dB, 3 ms attack);
  - then two-pass loudnorm to -14 LUFS, -2 dBTP;
  - loudnorm used its dynamic mode, which suits a dialogue mix.
- Final file: **-14.0 LUFS integrated, true peak -1.05 dBTP, LRA 3.9 LU**, stereo (dual mono).
- The first attempt (linear gain plus peak limiter) needed 14 dB of limiting on most samples and was thrown out.
- Accents, pronunciation and naturalness still need a listen by ear.

## Files

**Created (none committed):**
- `remotion/scripts/f01_roughcut_timing.py` generates `timing.ts` and `timing.json` from `lines-final.json` (script v1.3), `manifest.json` and the measured speech spans of the wavs. PRE, TAIL and EXTRA are at the top. It refuses to write if any two lines overlap.
- `remotion/src/films/F01/roughcut/timing.ts` is the single timing source: ROWS, LINES (file start, speech start/end, highlighted words), ACTS, MIDROLLS. Generated; don't edit it by hand. `timing.json` holds the same data for the Python QA.
- `remotion/src/films/F01/roughcut/anchors.ts` turns "row start + s", "the word X in line Y" or "end of a line" into a frame.
- `remotion/src/films/F01/roughcut/framing.ts` holds the shots per row (still, camera move, cut anchors, name cards).
- `remotion/src/films/F01/roughcut/sfx.ts` holds the SFX cues, with the script's SFX column noted per cue.
- `remotion/src/films/F01/roughcut/Captions.tsx` is the 16:9 house caption pill.
- `remotion/src/films/F01/roughcut/RoughCut.tsx` is the composition.
- `remotion/scripts/render-f01-roughcut.sh` runs in parts through `slurm.sh`: `PART=bundle | video ACT=n | audio | assemble | cleanup`. Variables go inside the job command, e.g. `scripts/slurm.sh ... -- 'PART=video ACT=0 VER=v1 bash scripts/render-f01-roughcut.sh'`. The account's QOS allows about 3 jobs at once, so all acts render in one 32-CPU job, about 1-2 min per act.
- `remotion/scripts/qa_f01_roughcut.py` is the audio QA: duration, gaps/overlaps, silences, lines present, levels.
- `films/F01-mona-lisa/ROUGHCUT.md` is this file.

**Changed:** `remotion/src/Root.tsx`, one import and one `F01RoughCut` composition added in the FilmF01 folder. Nothing else in it was touched.

**Outputs (gitignored):**
- `renders/F01-roughcut-v1.mp4`
- `renders/F01-roughcut-v1-loudness.txt`
- `renders/f01/F01-roughcut-v1-mix.wav`, the mastered mix
- `renders/f01/roughcut-v1-qa/`: grabs every 5 s, grabs at each row start, and contact sheets

The scratch folder on punim0406 is removed with `PART=cleanup`.
