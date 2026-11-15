# Case #001 v2 voice: final lines (15 Nov 2026)

Script: `episodes/001-emu-war/script-v2.md`. Three voices, all synthetic (Proof and the pitch shifts were added in round 3; see
"Round 3" at the end) (Chatterbox voice transfer from Kokoro refs,
sha256-checked by `voice/tts.py`, which has no fallback voice; the output carries Resemble's inaudible Perth watermark):
- **Narrator** (off screen): Chatterbox standard model from Kokoro **bm_fable**, `cartoon_voice/refs/ref_narrator_bm_fable.wav`.
- **Proof**: Chatterbox standard model from Kokoro **af_heart**, `cartoon_voice/refs/ref_proof_af_heart.wav` (P01, P02).
- **Mr. Sure**: Chatterbox standard model from Kokoro **am_puck**, `cartoon_voice/refs/ref_sure_am_puck.wav`. S03 and
  S04 are v1's L07 and L08, reused unchanged (S04 is v1's Turbo "Huh... [sigh]" take).

**Nobody has listened to these yet.** Every pick comes from ASR (faster-whisper medium.en) plus acoustic features.
Listen to `final/` and the alternates in `takes/` before the sound pass.

Files: `final/N01..N26.wav`, `final/S01..S04.wav`, plus `final/manifest.json` (file -> order -> scene -> speaker -> text ->
duration). Copies are in `remotion/public/episodes/001v2/voice/`. Every file is 48 kHz mono 24-bit WAV, mastered as in
v1: trimmed to the voice (20 ms margin, 5 ms fades), soxr resample, about -20 dBFS RMS over the speech with a -3 dBFS
peak cap, and 50 ms of synthetic room tone (-70 dBFS) at each end and in any digital-silence gap inside a line.

## Final lines (script order)
Settings are exaggeration / cfg_weight / temperature. "Speech" is voice onset to offset. "File" adds the margins and room
tone. wpm = words / speech span. WER is against the script, with numbers written as digits or words counted as the same
word and "Defense"/"Defence" counted as the same word. Narrator classes: dry = 0.35 / 0.50 / 0.70, setup = 0.50 / 0.50 / 0.80.

