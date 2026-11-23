# F01 table read v1 (script-v1.md): results

TTS table read for film skill stage 4 ("Table read before the creator sees it"), made 2026-11-23. **The voices are temporary**
(casting, settings and seeds: `VOICE.md`). It is good enough to judge pacing, but it is not a performance.
Audio: `films/F01-mona-lisa/voice/tableread-v1.mp3` (9:08, mono 64 kbps, 4.4 MB). Labels for Audacity:
`tableread-v1_labels.txt` (row, speaker, line). Per-row data: `timing.json`.

**How the track is built:** the lines play in row order. Each row lasts its planned slot (the next row's time minus its own
time; row 70 runs to 9:05), or longer when the speech plus the script's planned hold won't fit. Within a row: 0.25 s between
speakers, 0.4 s for "(beat)", 0.5 s for "(squeak)". The rest of the slot is silence, standing in for the visual action.
Visual-only rows are silent for their whole slot. There is no music and no SFX.

## Runtime
| measure | time |
| --- | --- |
| **With the planned visual time** (time column honoured, holds kept) | **9:08.5** (planned 9:05; only row 9 overruns) |
| Pure speech (sum of the line audio) | 4:57.5 |
| Speech back to back (plus the in-row pauses) | 5:04.8 |
| "Tight" (spoken rows = speech + planned hold; visual-only rows keep their slot) | 5:55.8 |
| Silence after speech inside spoken rows (slot not filled by speech) | 3:12.7 |
| Visual-only rows (1-3, 6, 16, 17, 19, 22, 53) | 0:46 |

**Honest estimate: 7:00-7:45 once animated.** Speech plus holds plus the visual-only rows comes to 5:56. On top of that, each
row's visual business needs real time beyond its line (reactions, the 2-second gags in row 13, door and trunk business),
and the voices will get somewhat slower at final casting (see Pace). The 9:08 figure is only reached if every spoken row
really fills its slot with picture, and many slots can't: they hold 4-7 s of air after a short line (table below). The
script's own estimate (narration 3:40 at 180 wpm plus dialogue 2:05) was 45 s more speech than the voices produced.

## The 5 biggest problems
1. **The film is short of 8:00 (the mid-roll threshold) unless the visuals carry about 3 minutes.** Speech is 4:58. The time
   column was budgeted for a much slower read: 3:13 of the 9:08 is unassigned silence after speech inside spoken rows.
   Rows with 4.6-6.6 s of air after one line: 18, 24, 26, 27, 30, 33, 41, 42, 47, 49, 50, 54, 56, 58, 59, 62, 68. Each one
   either gets a real visual beat that earns the time, or the cut tightens. The script's held-back sourced beats (chief's
   "worth a million and a half" setup, J.P. Morgan's denial, the Louvre's "until we have seen the painting", Geri's telegram;
   about 5-15 s each) together give roughly 40 s, which is not enough on its own. Decide this at the rough-cut gate, with
   real animation lengths.
2. **Three long stretches with no voice: drag risk.** 1:28-1:43 (rows 15-18, 14.5 s: the easel gag and the walk to her),
   1:44-1:58 (rows 18-20, 14.2 s: the wordless disassembly in the stairwell) and 6:17-6:30 (rows 52-54, 12.8 s: the trunk).
   The trunk has a built-in rhythm (one sound per object), so it should hold. Rows 16-19, however, are 28 s with one
   five-word line in the middle, which is the riskiest stretch of Act 1. Suggestion: cut row 16 (the script already names it
   as the first gag to demote), or hold row 17's walk to 5 s.
