# Case #001 voice: final lines (15 Nov 2026)

Mr. Sure speaks every line. Proof is silent. No narrator.
Voice: Chatterbox standard model, voice transfer from Kokoro **am_puck** (`cartoon_voice/refs/ref_sure_am_puck.wav`,
sha256-checked by `voice/tts.py`, which has no fallback voice). L08 alone uses Chatterbox **Turbo** with a `[sigh]` tag,
on the same ref. Synthetic voice; the output carries Resemble's inaudible Perth watermark.

**Nobody has listened to these yet.** Every pick below comes from ASR plus acoustic features. Listen to `final/` and
the alternates in `takes/` before the sound-pass mix.

## Final lines
Settings are exaggeration / cfg_weight / temperature. "Speech" is the onset-to-offset span of the voice; "file" adds the
trim margins (20 ms) and 50 ms room tone each side. wpm = words / speech span (pauses included). WER from
faster-whisper medium.en (numbers spelled or as digits count as the same word).

| Line | Beat (window) | Text | Take chosen | Seed | Settings | WER | Speech vs target | File | wpm |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| L01 | question (0.0-3.0) | Australia sent machine guns after emus. Who won? | L01_a | 101 | setup 0.50 / 0.50 / 0.80, gap 0.10 s | 0 | 3.01 s vs 2.8 | 3.22 s | 159 |
| L02 | setup1 (3.0-4.8) | Two guns. Ten thousand rounds. | L02_a | 202 | setup 0.50 / 0.50 / 0.80, gap 0.10 s | 0 | 1.97 s vs 1.8 | 2.30 s | 152 |
| L03 | setup2 (4.8-6.5) | About twenty thousand emus. | L03_a | 303 | setup 0.50 / 0.50 / 0.80 | 0 | 1.49 s vs 1.5 | 1.68 s | 161 |
| L04 | wrongGuess (8.0-11.0) | Easy. Machine guns. The army wins. | L04_a | 1010 | smug 0.85 / 0.30 / 0.80, gap 0.12 s | 0 | 2.71 s vs 2.6 | 2.95 s | 133 |
| L05 | reveal1 (11.0-14.0) | Withdrawn? After six days? | L05_a | 404 | caught-out 0.40 / 0.50 / 0.70 | 0 | 2.18 s vs 1.8 | 2.47 s | 110 |
| L06 | doubleDown (14.0-16.6) | Fine. They went back. Round two! | L06_a | 303 | smug 0.85 / 0.30 / 0.80 | 0 | 2.44 s vs 2.4 | 2.64 s | 148 |
| L07 | reveal2 (16.6-21.6) | Ten bullets... per emu? | L07_a | 303 | caught-out 0.40 / 0.50 / 0.70 | 0 | 1.80 s vs 2.0 | 2.02 s | 133 |
| L08 | caughtOut (22.8-23.4) | Huh. (rendered as "Huh... [sigh]") | L08_a | 101 | Turbo, temperature 0.80 (Turbo ignores exaggeration and cfg) | 0 | 0.59 s vs 0.65 (+ ~0.25 s exhale) | 0.83 s | n/a |

"gap" is the silence `tts.py` puts between sentences (one generation call per sentence; default 0.30 s for smug and
caught-out lines, 0.20 s planned for setup). Round 2 tightened it where a line ran long; it does not change the voice.

Why these takes:
- L01: shortest clean take. Still 0.22 s over the 3.0 s beat once the file margins are counted (see Timing).
- L02: the shortest clean take (3 clean of 9). 4 of 9 takes said "one thousand" instead of "ten thousand".
- L04: the only two clean takes from 18 (see Rejects). s1010 is the closest to 140 wpm; s606 reads more emphatic (ASR
  punctuated every phrase with "!") but is slower (123 wpm).
- L05: s404 has a rising end (+4.2 semitones vs the line median) and is the only take where ASR kept the question mark.
  It is slow (110 wpm), which suits a crack of disbelief and fits the 3 s beat.
- L06: s303 on duration, with a strong rise on "Round two!" (+11.7 st, widest pitch spread 19.6 st).
- L07: the longest take (1.80 s). The ellipsis did not produce a real pause in any take (longest internal gap 0.17 s).