| File | Scene | Text | Take | Seed | Settings | WER | Speech | File | wpm |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S01 | 2 | Easy. The army. | S01_a (v0) | 202 | smug 0.85 / 0.30 / 0.80, sentence gap 0.15 s | 0 | 1.66 s | 1.83 s | 108 |
| N01 | 2 | He's sure. | N01_a | 404 | dry | 0 | 0.83 s | 0.99 s | 145 |
| N02 | 2 | Let's check the file. | N02_a | 303 | dry | 0 | 1.20 s | 1.38 s | 200 |
| N03 | 3 | Western Australia, nineteen thirty-two. | N03_a (two calls, 0.25 s gap) | 1212 | 0.50 / **0.30** / 0.80 | 0 | 2.83 s | 3.15 s | 106 |
| N04 | 3 | Ex-soldiers had been given land to farm. | N04_a | 202 | setup | 0 | 2.64 s | 2.80 s | 182 |
| N05 | 3 | The government told them: grow more wheat. | N05_a | 303 | setup | 0 | 2.26 s | 2.55 s | 186 |
| N06 | 4 | They did. | N06_a | 202 | dry | 0 | 0.75 s | 0.92 s | 160 |
| N07 | 4 | The promised help never came. | N07_a | 202 | dry | 0 | 1.88 s | 2.08 s | 160 |
| N08 | 5 | Then, in a dry spell, about twenty thousand emus arrived. | N08_a | 101 | setup | 0 | 3.97 s | 4.20 s | 151 |
| N09 | 6 | They flattened the crops, and knocked down the rabbit fences. | N09_a | 202 | setup | 0 | 3.12 s | 3.30 s | 192 |
| N10 | 6 | So the rabbits came too. | N10_a | 404 | dry | 0 | 1.42 s | 1.69 s | 211 |
| N11 | 7 | Rifles were useless: the birds just scattered. | N11_a | 404 | setup | 0 | 2.68 s | 2.87 s | 157 |
| N12 | 7 | So the farmers asked the Minister of Defence for machine guns. | N12_a (round 2) | 1010 | setup | 0 | 3.30 s | 3.51 s | 200 |
| N13 | 8 | He sent two machine guns, ten thousand bullets... and three soldiers. | N13_a (two calls, 0.40 s gap) | 202 | dry | 0 | 4.48 s | 4.68 s | 147 |
| N14 | 8 | The farmers paid for the bullets. | N14_a | 303 | dry | 0 | 2.21 s | 2.40 s | 163 |
| S02 | 9 | Three's plenty. | S02_a (v0) | 808 | smug 0.85 / 0.30 / 0.80 | 0 | 1.18 s | 1.35 s | 102 |
| N15 | 10 | Day one. | N15_a (round 2) | 909 | dry | 0 | 0.65 s | 0.79 s | 185 |
| N16 | 10 | The emus split into small groups and ran. | N16_a | 303 | setup | 0 | 2.64 s | 2.80 s | 182 |
| N17 | 11 | Two days later, about a thousand came to drink. | N17_a | 303 | setup | 0 | 2.71 s | 3.16 s | 199 |
| N18 | 11 | The perfect ambush. | N18_a | 101 | dry | 0 | 1.42 s | 1.61 s | 127 |
| N19 | 11 | Then the gun jammed. | N19_a | 101 | dry | 0 | 1.30 s | 1.51 s | 185 |
| N20 | 12 | So they put a gun on a truck. | N20_a | 202 | setup | 0 | 1.90 s | 2.08 s | 253 (8 monosyllables) |
| N21 | 12 | Reportedly, the emus were faster. | N21_a | 101 | dry | 0 | 2.59 s | 2.76 s | 116 |
| N22 | 13 | Withdrawn after six days. | N22_a | 101 | dry | 0 | 1.72 s | 1.95 s | 140 |
| N23 | 13 | Sent back. | N23_a (round 2) | 909 | dry | 0 | 0.82 s | 0.96 s | 146 |
| N24 | 13 | Withdrawn again in December. | N24_a | 101 | dry | 0 | 2.10 s | 2.28 s | 114 |
| S03 | 14 | Ten bullets... per emu? | v1 L07_a | 303 | caught-out 0.40 / 0.50 / 0.70 | 0 | 1.80 s | 2.02 s | 133 |
| N25 | 15 | Asked in Parliament if it was an expensive failure, the government said... | N25_a (round 2) | 909 | 0.50 / **0.30** / 0.80 | 0 | 3.79 s | 4.30 s | 190 |
| N26 | 15 | No. | N26_a | 505 | dry | 0 | **0.51 s** | 0.68 s | n/a |
| S04 | 17 | Huh. | v1 L08_a | 101 | Turbo "Huh... [sigh]", t 0.80 | 0 | 0.59 s (+ exhale) | 0.83 s | n/a |

### Totals
- **Narrator:** 26 files, 55.7 s of speech and 61.4 s of files. 154 words over 55.7 s is about **166 wpm** overall.
  The long setup lines run 180-200 wpm, and the short dry payoffs run slower.
- **Mr. Sure:** 4 files, 5.2 s of speech and 6.0 s of files.
- **All voice:** 67.4 s of files (61.0 s of speech).

### Does it fit the ~65 s script? No. Expect about 72-79 s.
Even with every line placed back to back, the voice files alone are 67.4 s. Add the 2.5 s silent hook and the 36-frame
(1.2 s) silent punchline hold and that is 71 s with zero gaps. With 0.25 s between sentences and about 0.3 s at scene
cuts, the reel is about 79 s. The script's estimate assumed "about 135 narrator words". The script actually has 154
narrator words, and at the requested 165-175 wpm they take about 55 s on their own. The narrator is not slow; the
script is longer than its estimate.

