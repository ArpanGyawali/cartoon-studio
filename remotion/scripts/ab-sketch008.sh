#!/usr/bin/env bash
# Look v1 vs v2 A/B on Sketch #008 (2026-11-27). Run via Slurm, from remotion/:
#   scripts/slurm.sh --cpus 16 --mem 32G --time 00:50:00 -- bash scripts/ab-sketch008.sh
# Output in renders/sketch008/ab/: stills v1|v2 side by side (full res), a half-res side-by-side mp4 with the v1.4 final's
# audio, and short_qa.py reports (freezes, pops, motion, luma/saturation) for each version.
set -eo pipefail
cd "$(dirname "$0")/.."
OUT=${OUT:-../renders/sketch008/ab}; A=${A:-v1}; B=${B:-v2}
mkdir -p "$OUT"
BIN=$(pwd)/node_modules/@remotion/compositor-linux-x64-gnu
export PATH=$BIN:$PATH LD_LIBRARY_PATH=$BIN:${LD_LIBRARY_PATH:-}
npx tsc --noEmit && echo "tsc OK"
BUILD=build-ab008
rm -rf "$BUILD"; trap 'rm -rf "$BUILD"' EXIT
npx remotion bundle --out-dir="$BUILD" >/dev/null
CONC=${SLURM_CPUS_PER_TASK:-8}
FRAMES=${FRAMES:-40,112,200,300,420,520,600,690}
for v in $A $B; do
  for fr in ${FRAMES//,/ }; do
    npx remotion still "$BUILD" Sketch008 "$OUT/$v-f$fr.png" --frame="$fr" --props="{\"look\":\"$v\"}" --log=error
  done
  npx remotion render "$BUILD" Sketch008 "$OUT/$v-half.mp4" --props="{\"look\":\"$v\"}" --scale=0.5 --muted --codec=h264 --crf=18 --concurrency="$CONC" --log=error
done
python3 - "$OUT" "$FRAMES" "$A" "$B" <<'PY'
import sys
from PIL import Image, ImageDraw
out, frames, A, B = sys.argv[1], sys.argv[2].split(","), sys.argv[3], sys.argv[4]
for fr in frames:
    a, b = Image.open(f"{out}/{A}-f{fr}.png").convert("RGB"), Image.open(f"{out}/{B}-f{fr}.png").convert("RGB")
    s = Image.new("RGB", (a.width * 2 + 20, a.height), "white"); s.paste(a, (0, 0)); s.paste(b, (a.width + 20, 0))
    d = ImageDraw.Draw(s); d.rectangle([0, 0, 260, 60], fill="black"); d.text((12, 12), f"BEFORE {A}  f{fr}", fill="yellow")
    d.rectangle([a.width + 20, 0, a.width + 280, 60], fill="black"); d.text((a.width + 32, 12), f"AFTER {B}", fill="yellow")
    s.save(f"{out}/ab-f{fr}.jpg", quality=90)
PY
bash scripts/ab-post-sketch008.sh  # QA + side-by-side (Remotion's ffmpeg has no scale/hstack: numpy via scripts/ffpipe.py)
