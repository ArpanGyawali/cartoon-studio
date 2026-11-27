#!/usr/bin/env bash
# Case #009 music clips from the F01 score sources (FreePD, CC0; credits in brand/sound-credits.md "F01 music"):
#   theft.wav = "Managing Mischief" (Bryan Teoh) 0-24 s, the film's theft cue; theme.wav = "Comic Game Loop - Mischief"
#   (the film's title theme) 0-12 s. 48 kHz stereo 16-bit, short fades.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=/data/gpfs/projects/punim0406/std/cart/f01_music/wav
OUT=public/episodes/009/music
mkdir -p "$OUT"
python3 - "$SRC" "$OUT" <<'PY'
import sys, numpy as np, soundfile as sf
src, out = sys.argv[1:3]
for name, f, a, b in [("theft", "Managing_Mischief.wav", 0.0, 24.0), ("theme", "Comic_Game_Loop_-_Mischief.wav", 0.0, 12.0)]:
    y, sr = sf.read(f"{src}/{f}", dtype="float32", always_2d=True)
    y = y[int(a * sr):int(b * sr)].copy()
    n = int(0.05 * sr); y[:n] *= np.linspace(0, 1, n)[:, None]; m = int(0.5 * sr); y[-m:] *= np.linspace(1, 0, m)[:, None]
    sf.write(f"{out}/{name}.wav", y, sr, subtype="PCM_16")
    print(name, sr, y.shape)
PY
sha256sum "$OUT"/*.wav