Scenes over their window, assuming 0.25 s between sentences: 3 (+4.0 s; it also overlaps scene 2's window), 8 (+2.3 s),
7 (+1.6 s), 13 (+1.7 s), 15 (+1.2 s), 12 (+1.1 s), 11 (+0.8 s), 2 (+0.7 s), 4 (+0.3 s). Scenes with spare time: 10
(-1.2 s), 5 (-0.8 s), 6 (-0.8 s), 9 (-0.7 s) and 17 (-3.2 s, mostly the visual pop).
To get back to about 65 s, the script has to lose about 8-10 narrator words, or the reel runs about 75 s. Cutting
the files any further would push the narrator past 200 wpm. Candidate cuts for the creator: N18 "The perfect ambush."
(1.6 s), N23 "Sent back." (1.0 s; the truck reversing in already shows it), N06 "They did." (0.9 s). These are
suggestions only: the script is approved, and any cut is the creator's call.

## Alternates (`takes/<file>_b.wav`)
| File | Seed / variant | Speech | Note |
| --- | --- | --- | --- |
| S01_b | 101 | 1.71 s | similar smug read, falling end |
| N01_b-N02_b | 101 / 404 | 0.84 / 1.26 s | |
| N03_b | 1111, two calls, cfg 0.30 | 2.72 s | |
| N04_b-N12_b | see takes.json | | all WER 0 |
| N13_b | 101, ellipsis in one call | 3.99 s | no real pause (as in v1, the ellipsis alone gives none); faster, smoother |
| S02_b | 101 | 0.89 s | quicker, less unbothered |
| N23_b | 1414 | 1.13 s | correct words, slower and more deadpan |
| N26_b | 202 | 0.58 s | rises at the end (+3.2 st), less final than N26_a (-5.8 st) |
| S03_b / S04_b | v1 L07_b / L08_b | | |
`takes.json` records the source take, ASR text, gain and features for every kept file.

## What was rendered and what resisted
Round 1 (128 renders, 4 seeds per narrator line, 8 for "No." and for each Mr. Sure line, plus a two-call N13 variant). Round 2 (54
renders) covered the fast long lines (N03, N12, N17, N25), with fresh seeds at 0.50 / 0.50 / 0.80 and at cfg_weight 0.30,
a two-call N03, and six more seeds each for N15, N19 and N23. 182 renders in all. 56 raw takes are kept in
`cartoon_voice/ep001v2/takes/` (2 per line) and 126 were deleted. Scores for all 182 are in `cartoon_voice/ep001v2/scores.json`.

- **bm_fable rushes long setup lines.** N12 and N25 came out at about 5.5 syllables/s (230-250 wpm) in most takes.
  cfg_weight 0.30 did not slow it much (N25: 3.1-3.8 s either way). The picks are the slowest clean takes (about 190-200 wpm).
  Only a slower Kokoro ref would fix this properly, and that would be a new voice to audition. Not done.
- **N03 "nineteen thirty-two":** every one of the 16 takes has speech-level energy for about 0.5 s after the point where
  Whisper ends "1932". This is most likely Whisper's timestamp on a number token being early, not an extra syllable, but it
  needs ears. The pick is the only take that passed, from the two-call variant, which gives a title-card pause after
  "Western Australia."
- **N23 "Sent back."** 1 clean of 10. ASR often hears "Send back". Other takes added sounds ("Hm.", "Twists").
- **N15 "Day one."** One take came out as "Huan", another as "white day one". 7 of 10 clean after round 2.
- **N26 "No."** 3 of 8 clean and within 0.4-0.65 s. Others were "Okay", "Wow", babble, or 0.8-1.6 s.
- **S01 "Easy. The army."** 3 of 8 clean. At 0.85 exaggeration am_puck babbles again ("Say, GRUSH THE ARMY!",
  "Hazy, B-E-S"), the same weakness as v1's L04. **S02 "Three's plenty."** 4 of 8 clean ("3 is plenty", "Freeze plenty",
  "There's plenty").
- **Quiet tails.** Many narrator takes have a soft decay or breath about 25 dB below the speech for 0.2-0.4 s after
  the last word. That decay is kept in the masters. Takes with a loud tail were rejected.

