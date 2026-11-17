# Case #002 voice: final lines (15 Nov 2026)

Script: `episodes/002-brown-mms/script-v1.md` (v1.2). Three voices, all synthetic: Chatterbox voice transfer from Kokoro
refs, sha256-checked by `voice/tts.py`, which has no fallback voice. The output carries Resemble's inaudible Perth watermark.
- **Narrator** (off screen): Chatterbox standard model from Kokoro **bm_fable**, `cartoon_voice/refs/ref_narrator_bm_fable.wav`, -1.5 st in post (formants -0.75 st).
- **Mr. Sure**: Chatterbox standard model from Kokoro **am_puck**, `cartoon_voice/refs/ref_sure_am_puck.wav`, +5.0 st in post (formants +2.5 st).
- **Proof**: Chatterbox standard model from Kokoro **af_heart**, `cartoon_voice/refs/ref_proof_af_heart.wav`, no post.

**Nobody has listened to these yet.** Every pick comes from ASR (faster-whisper medium.en) plus acoustic features.
Listen to `final/` and the alternates in `takes/` before the sound pass.

Files: `final/N01..N18.wav`, `final/S01..S04.wav`, `final/P01..P02.wav`, plus `final/manifest.json` (file, order, scene,
speaker, text, tts_text when it differs, duration, speech, speech_onset / speech_offset, pitch shift, take, seed,
settings). Unshifted masters: `final/orig/`. Copies are in `remotion/public/episodes/002/voice/`. Lip sync:
`remotion/public/episodes/002/lipsync/{S01-S04,P01,P02}.json` (copy in `lipsync/`). Every file is 48 kHz mono 24-bit WAV,
mastered as in Case #001 v2: trimmed to the voice (20 ms margin, 5 ms fades), soxr resample, about -20 dBFS RMS over the
speech with a -3 dBFS peak cap, and 50 ms of synthetic room tone (-70 dBFS) at each end and in any digital-silence gap.
The pitch shift then re-applies the same loudness rule.

