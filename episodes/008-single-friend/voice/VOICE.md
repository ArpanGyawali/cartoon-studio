# Sketch #008 voices (2026-11-26)
Creator note: desi voices must not sound boring; punches must land. So: new mood refs per character (Bunty bouncy/high and a soft
"counsellor" ref; Pinky sweet/higher and a hesitant ref), one acting direction per line (DIR in voice_008.py), 216 takes, picked on
pitch target, melody width, ending glide, loudness movement and ASR, light Praat shaping, then a timed beat before the punch word
(bunty_02 "...in YOU?" 0.30 s, pinky_02 0.28 s, pinky_03 0.30 s, bunty_04 0.12 s).
Result: melody spread 9-15 st on every line; Bunty 153 Hz (caring) to 256 Hz (excited), Pinky 244-258 Hz. Checked by ASR, NOT by ear.
Run: `sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 run_008.sh refs render`, then `sbatch -p sapphire run_008.sh pick beats finalize`.
Swap a take: put {"line_id": index} in choices.json (index into picks.json, 0 = best) and rerun `finalize`.