Scoring changes from v1 (all in `voice_pipeline.py`): duration targets are syllables / 3.9 per s + 0.15 s rather than
words/min, because a monosyllabic line like N20 is unfair under a wpm target. The tail rule now looks at how loud the
audio past the last ASR word is (`late_rel`), not only how long it lasts.

## What needs ears
- **The deadpan pauses.** The brief asks for a slight pause before the payoffs. Because each sentence is its own
  file, the editor sets the pause before "Then the gun jammed." (N19) and before "No." (N26). Try about 0.4-0.6 s. The pause
  inside N13 ("ten thousand bullets... [0.44 s] and three soldiers") is rendered as two generation calls, so "bullets"
  ends with a falling, full-stop intonation. Check that it sounds deadpan and not chopped. N13_b is the smooth fallback.
- **N26 "No."** Check that it is crisp and final. N26_a falls in pitch, and N26_b rises a little.
- **N03.** Check the end of "thirty-two" (see above) and whether the 0.25 s pause after "Western Australia" sounds natural.
- **Pacing of N12, N25 and N02** (200 wpm): brisk or rushed?
- **"emus"** pronunciation (ASR wrote "emus"/"EMUs"). Check that it is "ee-mews".
- **"Defence"** should be the British stress.
- **Narrator vs Mr. Sure contrast.** Both are low male voices (fable about 107 Hz, puck about 111 Hz). The UK/US accent should
  separate them. Check S01 -> N01, the first handover.
- **S01 smugness** (seed 202 has the wider pitch spread, 16.8 st) and **S02 "unbothered"** (seed 808, slow at 102 wpm).
  Both were judged from pitch features only.
- **S04** is v1's Turbo take. Check it still sits next to the new standard-model lines.

## Lip sync (Mr. Sure only; the narrator is off screen)
Rhubarb 1.14.0 via `scripts/lipsync.sh` inside the finalise job (`LIPSYNC_IN_JOB=1`), with the line text as the dialog file.
The output is `remotion/public/episodes/001v2/lipsync/S01.json`-`S04.json`, with shapes A-F plus X, as in v1. S04 gives
`X A F A X` again. As in v1, consider hand-setting the F cue to C for an open, breathy "huh".

## Slurm jobs (account punim0401)
| Job | What | Partition | Elapsed |
| --- | --- | --- | --- |
| 35084223 | round 1 renders (128) | gpu-a100-short (1 x A100) | 3 min 39 s |
| 35084224 | round 1 scoring | sapphire | 3 min 40 s |
| 35084492 | re-judge with the syllable / tail rules (no new ASR) | sapphire | 25 s |
| 35084503 | round 2 renders (54) | gpu-a100-short (1 x A100) | 2 min 03 s |
| 35084504 | round 2 scoring | sapphire | 3 min 02 s |
| 35084609 | finalise, prune, copy to remotion, Rhubarb | sapphire | 32 s |

GPU total: about **5.7 A100-minutes** (wall time, including the env unpack and model load).

## Rebuild
```bash
cd episodes/001-emu-war/voice-v2
python3 voice_pipeline.py jobs && python3 voice_pipeline.py jobs --round 2      # $CV/ep001v2/jobs_r{1,2}.jsonl
sbatch --partition=gpu-a100-short ../../../voice/audition/run_audition.sh $CV/ep001v2/jobs_r1.jsonl   # and r2
sbatch --account=punim0401 --partition=sapphire --wrap="source voice/env.sh && \$PY episodes/001-emu-war/voice-v2/voice_pipeline.py score"
sbatch finalize_lipsync.sh     # picks.json -> takes/, final/ + manifest, remotion/public/episodes/001v2/{voice,lipsync}/
```
From inside an interactive allocation, clear the `SLURM_*` variables before calling `sbatch`, as `scripts/lipsync.sh` does.
Otherwise `srun` queues as a step behind the interactive shell.