## Alternates (`takes/<line>_b.wav`)
| Line | Seed | Settings | WER | Speech | wpm | Note |
| --- | --- | --- | --- | --- | --- | --- |
| L01_b | 303 | setup, gap 0.10 | 0 | 3.26 s | 147 | slower; would need the beat stretched |
| L02_b | 404 | setup, gap 0.10 | 0 | 2.11 s | 142 | slower, 0.3 s over the window |
| L03_b | 202 | setup | 0 | 1.72 s | 140 | "a beat slower on twenty thousand", as the brief asks |
| L04_b | 606 | smug, gap 0.12 | 0 | 2.93 s | 123 | most emphatic read; steep fall at the end (-10.7 st) |
| L05_b | 101 | caught-out | 0 | 2.18 s | 110 | milder rise (+1.5 st); ASR heard a statement |
| L06_b | 505 | smug | 0 | 2.61 s | 138 | similar rise on "Round two!" (+9.6 st) |
| L07_b | 202 | caught-out | 0 | 1.66 s | 145 | |
| L08_b | 1212 | Turbo "Huh... [sigh]", t 0.80 | 0 | 0.56 s | n/a | quieter render (+14 dB of make-up gain, so more breath noise) |

`takes/` and `final/` files: 48 kHz mono 24-bit WAV, trimmed to the voice (20 ms margin, 5 ms fades), resampled with
soxr, loudness-matched to about -20 dBFS RMS over the speech with a -3 dBFS peak cap, and 50 ms of room tone at each end.
The "room tone" is synthetic (TTS has no room): deterministic, gently low-passed noise at -70 dBFS RMS. The same tone
fills the digital-silence gaps that `tts.py` puts between sentences, so no line drops to true zero mid-sentence.
`takes.json` records the source take, ASR text, gain and features for every kept file.

## The "Huh." result (L08)
The audition's 0.2-0.3 s blip is a property of the standard model, not of the text. 66 renders were tried:

| Variant | Model / settings | Renders | Speech span | Clean and 0.49-0.81 s |
| --- | --- | --- | --- | --- |
| "Huh." / "Huh..." / "Hhuh." / "Huhh." | std caught-out 0.40 / 0.50 / 0.70 | 16 | 0.21-0.44 s | 0 |
| same four texts | std softer 0.25 / 0.30 / 0.70 | 16 | 0.31-0.48 s | 0 (one "Who?") |
| "Huhh..." | std 0.25 / 0.30 / 0.70 and 0.15 / 0.20 / 0.70 | 8 | 0.32-0.38 s (one 0.75 s "oooh") | 0 |
| "[sigh] Huh." | Turbo | 4 | 0.37-1.20 s | 0 (two came out "Heh. Huh.") |
| "[sigh] Huh..." | Turbo | 6 | 0.35-1.10 s | 0 (laughs, doubled "Huh. Huh.", or too long) |
| "Huh. [sigh]" | Turbo | 6 | 0.17-0.32 s | 0 |
| **"Huh... [sigh]"** | **Turbo** | 10 | 0.26-0.74 s | **2: seeds 101 (0.59 s) and 1212 (0.56 s)** |

Lower exaggeration and cfg do not lengthen the standard model's "Huh"; neither do the text variants. Only Turbo's
"Huh... [sigh]" gives a longer reaction: a voiced "huh" (pitch about 104 Hz) followed by a falling exhale that decays
from about -35 to -55 dB over roughly 0.25 s. ASR hears exactly "Huh." on both kept takes. Turbo is also unreliable
here: 5 of 26 Turbo renders came out as a laugh ("Heh"). Whether the exhale sounds like a deflated sigh or just breath
needs ears. If neither reads well, the fallback is the 0.43 s standard take plus a held frame (not kept; re-render
`Huh.`, std 0.40 / 0.50 / 0.70, seed 202 if wanted).

Rhubarb gives L08 `X A F A X`: closed, a puckered F for 0.14 s, then closed through the exhale. A breathy "huh" is
better drawn open (C) than puckered, so consider hand-setting that one cue to C in the composition.