3. **Jokes that need pauses the timing lacks.** The voices deliver the punchlines fast, and the script gives them no room:
   - r37 Picasso "I have never seen this man." comes out at 1.2-1.3 s (279-298 wpm over 4 seeds, even at cfg 0.30). It needs
     a "(beat)" before it (he sweats, looks away), then the planned 1 s jaw-drop hold.
   - r65 "...It's false!" then "Duveen didn't take me seriously" has a 0.4 s beat. The script wants the courtroom to laugh
     (★★), and the laugh needs about 1.5 s after "seriously" that isn't budgeted.
   - r51 Geri "That's fine. That's not too high." has its beat, but Geri's line needs a hold *before* it ("not blinking").
     Add "(beat)" before GERI as well as after PERUGGIA.
   - r63-64: the prosecutor's correction lands straight after Peruggia's patriotic line. A 0.5 s beat before "Leonardo
     brought it to France himself" sells the deflation.
   - Narrator buttons are read fast: r07 "That man had just stolen the Mona Lisa" (220 wpm), r18 "She was heavier than she
     looked" (201), r46 "...hung a Raphael in her place" (220), r60 "...more than a hundred thousand people" (221). In the
     final pass, give these lines their own call at lower exaggeration (0.50/0.50/0.80, as Case #002 N09) or a slower tempo.
4. **Row 9 overruns by 2.7 s** (9.7 s of speech in a 7 s slot, which also has to fit the title card). "This is the clumsiest
   perfect crime in history. And the strangest question: why do it? Hero? Thief? Or a man who just wanted to get rich?"
   plus "Hold that thought." is 32 words. Either give row 9 10-11 s or trim it (for example, cut "And the strangest question:"
   and let "Why do it?" open the questions). Row 32 (Mr. Sure's staccato list, 4.8 s in 4 s) is +0.8 s, which is fine.
5. **TTS-text traps (all fixed in round 2; rules for the final pass):** a leading "..." is voiced as a syllable ("Ah, you
   know who opened it", "Diso or the Mona Lisa", "Gee, me"); an all-caps "WE'D" is spelled out as letters ("They think
   doubly we'd"); "Yacht" became "Faejig"; "lire" came out as one syllable ("lir"); and "The borders checked" became "The
   board is checked". Fixes: strip leading ellipses from the TTS text, never send all-caps words, and use the respellings
   below. Also seen once, and fixed by a reseed: "heavier" heard as "happier" (r18).

Smaller notes:
- **The Florence men sit close in pitch:** Geri 103 Hz, Poggi 102, prosecutor 107, judge 118. Geri and Poggi share rows 49,
  54 and 55. Only the blend partner tells them apart; keep this in mind at final casting (for example, Poggi
  blended with em_santa or a brighter English partner). Peruggia (78 Hz, pure im_nicola) is clearly the lowest and most accented,
  and is distinct from everyone, the narrator (114 Hz) included.
- **The French colour of the Paris men is unverified.** At 25 % ff_siwis (40 % made them sound like women) ASR can't tell
  whether the accent survives. Someone needs to listen.
- **Leading "And" is swallowed** in two whole-paragraph narrator calls (r29 "And the police had a clue", r44 "And that's when
  it hit him"). Check by ear; if it's real, reseed or drop the "And".
- "Five foot three" (r10) and "the twentieth of August" (r15) show as ASR "WER" only because Whisper writes them as 5'3 and
  20 August. They are fine.

## Pace
- **Narrator after tempo: 196 wpm overall** (target 190; 663 words in 203 s). Chatterbox's raw narrator read is fast, 225-271
  wpm on 23 of the 47 lines, so the locked tempo floor (0.85) leaves those lines at 191-229 wpm. 8 short lines with commas
  hit the 1.10 ceiling and stay slowish (130-197 wpm: r10, r15, r20, r24, r31, r33, r62, r67b). Bringing every narrator line
  to 190 wpm or below would add only about 9 s, so this is not where the runtime gap comes from.
- **Dialogue: 194 wpm overall; Peruggia 208.** The fastest lines are r37 Picasso 279, r55 Poggi 263, r05 plumber 261, r26
  guard 255 (pale, "...They don't have her" should be slow), r65 Peruggia 254, r51 Geri 250. For the final pass, characters
  probably need the narrator treatment (per-line SoX tempo toward about 160-170 wpm, clamp 0.85) or cfg 0.30. Round 2
  showed cfg 0.30 alone slows the judge (291 to 222 wpm) but not Picasso.
- **Lines that sound rushed (from timing):** the ones listed above. **Lines that may sound flat:** the V.O. letters were
  rendered quiet (0.40/0.50/0.70). r48 "The stolen work of Leonardo da Vinci..." is a proud letter and should be warmer,
  and it is fast (232 wpm for 21 words). I couldn't listen, so these notes come from ASR timing, pauses and wpm only; a
  person should listen through once.

## Names and foreign words (ASR check)
Whisper medium.en, no prompt. "ok" = Whisper wrote the name back. That's a good sign, but Whisper also writes back near
misses, so the ear decides.

| word | result | TTS text for the final pass |
| --- | --- | --- |
| Peruggia | heard "Perugia" every time (4 lines). Italian Peruggia is peh-ROOD-jah, so this is the right sound | keep the spelling |
| Geri | heard "Jerry": correct (Italian soft G, JEH-ree) | keep |
| lire | **wrong:** one syllable, "lir" | **"lee-reh"** (s101 heard "lire"; s202 "liri"; "leeray" also passes but drags, 3.6 s) |
| Yacht (Mr. Sure) | **wrong:** "Faejig" | **"Yot"** (clean on 2 of 2 seeds) |
| WE'D (chief) | **wrong:** caps spelled out, "doubly we'd" | **"we'd"** (lowercase; put the stress in the delivery) |
| Rue de l'Hôpital Saint-Louis | ok: Whisper wrote the French back from the plain spelling | **keep the real spelling.** The phonetic respelling "Roo duh loh-pee-tahl, San Loo-ee" made it worse ("ruder law petal san lu-e") |
| Louvre, Apollinaire, Guillaume, Picasso, Bertillon, Alphonse, Uffizi, Poggi, Duveen, Leonardo, da Vinci, Notre-Dame, Kafka, Francis, Vincenzo, Raphael, Monsieur, Florence, Macaroni | ok | keep |
| Béroud, Gioconda | not spoken in HEAR (a speaker label and a sign only) | n/a |
| (non-name) "borders" in r27 | heard "board is" | "The borders? Checked." (or "The borders, checked.") |
| (any) leading "..." | voiced as "Ah" / "Gee" / "Di-" | strip it from the TTS text; keep the pause as a gap |

These rows are also added to `voice/SETUP.md` (respelling table).

## Per-row timing (final picks)
"spoken" = the row's lines plus in-row pauses; "+/-" = spoken + hold - slot; "lines" = speaker duration s / wpm. Flags:
OVERRUN when speech + hold exceeds the slot by more than 1 s; "silent after speech" when 4 s or more of the slot is left
after the speech and hold.

| row | act | planned start | slot s | spoken s | hold s | +/- vs slot | table-read start | lines (speaker: s, wpm) | flag |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Cold Open | 0:00.0 | 4 | 0.0 | 0.0 | -4.0 | 0:00.0 | (visual) |  |
| 2 | Cold Open | 0:04.0 | 2 | 0.0 | 0.0 | -2.0 | 0:04.0 | (visual) |  |
| 3 | Cold Open | 0:06.0 | 2 | 0.0 | 0.0 | -2.0 | 0:06.0 | (visual) |  |
| 4 | Cold Open | 0:08.0 | 3 | 1.9 | 0.0 | -1.1 | 0:08.0 | plumber 0.9/217; peruggia 0.8/247 |  |
| 5 | Cold Open | 0:11.0 | 3 | 0.8 | 0.0 | -2.2 | 0:11.0 | plumber 0.8/261 |  |
| 6 | Cold Open | 0:14.0 | 3 | 0.0 | 0.7 | -2.3 | 0:14.0 | (visual) |  |
| 7 | Cold Open | 0:17.0 | 5 | 4.1 | 0.0 | -0.9 | 0:17.0 | narrator 2.2/220; narrator 1.5/214 |  |
| 8 | Cold Open | 0:22.0 | 5 | 4.2 | 0.0 | -0.8 | 0:22.0 | guard 0.8/80; narrator 3.1/216 |  |
| 9 | Cold Open | 0:27.0 | 7 | 9.7 | 0.0 | +2.7 | 0:27.0 | narrator 8.3/190; narrator 1.0/188 | OVERRUN +2.7 s |
| 10 | Act 1 | 0:34.0 | 8 | 5.8 | 0.0 | -2.2 | 0:36.7 | narrator 4.2/159; coworker 1.4/92 |  |
| 11 | Act 1 | 0:42.0 | 6 | 1.9 | 1.0 | -3.1 | 0:44.7 | peruggia 1.9/129 |  |
| 12 | Act 1 | 0:48.0 | 7 | 5.2 | 0.0 | -1.8 | 0:50.7 | narrator 5.2/212 |  |
| 13 | Act 1 | 0:55.0 | 17 | 13.3 | 0.0 | -3.7 | 0:57.7 | narrator 13.3/190 |  |
| 14 | Act 1 | 1:12.0 | 8 | 7.2 | 0.0 | -0.8 | 1:14.7 | narrator 2.8/197; official 4.1/207 |  |
| 15 | Act 1 | 1:20.0 | 8 | 5.5 | 0.0 | -2.5 | 1:22.7 | narrator 5.5/176 |  |
| 16 | Act 1 | 1:28.0 | 4 | 0.0 | 0.0 | -4.0 | 1:30.7 | (visual) |  |
| 17 | Act 1 | 1:32.0 | 8 | 0.0 | 0.0 | -8.0 | 1:34.7 | (visual) |  |
| 18 | Act 1 | 1:40.0 | 7 | 1.9 | 0.0 | -5.2 | 1:42.7 | narrator 1.9/201 | 5.2 s silent after speech |
| 19 | Act 1 | 1:47.0 | 9 | 0.0 | 0.0 | -9.0 | 1:49.7 | (visual) |  |
| 20 | Act 1 | 1:56.0 | 7 | 3.6 | 0.0 | -3.4 | 1:58.7 | narrator 1.6/153; narrator 1.4/217 |  |
| 21 | Act 1 | 2:03.0 | 9 | 7.2 | 0.0 | -1.8 | 2:05.7 | narrator 7.2/212 |  |
| 22 | Act 1 | 2:12.0 | 4 | 0.0 | 0.0 | -4.0 | 2:14.7 | (visual) |  |
| 23 | Act 1 | 2:16.0 | 6 | 3.5 | 0.0 | -2.5 | 2:18.7 | chief 3.5/209 |  |
| 24 | Act 1 | 2:22.0 | 6 | 1.4 | 0.0 | -4.6 | 2:24.7 | narrator 1.4/179 | 4.6 s silent after speech |
| 25 | Act 1 | 2:28.0 | 5 | 2.1 | 0.0 | -2.9 | 2:30.7 | beroud 1.0/186; guard 0.8/80 |  |
| 26 | Act 1 | 2:33.0 | 9 | 2.7 | 0.0 | -6.3 | 2:35.7 | guard 1.0/255; narrator 1.4/216 | 6.3 s silent after speech |
| 27 | Act 2 | 2:42.0 | 15 | 8.6 | 0.0 | -6.4 | 2:44.7 | narrator 8.6/190 | 6.4 s silent after speech |
| 28 | Act 2 | 2:57.0 | 7 | 5.6 | 0.0 | -1.4 | 2:59.7 | newsboy 5.6/140 |  |
| 29 | Act 2 | 3:04.0 | 8 | 5.6 | 0.0 | -2.4 | 3:06.7 | narrator 5.6/215 |  |
| 30 | Act 2 | 3:12.0 | 12 | 7.3 | 0.0 | -4.7 | 3:14.7 | narrator 7.3/190 | 4.7 s silent after speech |
| 31 | Act 2 | 3:24.0 | 5 | 3.6 | 0.0 | -1.4 | 3:26.7 | narrator 3.6/152 |  |
| 32 | Act 2 | 3:29.0 | 4 | 4.9 | 0.0 | +0.9 | 3:31.7 | sure 4.9/100 |  |
| 33 | Act 2 | 3:33.0 | 7 | 2.2 | 0.0 | -4.8 | 3:36.5 | narrator 2.2/197 | 4.8 s silent after speech |
| 34 | Act 2 | 3:40.0 | 6 | 3.2 | 0.0 | -2.8 | 3:43.5 | narrator 3.2/190 |  |
| 35 | Act 2 | 3:46.0 | 8 | 6.3 | 0.0 | -1.7 | 3:49.5 | narrator 6.3/191 |  |
| 36 | Act 2 | 3:54.0 | 9 | 6.3 | 0.0 | -2.7 | 3:57.5 | narrator 6.3/210 |  |
| 37 | Act 2 | 4:03.0 | 7 | 4.0 | 1.0 | -2.0 | 4:06.5 | magistrate 2.4/177; picasso 1.4/279 |  |
| 38 | Act 2 | 4:10.0 | 5 | 3.8 | 0.0 | -1.2 | 4:13.5 | narrator 3.8/193 |  |
| 39 | Act 2 | 4:15.0 | 10 | 6.3 | 0.0 | -3.7 | 4:18.5 | narrator 6.3/194 |  |
| 40 | Act 2 | 4:25.0 | 6 | 4.4 | 0.0 | -1.6 | 4:28.5 | narrator 4.4/208 |  |
| 41 | Act 2 | 4:31.0 | 8 | 3.3 | 0.0 | -4.7 | 4:34.5 | detective 1.6/242; peruggia 1.5/125 | 4.7 s silent after speech |
| 42 | Act 2 | 4:39.0 | 7 | 1.0 | 0.0 | -6.0 | 4:42.5 | narrator 1.0/196 | 6.0 s silent after speech |
| 43 | Act 2 | 4:46.0 | 9 | 5.8 | 0.0 | -3.2 | 4:49.5 | narrator 2.3/191; peruggia 3.3/223 |  |
| 44 | Act 2 | 4:55.0 | 15 | 11.3 | 1.5 | -2.2 | 4:58.5 | narrator 8.1/218; narrator 2.9/190 |  |
| 45 | Act 3 | 5:10.0 | 5 | 1.2 | 0.0 | -3.8 | 5:13.5 | narrator 1.2/211 |  |
| 46 | Act 3 | 5:15.0 | 7 | 3.1 | 0.0 | -3.9 | 5:18.5 | narrator 3.1/220 |  |
| 47 | Act 3 | 5:22.0 | 9 | 3.5 | 0.0 | -5.5 | 5:25.5 | narrator 3.5/192 | 5.5 s silent after speech |
| 48 | Act 3 | 5:31.0 | 13 | 9.2 | 0.0 | -3.8 | 5:34.5 | narrator 2.9/229; peruggia 6.0/232 |  |
| 49 | Act 3 | 5:44.0 | 9 | 2.4 | 0.0 | -6.6 | 5:47.5 | geri 1.1/242; poggi 1.1/233 | 6.6 s silent after speech |
| 50 | Act 3 | 5:53.0 | 7 | 2.0 | 0.0 | -5.0 | 5:56.5 | peruggia 2.0/247 | 5.0 s silent after speech |
| 51 | Act 3 | 6:00.0 | 10 | 6.0 | 0.0 | -4.0 | 6:03.5 | geri 0.8/250; peruggia 2.5/146; geri 2.2/167 |  |
| 52 | Act 3 | 6:10.0 | 6 | 3.2 | 0.0 | -2.8 | 6:13.5 | narrator 3.2/191 |  |
| 53 | Act 3 | 6:16.0 | 10 | 0.0 | 0.0 | -10.0 | 6:19.5 | (visual) |  |
| 54 | Act 3 | 6:26.0 | 14 | 9.0 | 0.0 | -5.0 | 6:29.5 | geri 5.5/143; narrator 3.2/191 | 5.0 s silent after speech |
| 55 | Act 3 | 6:40.0 | 8 | 4.4 | 0.0 | -3.6 | 6:43.5 | poggi 2.3/263; geri 1.9/235 |  |
| 56 | Act 3 | 6:48.0 | 8 | 3.4 | 0.0 | -4.6 | 6:51.5 | clerk 3.4/215 | 4.6 s silent after speech |
| 57 | Act 3 | 6:56.0 | 9 | 5.7 | 0.0 | -3.3 | 6:59.5 | narrator 5.7/191 |  |
| 58 | Act 3 | 7:05.0 | 7 | 0.6 | 0.0 | -6.4 | 7:08.5 | peruggia 0.6/109 | 6.4 s silent after speech |
| 59 | Act 4 | 7:12.0 | 10 | 5.4 | 0.0 | -4.6 | 7:15.5 | narrator 5.4/191 | 4.6 s silent after speech |
| 60 | Act 4 | 7:22.0 | 6 | 3.9 | 0.0 | -2.1 | 7:25.5 | narrator 3.9/221 |  |
| 61 | Act 4 | 7:28.0 | 6 | 3.5 | 0.0 | -2.5 | 7:31.5 | narrator 3.5/190 |  |
| 62 | Act 4 | 7:34.0 | 6 | 1.9 | 0.0 | -4.1 | 7:37.5 | narrator 1.9/130 | 4.1 s silent after speech |
| 63 | Act 4 | 7:40.0 | 8 | 6.0 | 0.0 | -2.0 | 7:43.5 | judge 1.4/222; peruggia 4.4/223 |  |
| 64 | Act 4 | 7:48.0 | 8 | 4.6 | 0.0 | -3.4 | 7:51.5 | prosecutor 4.6/210 |  |
| 65 | Act 4 | 7:56.0 | 14 | 12.1 | 0.0 | -1.9 | 7:59.5 | judge 1.1/182; peruggia 2.2/254; prosecutor 2.5/223; peruggia 3.3/243; peruggia 1.9/161 |  |
| 66 | Act 4 | 8:10.0 | 5 | 3.0 | 0.0 | -2.0 | 8:13.5 | lawyer 3.0/206 |  |
| 67 | Act 4 | 8:15.0 | 13 | 9.8 | 1.5 | -1.7 | 8:18.5 | narrator 8.6/190; narrator 0.8/156 |  |
| 68 | Act 4 | 8:28.0 | 12 | 6.8 | 0.0 | -5.2 | 8:31.5 | narrator 6.8/188 | 5.2 s silent after speech |
| 69 | Payoff | 8:40.0 | 13 | 9.1 | 0.0 | -3.9 | 8:43.5 | narrator 9.1/192 |  |
| 70 | Payoff | 8:53.0 | 12 | 9.6 | 0.0 | -2.4 | 8:56.5 | narrator 9.6/202 |  |

| act | planned (time column) | table read (with visual time) | speech only |
|---|---|---|---|
| COLD OPEN | 0:34.0 | 0:36.7 | 0:20.6 |
| ACT 1: THE JOB | 2:08.0 | 2:08.0 | 1:01.2 |
| ACT 2: THE HUNT | 2:28.0 | 2:28.9 | 1:33.6 |
| ACT 3: STUCK | 2:02.0 | 2:02.0 | 0:53.7 |
| ACT 4: THE RETURN AND THE TRIAL | 1:28.0 | 1:28.0 | 0:57.0 |
| PAYOFF | 0:25.0 | 0:25.0 | 0:18.7 |

total 9:08.5; pure speech 4:57.5; back-to-back 5:04.8; tight 5:55.8

| speaker | lines | words | speech s | median f0 Hz |
|---|---|---|---|---|
| narrator | 47 | 663 | 203.4 | 113.6 |
| peruggia | 12 | 103 | 29.7 | 77.5 |
| geri | 5 | 33 | 11.1 | 102.7 |
| prosecutor | 2 | 25 | 7.0 | 106.8 |
| newsboy | 1 | 13 | 5.6 | 185.1 |
| sure | 1 | 8 | 4.8 | 141.9 |
| official | 1 | 14 | 4.1 | 146.9 |
| chief | 1 | 12 | 3.4 | 141.5 |
| clerk | 1 | 12 | 3.4 | 230.5 |
| poggi | 2 | 14 | 3.3 | 101.7 |
| lawyer | 1 | 10 | 2.9 | 115.2 |
| guard | 3 | 6 | 2.4 | 113.9 |
| magistrate | 1 | 7 | 2.4 | 126.4 |
| judge | 2 | 8 | 2.3 | 118.4 |
| plumber | 2 | 6 | 1.5 | 119.8 |
| detective | 1 | 6 | 1.5 | 108.1 |
| coworker | 1 | 2 | 1.3 | 167.3 |
| picasso | 1 | 6 | 1.3 | 152.9 |
| beroud | 1 | 3 | 1.0 | 0.0 |

(Béroud's f0 is n/a: three words are too short for the pitch tracker. Act headers in script-v1 say Act 1 runs 0:34-2:50 and
Act 2 2:50-5:10, but the row times put Act 2 at 2:42. The act table above uses the row times.)

## What was rendered
- Round 1: all 86 lines, seed 101. Round 2 (`redo_r2.json`): 24 takes for the 13 lines that failed ASR or were rushed
  (another seed, respelled TTS text, or cfg 0.30). The final picks are the lowest-WER take per line, preferring a round-2
  take on ties; `picks.json` forces two of them (r65 judge s303 keeps the question intonation; r37 Picasso s303 is the least
  rushed).
- Takes not used in the mix stay on punim0406 (`f01/takes`, `f01/post`, 110 + 110 files). Delete them once the creator
  has heard the read.