## Final lines (script order)
Settings are exaggeration / cfg_weight / temperature: narrator dry = 0.35 / 0.50 / 0.70, setup = 0.50 / 0.50 / 0.80,
lively = 0.60 / 0.45 / 0.80 (Case #001 N00); Mr. Sure smug = 0.85 / 0.30 / 0.80, caught out = 0.40 / 0.50 / 0.70; Proof
= 0.35 / 0.50 / 0.70. "Speech" is voice onset to offset. "File" adds the margins and room tone. wpm = words / speech span.
WER is against the script after the post shift, decoded from the shipped WAV (see "Scoring" for what counts as the same
word). "Calls" = separate generation calls joined with set silences (one sentence per call).

| # | File | Scene | Text | TTS text (if different) | Take | Seed | Settings | Calls | WER | Speech | File | wpm |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | N01 | 1 | A rock band banned brown M&M's. | A rock band banned brown M and M's. | N01_a | 303 | setup | 1 | 0 | 2.14 s | 2.39 s | 167 |
| 2 | N02 | 1 | Diva... or genius? | | N02_a | 303 | lively | 1 | 0 | 1.69 s | 1.84 s | 113 |
| 3 | S01 | 2 | Diva. Rock stars. Obviously. | | S01_a | 101 | smug | 3, 0.15 s gaps | 0 | 2.60 s | 2.86 s | 92 |
| 4 | P01 | 2 | He's sure. Open the file. | | P01_a | 303 | Proof | 2, 0.20 s gap | 0 | 1.87 s | 2.04 s | 160 |
| 5 | N03 | 3 | Van Halen's giant rock show came with a rider: | | N03_a | 404 | setup | 1 | 0 | 2.79 s | 2.94 s | 196 |
| 6 | N04 | 3 | forty-plus pages of rules. | Forty-plus pages of rules. | N04_a | 202 | dry | 1 | 0 | 1.97 s | 2.13 s | 154 |
| 7 | N05 | 4 | And on page forty, under 'Munchies'... | And on page forty, under Munchies... | N05_a | 101 | setup | 1 | 0 | 2.49 s | 2.65 s | 147 |
| 8 | N06 | 4 | M&M's. Warning: absolutely no brown ones. | M and M's. Warning: absolutely no brown ones. | N06_a | 202 | dry | 2, 0.30 s gap | 0 | 3.57 s | 3.86 s | 99 |
| 9 | S02 | 5 | Told you. Diva. | | S02_a (round 2) | 1414 | smug | 2, 0.15 s gap | 0 | 1.30 s | 1.53 s | 134 |
| 10 | N07 | 6 | So somebody sorted them. By hand. | | N07_a | 505 | dry | 2, 0.30 s gap | 0 | 2.84 s | 3.03 s | 128 |
| 11 | N08 | 6 | Back then, there was a tan one too. | | N08_a | 505 | dry | 1 | 0 | 2.07 s | 2.30 s | 229 |
| 12 | N09 | 7 | Pueblo, Colorado. The student crew reportedly laughed at the candy line... | | N09_a | 404 | setup | 2, 0.25 s gap | 0 | 4.39 s | 4.57 s | 157 |
| 13 | N10 | 7 | and passed it on. | And passed it on. | N10_a | 101 | dry | 1 | 0 | 1.15 s | 1.29 s | 211 |
| 14 | N11 | 8 | The brown ones stayed. | | N11_a | 404 | dry | 1 | 0 | 1.31 s | 1.64 s | 197 |
| 15 | N12 | 9 | Backstage: a food fight. | | N12_a | 404 | dry | 1 | 0 | 1.74 s | 1.95 s | 138 |
| 16 | N13 | 9 | Lasagna met wall. | | N13_a | 202 | dry | 1 | 0 | 1.43 s | 1.73 s | 131 |
| 17 | S03 | 10 | Then the stage fell through the floor! | | S03_a (round 2 pick) | 101 | smug | 1 | 0 | 1.84 s | 2.10 s | 227 |
| 18 | N14 | 11 | Days later, the university banned rock concerts. | | N14_a | 202 | setup | 1 | 0 | 3.36 s | 3.78 s | 130 |
| 19 | N15 | 12 | The band says it was a test. | | N15_a | 404 | dry | 1 | 0 | 2.29 s | 2.47 s | 196 |
| 20 | N16 | 12 | Brown candy meant nobody read the rules closely. | | N16_a | 101 | setup | 1 | 0 | 2.62 s | 2.81 s | 184 |
| 21 | N17 | 12 | So they re-checked everything. | | N17_a | 101 | dry | 1 | 0 | 1.93 s | 2.12 s | 124 |
| 22 | N18 | 14 | Skeptics say it might just have been a joke. | | N18_a | 404 | dry | 1 | 0 | 2.48 s | 2.72 s | 218 |
| 23 | S04 | 15 | So... half right? | So... / Half right? | S04_a | 404 | caught out | 2, 0.25 s gap | 0 | 1.38 s | 1.67 s | 129 |
| 24 | P02 | 15 | Real rule. Page forty. Filed under 'Munchies.' | Real rule. / Page forty. / Filed under Munchies. | P02_a | 303 | Proof | 3, 0.30 s gaps | 0 | 3.50 s | 3.66 s | 120 |

### Totals
- **Narrator:** 18 files, **42.3 s of speech** and 46.2 s of files. 109 words over 42.3 s is about **155 wpm** overall
  (the script assumed about 40 s at 2.75 words/s, so this is about 2 s over). The long setup lines run 160-200 wpm,
  and the short dry payoffs run slower.
- **Mr. Sure:** 4 files, 7.1 s of speech and 8.2 s of files.
- **Proof:** 2 files, 5.4 s of speech and 5.7 s of files.
- **All voice:** 60.1 s of files (54.8 s of speech). The script's ~65 s target has about 5 s for pauses, the silent
  36-frame punchline hold (1.2 s) and action, which is tight. Expect about 68-72 s once the marked 0.4-0.6 s pauses
  and scene gaps go in.

### Voice separation (pitch on the shipped files)
pyin at 16 kHz with 64 ms frames over the speech span. "Pooled" is the median over every voiced frame of all of a voice's
lines (robust). "Per line" is the median of the per-line medians: single short lines are noisy, with octave errors on N12
(60 Hz) and N02 (73 Hz).

| Voice | Pooled median f0 | Per-line median | Gap |
| --- | --- | --- | --- |
| Narrator (N01-N18) | **95 Hz** | 93 Hz | |
| Mr. Sure (S01-S04) | **155 Hz** | 152 Hz (S01 137, S02 166, S03 174, S04 119) | +8.4 st above the narrator |
| Proof (P01-P02) | **196 Hz** | 197 Hz | +4.1 st above Mr. Sure, +12.5 st above the narrator |

All three pairs are at least 3 st apart. That needed round 2 (see below): the round-1 picks for S02 / S03 put Mr. Sure at
178 Hz pooled, only 1.7 st below Proof.

## Alternates (`takes/<file>_b.wav`, unshifted masters)
| File | Seed / variant | Speech | Note |
| --- | --- | --- | --- |
| N01_b | 202, TTS text "em-and-ems" | 2.26 s | the other respelling; check which says "em and ems" better |
| N02_b | 303 setup (0.50 / 0.50 / 0.80) | 1.57 s | less lift than the lively pick |
| S01_b | 505 | 2.73 s | Whisper wrote "D.Va" for "Diva" (same sound); 152 Hz after the shift |
| P01_b | 202 | 1.85 s | |
| N03_b | 202 | 2.99 s | WER 0 raw, but after the -1.5 st shift Whisper hears "rider" as "**writer**". Not shipped for that reason |
| N04_b-N18_b | see `takes.json` | | all WER 0 raw |
| S02_b | 1515 (round 2) | 1.42 s | 158 Hz after the shift |
| S03_b | 404 (round 1) | 2.32 s | the bigger, louder read (213 Hz after the shift). Swapping it in would raise the Mr. Sure median (an estimate of about 3.5 st below Proof, not measured) |
| S04_b | 303, two calls | 1.42 s | |
| P02_b | 505 | 3.58 s | |
`takes.json` records the source take, TTS text, settings, ASR text, gain and features for every kept file, plus the
final (post-shift) ASR, WER and f0 for each pick.

## What was rendered and what resisted
Round 1: 167 renders (3-6 seeds per narrator line, 10 each for "and passed it on." and "Lasagna met wall.", 8 for S01, 10
for S02, 10 for S03 (5 smug + 5 at exaggeration 1.0), 14 for S04 (one call / two calls / a "hopeful" 0.60 / 0.40 / 0.80
setting), 6 per Proof line, both M&M's respellings, and a "Pweblo" respelling of N09). Round 2: 15 renders for Mr. Sure's
pitch (S02 8, S03 smug 5, S01 2). 182 renders in all. 48 raw takes are kept in `cartoon_voice/ep002/takes/` (2 per line)
and the other 134 were deleted. Scores for the takes still on disk are in `cartoon_voice/ep002/scores.json`.

Clean (WER 0 and within the timing rules) in round 1: N01 7/10, N02 6/6, S01 0/8 (5/8 once "Rockstars" and "D.Va" were
counted as the same words), P01 3/6, N03 4/5, N04 5/5, N05 4/5, N06 3/8, S02 2/10 (4/10 with "D.Va"), N07 5/5, N08 4/5,
N09 4/7 (0/3 respelled), N10 10/10, N11 5/6, N12 2/6, N13 6/10, S03 8/10, N14 4/5, N15 5/5, N16 3/5, N17 5/5, N18 5/5,
S04 13/14, P02 3/6.

- **"M&M's".** Whisper wrote "M&Ms"/"M&M's" for both respellings ("M and M's" and "em-and-ems"). "em-and-ems" failed
  every take of N06 ("Keymaned M's", "He, M, and M's"). "M and M's" is the pick for both lines, and N01_b is the
  "em-and-ems" alternate. ASR can't tell "em and ems" from "M and M's" apart (they should sound the same), so a person has to listen.
- **"Pueblo".** The respelling "Pweblo" came out as "P. Weblow" in all 3 takes (an extra "pee" syllable), so it was
  dropped. The plain spelling was transcribed "Pueblo" in 4 of 4 takes. Whether it is PWEB-loh needs ears.
- **"Told you. Diva."** was fragile, as expected: "Told you. Told you. D.Va. D.Va.", "Told you. Porcher. Diva.",
  "Dold you", "Hohohold, you diva", "Told you, called Eva". Whisper's "D.Va" (the game character, pronounced
  "DEE-vah") is treated as "Diva", with a small rank penalty so the takes Whisper heard as "Diva" win.
- **"Lasagna met wall."** 6/10: "Lasagna Matt Wall", "Lasagna mat wall", "lasagnumet wall".
- **"Backstage: a food fight."** Every take is slow for its syllable count (1.7-2.1 s for 5 syllables, because of the colon
  pause). Only 2 fall within the timing rule. The pick is 1.74 s.
- **N03 "rider".** The ranked pick (s202) became "writer" to ASR after the narrator shift. The finalise step now ships the
  first candidate whose shipped file is still WER 0 (s404).
- **Mr. Sure's pitch.** At smug settings am_puck's excited reads often land at 150-180 Hz before the shift (200-240 Hz after it).
  Round 2 added seeds, and the scorer now penalises any Mr. Sure take above 165 Hz after the shift. S03's pick (s101, 175 Hz) is
  a brisk 1.84 s read. The bigger s404 is the alternate.
- **bm_fable still rushes long setup lines** (N03 196 wpm, N16 184 wpm, N09 4.4 s against a 5.5 s syllable target) and
  slows on short dry lines.

## Scoring (what counts as the same word)
`voice_pipeline.words()`: "M&M's" / "M&Ms" / "M and M's" / "em-and-ems" -> one token; "D.Va" = "diva"; "Rockstars" = "rock
stars"; "re-checked" = "rechecked"; "Back stage" = "Backstage"; "40+" / "40-plus" = "forty plus"; digits = words; "Pweblo" =
"Pueblo"; "Sceptics" = "Skeptics". Timing target = syllables / 3.9 per s + 0.15 s + the set gaps (explicit targets for
the Mr. Sure lines). Otherwise judged as in Case #001 v2: dead air, tail energy past the last ASR word, onset lag, clipping and noisy tail.

## What needs ears
- **"M&M's"** in N01 / N06: "em and ems", not "M M's" or "em-ands". N01_b is the "em-and-ems" alternate.
- **Pronunciations:** "Pueblo" (PWEB-loh), "Van Halen" (van HAY-len), "Munchies", "re-checked" (no odd break at the
  hyphen), "Skeptics". ASR wrote them all correctly, but no phoneme recogniser is cached offline (voice/SETUP.md).
- **N02 "Diva... or genius?"** ASR wrote "diva, or genius." with a full stop. Check that it rises like a question.
  N02_b is the setup alternative.
- **S02 / S01 "Diva"**: one clean word, not "D-Va" with a break.
- **S03 excitement**: s101 was chosen partly for pitch. If it sounds too flat for "excited, big", use S03_b (s404).
- **S04 "So... half right?"**: hopeful, then deflated. It is two calls with a 0.25 s beat after "So...".
- **N12 "Backstage: a food fight."** is slow (1.74 s). The editor can tighten the colon pause.
- **Mr. Sure at +5 st and the narrator at -1.5 st**: check for a phasey edge, as in Case #001 round 3.
- **Pacing of N03 / N08 / N18** (196-229 wpm): brisk or rushed?

## Lip sync (Mr. Sure and Proof; the narrator is off screen)
Rhubarb 1.14.0 via `scripts/lipsync.sh` inside the finalise job (`LIPSYNC_IN_JOB=1`), with the line text as the dialog file,
run on the shipped (shifted) files. Output: `remotion/public/episodes/002/lipsync/S01-S04.json`, `P01.json`, `P02.json`
(shapes A-F plus X), also copied to `episodes/002-brown-mms/voice/lipsync/`.

## Slurm jobs (account punim0401)
| Job | What | Partition | Elapsed |
| --- | --- | --- | --- |
| 35128117 | round 1 renders (167) | gpu-a100-short (1 x A100) | 5 min 34 s |
| 35128118 | round 1 scoring | sapphire (16 CPUs) | 8 min 54 s |
| 35128254 | re-judge with the "Rockstars" / "D.Va" rules (no new ASR) | sapphire | <1 min |
| 35128268 | finalise #1 (N03 shipped with "writer"; superseded) | sapphire | 4 min 42 s |
| 35128320 | finalise #2 (candidate fallback, pooled pitch: Mr. Sure 1.7 st from Proof) | sapphire | about 4 min |
| 35128355 | round 2 renders (15, Mr. Sure) | gpu-a100-short (1 x A100) | 1 min 50 s |
| 35128356 | rescoring (all takes on disk) | sapphire | 2 min 20 s |
| 35128404 | finalise #3 (shipped): masters, shifts, ASR check, pitch report, prune, remotion copy, Rhubarb | sapphire | 2 min 28 s |

GPU total: about **7.4 A100-minutes** (wall time, including the env unpack and model load).

## Rebuild
```bash
cd episodes/002-brown-mms/voice
U="env $(env | awk -F= '/^SLURM_/{print "-u " $1}')"      # from inside an interactive allocation
$U sbatch render.sh && $U sbatch render_r2.sh                # GPU -> $CV/ep002/takes (resumable)
$U sbatch score.sh --rescore                                 # CPU -> $CV/ep002/scores.json
$U sbatch finalize.sh                                        # picks.json (S03 only) -> final/, manifest, remotion, Rhubarb
```
`picks_round1.json` holds the round-1 S01 / S02 overrides, which the pitch-aware ranking has superseded.