## Rejects (deleted after scoring)
116 takes rendered (69 in round 1, 47 in round 2); 16 kept, 100 deleted from `cartoon_voice/ep001/takes/`.
Scores for all of them stay in `cartoon_voice/ep001/scores.json`.
- L04 is the weak line. At exaggeration 0.85 the model babbles: 13 of 18 renders added or mangled words ("Dada or the
  army wins", "Say, Grush!", "B.E.S.", a 7 s ramble with seed 909) and 3 more were clean but too long. If the creator ever re-renders it, try
  more seeds rather than changing the settings.
- L06: 3 of 6 failed ("come beautiful tide", "BINE", "Not lying").
- L02: 3 of 6 round-2 renders said "one thousand".
- L01 round 1 and L02 round 1 were clean on words but ran long with the 0.20 s gap; round 2 used 0.10 s.

## Timing notes for scene-composer
- **L04 does not fit the thought-bubble window.** beats.json plays the line over the fantasy at 8.6-10.4 s (1.8 s);
  the line is 2.95 s (2.71 s of speech, 133 wpm, the pace the brief asks for). Start it at 8.0 with the tie-adjust
  under "Easy." or let the bubble run to about 11.0.
- L01 is 3.22 s against a 3.0 s beat; L02 is 2.30 s against 1.8 s (both include ~0.2 s of margin and room tone that
  can overlap the next line). Start L02 at about 3.0 and L03 at about 5.1, or shorten the guess ring by 0.3 s.
- L08 is 0.83 s against the 0.6 s caughtOut beat; the exhale tail can run under Proof's entrance.

## Lip sync
Rhubarb Lip Sync 1.14.0, run with `scripts/lipsync.sh` inside Slurm (`LIPSYNC_IN_JOB=1`), with the line text as the dialog
file (Turbo tag removed for L08). All eight lines succeeded: `remotion/public/episodes/001/lipsync/L01.json` to
`L08.json`. Final wavs are also in `remotion/public/episodes/001/voice/`.
Shapes: the wrapper passes `--extendedShapes X`, so the JSON holds A-F plus the extended rest shape X, matching Mr. Sure's
mouths 1:1. G and H are off by the wrapper's design (lipsync.ts would fold them to B and C anyway). To get full GHX,
change that one flag and re-run `finalize_lipsync.sh`.

## Slurm jobs (account punim0401)
| Job | What | Partition | Elapsed |
| --- | --- | --- | --- |
| 35082427 | round 1 renders (69) | gpu-a100-short (1 x A100) | 2 min 27 s |
| 35082428 | round 1 scoring (faster-whisper, features) | sapphire | 3 min 57 s |
| 35082724 | round 2 renders (47) | gpu-a100-short (1 x A100) | 2 min 01 s |
| 35082725 | round 2 scoring | sapphire | 1 min 45 s |
| 35082786 | finalise, prune, Rhubarb (first pass) | sapphire | 45 s |
| 35082813 | finalise again (room tone fills sentence gaps), Rhubarb | sapphire | 46 s |

GPU total: about 4.5 A100-minutes (wall time, including model load and env unpack).

## What needs ears
- Every pick. Smugness, warmth and "deflation" were judged from pitch spread and pitch movement only.
- L04: does the slow, smug read land, or does s606 (more emphatic) sound better?
- L05: does s404's rising end sound like disbelief or like a plain question?
- L07: "voice shrinking" was not measurable; both takes end slightly rising (+1.7 to +2.0 st).
- L08: does the Turbo exhale read as a deflated sigh? Turbo's voice can differ slightly from the standard model's on the
  same ref, so check it sits with the other seven lines.
- Pronunciation of "emus" (ASR heard "EMUs" in caps: likely "ee-mews", but check it is not spelled out "E-M-U").
- Inter-sentence pauses after tightening (0.10 s on L01/L02, 0.12 s on L04): natural, or clipped?

## Rebuild
```bash
cd episodes/001-emu-war/voice
python3 voice_pipeline.py jobs && python3 voice_pipeline.py jobs --round 2   # writes $CV/ep001/jobs_r{1,2}.jsonl
sbatch --partition=gpu-a100-short,gpu-a100 ../../../voice/audition/run_audition.sh $CV/ep001/jobs_r1.jsonl   # and r2
sbatch --partition=sapphire --wrap="source voice/env.sh && \$PY episodes/001-emu-war/voice/voice_pipeline.py score"
sbatch finalize_lipsync.sh       # picks.json -> takes/, final/, remotion/public/episodes/001/{voice,lipsync}/
```
Renders are deterministic per seed on the same GPU class and software pins; expect small differences on other hardware.