## Round 3: Proof's voice and voice separation (15 Nov 2026)
Script: `proof_sure.py` (render / score / shift / finalize / refix / report) and `finalize_proof.sh`; picks in
`proof_picks.json`. **Still nobody has listened.** Everything here comes from ASR plus acoustic features.

### Proof (P01, P02): Kokoro af_heart
Refs: `cartoon_voice/refs/ref_proof_{af_heart,af_bella,bf_emma}.wav` (Kokoro speed 1.0, a dry "Mm. I heard him. Everyone
heard him..." text, 13.8-15.3 s). They are in `refs_manifest.json`, and `tts.py`'s guard now accepts the role `proof`;
the guard is otherwise unchanged. Per voice: 2 settings (0.35 / 0.50 / 0.70 and 0.50 / 0.40 / 0.75) x seeds 101-404 x
{P01, P02 "colon" (three calls: "Fact check: the army left." / "Twice." / "The emus stayed.", 0.30 s gaps), P02 "split"
(four calls: "Fact check." + 0.15 s + the rest)}. That is 72 renders.

| Voice | WER-clean takes | Median f0 | Centroid | Pitch SD (st) | Notes |
| --- | --- | --- | --- | --- | --- |
| **af_heart** (chosen) | 8 / 24 (P01 4/8, P02 4/16) | 193 Hz | 1398 Hz | 2.4 | lands in the 190-230 Hz target; +5.5 st above the brightened Mr. Sure, +10.5 st above the narrator |
| bf_emma (runner-up) | 14 / 24 (P01 8/8, P02 6/16) | 165 Hz | 1909 Hz | 2.1 | most reliable and driest, and the brightest timbre. But it is only about 2 st above Mr. Sure (+5 st), and it is British like the narrator |
| af_bella | 0 / 24 | (210 Hz) | | | babbles: "Good, good. Ortametes stayed", "Ginnos", extra syllables. Rejected |

"Twice." as a one-word generation call was the weak point for every voice (ASR heard "Guice", "Weiss", "Lice", "Voice").
Finals: the reference values are the shipped files after the shifts below.

| File | Take | Settings | Speech | File | f0 | Pitch SD | ASR |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P01 | af_heart dryA s101 | 0.35 / 0.50 / 0.70, 0.20 s gap | 1.83 s | 2.00 s | 197 Hz | 2.15 st | "He's sure. Let's check the file." |
| P02 | af_heart colon dryA s101 | 0.35 / 0.50 / 0.70, 0.30 s gaps | 4.21 s | 4.40 s | 196 Hz | 2.2 st | "Fact check. The army left. Twice. The EMUs stayed." |

The colon beat inside "Fact check: the army left." is the model's own, measured as a 0.10 s pause. "Twice." sits between
two pauses of about 0.4 s each. Alternates in `takes/`: P01_b (af_heart s303, 2.05 s), P02_b (af_heart split variant at
0.50 / 0.40 / 0.75 s202: a 0.28 s beat after "Fact check", 4.23 s), and P01_c / P02_c (bf_emma, the runner-up voice).
`takes.json` has every number.

### Pitch shifts (duration unchanged, sample-exact)
Method: torchaudio's phase vocoder pitch shift (n_fft 2048, hop 256), then a per-frame cepstral envelope correction
(1.25 ms lifter, gain limited to +/-18 dB) that leaves the formants moved by alpha x the pitch shift. Then the same
loudness rule as the masters. Trials (S01-S04 at +3.5 / +4 / +4.5 / +5 st and N03-N07 at -1 / -1.5 / -2 st, each at
alpha 1 / 0.5 / 0) were judged on WER, 1-8 kHz spectral flatness against the original (rises = phasey or buzzy) and
centroid (formant shift):
- alpha 1 (plain phase vocoder) at +5 st moves the centroid up about 5 st (S01 1434 to 1968 Hz): chipmunk.
- alpha 0 (formants kept) raises the 1-8 kHz flatness by +0.9 to +1.7 dB on S01/S02: buzzier.
- alpha 0.5 kept the flatness within +/-0.2 dB on S01-S03 at every step, and gave all WER 0.

**Chosen: Mr. Sure +5.0 st (formants +2.5 st); narrator N03-N26 -1.5 st (formants -0.75 st).** N01/N02 are unused and
not shifted. Originals: `final/orig/` (S01-S04, N03-N26). The shifted files are in `final/` and in
`remotion/public/episodes/001v2/voice/`.

| Voice | Median f0 before -> after | Centroid before -> after | 1-8 kHz flatness |
| --- | --- | --- | --- |
| Narrator N03-N26 | 106 -> 95 Hz | 912 -> 913 Hz | -18.2 -> -18.2 dB |
| Mr. Sure S01-S03 (S04 "Huh." is mostly unvoiced) | 111 -> 142 Hz measured (148 nominal) | 1340 -> 1453 Hz | -14.3 -> -14.2 dB |
| Proof P01-P02 | 193 Hz | 1398 Hz | -15.4 dB |

The pitch is pyin at 16 kHz with 64 ms frames, the median over the lines. Single short lines are noisy (+/-1-2 st, and a
few octave errors to 60 Hz), so the shift sizes are the exact nominal values; the medians are a check. The coordinator's
115 / 112 Hz baselines came from a different estimator, so "about 105 Hz" for the narrator works out here as 95-98 Hz for
the same -1.5 st.
Verification ASR on every shifted file and on P01/P02: all WER 0. N09 is borderline: the first pass heard "rabid fences",
and a re-check of the same setting heard "rabbit".

### What needs ears (round 3)
- Proof's timbre against Mr. Sure: the pitch is far apart (193 vs about 145 Hz), but the spectral centroid is about the same
  (1400 vs 1450 Hz). If they blur, swap to the bf_emma alternates (P01_c / P02_c, centroid 1900-2000 Hz).
- Mr. Sure at +5 st with the hand-made formant correction: check for a phasey or robotic edge, especially on S04 "Huh.",
  whose 1-8 kHz flatness fell 5 dB (it got more tonal and less breathy).
- N09 "rabbit fences" after the shift.
- "Twice." in P02: a clean word, not "Guice".
- Lip sync: `lipsync/P01.json`, `P02.json` and `S01-S04.json` were all regenerated (Rhubarb 1.14.0, with the line text).

### Slurm jobs (round 3)
| Job | What | Partition | Elapsed |
| --- | --- | --- | --- |
| 35085671 | Kokoro refs (3) | sapphire | 1 min 08 s |
| 35085672 | 72 Proof renders | gpu-a100-short (1 x A100) | 4 min 22 s |
| 35085673 / 35085747 | Proof scoring (cancelled; then a run with an f0 filter that was later dropped) | sapphire | 3 min 40 s |
| 35085817 | Proof scoring (final features) | sapphire | 4 min 48 s |
| 35085674 / 35085748 / 35085818 | shift trials (OOM at 16 GB; cancelled; cancelled at N07 with memory climbing, after the S rows were complete) | sapphire | |
| 35085807 | f0 estimator check | sapphire | <1 min |
| 35085976 | finalise: masters, shifts, manifests, ASR check, Rhubarb | sapphire | 1 min 44 s |
| 35085989 | N09 re-check + report | sapphire | |

**Not done (needs approval):** pruning the 66 rejected raw Proof takes in `cartoon_voice/ep001v2/proof/` (72 files; keep
the 6 listed in `proof_picks.json`). `python3 proof_sure.py finalize proof_picks.json --prune` would do it, but it also
re-runs the shifts from `final/orig/` (idempotent) and re-masters the takes.

## N00: the spoken hook (15 Nov 2026)
Script: `n00.py` (render / score / finalize / adopt_b). **The final is N00_b, chosen by the creator after listening:** it
says "emus" correctly (EE-myooz). The ASR-ranked first pick (seed 808, two calls) said "emus" wrong. It shipped briefly
and is kept as `final/orig/N00_v1_badpron.wav`.
Scene 1, "Machine guns... versus emus. Who won?". Same narrator chain as N03-N26: Chatterbox standard model from
`ref_narrator_bm_fable.wav` through `tts.py`'s `synth()` (ref guard unchanged), mastered with `voice_pipeline.master()`,
then `proof_sure.pitch_shift()` at -1.5 st, alpha 0.5 (formants -0.75 st).

| File | Take | Settings | WER | Speech | File | Beat after "guns" | "won" vs "who" |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **N00 (final) = takes/N00_b** | one call "Machine guns... versus emus, who won?", seed 606 | lively 0.60 / 0.45 / 0.80 | 0 (see below) | 2.61 s | 3.17 s | none | falls (pitch estimate noisy) |
| N00_v1_badpron = takes/N00_a | two calls "Machine guns." + 0.10 s + "Versus emus, who won?", seed 808 | lively 0.60 / 0.45 / 0.80 | 0 | 2.36 s | 2.50 s | 0.42 s | +5.5 st; **"emus" mispronounced** (creator) |

- **The final N00.** `takes/N00_b.wav` is the unshifted master. It is copied to `final/orig/N00.wav`, and the narrator shift
  (-1.5 st, alpha 0.5, `proof_sure.pitch_shift`) gives `final/N00.wav` (measured -1.2 st; 126 -> 117 Hz). About 0.5 s
  of the 3.17 s file is a quiet decay after "won", which the editor can overlap. It has no beat after "Machine guns"
  and no rise on "won": the creator chose it for the pronunciation.
- **WER after the shift is borderline on "versus".** Decoded in memory (soxr to 16 kHz, as in round 3's shift trials),
  the shipped audio gives "machine guns versus emus who won" (WER 0). Decoded from the WAV, faster-whisper writes "vs"
  for the same audio. The unshifted file and the other shift settings (alpha 1 / 0, -1.0 st) also give "versus". It is
  the same kind of borderline call as N09's "rabid/rabbit". The standard narrator shift was kept so N00 matches N03-N26.
- **A respelling round was stopped** when the creator chose N00_b: "ee-mews", "ee-myooz" and "eemews", 12 CPU renders
  (job 35106706, scoring 35106707). None was clean (Whisper wrote "vs" every time), and the takes are deleted.
  The respelling rule for future TTS text is in `voice/SETUP.md`.

- 54 renders: round 1 had 24 (setup 0.50 / 0.50 / 0.80 and lively, seeds 101-606, one call or two calls with a 0.20 s
  gap; GPU job). Round 2 had 30 (the 0.10 s gap with "Machine guns..." or "Machine guns.", plus a comma variant, at
  seeds 707-1111). Round 2 ran on CPU on sapphire because the GPU queues were full. 6 of 54 were clean.
- **"versus" was the blocker.** Whisper wrote "vs" in most takes, and also "verses", "presses" and "Bryce's". Those
  takes were all rejected. As before, the ellipsis in a single call gives no pause. A bare "Machine guns..." call
  sometimes added "Heh" or "Her".
- **Needs ears:** check that "versus" is clearly "versus" in the shifted final.
- Files: `final/N00.wav` (shifted), `final/orig/N00.wav`, `takes/N00_{a,b}.wav`, a copy in
  `remotion/public/episodes/001v2/voice/`, and both manifests (order 1, so the later lines moved down one).
  Two raw takes are kept in `$CV/ep001v2/n00/` (52 pruned). The scores for all 54 are in `$CV/ep001v2/n00/scores.json`.
- Slurm: 35105700 round 1 renders (gpu-a100-short, 1 min 25 s); 35105874 round 1 scoring (sapphire, 1 min 59 s);
  35105894 / 35105895 round 2 on GPU (cancelled while queued); 35105903 round 2 renders on CPU (sapphire, 32 CPUs,
  4 min 53 s); 35105904 scoring (sapphire, 3 min 19 s); 35106046 finalise, shift, manifests, ASR check, prune
  (sapphire, 1 min 13 s); 35106706 / 35106707 respelling renders and scoring (stopped round, deleted);
  35106749 adopt N00_b: shift, manifests (sapphire, 29 s); 35106780 shift-setting ASR check (sapphire, 1 min 03 s).
